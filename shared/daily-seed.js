// Deterministic Daily Seeded Runs, Personal Best Ghost Recorder & Run Mutators (zero dependencies).
import { inferExperienceId, reportScore, showToast } from './gallery-bridge.js';
import { getZeroZero, zzGetDailySeed, zzStorageSet } from './zerozero-adapter.js';

export function getTodayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function getYesterdayKey(date = new Date()) {
  const d = new Date(date.getTime() - 86400000);
  return d.toISOString().slice(0, 10);
}

export function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDailySeed(id = inferExperienceId(), dateKey = getTodayKey()) {
  return hashString(`${id}::${dateKey}`);
}

export function isDailyUrl() {
  try {
    const q = new URLSearchParams(location.search);
    return q.get('mode') === 'daily' || q.has('daily');
  } catch { return false; }
}

export function getDailyStats(id = inferExperienceId()) {
  const key = `zz_daily_${id}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && typeof d === 'object') return d;
    }
  } catch {}
  return { streak: 0, lastDate: '', bestByDate: {} };
}

export function recordDailyRun(id = inferExperienceId(), opts = {}) {
  const { score = 0, label = String(score), medal = null, lowerIsBetter = false, replay = null, sessionDurationMs = null } = opts;
  const today = getTodayKey();
  const yest = getYesterdayKey();
  const st = getDailyStats(id);
  if (st.lastDate !== today) {
    st.streak = st.lastDate === yest ? (st.streak || 0) + 1 : 1;
    st.lastDate = today;
  }
  const prev = st.bestByDate[today];
  const isPB = !prev || (lowerIsBetter ? score < prev.score : score > prev.score);
  if (isPB) st.bestByDate[today] = { score, label, medal };
  // Keep last 30 days
  const keys = Object.keys(st.bestByDate).sort();
  while (keys.length > 30) delete st.bestByDate[keys.shift()];
  try { localStorage.setItem(`zz_daily_${id}`, JSON.stringify(st)); } catch {}
  void zzStorageSet('daily-stats', st, `zz_daily_${id}`);
  reportScore(id, { score, label, medal, lowerIsBetter, dailyDate: today, board: 'daily', replay, sessionDurationMs });
  return { stats: st, isPB, today };
}

export function formatDailyShare({ title, dateKey = getTodayKey(), scoreLabel, medal, streak, detail = '', grid = '' }) {
  const badge = medal === 'platinum' ? '💎' : medal === 'gold' ? '🥇' : medal === 'silver' ? '🥈' : medal === 'bronze' ? '🥉' : '✨';
  const lines = [
    `${badge} ${title} · Daily ${dateKey}`,
    `Score: ${scoreLabel}${streak > 1 ? ` · 🔥 ${streak}d streak` : ''}`,
  ];
  if (detail) lines.push(detail);
  if (grid) lines.push(grid);
  lines.push(location.origin + location.pathname + '?daily=1');
  return lines.join('\n');
}

export async function copyDailyShare(opts) {
  const oo = getZeroZero();
  if (oo) {
    try {
      const res = await oo.invites.openPicker({
        mode: 'async_challenge',
        payload: {
          daily: true,
          dateKey: opts.dateKey || getTodayKey(),
          scoreLabel: opts.scoreLabel || '',
          targetScore: opts.score || 0,
          seed: opts.seed || null,
          mutators: opts.mutators || []
        },
        messageHint: `${opts.title || 'Challenge'}: beat ${opts.scoreLabel || 'my run'}!`
      });
      if (res?.sent) showToast('Challenge invite created!', 'gold');
      return Boolean(res?.sent);
    } catch (err) {
      showToast(err?.message || 'Invite cancelled', 'info');
      return false;
    }
  }
  const text = formatDailyShare(opts);
  try {
    await navigator.clipboard.writeText(text);
    showToast('Daily result card copied to clipboard!', 'gold');
    return true;
  } catch {
    showToast('Copied daily summary', 'gold');
    return false;
  }
}

/**
 * Compact 15 Hz Personal Best Ghost Recorder & Playback Sampler.
 * Stores quantized int16 tuples [tMs, x*100, y*100, z*100, rot*100] in localStorage.
 */
export function createGhostRecorder(id = inferExperienceId(), { sampleHz = 12, maxFrames = 1400, keySuffix = '' } = {}) {
  const storeKey = `zz_ghost_${id}${keySuffix ? '_' + keySuffix : ''}`;
  const dtMin = 1 / sampleHz;
  let recording = [];
  let lastT = -1;
  let saved = null;

  function load() {
    try {
      const raw = localStorage.getItem(storeKey);
      if (raw) saved = JSON.parse(raw);
    } catch { saved = null; }
    return saved;
  }
  load();

  return {
    reset() {
      recording = [];
      lastT = -1;
    },
    record(t, x, y, z, r = 0) {
      if (recording.length >= maxFrames * 5) return;
      if (lastT >= 0 && t - lastT < dtMin) return;
      lastT = t;
      recording.push(
        Math.round(t * 1000),
        Math.round(x * 100),
        Math.round(y * 100),
        Math.round(z * 100),
        Math.round(r * 100)
      );
    },
    finish(score, lowerIsBetter = false) {
      if (recording.length < 15) return false;
      const better = !saved || (lowerIsBetter ? score < saved.score : score > saved.score);
      if (!better) return false;
      saved = { score, data: recording };
      try { localStorage.setItem(storeKey, JSON.stringify(saved)); } catch {}
      return true;
    },
    exportCompact(maxSamples = 280) {
      const src = recording.length >= 15 ? recording : (saved?.data || []);
      if (src.length < 15) return null;
      const totalSamples = (src.length / 5) | 0;
      const stride = Math.max(1, Math.ceil(totalSamples / maxSamples));
      const out = [];
      for (let i = 0; i < totalSamples; i += stride) {
        const idx = i * 5;
        out.push(src[idx], src[idx + 1], src[idx + 2], src[idx + 3], src[idx + 4]);
      }
      return { v: 1, data: out };
    },
    loadExternal(replayObj, score = 0) {
      if (!replayObj || !Array.isArray(replayObj.data) || replayObj.data.length < 10) return false;
      saved = { score, data: replayObj.data };
      return true;
    },
    hasGhost() {
      return !!(saved && Array.isArray(saved.data) && saved.data.length >= 10);
    },
    bestScore() {
      return saved ? saved.score : null;
    },
    sample(t, out = { x: 0, y: 0, z: 0, r: 0, active: false }) {
      if (!saved || !saved.data || saved.data.length < 10) { out.active = false; return out; }
      const d = saved.data;
      const n = (d.length / 5) | 0;
      const tMs = t * 1000;
      if (tMs <= d[0]) {
        out.x = d[1] / 100; out.y = d[2] / 100; out.z = d[3] / 100; out.r = d[4] / 100; out.active = true; return out;
      }
      const lastIdx = (n - 1) * 5;
      if (tMs >= d[lastIdx]) {
        out.active = false; return out;
      }
      // Binary search
      let lo = 0, hi = n - 1;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (d[mid * 5] <= tMs) lo = mid; else hi = mid;
      }
      const i0 = lo * 5, i1 = hi * 5;
      const span = Math.max(1, d[i1] - d[i0]);
      const a = (tMs - d[i0]) / span;
      out.x = (d[i0 + 1] + (d[i1 + 1] - d[i0 + 1]) * a) / 100;
      out.y = (d[i0 + 2] + (d[i1 + 2] - d[i0 + 2]) * a) / 100;
      out.z = (d[i0 + 3] + (d[i1 + 3] - d[i0 + 3]) * a) / 100;
      out.r = (d[i0 + 4] + (d[i1 + 4] - d[i0 + 4]) * a) / 100;
      out.active = true;
      return out;
    }
  };
}

/**
 * Compact Daily Run + Mutators floating widget (completely hidden in ?demo).
 * Mutators: array of { id, label, mult, desc }
 */
export function mountReplayWidget({
  id = inferExperienceId(),
  title = id,
  mutators = [],
  dailyActive = isDailyUrl(),
  ghostAvailable = false,
  ghostEnabled = true,
  onToggleDaily,
  onMutatorsChange,
  onToggleGhost,
  getSharePayload,
  position = 'top-right'
} = {}) {
  const isDemo = new URLSearchParams(location.search).has('demo');
  if (isDemo || typeof document === 'undefined') {
    return { setDaily() {}, setGhost() {}, getMultiplier: () => 1, activeMutators: () => new Set(), showShare() {} };
  }

  const activeMuts = new Set();
  let dailyOn = !!dailyActive;
  let ghostOn = !!ghostEnabled;
  let open = false;

  const style = document.createElement('style');
  style.textContent = `
    .zz-rp{position:fixed;z-index:45;font:600 11px/1.2 system-ui,Segoe UI,sans-serif;color:#eef3ff;user-select:none}
    .zz-rp[data-pos="top-right"]{top:max(14px,env(safe-area-inset-top,14px));right:max(14px,env(safe-area-inset-right,14px))}
    .zz-rp[data-pos="top-right-low"]{top:max(56px,calc(env(safe-area-inset-top,14px) + 42px));right:max(14px,env(safe-area-inset-right,14px))}
    .zz-rp[data-pos="bottom-left"]{bottom:max(14px,env(safe-area-inset-bottom,14px));left:max(14px,env(safe-area-inset-left,14px))}
    .zz-rp-row{display:flex;gap:6px;align-items:center}
    .zz-rp-btn{appearance:none;border:1px solid rgba(180,210,255,.32);background:rgba(10,13,22,.82);color:#eef3ff;
      padding:7px 11px;border-radius:999px;cursor:pointer;font:600 11px/1 ui-monospace,Consolas,sans-serif;letter-spacing:.04em;
      backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 6px 18px rgba(0,0,0,.45);display:inline-flex;align-items:center;gap:5px;transition:.15s}
    .zz-rp-btn:hover{border-color:rgba(130,210,255,.8);background:rgba(18,26,44,.92)}
    .zz-rp-btn[data-on="1"]{border-color:rgba(255,205,92,.85);background:rgba(58,42,10,.88);color:#ffefc2}
    .zz-rp-panel{position:absolute;top:calc(100% + 7px);right:0;width:236px;padding:10px;border-radius:12px;
      border:1px solid rgba(180,210,255,.26);background:rgba(10,13,22,.94);backdrop-filter:blur(16px);
      box-shadow:0 16px 38px rgba(0,0,0,.68);display:none;flex-direction:column;gap:7px}
    .zz-rp[data-pos="bottom-left"] .zz-rp-panel{top:auto;bottom:calc(100% + 7px);right:auto;left:0}
    .zz-rp-panel[data-open="1"]{display:flex}
    .zz-rp-hdr{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.09em;text-transform:uppercase;color:#9cb2d8}
    .zz-rp-opt{appearance:none;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#eef3ff;
      padding:7px 9px;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;text-align:left;font:600 11px/1.2 system-ui,sans-serif}
    .zz-rp-opt:hover{background:rgba(110,180,255,.14);border-color:rgba(124,204,255,.45)}
    .zz-rp-opt[data-on="1"]{background:rgba(255,198,80,.18);border-color:rgba(255,206,96,.72);color:#fff2cc}
    .zz-rp-opt small{opacity:.7;font:600 10px/1 ui-monospace,Consolas,sans-serif}
    .zz-rp-share{background:linear-gradient(135deg,rgba(44,108,150,.55),rgba(78,56,148,.55));border-color:rgba(130,210,255,.5)}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.className = 'zz-rp';
  root.dataset.pos = position;

  const row = document.createElement('div');
  row.className = 'zz-rp-row';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'zz-rp-btn';
  const panel = document.createElement('div');
  panel.className = 'zz-rp-panel';

  const calcMult = () => {
    let m = 1;
    for (const mut of mutators) if (activeMuts.has(mut.id)) m *= (mut.mult || 1);
    return +m.toFixed(2);
  };

  function render() {
    const st = getDailyStats(id);
    const mult = calcMult();
    trigger.dataset.on = dailyOn || activeMuts.size ? '1' : '0';
    trigger.textContent = dailyOn
      ? `📅 DAILY${mult > 1 ? ` · ${mult}×` : ''}${st.streak > 1 ? ` 🔥${st.streak}` : ''}`
      : `⚡ MODES${mult > 1 ? ` · ${mult}×` : ''}`;
    panel.dataset.open = open ? '1' : '0';
    panel.innerHTML = '';

    const hdr = document.createElement('div');
    hdr.className = 'zz-rp-hdr';
    hdr.innerHTML = `<span>Daily ${getTodayKey()}</span><span>${st.streak ? `🔥 ${st.streak}d` : 'SEEDED'}</span>`;
    panel.appendChild(hdr);

    const bDaily = document.createElement('button');
    bDaily.type = 'button';
    bDaily.className = 'zz-rp-opt';
    bDaily.dataset.on = dailyOn ? '1' : '0';
    bDaily.innerHTML = `<span>📅 Daily Seeded Run</span><small>${dailyOn ? 'ACTIVE' : 'OFF'}</small>`;
    bDaily.onclick = async e => {
      e.stopPropagation();
      dailyOn = !dailyOn;
      const serverDaily = dailyOn ? await zzGetDailySeed() : null;
      onToggleDaily?.(dailyOn, serverDaily?.seedInt ?? getDailySeed(id));
      render();
      showToast(dailyOn ? `Daily Run active (${serverDaily?.dateUtc || getTodayKey()})` : 'Standard mode restored', dailyOn ? 'gold' : 'info');
    };
    panel.appendChild(bDaily);

    if (ghostAvailable || onToggleGhost) {
      const bGhost = document.createElement('button');
      bGhost.type = 'button';
      bGhost.className = 'zz-rp-opt';
      bGhost.dataset.on = ghostOn ? '1' : '0';
      bGhost.innerHTML = `<span>👻 PB Ghost Replay</span><small>${ghostOn ? 'ON' : 'OFF'}</small>`;
      bGhost.onclick = e => {
        e.stopPropagation();
        ghostOn = !ghostOn;
        onToggleGhost?.(ghostOn);
        render();
      };
      panel.appendChild(bGhost);
    }

    if (mutators.length) {
      const mHdr = document.createElement('div');
      mHdr.className = 'zz-rp-hdr';
      mHdr.innerHTML = `<span>Run Mutators</span><span>${mult}× SCORE</span>`;
      panel.appendChild(mHdr);
      for (const m of mutators) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'zz-rp-opt';
        b.dataset.on = activeMuts.has(m.id) ? '1' : '0';
        b.title = m.desc || '';
        b.innerHTML = `<span>${m.label}</span><small>${m.mult ? m.mult + '×' : 'MOD'}</small>`;
        b.onclick = e => {
          e.stopPropagation();
          if (activeMuts.has(m.id)) activeMuts.delete(m.id);
          else activeMuts.add(m.id);
          onMutatorsChange?.(new Set(activeMuts), calcMult());
          render();
        };
        panel.appendChild(b);
      }
    }

    if (getSharePayload) {
      const bShare = document.createElement('button');
      bShare.type = 'button';
      bShare.className = 'zz-rp-opt zz-rp-share';
      bShare.innerHTML = getZeroZero()
        ? `<span>🎯 Challenge Friend</span><small>INVITE</small>`
        : `<span>📋 Copy Daily Result</span><small>SHARE</small>`;
      bShare.onclick = e => {
        e.stopPropagation();
        const payload = getSharePayload();
        if (payload) void copyDailyShare({ title, streak: st.streak, ...payload });
      };
      panel.appendChild(bShare);
    }
  }

  trigger.onclick = e => { e.stopPropagation(); open = !open; render(); };
  window.addEventListener('pointerdown', e => {
    if (open && !root.contains(e.target)) { open = false; render(); }
  });

  row.appendChild(trigger);
  root.append(row, panel);
  document.body.appendChild(root);
  render();

  return {
    setDaily(v) { dailyOn = !!v; render(); },
    setGhost(v) { ghostOn = !!v; render(); },
    getMultiplier: calcMult,
    activeMutators: () => new Set(activeMuts),
    refresh: render
  };
}
