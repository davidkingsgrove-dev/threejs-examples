// Zero-dependency Desktop / Tab / Mic / Host-Bridge Audio Reactivity helper for Three.js experiences.
// Protocol channel: 'zerozero.audio.react.v1' (12-float telemetry frame; never exposes raw PCM/streams).
// Supports:
//  1) Host mode (createAudioHost): captures system/tab audio ONCE in a parent shell and streams features to iframes.
//  2) Client mode (connectAudioReact): listens to host MessagePort when embedded, or offers a compact standalone pill.

export const AUDIO_BRIDGE_CHANNEL = 'zerozero.audio.react.v1';

// Float32Array[12] layout shared between host and iframe client:
// [0] active (0|1)   [1] energy     [2] sub       [3] bass
// [4] lowMid         [5] mid        [6] highMid   [7] treble
// [8] beat (0|1)     [9] pulse      [10] centroid [11] bpm
const FRAME_LEN = 12;

const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);

function emptyFrame() {
  return {
    active: false,
    source: 'none',
    energy: 0,
    sub: 0,
    bass: 0,
    lowMid: 0,
    mid: 0,
    highMid: 0,
    treble: 0,
    beat: false,
    pulse: 0,
    centroid: 0,
    bpm: 0
  };
}

/**
 * Adaptive musical frequency & beat analyzer over a Web Audio AnalyserNode.
 * Normalizes dynamically across quiet ambient and loud EDM tracks.
 */
