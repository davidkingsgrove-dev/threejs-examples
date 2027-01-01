// Lightweight Explorer Passport & Cross-Gallery Bridge (zero dependencies).
// Stores visited status, favorites, best scores, medals, daily completions, lab missions & saved creations
// in localStorage under 'zz_passport_v1' so index.html can render badges across the entire gallery.
// When hosted inside 00.App (/creator-format-runtime), transparently forwards scores & medals to globalThis.ZeroZero.
import { getZeroZero, zzSubmitScore, zzUnlockAchievement } from './zerozero-adapter.js';

export const PASSPORT_KEY = 'zz_passport_v1';
export const PASSPORT_CHANNEL = 'zerozero.passport.v1';

const MEDAL_RANK = { none: 0, bronze: 1, silver: 2, gold: 3, platinum: 4 };
const isDemo = () => {
  try { return new URLSearchParams(location.search).has('demo'); } catch { return false; }
};

export function inferExperienceId() {
  try {
    const m = location.pathname.match(/\/x\/([^/]+)\/?/);
    if (m) return decodeURIComponent(m[1]);
  } catch {}
  return 'unknown';
}

export function getPassport() {
  try {
    const raw = localStorage.getItem(PASSPORT_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        p.visited = p.visited && typeof p.visited === 'object' ? p.visited : {};
        p.favorites = Array.isArray(p.favorites) ? p.favorites : [];
        return p;
      }
    }
  } catch {}
  return { visited: {}, favorites: [] };
}

export function savePassport(p) {
  try { localStorage.setItem(PASSPORT_KEY, JSON.stringify(p)); } catch {}
}

function notifyParent(id, entry) {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ channel: PASSPORT_CHANNEL, type: 'update', id, entry }, '*');
    }
  } catch {}
}

function ensureEntry(p, id) {
  if (!p.visited[id]) {
    p.visited[id] = { visits: 0, lastAt: 0 };
  }
  return p.visited[id];
}

export function recordVisit(id = inferExperienceId()) {
  if (!id || id === 'unknown' || isDemo()) return null;
  const p = getPassport();
  const e = ensureEntry(p, id);
  e.visits = (e.visits || 0) + 1;
  e.lastAt = Date.now();
  savePassport(p);
  notifyParent(id, e);
  return e;
}

export function reportScore(id = inferExperienceId(), opts = {}) {
  if (!id || id === 'unknown' || isDemo()) return null;
  const { score, label, medal, lowerIsBetter = false, dailyDate, board, replay, sessionDurationMs } = opts;
  if (getZeroZero() && typeof score === 'number' && Number.isFinite(score) && score > 0) {
    const targetBoard = board || (dailyDate ? 'daily' : 'high-score');
    void zzSubmitScore({
      board: targetBoard,
      score,
      metadata: { label: label || String(score), medal: medal || null, dailyDate: dailyDate || null },
      replay: replay || null,
      sessionDurationMs: sessionDurationMs ?? null
    });
    if (medal === 'gold' || medal === 'platinum') {
      void zzUnlockAchievement('gold-medal');
    }
  }
  const p = getPassport();
  const e = ensureEntry(p, id);
  e.lastAt = Date.now();
  if (typeof score === 'number' && Number.isFinite(score)) {
    const prev = e.bestScore;
    const better = prev === undefined || (lowerIsBetter ? score < prev : score > prev);
    if (better) {
      e.bestScore = score;
      if (label) e.bestLabel = label;
    } else if (!e.bestLabel && label) {
      e.bestLabel = label;
    }
  } else if (label && !e.bestLabel) {
    e.bestLabel = label;
  }
  if (medal && (MEDAL_RANK[medal] || 0) > (MEDAL_RANK[e.medal] || 0)) {
    e.medal = medal;
  }
  if (dailyDate) {
    e.dailyDone = Array.isArray(e.dailyDone) ? e.dailyDone : [];
    if (!e.dailyDone.includes(dailyDate)) e.dailyDone.push(dailyDate);
    if (e.dailyDone.length > 60) e.dailyDone = e.dailyDone.slice(-60);
  }
  savePassport(p);
  notifyParent(id, e);
  return e;
}

export function reportMissions(id = inferExperienceId(), done = 0, total = 0) {
  if (!id || id === 'unknown' || isDemo()) return null;
  const p = getPassport();
  const e = ensureEntry(p, id);
  e.lastAt = Date.now();
  e.missionsDone = Math.max(e.missionsDone || 0, done);
  e.missionsTotal = Math.max(e.missionsTotal || 0, total);
  if (total > 0) {
    const ratio = e.missionsDone / total;
    const m = ratio >= 1 ? 'gold' : ratio >= 0.66 ? 'silver' : ratio >= 0.33 ? 'bronze' : null;
    if (m && (MEDAL_RANK[m] || 0) > (MEDAL_RANK[e.medal] || 0)) e.medal = m;
  }
  savePassport(p);
  notifyParent(id, e);
  return e;
}

export function reportSaves(id = inferExperienceId(), count = 0) {
  if (!id || id === 'unknown' || isDemo()) return null;
  const p = getPassport();
  const e = ensureEntry(p, id);
  e.savesCount = count;
  e.lastAt = Date.now();
  savePassport(p);
  notifyParent(id, e);
  return e;
}

export function toggleFavorite(id) {
  const p = getPassport();
  const idx = p.favorites.indexOf(id);
  const fav = idx < 0;
  if (fav) p.favorites.push(id);
  else p.favorites.splice(idx, 1);
  savePassport(p);
  return fav;
}

let toastTimer = 0;
let toastEl = null;

export function showToast(msg, tone = 'info') {
  if (isDemo() || typeof document === 'undefined') return;
  if (!toastEl) {
    const style = document.createElement('style');
    style.textContent = `
      .zz-toast{position:fixed;left:50%;top:max(18px,env(safe-area-inset-top,18px));transform:translateX(-50%) translateY(-10px);
        z-index:9999;padding:8px 16px;border-radius:999px;font:600 12px/1.25 system-ui,Segoe UI,sans-serif;
        color:#f2f6ff;background:rgba(12,16,28,.9);border:1px solid rgba(140,200,255,.4);
        backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(0,0,0,.5);
        opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
      .zz-toast[data-show="1"]{opacity:1;transform:translateX(-50%) translateY(0)}
      .zz-toast[data-tone="ok"]{border-color:rgba(82,245,182,.65);color:#d8fff0}
      .zz-toast[data-tone="gold"]{border-color:rgba(255,210,95,.75);color:#fff2c8}
      .zz-toast[data-tone="warn"]{border-color:rgba(255,130,130,.65);color:#ffd2d2}
    `;
    document.head.appendChild(style);
    toastEl = document.createElement('div');
    toastEl.className = 'zz-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.dataset.tone = tone;
  toastEl.dataset.show = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { if (toastEl) toastEl.dataset.show = '0'; }, 2700);
}

// Auto-record visit for any experience that imports gallery-bridge
if (typeof window !== 'undefined' && !isDemo()) {
  const autoId = inferExperienceId();
  if (autoId !== 'unknown') recordVisit(autoId);
}
