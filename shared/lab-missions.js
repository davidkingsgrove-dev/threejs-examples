// Interactive Lab Missions + Live Auto-Verification + CSV / Snapshot Export for Classroom Science Labs.
// Completely hidden in ?demo mode so video captures stay clean.
import { inferExperienceId, reportMissions, showToast } from './gallery-bridge.js';
import { capturePng, downloadBlob } from './studio-capture.js';

export function mountLabMissions({
  id = inferExperienceId(),
  title = 'Lab Missions',
  missions = [],
  getTelemetry,
  getCsvRows,
  position = 'bottom-right'
} = {}) {
  const isDemo = new URLSearchParams(location.search).has('demo');
  if (isDemo || typeof document === 'undefined' || !missions.length) {
    return { complete() {}, refresh() {} };
  }

  const storeKey = `zz_lab_${id}`;
  let doneSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || '[]');
    if (Array.isArray(saved)) doneSet = new Set(saved);
  } catch {}
  if (doneSet.size) reportMissions(id, doneSet.size, missions.length);

  let open = false;
  let openHint = null;
  const telemetryLog = [];

  const style = document.createElement('style');
  style.textContent = `
    .zz-lm{position:fixed;z-index:46;font:600 11.5px/1.3 system-ui,Segoe UI,sans-serif;color:#eef4ff;user-select:none}
    .zz-lm[data-pos="bottom-right"]{bottom:max(14px,env(safe-area-inset-bottom,14px));right:max(14px,env(safe-area-inset-right,14px))}
    .zz-lm[data-pos="top-right"]{top:max(14px,env(safe-area-inset-top,14px));right:max(14px,env(safe-area-inset-right,14px))}
    .zz-lm-pill{appearance:none;border:1px solid rgba(110,210,255,.42);background:rgba(10,16,28,.86);color:#eaf4ff;
      padding:8px 13px;border-radius:999px;cursor:pointer;font:600 11px/1 ui-monospace,Consolas,sans-serif;letter-spacing:.04em;
      backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 8px 22px rgba(0,0,0,.5);display:inline-flex;align-items:center;gap:7px}
    .zz-lm-pill:hover{border-color:#7cf;background:rgba(18,30,52,.94)}
    .zz-lm-pill[data-all="1"]{border-color:rgba(82,245,182,.8);color:#d8fff0;background:rgba(12,42,36,.88)}
    .zz-lm-drawer{position:absolute;bottom:calc(100% + 8px);right:0;width:min(310px,88vw);padding:12px;border-radius:14px;
      border:1px solid rgba(140,200,255,.3);background:rgba(9,13,24,.95);backdrop-filter:blur(16px);
      box-shadow:0 20px 46px rgba(0,0,0,.72);display:none;flex-direction:column;gap:8px;max-height:70vh;overflow:auto}
    .zz-lm[data-pos="top-right"] .zz-lm-drawer{bottom:auto;top:calc(100% + 8px)}
    .zz-lm-drawer[data-open="1"]{display:flex}
    .zz-lm-hdr{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;color:#8cb8f0}
    .zz-lm-item{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:9px;padding:8px 9px;display:flex;flex-direction:column;gap:4px}
    .zz-lm-item[data-done="1"]{border-color:rgba(82,245,182,.55);background:rgba(32,120,90,.16)}
    .zz-lm-row{display:flex;justify-content:space-between;align-items:flex-start;gap:6px}
    .zz-lm-t{font-weight:700;font-size:12px;color:#fff}
    .zz-lm-item[data-done="1"] .zz-lm-t{color:#9effd4}
    .zz-lm-g{font-weight:500;font-size:11px;color:#b8c9e6}
    .zz-lm-h{font-weight:500;font-size:10.5px;color:#ffe29a;background:rgba(255,205,80,.1);padding:5px 7px;border-radius:6px;margin-top:2px}
    .zz-lm-hbtn{appearance:none;border:0;background:transparent;color:#8cb8f0;cursor:pointer;font:600 10px/1 system-ui,sans-serif;padding:2px 4px;flex-shrink:0}
    .zz-lm-foot{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding-top:4px;border-top:1px solid rgba(255,255,255,.1)}
    .zz-lm-act{appearance:none;border:1px solid rgba(150,200,255,.28);background:rgba(255,255,255,.05);color:#eef4ff;
      padding:7px 8px;border-radius:8px;cursor:pointer;font:600 11px/1 system-ui,sans-serif}
    .zz-lm-act:hover{background:rgba(120,190,255,.18);border-color:#7cf}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.className = 'zz-lm';
  root.dataset.pos = position;

  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'zz-lm-pill';
  const drawer = document.createElement('div');
  drawer.className = 'zz-lm-drawer';

  function persist() {
    try { localStorage.setItem(storeKey, JSON.stringify([...doneSet])); } catch {}
    reportMissions(id, doneSet.size, missions.length);
  }

  function exportCsv() {
    let rows = null;
    if (typeof getCsvRows === 'function') rows = getCsvRows(telemetryLog);
    if (!rows || !rows.length) {
      if (telemetryLog.length) {
        const keys = Object.keys(telemetryLog[0]);
        rows = [keys, ...telemetryLog.map(r => keys.map(k => r[k]))];
      } else if (typeof getTelemetry === 'function') {
        const snap = getTelemetry() || {};
        const keys = Object.keys(snap);
        rows = [keys, keys.map(k => snap[k])];
      }
    }
    if (!rows || !rows.length) { showToast('No lab telemetry recorded yet', 'warn'); return; }
    const csv = rows.map(r => r.map(v => {
      const s = String(v ?? '');
      return /[,"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(',')).join('\n');
    downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `${id}-lab-data.csv`);
    showToast('Exported Lab CSV data!', 'ok');
  }

  function render() {
    const done = doneSet.size;
    const total = missions.length;
    pill.dataset.all = done >= total ? '1' : '0';
    pill.textContent = done >= total ? `🏆 LAB COMPLETE ${done}/${total}` : `🧪 LAB MISSIONS ${done}/${total}`;
    drawer.dataset.open = open ? '1' : '0';
    if (!open) return;

    drawer.innerHTML = '';
    const hdr = document.createElement('div');
    hdr.className = 'zz-lm-hdr';
    hdr.innerHTML = `<span>${title}</span><span>${done}/${total} PASSED</span>`;
    drawer.appendChild(hdr);

    for (const m of missions) {
      const passed = doneSet.has(m.id);
      const item = document.createElement('div');
      item.className = 'zz-lm-item';
      item.dataset.done = passed ? '1' : '0';
      const row = document.createElement('div');
      row.className = 'zz-lm-row';
      const t = document.createElement('div');
      t.className = 'zz-lm-t';
      t.textContent = `${passed ? '✓' : '○'} ${m.title}`;
      row.appendChild(t);
      if (m.hint && !passed) {
        const hb = document.createElement('button');
        hb.type = 'button'; hb.className = 'zz-lm-hbtn';
        hb.textContent = openHint === m.id ? 'Hide' : 'Hint';
        hb.onclick = e => { e.stopPropagation(); openHint = openHint === m.id ? null : m.id; render(); };
        row.appendChild(hb);
      }
      const g = document.createElement('div');
      g.className = 'zz-lm-g';
      g.textContent = m.goal;
      item.append(row, g);
      if (openHint === m.id && m.hint && !passed) {
        const h = document.createElement('div');
        h.className = 'zz-lm-h';
        h.textContent = '💡 ' + m.hint;
        item.appendChild(h);
      }
      drawer.appendChild(item);
    }

    const foot = document.createElement('div');
    foot.className = 'zz-lm-foot';
    const bCsv = document.createElement('button');
    bCsv.type = 'button'; bCsv.className = 'zz-lm-act';
    bCsv.textContent = '📊 Export CSV';
    bCsv.onclick = exportCsv;

    const bPng = document.createElement('button');
    bPng.type = 'button'; bPng.className = 'zz-lm-act';
    bPng.textContent = '📸 Lab Snapshot';
    bPng.onclick = () => { open = false; render(); setTimeout(() => capturePng({ id: `${id}-lab` }), 60); };
    foot.append(bCsv, bPng);
    drawer.appendChild(foot);
  }

  pill.onclick = e => { e.stopPropagation(); open = !open; render(); };
  window.addEventListener('pointerdown', e => {
    if (open && !root.contains(e.target)) { open = false; render(); }
  });

  root.append(pill, drawer);
  document.body.appendChild(root);
  render();

  const timer = setInterval(() => {
    if (typeof getTelemetry !== 'function') return;
    let snap = null;
    try { snap = getTelemetry(); } catch { return; }
    if (!snap) return;
    if (telemetryLog.length === 0 || performance.now() - (telemetryLog._last || 0) > 1000) {
      telemetryLog._last = performance.now();
      telemetryLog.push({ t_sec: +(performance.now() / 1000).toFixed(1), ...snap });
      if (telemetryLog.length > 180) telemetryLog.shift();
    }
    let changed = false;
    for (const m of missions) {
      if (doneSet.has(m.id)) continue;
      let ok = false;
      try { ok = !!m.check(snap); } catch {}
      if (ok) {
        doneSet.add(m.id);
        changed = true;
        showToast(`🧪 Mission Complete: ${m.title}!`, 'gold');
      }
    }
    if (changed) {
      persist();
      render();
    }
  }, 300);

  return {
    complete(mid) {
      if (!doneSet.has(mid)) { doneSet.add(mid); persist(); render(); }
    },
    refresh: render,
    dispose() { clearInterval(timer); root.remove(); }
  };
}