export function createAudioAnalyzer(ctx, sourceNode) {
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  analyser.smoothingTimeConstant = 0.65;
  sourceNode.connect(analyser);
  // Chromium requires a downstream connection to destination (even muted at 0 gain)
  // so MediaStreamAudioSourceNode reliably pulls desktop/tab loopback audio frames.
  const silentSink = ctx.createGain();
  silentSink.gain.value = 0;
  analyser.connect(silentSink);
  silentSink.connect(ctx.destination);

  const bins = new Uint8Array(analyser.frequencyBinCount);
  const hzPerBin = (ctx.sampleRate || 48000) / analyser.fftSize;
  const binRange = (f0, f1) => [
    Math.max(1, Math.floor(f0 / hzPerBin)),
    Math.min(bins.length - 1, Math.max(2, Math.ceil(f1 / hzPerBin)))
  ];
  const ranges = {
    sub: binRange(20, 65),
    bass: binRange(65, 250),
    lowMid: binRange(250, 520),
    mid: binRange(520, 2000),
    highMid: binRange(2000, 5500),
    treble: binRange(5500, 14000)
  };

  // Rolling adaptive peaks + asymmetric envelopes (fast attack, smooth release)
  const peaks = { sub: 0.25, bass: 0.25, lowMid: 0.22, mid: 0.22, highMid: 0.18, treble: 0.16, energy: 0.22 };
  const smooth = { sub: 0, bass: 0, lowMid: 0, mid: 0, highMid: 0, treble: 0, energy: 0, centroid: 0.35 };
  let prevKick = 0, fluxAvg = 0.04, pulse = 0, lastBeatMs = 0, bpm = 0;
  const beatTimes = [];
  const packed = new Float32Array(FRAME_LEN);
  const out = emptyFrame();

  function avgBand([a, b]) {
    let s = 0;
    for (let i = a; i <= b; i++) s += bins[i];
    return s / ((b - a + 1) * 255);
  }

  function normBand(key, raw, atk, rel) {
    peaks[key] = Math.max(0.08, raw, peaks[key] * 0.994);
    const n = clamp01((raw - 0.012) / Math.max(0.07, peaks[key] * 0.95));
    const k = n > smooth[key] ? atk : rel;
    smooth[key] += (n - smooth[key]) * k;
    return smooth[key];
  }

  function sample(nowMs = performance.now(), dtSec = 1 / 60) {
    analyser.getByteFrequencyData(bins);

    const rSub = avgBand(ranges.sub);
    const rBass = avgBand(ranges.bass);
    const rLowMid = avgBand(ranges.lowMid);
    const rMid = avgBand(ranges.mid);
    const rHighMid = avgBand(ranges.highMid);
    const rTreble = avgBand(ranges.treble);
    const rEnergy = rSub * 0.22 + rBass * 0.28 + rLowMid * 0.14 + rMid * 0.18 + rHighMid * 0.10 + rTreble * 0.08;

    const sub = normBand('sub', rSub, 0.50, 0.10);
    const bass = normBand('bass', rBass, 0.48, 0.10);
    const lowMid = normBand('lowMid', rLowMid, 0.42, 0.11);
    const mid = normBand('mid', rMid, 0.40, 0.11);
    const highMid = normBand('highMid', rHighMid, 0.42, 0.12);
    const treble = normBand('treble', rTreble, 0.46, 0.14);
    const energy = normBand('energy', rEnergy, 0.36, 0.08);

    // Spectral centroid (brightness 0..1)
    let wSum = 0, vSum = 1e-5;
    const maxBin = Math.min(bins.length, Math.ceil(12000 / hzPerBin));
    for (let i = 1; i < maxBin; i++) {
      const v = bins[i] / 255;
      wSum += v * (i / maxBin);
      vSum += v;
    }
    smooth.centroid += (clamp01((wSum / vSum) * 2.2) - smooth.centroid) * 0.14;

    // Spectral-flux kick/beat onset detector with refractory window
    const kickEnergy = rSub * 0.55 + rBass * 0.45;
    const flux = Math.max(0, kickEnergy - prevKick);
    prevKick = kickEnergy;
    fluxAvg = fluxAvg * 0.94 + flux * 0.06;

    let beat = false;
    const threshold = Math.max(0.032, fluxAvg * 1.65);
    if (flux > threshold && kickEnergy > peaks.bass * 0.42 && nowMs - lastBeatMs > 210) {
      beat = true;
      pulse = Math.min(1, 0.72 + clamp01(flux / Math.max(0.06, threshold)) * 0.28);
      if (lastBeatMs > 0) {
        const dtBeat = nowMs - lastBeatMs;
        if (dtBeat >= 270 && dtBeat <= 1050) {
          beatTimes.push(dtBeat);
          if (beatTimes.length > 8) beatTimes.shift();
          if (beatTimes.length >= 3) {
            const sorted = [...beatTimes].sort((a, b) => a - b);
            const med = sorted[sorted.length >> 1];
            const est = Math.round(60000 / med);
            bpm = bpm ? Math.round(bpm * 0.7 + est * 0.3) : est;
          }
        }
      }
      lastBeatMs = nowMs;
    } else {
      pulse = Math.max(0, pulse * Math.exp(-dtSec * 6.5));
    }

    out.active = true;
    out.energy = energy;
    out.sub = sub;
    out.bass = bass;
    out.lowMid = lowMid;
    out.mid = mid;
    out.highMid = highMid;
    out.treble = treble;
    out.beat = beat;
    out.pulse = pulse;
    out.centroid = smooth.centroid;
    out.bpm = bpm;

    packed[0] = 1;
    packed[1] = energy;
    packed[2] = sub;
    packed[3] = bass;
    packed[4] = lowMid;
    packed[5] = mid;
    packed[6] = highMid;
    packed[7] = treble;
    packed[8] = beat ? 1 : 0;
    packed[9] = pulse;
    packed[10] = smooth.centroid;
    packed[11] = bpm;
    return { frame: out, packed };
  }

  return { analyser, sample, packed, frame: out };
}

/**
 * Built-in synthetic groove generator (122 BPM) so users can test audio reactivity
 * in one click without needing to open Spotify/YouTube first.
 */
