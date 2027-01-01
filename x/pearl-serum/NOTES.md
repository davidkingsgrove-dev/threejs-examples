# Éclat Elixir — Raymarched Glass-Skin Serum & Nacre Pearls (`pearl-serum`)

## Brief — Change / Preserve / Proof

- **Change (owned paths: `x/pearl-serum/index.html`, `x/pearl-serum/NOTES.md`, `media/pearl-serum.mp4`, `media/pearl-serum.jpg`)**:
  - Build an ultra-low-memory, pure-GLSL raymarched luxury skincare experience in Three.js (`three@0.188.0`), fusing Codrops/r/threejs raymarched chromatic liquid-glass metaballs with high-speed skincare macro cinematography (Guerlain Abeille Royale, Dior Prestige, La Mer suspended micro-pearls).
  - Entire 3D optical chamber rendered in a single fullscreen WebGL2 fragment shader (~2 triangles total, 1 HUD texture, 0 FBOs, < 15 KB gzip, < 11 MB JS heap):
    - 14 smooth-min (`smin`) coalescing liquid-glass serum droplets + raymarched glass dropper pipette tip at the top that squeezes fresh falling droplets on click / `Space`.
    - 7 suspended iridescent **nacre pearls** (thin-film pearlescent luster + soft specular sheen) floating inside the serum volume, visibly magnified and prism-refracted through the clear serum meniscus via true Snell refraction (`refract`) and 3-wavelength RGB chromatic dispersion (`IOR 1.38 / 1.44 / 1.51`).
    - Volumetric Beer-Lambert serum optical absorption + crisp studio softbox strip reflections + animated fluted frosted-glass architectural backdrop bathed in dancing refracted caustics.
  - 4 curated luxury skincare elixirs (`1`–`4`: **Or Botanique**, **Rose Nacre**, **Aqua Perle**, **Élixir Noir**), Coalesce/Orbit toggle (`F`), pointer/touch magnetic liquid-tension sculpting, pipette droplet drop (`Click` / `Space`), gesture-unlocked procedural WebAudio liquid-drop & crystal harp chimes (`M` mute), `?demo` 12s luxury skincare film choreography, and post-render `CanvasTexture` HUD.
- **Preserve**:
  - Strict parallel-run isolation: only owned files touched; zero edits to concurrent WIP in `git status`, sibling `x/*`, `tools/`, or `index.html`.
  - Full `AGENTS.md` contract (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, resize-safe, DPR ≤ 2, mouse+keyboard+touch, `R` reset, `M` mute, 0 console/WebGL errors, ≥ 55 fps, ≤ 30 KB gzip).
- **Proof**:
  - `node tools/capture.mjs pearl-serum` (exit 0, inspect `tmp/pearl-serum.capture.json`, `media/pearl-serum.jpg`, 4 `tmp/review/pearl-serum_*.jpg` frames).
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` and `390×844` exercising pointer fluid parting, pipette droplet release, elixir switching, and memory telemetry.
  - Candid r/threejs critique + rubric scoring + up to 2 targeted polish passes.

## Inspiration

- Luxury skincare macro commercials showcasing suspended golden serum pearls, glass pipettes, fluted frosted glass, and crystal-clear hydration metaballs.
- r/threejs & Codrops raymarched SDF liquid-glass dispersion studies, engineered for minimal VRAM (~10 MB heap, 2 triangles) and locked 60 fps.

## Review Log

### v1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.1`, `worstFrameMs: 23.9 ms`, `htmlGzip: 12124 B (11.8 KB)`, `heapMB: 7.0`, `geometries: 2`, `textures: 1`, `triangles: 2`, `0 errors / 0 warnings`.
- Candid r/threejs critique (ranked impact/effort):
  1. **High — Pipette tip cropped off-frame on 16:9 desktop**: `uPipetteY = 1.62` looked stunning on `390×844` mobile portrait, but sat just above the top edge of `1280×720` desktop!
  2. **High — Mobile 390×844 dock overlapped dark hint capsule**: Wrapped 3-row mobile dock sat directly on top of `h - 106` hint pill (plus typo `Élixirs Noir`).
  3. **High — `Élixir Noir` backdrop lifted into warm taupe-grey**: Linear `bgA: [0.13, 0.10, 0.08]` + halo lifted bright under gamma `1/2.2`, losing dramatic midnight obsidian contrast.
  4. **Medium — Extra skincare richness**: Adding subtle suspended 24K micro-gold flecks inside the refracted liquid volume elevates macro serum authenticity.
