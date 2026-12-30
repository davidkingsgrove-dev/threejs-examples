# Neuro-Apex (`neuro-apex`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/neuro-apex/index.html` — self-contained single-file Three.js (`three@0.188.0`) live 3D self-driving neuroevolution circuit & human-vs-AI racing lab, using zero external assets and < 64 KB pre-allocated typed arrays for physics + neural inference.
  - `x/neuro-apex/NOTES.md` — research inspiration, Change/Preserve/Proof brief, candid review log, rubric scores, and technical discoveries.
  - Capture outputs: `media/neuro-apex.mp4`, `media/neuro-apex.jpg`, `media/neuro-apex.gif` (local), `tmp/neuro-apex.capture.json`, `tmp/review/neuro-apex_*.jpg`.
- **Preserve**:
  - Strict parallel-run isolation: do not modify `index.html`, `tools/capture.mjs`, any existing shipped `x/*` folders, or any concurrent WIP folders (`x/koi-pond`, `x/neural-reef`, `x/ferrofluid-lab`, `x/glade-craft`, `x/stack-balance`, `x/flash-*`).
  - Full `AGENTS.md` Experience Contract: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` self-playing attract mode, `window.__ready = true` after first rendered frame, crisp `CanvasTexture` HUD rendered after post-processing, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `R` restart without reload, `M` mute (WebAudio starts only after user gesture), 0 console errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzipped.
- **Proof**:
  - `node tools/capture.mjs neuro-apex --seconds 14` exits 0 (`ok: true`, 0 errors, 0 warnings, ≥ 55 fps).
  - Visual inspection of `media/neuro-apex.jpg` and all 4 frames in `tmp/review/neuro-apex_*.jpg`.
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` desktop and `390×844` mobile exercising track click chicane placement, turbo evolution (`T` / speed chip), circuit switching (`1–3`), camera mode toggle (`C`), human-vs-AI driving (`WASD` / `RACE AI` chip), orbit drag/zoom, reset (`R`), and mute (`M`).

## Inspiration & Trend Synthesis
- **Transparent Real-Time AI (r/aigamedev, Karpathy / Code Bullet raycast racers, Karl Sims)**: The most engaging AI web demos let viewers *watch* intelligence emerge from scratch at 60 fps and *disrupt* it interactively (dropping chicane obstacles onto an active racing line and watching the neural population evolve around them).
- **Stylized Motorsport WebGL (*PolyTrack*, *Trackmania* dusk circuits on r/threejs)**: Elevated twilight ribbon asphalt, red-ivory FIA apex kerbs, pearl hero prototype vs translucent holographic population ghosts, glowing crimson tail-light trails, and colour-coded LIDAR fan beams.
- **Ultra-Low-Memory Zero-Allocation Architecture**: Arc-length-parameterized closed spline table (`360` segments) + flat `Float32Array` `9→8→2` neural network evaluation (`36 × 98` floats = 14 KB) enables 15× turbo evolution at 60 fps with zero garbage collection pauses.

## Review Log
- **v1** (`59.1 fps`, `20.0 KB` gzip, `0` errors/warnings; playtested at `1280×720` and `390×844` without `?demo`):
  - **Candid r/threejs critique (ranked by visible impact / effort)**:
    1. *(Critical 10/10)* **Inverted road top-surface winding**: `(a+p, b+p, a+p+1)` wound `-Y` downward because `nrm = (-tanZ, tanX)` points right (`-X` for `+Z` travel), causing `FrontSide` culling to hide the top asphalt & FIA kerbs and expose the `-1.7m` underside trough and `-1.5m` support pier caps!
    2. *(10/10)* **Stacked ghost whiteout at race start**: 36 transparent `depthWrite: false` ghosts sharing HDR `2.2` LED tail-bars summed past bloom threshold `0.92` into blinding white glare on `390×844` mobile and Turn 1.
    3. *(8/10)* **Mobile bottom pill clip & HUD sparkline overlap**: 7 bottom chips slightly clipped `MUTE` on `390px` portrait, and `APEX GP · 77 KM/H` crossed the green fitness sparkline.
    4. *(8/10)* **Unlit black skyline blocks & low starting gantry**: Plain dark background towers looked flat, and the `6.5m` gantry beam passed across the chase camera at `t = 0`.
  - v1 rubric: Hook 3.8 · Feel 4.2 · Clarity 4.2 · Perf 5.0 · Craft 3.0 → **avg 4.04**.
- **Polish Pass 1** (`59.0 fps`, `19.2 KB` gzip, `0` errors/warnings):
  - Flipped top asphalt winding to `(+Y)` outward and tucked support piers `-2.4m` into the box-girder underside — revealing razor-sharp FIA red-white kerbs, white track limit stripes, and smooth banked asphalt.
  - Separated Hero vs Ghost car geometry (removing HDR `>1.0` emitters from ghosts, enabling `depthWrite: true` on translucent sapphire ghosts, raising bloom threshold to `1.08`), added a custom procedural illuminated window-grid shader to the 145 distant skyline towers, raised the starting gantry to `9.8m`, separated the HUD telemetry text row above the sparkline box, and added auto-wrapping 2-row mobile pill chips.
  - Remaining minor blemish in frame 4: start-line vertex color interpolated softly across one 3m segment and one gantry post passed close to the right lens edge.
- **Polish Pass 2** (`59.1 fps`, `worstFrameMs: 18.9`, `19.3 KB` gzip, `0` errors/warnings):
  - Replaced vertex-interpolated start line with a crisp 32-tile black-and-white checkered 3D grid decal strip, widened gantry truss clearance to `HW + 1.1m` at `10.4m` height, and tuned Hero pearl albedo (`0.64`, `roughness 0.38`) with a cobalt Le Mans spine stripe so roof highlights never clip under direct sun.
  - **Final scores**: Hook **5.0** · Feel/juice **4.8** · Clarity **4.8** · Perf/robustness **5.0** · Craft **4.8** → **avg 4.88, shipped**.

## Interesting Techniques Discovered / Created
- **Single-Valued Positive Polar Harmonics Guarantee Non-Self-Intersecting Circuits**: Defining closed Grand Prix loops as $(x, z) = (a\, r(\theta)\cos\theta,\; b\, r(\theta)\sin\theta)$ with $r(\theta) > r_{\min} \gg \text{halfWidth}$ guarantees mathematically zero self-intersections while allowing tight hairpins, chicanes, and high-speed sweepers, then arc-length resampling to `360` uniform segments gives $O(1)$ local track coordinates.
- **Exact 2D Cross-Product LIDAR vs Polyline Walls**: Intersecting 7 rays per car analytically against `[-4..+36]` cached left/right wall segments and user-placed Chicane Pylon circles takes `6` float multiplies per test with zero heap allocations — running `36 cars × 7 rays × 15× turbo` in `< 1.2 ms`/frame.
- **Hero vs Ghost Albedo Separation for High-Population Instancing**: Stripping HDR (`> 1.0`) emissive sub-parts from translucent population ghosts and keeping `UnrealBloomPass` threshold above `1.08` prevents additive multi-agent pileups from ever blowing out to white.

## What to Try Next
- Save/export champion `98`-float genome as a compact base64 URL hash (`#g=...`) so users can share trained AI drivers and race friends' evolved champions.
- Optional per-wheel slip-mark ribbon buffer persistent across a full lap.