function createTestGroove(ctx) {
  const bus = ctx.createGain();
  bus.gain.value = 0.65;
  bus.connect(ctx.destination);

  let step = 0;
  const bassNotes = [55, 55, 65.41, 73.42, 55, 55, 82.41, 65.41];
  const arpNotes = [220, 261.63, 329.63, 392, 440, 392, 329.63, 293.66];
  const stepMs = 60000 / 122 / 2; // 8th notes at 122 BPM

  const timer = setInterval(() => {
    if (ctx.state !== 'running') return;
    const t = ctx.currentTime;
    const s = step++ % 16;

    // 4-on-the-floor kick + syncopated ghost
    if (s % 2 === 0 || s === 15) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(s % 2 === 0 ? 138 : 110, t);
      o.frequency.exponentialRampToValueAtTime(38, t + 0.13);
      g.gain.setValueAtTime(s % 2 === 0 ? 0.9 : 0.42, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(bus);
      o.start(t); o.stop(t + 0.24);
    }

    // Sub/saw bass pulse on offbeats
    const bo = ctx.createOscillator(), bf = ctx.createBiquadFilter(), bg = ctx.createGain();
    bo.type = 'sawtooth';
    bo.frequency.setValueAtTime(bassNotes[(s >> 1) % bassNotes.length], t);
    bf.type = 'lowpass'; bf.frequency.setValueAtTime(s % 2 ? 420 : 210, t);
    bg.gain.setValueAtTime(s % 2 ? 0.28 : 0.12, t);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.20);
    bo.connect(bf).connect(bg).connect(bus);
    bo.start(t); bo.stop(t + 0.22);

    // Crisp hi-hat / snare shimmer for treble reactivity
    if (s % 2 === 1 || s === 4 || s === 12) {
      const len = Math.floor(ctx.sampleRate * (s === 4 || s === 12 ? 0.12 : 0.045));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
      const ns = ctx.createBufferSource(); ns.buffer = buf;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = s === 4 || s === 12 ? 1600 : 6500;
      const ng = ctx.createGain(); ng.gain.value = s === 4 || s === 12 ? 0.34 : 0.16;
      ns.connect(hp).connect(ng).connect(bus);
      ns.start(t);
    }

    // Shimmering synth arp for mids
    const ao = ctx.createOscillator(), ag = ctx.createGain();
    ao.type = 'triangle';
    ao.frequency.setValueAtTime(arpNotes[s % arpNotes.length] * (s >= 8 ? 1.5 : 1), t);
    ag.gain.setValueAtTime(0.11, t);
    ag.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    ao.connect(ag).connect(bus);
    ao.start(t); ao.stop(t + 0.2);
  }, stepMs);

  return {
    node: bus,
    stop() {
      clearInterval(timer);
      try { bus.disconnect(); } catch {}
    }
  };
}

/**
 * Host-side persistent audio controller (used by the gallery stage or 00.App parent shell).
 * Captures Desktop/Tab audio, Microphone, Local File, or Test Beat once and broadcasts
 * compact Float32Array telemetry over MessagePort to attached experience iframes.
 */