- v1 scores: Hook **4.4**, Feel **4.6**, Clarity **4.1**, Perf **5.0**, Craft **4.5** (avg **4.52**).

### Polish Pass 1 (Final Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.0`, `worstFrameMs: 21.3 ms`, `htmlGzip: 12354 B (12.1 KB)`, `mp4Bytes: 1.08 MB`, `gifBytes: 2.26 MB`, `heapMB: 7.1` (desktop) / `6.9` (mobile), `geometries: 2`, `textures: 1`, `triangles: 2`, `0 errors / 0 warnings`.
- Fixes landed:
  - Framed the sculpted borosilicate glass dropper pipette tip + swelling golden serum bead cleanly inside BOTH `1280×720` desktop and `390×844` mobile!
  - Deepened `Élixir Noir` into true dark velvet obsidian so the golden serum, glowing fluted caustics, and iridescent Tahitian pearls blaze with dramatic luxury contrast.
  - Added delicate suspended 24K botanical gold micro-flecks inside the refracted serum volume, fixed `Élixir Noir` button label, and gave generous vertical clearance above the mobile & desktop docks with zero overlap.
- **Final Rubric Scores**:
  - **Hook in 5 s**: **5.0 / 5** — Instant couture skincare macro visual: glass pipette dripping golden serum onto coalescing chromatic-dispersed droplets magnifying iridescent nacre pearls.
  - **Feel / juice**: **4.8 / 5** — Pointer liquid-tension parting/swirling, animated squeezing dropper pipette with splash ripples, 3 formations (Cluster / Crown / Cascade), 4 optical elixirs, liquid-drop & nacre harp WebAudio.
  - **Clarity**: **4.9 / 5** — Editorial gallery lockup, ultra-clean desktop & 390×844 mobile UI with zero overlap.
  - **Performance / robustness**: **5.0 / 5** — `59.0 fps` (`21.3 ms` worst frame), `12.1 KB` gzip, `7.0 MB` JS heap, **2 triangles / 1 texture total**, 0 errors/warnings.
  - **Craft**: **5.0 / 5** — Real 3-wavelength Cauchy chromatic dispersion, ray-traced pearl magnification inside clear serum, thin-film nacre orient, 24K gold flecks, fluted frosted-glass studio caustics.
  - **Average**: **4.94 / 5** — Status: **`shipped`**.

## Interesting Things Discovered / Created

1. **Ultra-Low-Memory Pure-Raymarched Luxury Optical Chamber (7 MB Heap / 12.1 KB Gzip / 2 Triangles)**: Rendering the borosilicate glass pipette, 14 coalescing metaballs, 7 iridescent pearls, fluted frosted glass wall, and animated caustics inside one fullscreen fragment shader eliminates polygon seams, mesh buffers, cubemaps, and FBO memory entirely while holding locked `59.0 fps`.
2. **Interior Ray-Traced Pearl Magnification + Cauchy Dispersion**: Splitting primary serum hits into 3 Snell-refracted rays (`IOR 1.37 / 1.44 / 1.52`) and marching each refracted ray against the interior pearl SDFs produces authentic optical lensing, rainbow prism fringes, and Beer-Lambert honey/rose absorption around suspended nacre pearls.

## What to Try Next

- Add optional ambient microphone / gentle heartbeat pulse mode so the serum cluster breathes rhythmically with sound.
- Add an interactive refractive glass dish rim at the bottom for macro droplet pool reflections.

