// Universal Photo Mode, 2x PNG Snapshot, 6s WebM Clip Recorder, Lazy 3D (.glb/.stl) Export,
// Shareable Creation Hash URLs (#s=...), and Local Display Cabinet (zero boot dependencies).
// When hosted inside 00.App (/creator-format-runtime), uses ZeroZero.creations, ZeroZero.storage, and ZeroZero.social.share.
import { inferExperienceId, reportSaves, showToast } from './gallery-bridge.js';
import { getZeroZero, zzSaveCreation, zzStorageGet, zzStorageSet } from './zerozero-adapter.js';

export function encodeStateHash(obj) {
  try {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch { return ''; }
}

export function decodeStateHash(hash = location.hash) {
  try {
    const m = String(hash || '').match(/(?:^|[#&])s=([A-Za-z0-9_-]+)/);
    if (!m) return null;
    let b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch { return null; }
}

export async function copyShareUrl(stateObj, label = 'Creation link copied!', opts = {}) {
  const oo = getZeroZero();
  if (oo) {
    try {
      const title = opts.title || 'Shared Creation';
      const saved = await zzSaveCreation({ title, payload: stateObj, visibility: 'public' });
      const payload = saved?.creationId ? { creationId: saved.creationId, title } : { state: stateObj, title };
      const imageDataUrl = opts.imageDataUrl || captureThumbDataUrl(opts.canvas, 480) || undefined;
      const res = await oo.social.share({ caption: title, imageDataUrl, payload });
      if (res?.shared) showToast('Creation link shared!', 'gold');
      return Boolean(res?.shared);
    } catch (err) {
      showToast(err?.message || 'Share cancelled', 'info');
      return false;
    }
  }
  const tok = encodeStateHash(stateObj);
  if (!tok) return false;
  const url = `${location.origin}${location.pathname}${location.search}#s=${tok}`;
  try { history.replaceState(null, '', `#s=${tok}`); } catch {}
  try {
    await navigator.clipboard.writeText(url);
    showToast(label, 'ok');
    return true;
  } catch {
    showToast('URL updated in address bar — copy to share!', 'info');
    return false;
  }
}

export function downloadBlob(blob, filename) {
  if (getZeroZero()) {
    showToast('Direct file downloads are disabled in 00.App sandbox — use Share instead.', 'info');
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function findPrimaryCanvas(explicit) {
  if (explicit) return explicit;
  const cs = [...document.querySelectorAll('canvas')].sort((a, b) => (b.width * b.height) - (a.width * a.height));
  return cs[0] || null;
}

export async function capturePng({ canvas, renderer, renderNow, filename, id = inferExperienceId() } = {}) {
  const c = findPrimaryCanvas(canvas || renderer?.domElement);
  if (!c) { showToast('No canvas found to capture', 'warn'); return false; }
  const saveUrl = url => {
    const oo = getZeroZero();
    if (oo) {
      void oo.social.share({ caption: filename || `${id} snapshot`, imageDataUrl: url.startsWith('data:image/png') || url.startsWith('data:image/jpeg') ? url : undefined })
        .then(r => { if (r?.shared) showToast('Snapshot shared!', 'ok'); })
        .catch(() => {});
      return true;
    }
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `${id}-${Date.now().toString(36)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Saved PNG snapshot!', 'ok');
    return true;
  };
  try {
    if (typeof renderNow === 'function') {
      renderNow();
      return saveUrl(c.toDataURL('image/png'));
    }
    // Without preserveDrawingBuffer, direct toDataURL() outside RAF can read empty pixels on WebGL.
    // Grab a live frame via captureStream + hidden video, falling back to toDataURL().
    if (c.captureStream && typeof document !== 'undefined') {
      try {
        const stream = c.captureStream(30);
        const video = document.createElement('video');
        video.muted = true;
        video.playsInline = true;
        video.srcObject = stream;
        await video.play();
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const tmp = document.createElement('canvas');
        tmp.width = video.videoWidth || c.width;
        tmp.height = video.videoHeight || c.height;
        tmp.getContext('2d').drawImage(video, 0, 0, tmp.width, tmp.height);
        stream.getTracks().forEach(t => t.stop());
        video.srcObject = null;
        return saveUrl(tmp.toDataURL('image/png'));
      } catch {}
    }
    return saveUrl(c.toDataURL('image/png'));
  } catch (err) {
    showToast('Snapshot failed: ' + (err?.message || 'canvas protected'), 'warn');
    return false;
  }
}

export function captureThumbDataUrl(canvas, maxW = 220) {
  const c = findPrimaryCanvas(canvas);
  if (!c || !c.width || !c.height) return '';
  try {
    const tmp = document.createElement('canvas');
    const ratio = c.height / c.width;
    tmp.width = maxW;
    tmp.height = Math.max(1, Math.round(maxW * ratio));
    const ctx = tmp.getContext('2d');
    ctx.drawImage(c, 0, 0, tmp.width, tmp.height);
    return tmp.toDataURL('image/jpeg', 0.72);
  } catch { return ''; }
}

export function recordClip({ canvas, seconds = 6, fps = 30, filename, id = inferExperienceId(), onState } = {}) {
  const c = findPrimaryCanvas(canvas);
  if (!c || !c.captureStream || typeof MediaRecorder === 'undefined') {
    showToast('WebM recording not supported in this browser', 'warn');
    return Promise.resolve(false);
  }
  return new Promise(resolve => {
    try {
      const stream = c.captureStream(fps);
      const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)) || 'video/webm';
      const chunks = [];
      const mr = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6_000_000 });
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = () => {
        onState?.(false);
        const blob = new Blob(chunks, { type: mime });
        downloadBlob(blob, filename || `${id}-${seconds}s.webm`);
        showToast(`Saved ${seconds}s WebM clip!`, 'ok');
        resolve(true);
      };
      onState?.(true);
      showToast(`Recording ${seconds}s clip…`, 'info');
      mr.start();
      setTimeout(() => { if (mr.state !== 'inactive') mr.stop(); }, seconds * 1000);
    } catch (err) {
      onState?.(false);
      showToast('Clip recording failed', 'warn');
      resolve(false);
    }
  });
}

export async function export3D({ object, format = 'glb', filename, id = inferExperienceId() } = {}) {
  if (!object) { showToast('Nothing ready to export yet', 'warn'); return false; }
  try {
    showToast(`Preparing ${format.toUpperCase()} 3D export…`, 'info');
    if (format === 'stl') {
      const { STLExporter } = await import('three/addons/exporters/STLExporter.js');
      const exp = new STLExporter();
      const bin = exp.parse(object, { binary: true });
      downloadBlob(new Blob([bin], { type: 'application/octet-stream' }), filename || `${id}.stl`);
      showToast('Exported 3D-printable .STL!', 'ok');
      return true;
    } else {
      const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
      const exp = new GLTFExporter();
      const res = await exp.parseAsync(object, { binary: true });
      downloadBlob(new Blob([res], { type: 'model/gltf-binary' }), filename || `${id}.glb`);
      showToast('Exported .GLB 3D model!', 'ok');
      return true;
    }
  } catch (err) {
    showToast('3D Export error: ' + (err?.message || 'unsupported geometry'), 'warn');
    return false;
  }
}

/**
 * Local Display Cabinet (localStorage): stores up to 8 saved creations + thumbnails.
 */
export function createDisplayCabinet(id = inferExperienceId(), maxItems = 8) {
  const key = `zz_cabinet_${id}`;
  let cloudCache = null;
  if (getZeroZero()) {
    void zzStorageGet('cabinet', key).then(val => {
      if (Array.isArray(val)) cloudCache = val;
    });
  }
  function list() {
    if (getZeroZero()) return Array.isArray(cloudCache) ? cloudCache : [];
    try {
      const raw = localStorage.getItem(key);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function saveAll(arr) {
    if (getZeroZero()) {
      cloudCache = arr;
      // Strip heavy thumbnails when syncing to 12 KB cloud save key so 8 vessels fit easily.
      const compact = arr.map(({ id: itemId, name, at, state }) => ({ id: itemId, name, at, state }));
      void zzStorageSet('cabinet', compact, key);
    } else {
      try { localStorage.setItem(key, JSON.stringify(arr)); } catch {}
    }
    reportSaves(id, arr.length);
  }
  return {
    list,
    save(name, state, canvas) {
      const arr = list();
      const thumb = captureThumbDataUrl(canvas, 200);
      arr.unshift({ id: Date.now().toString(36), name: name || `Piece #${arr.length + 1}`, at: Date.now(), state, thumb });
      while (arr.length > maxItems) arr.pop();
      saveAll(arr);
      showToast(`Saved "${arr[0].name}" to Cabinet`, 'gold');
      return arr;
    },
    remove(entryId) {
      const arr = list().filter(x => x.id !== entryId);
      saveAll(arr);
      return arr;
    }
  };
}

/**
 * Mounts a sleek Krea-style collapsible floating Studio Capture & Creator toolbar
 * (completely hidden in ?demo). Press 'P' to toggle clean Photo Mode!
 */
export function mountStudioToolbar({
  id = inferExperienceId(),
  canvas,
  renderer,
  camera,
  renderNow,
  getExportObject,
  getShareState,
  onLoadCabinet,
  getCabinetState,
  getCabinetName,
  position = 'bottom-right',
  photoHotkey = true
} = {}) {
  const isDemo = new URLSearchParams(location.search).has('demo');
  if (isDemo || typeof document === 'undefined') {
    return { setPhotoMode() {}, close() {} };
  }

  const cabinet = (getCabinetState && onLoadCabinet) ? createDisplayCabinet(id) : null;
  let open = false;
  let photoMode = false;
  let recording = false;

  const style = document.createElement('style');
  style.textContent = `
    .zz-st{position:fixed;z-index:48;font:600 11px/1.2 system-ui,Segoe UI,sans-serif;color:#eef3ff;user-select:none}
    .zz-st[data-pos="bottom-right"]{bottom:max(14px,env(safe-area-inset-bottom,14px));right:max(14px,env(safe-area-inset-right,14px))}
    .zz-st[data-pos="top-right"]{top:max(14px,env(safe-area-inset-top,14px));right:max(14px,env(safe-area-inset-right,14px))}
    .zz-st[data-pos="bottom-left"]{bottom:max(14px,env(safe-area-inset-bottom,14px));left:max(14px,env(safe-area-inset-left,14px))}
    .zz-st-fab{appearance:none;width:36px;height:36px;border-radius:11px;border:1px solid rgba(255,255,255,.22);
      background:rgba(10,13,22,.78);color:#f0f5ff;cursor:pointer;display:grid;place-items:center;
      backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 8px 22px rgba(0,0,0,.48);transition:.15s}
    .zz-st-fab:hover{border-color:rgba(130,210,255,.8);background:rgba(20,28,48,.92);transform:translateY(-1px)}
    .zz-st-fab[data-rec="1"]{border-color:#ff5e7a;color:#ff8ea3;animation:zzPulse 1s infinite}
    @keyframes zzPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,94,122,.45)}50%{box-shadow:0 0 0 7px rgba(255,94,122,0)}}
    .zz-st-pop{position:absolute;bottom:calc(100% + 8px);right:0;width:244px;padding:10px;border-radius:13px;
      border:1px solid rgba(255,255,255,.18);background:rgba(10,13,22,.94);backdrop-filter:blur(16px);
      box-shadow:0 18px 42px rgba(0,0,0,.7);display:none;flex-direction:column;gap:6px;max-height:72vh;overflow:auto}
    .zz-st[data-pos="top-right"] .zz-st-pop{bottom:auto;top:calc(100% + 8px)}
    .zz-st[data-pos="bottom-left"] .zz-st-pop{right:auto;left:0}
    .zz-st-pop[data-open="1"]{display:flex}
    .zz-st-hdr{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#93a8cf;display:flex;justify-content:space-between;padding:2px 2px 3px}
    .zz-st-btn{appearance:none;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#eef3ff;
      padding:7px 9px;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font:600 11.5px/1.2 system-ui,sans-serif;text-align:left}
    .zz-st-btn:hover{background:rgba(115,190,255,.16);border-color:rgba(124,204,255,.55)}
    .zz-st-btn small{opacity:.68;font:600 10px/1 ui-monospace,Consolas,sans-serif}
    .zz-st-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px}
    .zz-st-sl{display:flex;align-items:center;gap:6px;font-size:10.5px;color:#b8c7e2;padding:2px 2px}
    .zz-st-sl input{flex:1;accent-color:#7cf}
    .zz-st-cab{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:2px}
    .zz-st-card{position:relative;border-radius:7px;overflow:hidden;border:1px solid rgba(255,255,255,.16);background:#0c0f18;cursor:pointer}
    .zz-st-card img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}
    .zz-st-card span{display:block;font-size:10px;padding:3px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#dde7ff}
    .zz-st-del{position:absolute;top:2px;right:2px;border:0;background:rgba(0,0,0,.72);color:#ff9aa8;width:16px;height:16px;border-radius:50%;cursor:pointer;font-size:10px;line-height:16px;padding:0}
    body.zz-photo-mode > :not(canvas):not(.zz-st):not(.zz-toast):not(script):not(style){opacity:0!important;pointer-events:none!important;transition:opacity .2s}
    .zz-photo-badge{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:49;padding:6px 12px;border-radius:999px;
      background:rgba(10,13,22,.82);border:1px solid rgba(255,255,255,.25);color:#fff;font:600 11px/1 ui-monospace,Consolas,sans-serif;display:none;gap:8px;align-items:center}
    body.zz-photo-mode .zz-photo-badge{display:inline-flex!important;opacity:1!important;pointer-events:auto!important}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.className = 'zz-st';
  root.dataset.pos = position;

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'zz-st-fab';
  fab.title = 'Studio Capture · Photo Mode (P) · Share & Export';
  fab.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;

  const pop = document.createElement('div');
  pop.className = 'zz-st-pop';

  const photoBadge = document.createElement('div');
  photoBadge.className = 'zz-photo-badge';
  photoBadge.innerHTML = `<span>PHOTO MODE · Press P or Esc to exit</span>`;
  const snapQuick = document.createElement('button');
  snapQuick.type = 'button';
  snapQuick.className = 'zz-st-btn';
  snapQuick.style.padding = '4px 8px';
  snapQuick.textContent = '📸 Snap PNG';
  snapQuick.onclick = () => capturePng({ canvas, renderer, renderNow, id });
  photoBadge.appendChild(snapQuick);
  document.body.appendChild(photoBadge);

  function setPhotoMode(on) {
    photoMode = !!on;
    document.body.classList.toggle('zz-photo-mode', photoMode);
    if (photoMode) { open = false; renderPop(); }
  }

  function renderPop() {
    pop.dataset.open = open ? '1' : '0';
    fab.dataset.rec = recording ? '1' : '0';
    if (!open) return;
    pop.innerHTML = '';

    const hdr = document.createElement('div');
    hdr.className = 'zz-st-hdr';
    hdr.innerHTML = `<span>Studio Capture</span><span>P · PHOTO</span>`;
    pop.appendChild(hdr);

    const grid = document.createElement('div');
    grid.className = 'zz-st-grid';

    const bPng = document.createElement('button');
    bPng.type = 'button'; bPng.className = 'zz-st-btn';
    bPng.innerHTML = `<span>📸 PNG</span>`;
    bPng.onclick = () => { open = false; renderPop(); setTimeout(() => capturePng({ canvas, renderer, renderNow, id }), 60); };

    const bClip = document.createElement('button');
    bClip.type = 'button'; bClip.className = 'zz-st-btn';
    bClip.innerHTML = `<span>🎬 6s Clip</span>`;
    bClip.onclick = () => {
      if (recording) return;
      open = false; renderPop();
      void recordClip({ canvas: canvas || renderer?.domElement, seconds: 6, id, onState: r => { recording = r; fab.dataset.rec = r ? '1' : '0'; } });
    };
    grid.append(bPng, bClip);
    pop.appendChild(grid);

    const bPhoto = document.createElement('button');
    bPhoto.type = 'button'; bPhoto.className = 'zz-st-btn';
    bPhoto.innerHTML = `<span>🖼 Clean Photo Mode</span><small>${photoMode ? 'ON' : 'KEY P'}</small>`;
    bPhoto.onclick = () => setPhotoMode(!photoMode);
    pop.appendChild(bPhoto);

    if (camera && typeof camera.fov === 'number') {
      const sl = document.createElement('label');
      sl.className = 'zz-st-sl';
      sl.innerHTML = `<span>FOV</span><input type="range" min="22" max="90" step="1" value="${Math.round(camera.fov)}">`;
      sl.querySelector('input').oninput = e => { camera.fov = +e.target.value; camera.updateProjectionMatrix(); };
      pop.appendChild(sl);
    }
    if (renderer && typeof renderer.toneMappingExposure === 'number') {
      const sl = document.createElement('label');
      sl.className = 'zz-st-sl';
      sl.innerHTML = `<span>EXP</span><input type="range" min="0.5" max="2.0" step="0.05" value="${renderer.toneMappingExposure.toFixed(2)}">`;
      sl.querySelector('input').oninput = e => { renderer.toneMappingExposure = +e.target.value; };
      pop.appendChild(sl);
    }

    if (getShareState) {
      const bShare = document.createElement('button');
      bShare.type = 'button'; bShare.className = 'zz-st-btn';
      bShare.innerHTML = getZeroZero()
        ? `<span>✨ Share Creation</span><small>00.APP</small>`
        : `<span>🔗 Copy Share Link</span><small>#STATE</small>`;
      bShare.onclick = () => {
        const st = getShareState();
        if (!st) return;
        const title = getCabinetName ? getCabinetName() : id;
        let thumb = '';
        if (getZeroZero()) {
          if (typeof renderNow === 'function') renderNow();
          thumb = captureThumbDataUrl(canvas || renderer?.domElement, 480);
        }
        void copyShareUrl(st, 'Creation link copied!', { title, imageDataUrl: thumb, canvas: canvas || renderer?.domElement });
      };
      pop.appendChild(bShare);
    }

    if (getExportObject) {
      const eGrid = document.createElement('div');
      eGrid.className = 'zz-st-grid';
      const bGlb = document.createElement('button');
      bGlb.type = 'button'; bGlb.className = 'zz-st-btn';
      bGlb.innerHTML = `<span>📦 .GLB</span>`;
      bGlb.onclick = () => { void export3D({ object: getExportObject(), format: 'glb', id }); };
      const bStl = document.createElement('button');
      bStl.type = 'button'; bStl.className = 'zz-st-btn';
      bStl.innerHTML = `<span>🖨 .STL</span>`;
      bStl.onclick = () => { void export3D({ object: getExportObject(), format: 'stl', id }); };
      eGrid.append(bGlb, bStl);
      pop.appendChild(eGrid);
    }

    if (cabinet) {
      const cHdr = document.createElement('div');
      cHdr.className = 'zz-st-hdr';
      const items = cabinet.list();
      cHdr.innerHTML = `<span>Display Cabinet</span><span>${items.length}/8</span>`;
      pop.appendChild(cHdr);

      const bSave = document.createElement('button');
      bSave.type = 'button'; bSave.className = 'zz-st-btn';
      bSave.innerHTML = `<span>💾 Save Current Piece</span><small>+SHELF</small>`;
      bSave.onclick = () => {
        const st = getCabinetState();
        if (!st) return;
        const name = getCabinetName ? getCabinetName() : `Creation #${cabinet.list().length + 1}`;
        cabinet.save(name, st, canvas || renderer?.domElement);
        renderPop();
      };
      pop.appendChild(bSave);

      if (items.length) {
        const shelf = document.createElement('div');
        shelf.className = 'zz-st-cab';
        for (const item of items) {
          const card = document.createElement('div');
          card.className = 'zz-st-card';
          card.innerHTML = `${item.thumb ? `<img src="${item.thumb}" alt="">` : ''}<span>${item.name}</span>`;
          card.onclick = () => { onLoadCabinet(item.state, item); showToast(`Loaded "${item.name}"`, 'ok'); };
          const del = document.createElement('button');
          del.type = 'button'; del.className = 'zz-st-del'; del.textContent = '×';
          del.onclick = e => { e.stopPropagation(); cabinet.remove(item.id); renderPop(); };
          card.appendChild(del);
          shelf.appendChild(card);
        }
        pop.appendChild(shelf);
      }
    }
  }

  fab.onclick = e => { e.stopPropagation(); open = !open; renderPop(); };
  window.addEventListener('pointerdown', e => {
    if (open && !root.contains(e.target)) { open = false; renderPop(); }
  });
  if (photoHotkey) {
    window.addEventListener('keydown', e => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if ((e.key === 'p' || e.key === 'P') && !e.metaKey && !e.ctrlKey && !e.altKey) setPhotoMode(!photoMode);
      else if (e.key === 'Escape' && photoMode) setPhotoMode(false);
    });
  }

  root.append(fab, pop);
  document.body.appendChild(root);

  return {
    setPhotoMode,
    close() { open = false; renderPop(); },
    cabinet
  };
}