export function createAudioHost(options = {}) {
  let ctx = null;
  let stream = null;
  let keepAliveEl = null;
  let fileAudio = null;
  let fileUrl = null;
  let groove = null;
  let analyzer = null;
  let sourceKind = 'none';
  let label = '';
  let raf = 0;
  let lastNow = performance.now();
  const ports = new Set();
  const frameListeners = new Set();
  const stateListeners = new Set();
  const silentPacked = new Float32Array(FRAME_LEN);

  function notifyState(err = null) {
    const st = getState();
    if (err) st.error = err;
    for (const fn of stateListeners) fn(st);
    const meta = { channel: AUDIO_BRIDGE_CHANNEL, type: 'state', active: st.active, source: st.source, label: st.label };
    for (const p of ports) {
      try { p.postMessage(meta); } catch { ports.delete(p); }
    }
  }

  function broadcast(packed, frame) {
    for (const fn of frameListeners) fn(frame);
    if (!ports.size) return;
    const msg = { channel: AUDIO_BRIDGE_CHANNEL, type: 'frame', data: packed };
    for (const p of ports) {
      try { p.postMessage(msg); } catch { ports.delete(p); }
    }
  }

  function loop(now) {
    if (!analyzer) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    const { frame, packed } = analyzer.sample(now, dt);
    frame.source = sourceKind;
    broadcast(packed, frame);
  }

  async function stop(silent = false) {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (groove) { groove.stop(); groove = null; }
    if (keepAliveEl) { try { keepAliveEl.pause(); keepAliveEl.srcObject = null; } catch {} keepAliveEl = null; }
    if (fileAudio) { fileAudio.pause(); fileAudio.src = ''; fileAudio = null; }
    if (fileUrl) { URL.revokeObjectURL(fileUrl); fileUrl = null; }
    if (stream) {
      stream.getTracks().forEach(t => { try { t.stop(); } catch {} });
      stream = null;
    }
    if (ctx) { try { await ctx.close(); } catch {} ctx = null; }
    analyzer = null;
    sourceKind = 'none';
    label = '';
    if (!silent) {
      broadcast(silentPacked, emptyFrame());
      notifyState();
    }
  }

  async function startDesktop() {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      throw new Error('Desktop audio capture requires Chrome, Edge, or Brave on desktop (try Mic or Audio File instead).');
    }
    let captured;
    try {
      captured = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          suppressLocalAudioPlayback: false
        },
        systemAudio: 'include',
        selfBrowserSurface: 'exclude'
      });
    } catch (err) {
      const name = err?.name || '';
      const msg = String(err?.message || '');
      if (name === 'NotSupportedError' || /not supported/i.test(msg)) {
        throw new Error(`This embedded browser pane doesn't support Desktop/Tab screen capture. Open ${location.href} in Chrome or Edge to share YouTube/system audio — or use Mic (speakers), Audio File, or Test Beat here.`);
      }
      if (name === 'NotAllowedError') {
        throw new Error('Screen/audio share was cancelled or blocked. Click again and pick a Tab or Entire Screen with "Also share audio" checked.');
      }
      throw err;
    }
    // Keep video track disabled (not stopped) so Windows WASAPI desktop loopback stays alive
    // without wasting decode overhead; stop() terminates all tracks cleanly.
    captured.getVideoTracks().forEach(t => { t.enabled = false; });
    const audioTrack = captured.getAudioTracks()[0];
    if (!audioTrack) {
      captured.getTracks().forEach(t => t.stop());
      throw new Error('No audio track shared. Pick a Chrome Tab (e.g. YouTube) or Entire Screen and tick "Also share system audio".');
    }

    await stop(true);
    stream = captured;
    // Muted <audio> keepalive works around Chromium crbug.com/933677 where MediaStreamAudioSourceNode
    // outputs silent zeros unless the MediaStream is attached to a playing media element.
    keepAliveEl = new Audio();
    keepAliveEl.muted = true;
    keepAliveEl.srcObject = new MediaStream([audioTrack]);
    keepAliveEl.play().catch(() => {});

    ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') await ctx.resume();
    const src = ctx.createMediaStreamSource(new MediaStream([audioTrack]));
    analyzer = createAudioAnalyzer(ctx, src);
    sourceKind = 'desktop';
    label = audioTrack.label || 'Desktop Audio';
    audioTrack.addEventListener('ended', () => { void stop(); }, { once: true });
    lastNow = performance.now();
    notifyState();
    loop(lastNow);
    return getState();
  }

  async function startMic() {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Microphone access is unavailable in this browser context.');
    }
    const captured = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      video: false
    });
    await stop(true);
    stream = captured;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') await ctx.resume();
    const src = ctx.createMediaStreamSource(stream);
    analyzer = createAudioAnalyzer(ctx, src);
    sourceKind = 'mic';
    label = captured.getAudioTracks()[0]?.label || 'Microphone';
    captured.getAudioTracks()[0]?.addEventListener('ended', () => { void stop(); }, { once: true });
    lastNow = performance.now();
    notifyState();
    loop(lastNow);
    return getState();
  }

  async function startFile(file) {
    if (!file) return getState();
    await stop(true);
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') await ctx.resume();
    fileUrl = URL.createObjectURL(file);
    fileAudio = new Audio(fileUrl);
    fileAudio.loop = true;
    fileAudio.crossOrigin = 'anonymous';
    const src = ctx.createMediaElementSource(fileAudio);
    src.connect(ctx.destination);
    analyzer = createAudioAnalyzer(ctx, src);
    await fileAudio.play();
    sourceKind = 'file';
    label = file.name.replace(/\.[^.]+$/, '');
    lastNow = performance.now();
    notifyState();
    loop(lastNow);
    return getState();
  }

  async function startTestBeat() {
    await stop(true);
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') await ctx.resume();
    groove = createTestGroove(ctx);
    analyzer = createAudioAnalyzer(ctx, groove.node);
    sourceKind = 'synth';
    label = 'Test Beat';
    lastNow = performance.now();
    notifyState();
    loop(lastNow);
    return getState();
  }

  /** Attach an iframe so it receives real-time audio telemetry without re-prompting. */
  function attachIframe(iframe, targetOrigin = location.origin) {
    if (!iframe?.contentWindow) return () => {};
    const mc = new MessageChannel();
    const port = mc.port1;
    ports.add(port);
    port.start?.();
    const handshake = () => {
      try {
        iframe.contentWindow.postMessage(
          { channel: AUDIO_BRIDGE_CHANNEL, type: 'init', active: sourceKind !== 'none', source: sourceKind, label },
          targetOrigin === 'null' ? '*' : targetOrigin,
          [mc.port2]
        );
      } catch {}
    };
    handshake();
    return () => {
      ports.delete(port);
      try { port.close(); } catch {}
    };
  }

  // Also respond to iframes that send a 'hello' after loading
  function onWindowMessage(ev) {
    if (ev.data?.channel !== AUDIO_BRIDGE_CHANNEL || ev.data?.type !== 'hello' || !ev.source) return;
    if (ev.origin !== location.origin && ev.origin !== 'null') return;
    const mc = new MessageChannel();
    const port = mc.port1;
    ports.add(port);
    port.start?.();
    try {
      ev.source.postMessage(
        { channel: AUDIO_BRIDGE_CHANNEL, type: 'init', active: sourceKind !== 'none', source: sourceKind, label },
        ev.origin === 'null' ? '*' : ev.origin,
        [mc.port2]
      );
    } catch {
      ports.delete(port);
    }
  }
  window.addEventListener('message', onWindowMessage);

  function getState() {
    return {
      active: sourceKind !== 'none',
      source: sourceKind,
      label,
      canDesktop: !!navigator.mediaDevices?.getDisplayMedia,
      canMic: !!navigator.mediaDevices?.getUserMedia
    };
  }

  function dispose() {
    window.removeEventListener('message', onWindowMessage);
    for (const p of ports) { try { p.close(); } catch {} }
    ports.clear();
    void stop(true);
  }

  return {
    startDesktop,
    startMic,
    startFile,
    startTestBeat,
    stop,
    attachIframe,
    getState,
    onFrame: fn => { frameListeners.add(fn); return () => frameListeners.delete(fn); },
    onState: fn => { stateListeners.add(fn); return () => stateListeners.delete(fn); },
    dispose
  };
}

