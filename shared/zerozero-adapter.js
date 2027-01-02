// 00.App Experience Platform SDK Adapter for ThreeJSExamples (zero dependencies).
// Runs seamlessly both hosted inside 00.App (/creator-format-runtime via globalThis.ZeroZero)
// and standalone on GitHub Pages / local dev (automatic localStorage fallback).

export function getZeroZero() {
  return (typeof globalThis !== 'undefined' && globalThis.ZeroZero && globalThis.ZeroZero.isHosted)
    ? globalThis.ZeroZero
    : null;
}

export function isZeroZeroHosted() {
  return Boolean(getZeroZero());
}

export function domEl(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'disabled') node.disabled = Boolean(v);
    else if (k === 'style' && typeof v === 'string') node.style.cssText = v;
    else node.setAttribute(k, String(v));
  }
  for (const child of children) {
    if (child === undefined || child === null) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

export async function zzStorageGet(key, localKey = key) {
  const oo = getZeroZero();
  if (oo) {
    try {
      const res = await oo.storage.get(key);
      if (res && res.exists) return res.value;
    } catch {}
    return null;
  }
  try {
    const raw = localStorage.getItem(localKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function zzStorageSet(key, value, localKey = key) {
  const oo = getZeroZero();
  if (oo) {
    try {
      await oo.storage.set(key, value);
      return true;
    } catch {
      return false;
    }
  }
  try {
    localStorage.setItem(localKey, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

let cachedDailySeed = null;
export async function zzGetDailySeed() {
  const oo = getZeroZero();
  if (!oo) return null;
  if (cachedDailySeed) return cachedDailySeed;
  try {
    cachedDailySeed = await oo.challenges.getDailySeed();
    return cachedDailySeed;
  } catch {
    return null;
  }
}

let cachedLaunchInvite = undefined;
export async function zzGetLaunchInvite() {
  const oo = getZeroZero();
  if (!oo) return null;
  if (cachedLaunchInvite !== undefined) return cachedLaunchInvite;
  try {
    cachedLaunchInvite = (await oo.invites.getLaunchInvite()) || null;
    return cachedLaunchInvite;
  } catch {
    cachedLaunchInvite = null;
    return null;
  }
}

export async function zzSubmitScore({ board = 'high-score', score, metadata = null, replay = null, sessionDurationMs = null }) {
  const oo = getZeroZero();
  if (!oo || !Number.isFinite(score)) return null;
  try {
    // Keep replay comfortably under the 12,000-byte server cap.
    let safeReplay = replay;
    if (safeReplay) {
      const json = JSON.stringify(safeReplay);
      if (json.length > 11000) safeReplay = null;
    }
    return await oo.leaderboards.submit({
      board,
      score: Math.round(score),
      metadata,
      replay: safeReplay,
      sessionDurationMs: Number.isFinite(sessionDurationMs) ? Math.max(1000, Math.round(sessionDurationMs)) : null
    });
  } catch {
    return null;
  }
}

export async function zzUnlockAchievement(achievementId) {
  const oo = getZeroZero();
  if (!oo || !achievementId) return null;
  try {
    return await oo.achievements.unlock(achievementId);
  } catch {
    return null;
  }
}

export async function zzSaveCreation({ title, payload, visibility = 'public' }) {
  const oo = getZeroZero();
  if (!oo) return null;
  try {
    return await oo.creations.save({ title, payload, visibility });
  } catch {
    return null;
  }
}

export async function zzLoadCreation(creationId) {
  const oo = getZeroZero();
  if (!oo || !creationId) return null;
  try {
    return await oo.creations.load(creationId);
  } catch {
    return null;
  }
}
