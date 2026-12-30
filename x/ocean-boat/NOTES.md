# Gerstner Ocean + Boat (`ocean-boat`)

## Brief — Change / Preserve / Proof
- **Change**: Single-file, zero-asset procedural Three.js maritime simulation at `x/ocean-boat/index.html` (plus `x/ocean-boat/NOTES.md`). Features a 6-wave directional sum-of-Gerstner ocean with exact JS/GLSL parity, analytical vertex normals and Jacobian crest compression, Beer-Lambert depth absorption and backlit wave-crest subsurface scattering, distance-filtered GGX sun-glint sparkles, domain-warped cellular Voronoi whitecap & Kelvin V-wake foam, a multi-station lofted wooden/white-hull sailboat cutter with per-pixel yacht paint stripes and billowing shader sails, 4-point inverse-Gerstner buoyancy physics, bow-plunge spray plumes, 4 Sea State / Storm presets (Glassy Dawn, Trade Winds, Gale Swell, Perfect Storm with 3D forked lightning & rain), gesture-gated WebAudio ocean/wind/creak/splash/thunder audio, and a post-bloom CanvasTexture maritime HUD.
- **Preserve**: Left `experiences.json`, `docs/*`, `index.html`, `tools/*`, and all sibling `x/*` folders untouched. Satisfies every experience contract invariant (`three@0.188.0` CDN import map, `window.__ready`, `?demo` yielding gracefully on user input, keyboard + mouse + touch with 390×844 portrait layout, resize safety with `hudTex.dispose()`, `R` reset, `M` gesture-gated mute, `<= 30 KB` gzip, zero errors, `>= 55 fps`).
- **Proof**:
  - Final `node tools/capture.mjs ocean-boat`: exit `0`, `ok: true`, `errors: []`, `warnings: []`, `fps: 59.1`, `worstFrameMs: 31.2`, `w: 1280, h: 720`, `htmlGzip: 27715` (`27.1 KB`).
  - Final interactive play-test (`play_check_any.mjs ocean-boat`, no `?demo`): exit `0`, `ok: true`, `errors: []` across desktop `1280x720` and mobile `390x844`.
  - Visual inspection completed across `media/ocean-boat.jpg`, `tmp/review/ocean-boat_1..4.jpg`, and desktop/mobile play-test screenshots after every pass.

## Inspiration
- GPU Gems Ch. 1 directional sum-of-Gerstner wave synthesis paired with *Sea of Thieves* / *Black Flag* backlit aquamarine wave-crest translucency, lacy breaking whitecaps, and physical multi-point cutter sailing dynamics.

## Review Log

### v1 Capture & Play-Test (`59.3 fps`, `27.3 KB` gz, `0` errors)
- **Candid r/threejs critique**:
  1. Camera distance (`14.6–15.8m`) and tall mast (`10.35m`) cropped the top ~25% of the sails and masthead pennant on desktop and `?demo`.
  2. Kelvin wake and hull collar foam saturated to a smooth milky gaussian blur instead of frothy lacy bubbles.
  3. Adaptive DPR dropped prematurely to `0.85` (`1088×612`) during initial shader warmup, softening capture resolution.
  4. Bow spray particles read as individual floating circular dots rather than cohesive billowing sea-spray mist + fine droplet fans.
  5. Boat shadow side crushed too dark (no IBL `RoomEnvironment`), mahogany rub-rail slightly overhung the stern, and mobile 8-button single-row dock slightly clipped `Sound` at `390px`.
  6. Storm lightning decayed too fast (`3.4/s`) and spawned at random azimuths outside the forward camera frustum.
- **v1 Scores**: Hook 3.5, Feel/juice 4.0, Clarity 4.0, Perf/robustness 4.5, Craft 3.2 → **Avg 3.8**.

### Polish Pass 1 (`59.0 fps`, `26.6 KB` gz, `1280×720`, `0` errors)
- Re-proportioned cutter mast (`8.75m`) and camera framing (`18.8–21.4m`, portrait pad `1.44`) so the entire vessel from bowsprit to crimson masthead pennant breathes cleanly inside desktop, `?demo`, and mobile viewports.
- Added `RoomEnvironment` PMREM IBL, warmer varnished mahogany, brass grab rails, orange stern lifebuoy, solid transom cap, and clean continuous wrap-around rub-rail.
- Replaced smooth milky wake with cellular Voronoi `cellNet` lacy foam + aerated turquoise subsurface trail; upgraded bow spray into two-layer noise-broken mist plumes + tiny glittering droplets; stacked mobile dock into a clean 2-row `>= 42px` layout; positioned double-flash 3D forked lightning in forward storm view; fixed warmup window on adaptive DPR (`1280×720` native).
- **Remaining issues spotted in visual review**:
  1. Unfiltered high-frequency micro-normal octaves (`freq 4.4, 9.8`) caused sandy pixel-shimmer aliasing on mid/far swells (also inflating `mp4Bytes` to 8.6 MB).
  2. Storm lightning intensity (`flashL 6.8`, `bloom +0.38`, bright mist flash) over-bloomed and washed out Perfect Storm contrast.
  3. Large unwarped Voronoi wake cells looked slightly polygonal; vertex-color hull waterline had subtle diagonal triangle jaggedness at the stern transom.