/**
 * Client-side helper dropped into any Three.js experience.
 * Automatically receives host telemetry when embedded in the persistent viewer / 00.App,
 * or mounts a sleek standalone "♫ Audio" pill when opened directly (hidden in ?demo).
 */
export function connectAudioReact(options = {}) {
  const isDemo = options.demo ?? new URLSearchParams(location.search).has('demo');
  const embedded = window.parent && window.parent !== window;
  const mountPill = options.pill !== false && !isDemo;

  const state = emptyFrame();
  let hostConnected = false;
  let localHost = null;
  let port = null;
  let pillEl = null;
  let prevActive = false;
  const beatListeners = new Set();
  const activeListeners = new Set();

  function emitActiveIfChanged() {
    if (state.active !== prevActive) {
      prevActive = state.active;
      for (const fn of activeListeners) {
        try { fn(state.active, state.source); } catch {}
      }
      if (typeof options.onActiveChange === 'function') {
        try { options.onActiveChange(state.active, state.source); } catch {}
      }
    }
  }

  function applyPacked(arr, srcLabel) {
    state.active = arr[0] > 0.5;
    state.energy = arr[1];
    state.sub = arr[2];
    state.bass = arr[3];
    state.lowMid = arr[4];
    state.mid = arr[5];
    state.highMid = arr[6];
    state.treble = arr[7];
    state.beat = arr[8] > 0.5;
    state.pulse = arr[9];
    state.centroid = arr[10];
    state.bpm = arr[11];
    if (srcLabel) state.source = srcLabel;
    emitActiveIfChanged();
    if (state.beat) {
      for (const fn of beatListeners) {
        try { fn(state); } catch {}
      }
    }
  }

  function bindPort(p, initialMeta) {
    if (port) { try { port.close(); } catch {} }
    port = p;
    hostConnected = true;
    if (pillEl) pillEl.style.display = 'none';
    if (initialMeta) {
      state.active = !!initialMeta.active;
      state.source = initialMeta.source || 'host';
      emitActiveIfChanged();
    }
    port.onmessage = ev => {
      const msg = ev.data;
      if (!msg || msg.channel !== AUDIO_BRIDGE_CHANNEL) return;
      if (msg.type === 'frame' && msg.data) {
        applyPacked(msg.data, state.source || 'host');
      } else if (msg.type === 'state') {
        state.active = !!msg.active;
        state.source = msg.source || 'none';
        if (!state.active) Object.assign(state, emptyFrame());
        emitActiveIfChanged();
      }
    };
    port.start?.();
  }

  function onParentMessage(ev) {
    if (ev.data?.channel !== AUDIO_BRIDGE_CHANNEL || ev.data?.type !== 'init' || !ev.ports?.[0]) return;
    bindPort(ev.ports[0], ev.data);
  }
  window.addEventListener('message', onParentMessage);

  // Ask parent host for a port if embedded
  if (embedded) {
    try {
      window.parent.postMessage({ channel: AUDIO_BRIDGE_CHANNEL, type: 'hello' }, '*');
    } catch {}
  }

  let meterBars = [], statusSpan = null, menuEl = null, errSpan = null, toggleBtn = null;

  // Standalone floating pill (only shown when NOT controlled by a parent host and NOT in ?demo)
  if (mountPill && !embedded) {
    localHost = createAudioHost();
    localHost.onFrame(f => {
      Object.assign(state, f);
      emitActiveIfChanged();
      if (f.beat) {
        for (const fn of beatListeners) { try { fn(state); } catch {} }
      }
      updatePillVisuals();
    });
    localHost.onState(st => {
      if (!st.active) {
        Object.assign(state, emptyFrame());
        emitActiveIfChanged();
      }
      updatePillVisuals(st);
    });
    mountStandalonePill();
  }

  function updatePillVisuals(st = localHost?.getState()) {
    if (!pillEl) return;
    const on = state.active;
    pillEl.dataset.active = on ? '1' : '0';
    if (statusSpan) {
      statusSpan.textContent = on
        ? (state.bpm ? `${state.bpm} BPM` : (st?.source === 'mic' ? 'MIC LIVE' : 'AUDIO LIVE'))
        : 'Sync Audio';
    }
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(menuEl?.dataset.open === '1'));
    if (meterBars.length) {
      const vals = [state.sub, state.bass, state.mid, state.treble];
      for (let i = 0; i < meterBars.length; i++) {
        meterBars[i].style.transform = `scaleY(${on ? (0.2 + vals[i] * 0.8).toFixed(2) : '0.2'})`;
      }
    }
  }

  function mountStandalonePill() {
    const pos = options.position || 'top-right';
    const hostStyle = document.createElement('style');
    hostStyle.textContent = `
      .zz-ar{position:fixed;z-index:40;font:600 11px/1 ui-monospace,Consolas,system-ui,sans-serif;color:#eef4ff;pointer-events:auto;user-select:none;touch-action:manipulation}
      .zz-ar[data-pos="top-right"]{top:max(14px,env(safe-area-inset-top,14px));right:max(14px,env(safe-area-inset-right,14px))}
      .zz-ar[data-pos="top-right-below"]{top:max(60px,calc(env(safe-area-inset-top,14px) + 46px));right:max(14px,env(safe-area-inset-right,14px))}
      @media(max-width:640px){.zz-ar[data-pos="top-right"]{top:max(54px,calc(env(safe-area-inset-top,14px) + 42px))}}
      .zz-ar-btn{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:6px 11px;border-radius:999px;border:1px solid rgba(170,210,255,.32);background:rgba(10,14,24,.78);color:#eef4ff;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);letter-spacing:.05em;text-transform:uppercase;box-shadow:0 6px 20px rgba(0,0,0,.45);transition:border-color .15s,background .15s;touch-action:manipulation}
      .zz-ar-btn:hover{border-color:rgba(124,220,255,.78);background:rgba(18,28,46,.9)}
      .zz-ar[data-active="1"] .zz-ar-btn{border-color:rgba(82,245,182,.85);background:rgba(12,38,34,.85);color:#d8fff0}
      .zz-ar-eq{display:inline-flex;align-items:flex-end;gap:2px;height:11px}
      .zz-ar-eq i{display:block;width:2px;height:11px;border-radius:1px;background:currentColor;transform-origin:bottom;transform:scaleY(.2);transition:transform 60ms linear}
      .zz-ar-menu{position:absolute;top:calc(100% + 6px);right:0;min-width:210px;padding:8px;border-radius:12px;border:1px solid rgba(170,210,255,.26);background:rgba(10,13,22,.94);backdrop-filter:blur(14px);box-shadow:0 14px 36px rgba(0,0,0,.65);display:none;flex-direction:column;gap:5px}
      .zz-ar-menu[data-open="1"]{display:flex}
      .zz-ar-item{appearance:none;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#eef4ff;font:600 11px/1.2 system-ui,sans-serif;padding:8px 10px;border-radius:8px;cursor:pointer;text-align:left;display:flex;justify-content:space-between;align-items:center}
      .zz-ar-item:hover{background:rgba(110,190,255,.18);border-color:rgba(124,220,255,.55)}
      .zz-ar-item small{opacity:.68;font-weight:500;font-size:10px}
      .zz-ar-stop{border-color:rgba(255,110,130,.38);color:#ffbec8}
      .zz-ar-err{font:500 10.5px/1.35 system-ui,sans-serif;color:#ffb4a2;padding:2px 4px;display:none}
    `;
    document.head.appendChild(hostStyle);

    pillEl = document.createElement('div');
    pillEl.className = 'zz-ar';
    pillEl.dataset.pos = pos;
    pillEl.dataset.active = '0';

    toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'zz-ar-btn';
    toggleBtn.title = 'React visuals to Desktop/Tab audio, Mic, or local audio file';
    const eq = document.createElement('span');
    eq.className = 'zz-ar-eq';
    meterBars = [0, 1, 2, 3].map(() => { const i = document.createElement('i'); eq.appendChild(i); return i; });
    statusSpan = document.createElement('span');
    statusSpan.textContent = 'Sync Audio';
    toggleBtn.append(eq, statusSpan);

    menuEl = document.createElement('div');
    menuEl.className = 'zz-ar-menu';
    menuEl.dataset.open = '0';

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'audio/*';
    fileInput.style.display = 'none';

    errSpan = document.createElement('div');
    errSpan.className = 'zz-ar-err';

    const mkItem = (label, hint, cls, fn) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'zz-ar-item' + (cls ? ' ' + cls : '');
      b.innerHTML = `<span>${label}</span><small>${hint}</small>`;
      b.addEventListener('click', async e => {
        e.stopPropagation();
        errSpan.style.display = 'none';
        try {
          await fn();
          menuEl.dataset.open = '0';
          updatePillVisuals();
        } catch (err) {
          errSpan.textContent = err?.message || 'Could not start audio capture.';
          errSpan.style.display = 'block';
        }
      });
      return b;
    };

    const btnDesk = mkItem('Desktop / Tab Audio', 'Spotify · YT', '', () => localHost.startDesktop());
    const btnMic = mkItem('Microphone', 'Room speakers', '', () => localHost.startMic());
    const btnFile = mkItem('Local Audio File', 'MP3 / WAV', '', () => fileInput.click());
    const btnBeat = mkItem('Test Beat (122 BPM)', 'Instant demo', '', () => localHost.startTestBeat());
    const btnStop = mkItem('Stop Audio Sync', 'Restore synth', 'zz-ar-stop', () => localHost.stop());

    fileInput.addEventListener('change', async () => {
      const f = fileInput.files?.[0];
      fileInput.value = '';
      if (!f) return;
      try {
        await localHost.startFile(f);
        menuEl.dataset.open = '0';
        updatePillVisuals();
      } catch (err) {
        errSpan.textContent = err?.message || 'Could not play file.';
        errSpan.style.display = 'block';
      }
    });

    if (!navigator.mediaDevices?.getDisplayMedia) btnDesk.style.display = 'none';
    menuEl.append(btnDesk, btnMic, btnFile, btnBeat, btnStop, errSpan, fileInput);
    pillEl.append(toggleBtn, menuEl);

    toggleBtn.addEventListener('click', e => {
      e.stopPropagation();
      menuEl.dataset.open = menuEl.dataset.open === '1' ? '0' : '1';
      btnStop.style.display = state.active ? 'flex' : 'none';
      updatePillVisuals();
    });
    window.addEventListener('pointerdown', e => {
      if (menuEl.dataset.open === '1' && !pillEl.contains(e.target)) {
        menuEl.dataset.open = '0';
        updatePillVisuals();
      }
    });
    document.body.appendChild(pillEl);
  }

  return {
    frame: () => state,
    isActive: () => state.active,
    isHostControlled: () => hostConnected,
    onBeat: fn => { beatListeners.add(fn); return () => beatListeners.delete(fn); },
    onActiveChange: fn => { activeListeners.add(fn); return () => activeListeners.delete(fn); },
    dispose() {
      window.removeEventListener('message', onParentMessage);
      if (port) { try { port.close(); } catch {} port = null; }
      if (localHost) { localHost.dispose(); localHost = null; }
      if (pillEl) { pillEl.remove(); pillEl = null; }
    }
  };
}