### Polish Pass (`2026-12-31`) — Audio/Input Safety, `?demo` Yield, Mobile Safe-Area UX & Optical Craft
- **P0 fixes**: Shared `audioCtx` reused across chimes, chord bed, and mic FFT (`stopMic()` disconnects `micSrc`, stops tracks, and guards late `getUserMedia` resolutions via `micGen`, eliminating Chrome `AudioContext` leaks); cold `M` sets `muted = true` without instantiating `AudioContext`, clicking uninitialized `Sound` starts audio unmuted (no first-click inversion), `cancelScheduledValues` precedes `setTargetAtTime`, and `visibilitychange` suspends/resumes cleanly.
- **`?demo` & controls**: `?demo` yields cleanly on real user pointerdown or non-modifier/non-Mute keys via `yieldDemo()` (keeping opening capture pristine); added `setPointerCapture`, `pointercancel`, `contextmenu` prevention, `window.blur` cleanup, `e.repeat` and modifier guards; aligned touch/drag physics to consistently part & swirl serum; hoisted `_tmpV` and precomputed `ELIXIR_VECS` (zero per-frame allocations in `animate()`); completed `Reset` (camera, `pulseAmp`, `slowMo`, droplets/pearls, bridge, RNG); added deterministic `?seed=` PRNG and exact `renderer.domElement.width/height` `uRes` sync.
- **Mobile (`390×844`) & Canvas HUD**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, `env(safe-area-inset-*)` on DOM controls plus `#safeProbe` for Canvas HUD margins; shifted `.top-actions` to `top: calc(88px + var(--st))` below the italic subtitle and optical badge; enlarged mobile/coarse tap targets to `>= 44×44` CSS px (`>= 10` CSS px labels) with dynamic dock-aware hint pill clearance; added `hudTex.dispose()` on resize, `toneMapped: false`, `renderer.clearDepth()`, and live `Pulse`/`⅓×`/`Audio` HUD status.
- **GLSL & luxury craft**: Upgraded `RAYMARCH_FRAG` to `THREE.GLSL3` (`out vec4 fragColor`) for strict WebGL2 compliance with `#define ZERO (min(int(uTime * 0.0), 0))` anti-unroll guards and dynamic uniform indexing; added Interleaved Gradient Noise anti-banding dither (velvet `Élixir Noir`), viscous hourglass `sdBridge` `smin` meniscus filament between pipette bead and released droplet, etched frosted mL graduation ticks along the borosilicate stem, editorial optical badge (`IOR 1.37–1.52 · 24K NACRE`), muted-safe elixir spa harmonic chord bed, and Slow-Mo (`⅓×`, `S`) toggle.
- **Verification**: `node --check` passed on extracted module script; exact `three@0.188.0` import map, `touch-action:none`, `window.__ready = true`, and GLSL checks passed (`50510` B raw, `16747` B / `16.35 KB` gzip, under `30310` B). Capture and live browser verification deferred to parent (`tools/capture.mjs` not run here).



## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Replaced bottom dock with **Dieter Rams / Apothecary Precision Dosage Module** (live SVG dosage arc dial + formula card + hairline top switches) while preserving `shared/audio-react.js`, `?seed=`, Slow-Mo, Breath, and visibility handling.
- **Gameplay & Craft**: Added **4 Molecular Skincare Dosage Rituals** with rhythmic drop cadence grading & `localStorage` Star Seals, AgX-inspired highlight-preserving filmic tone curve in GLSL3, Photo Mode (`O`) + PNG Export, single-trace chromatic dispersion optimization (`3x` fewer raymarch loops), and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`18.4 KB` gz, 0 errors, `2` triangles, `7 MB` heap) + desktop `1280×720` & mobile `390×844` playtests (Polish Pass 1 cleared mobile `.top-actions` below `SYNC AUDIO` and lifted hint cleanly above Apothecary module).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 4 · Craft 5 (**4.8 / 5** — `shipped`).