### Polish Pass 2 — Final (`59.1 fps`, `27.1 KB` gz, `1280×720`, `0` errors)
- Implemented **distance-adaptive Nyquist octave attenuation** in `capH` + Toksvig-inspired distance-filtered GGX sparkle exponent, completely eliminating far-field normal aliasing (and cutting `mp4Bytes` cleanly from `8.61 MB` to `4.96 MB`).
- Domain-warped multi-scale Voronoi cellular foam with scrolling fBm for organic frothy wake ribbons and breaking whitecaps.
- Replaced hull vertex colors with **per-pixel `onBeforeCompile` marine paint bands** (copper-red antifouling, crisp navy boot-top, warm ivory topsides, gilded sheerline cove stripe) and higher-subdivision analytical sail normals (`26×24` main, `22×22` jib).
- Dialed storm lightning to razor-crisp thinner forked bolts (`0.52` trunk / `0.24` forks) with restrained ambient wash so Perfect Storm keeps moody dark-emerald/indigo contrast while the bolt cracks dramatically overhead.

## Final Rubric Scores (Shipped)
- **Hook in 5 s**: **5 / 5** — Instant golden-hour Trade Winds hero shot with luminous backlit emerald swells, full-silhouette sailboat, lacy Kelvin wake, and bow-plunge spray surging into Gale Swell and a forked-lightning Perfect Storm climax.
- **Feel / juice**: **5 / 5** — Exact 4-point inverse-Gerstner heave/pitch/roll/heel physics, bow-slam mist+droplet plumes, camera shake, wind gusts, forked 3D lightning + delayed thunder, and full procedural WebAudio maritime soundscape.
- **Clarity**: **5 / 5** — Post-bloom CanvasTexture maritime HUD with live compass dial, wind arrow, speed/swell/heel/heading telemetry, concise hint line, desktop dock, and clean 2-row mobile dock + 48px touch helm/sail controls.
- **Performance / robustness**: **5 / 5** — `59.1 fps` at `1280×720` (`worstFrameMs: 31.2`), zero console/page/request errors on capture, desktop, and mobile `390×844`; `27.1 KB` gzipped.
- **Craft**: **4 / 5** — High-contrast Beer-Lambert ocean optics, Nyquist-filtered ripples, domain-warped lacy foam, per-pixel yacht paint stripes, and animated batten-stitched sails; only minor ceiling is simple billboard rain streaks and planar cloud layer.
- **Average**: **4.8 / 5** — **Verdict: `shipped`**.

## Interesting Techniques Discovered / Created
1. **Snapped Non-Linear Infinite Ocean Lattice**: A single `208×208` plane whose inner `|u| <= 0.64` region has uniform `0.52m` cell spacing and smoothly stretches cubically out to `±520m` horizon. Snapping the mesh origin to `round(boatXZ / 0.52) * 0.52` locks every near-field vertex to a fixed world grid (zero vertex swimming) while covering the horizon in 1 draw call.
2. **Exact CPU/GPU 6-Wave Gerstner Parity via 3-Iteration Inverse Lookup**: Computing `W0[6]` and `W1[6]` once per frame in JS (with steepness capped per wave so `Σ s_i <= 0.79` — mathematically fold-free even in 5.4m storm seas) and solving `(x0, z0) -> (wx, wz)` in 3 Picard iterations pins all 4 hull probes (bow, stern, port, starboard) within `< 1mm` of the shader waterline.
3. **Nyquist Distance-Filtered Capillary Normals + Domain-Warped Voronoi Foam**: Attenuating each capillary octave before its pixel-footprint Nyquist limit eliminated sparkling static noise on mid-distance swells and halved H.264 bitrate, while fBm-warped cellular Voronoi edge webbing turned the Kelvin wake from milky airbrush blur into organic frothy sea foam.

## What to Try Next
- True point-of-sail polar velocity diagram (tacking & jibing upwind vs broad reach with visible telltales).
- Volumetric screen-space raindrop streaks on the camera lens during Perfect Storm.
- Distant rocky lighthouse island on the horizon with a sweeping volumetric light beam.
