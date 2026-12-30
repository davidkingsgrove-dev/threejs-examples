# Slime Mold (`slime-mold`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: Created `x/slime-mold/index.html` and `x/slime-mold/NOTES.md` — a self-contained single-file WebGL2 GPU Physarum polycephalum simulation featuring 262,144 GPU agents (512×512 state FBO) interacting across a 1024×1024 trail pheromone ping-pong FBO, rendered as a curved 3D bioluminescent petri lens with displaced pheromone veins, brushed brass and anodized obsidian vessel rim, tight high-threshold bloom, pulsing food attractors, carved basalt barrier walls, 4 multi-species presets, generative WebAudio ambience, and post-bloom canvas HUD.
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences remain completely untouched (strict parallel-run isolation). All Experience Contract rules passed (`three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse/keyboard/touch, resize-safe, `M` mute, `R` reset, `Space` ring seed, 0 console errors, 59.5 fps at 1280×720, 21.4 KB gzip).
- **Proof**:
  - Final capture: `node tools/capture.mjs slime-mold` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `fps: 59.5`, `worstFrameMs: 30.8`, `htmlGzip: 21910` / 21.4 KB, `mp4Bytes: 2325684`, `gifBytes: 1687076`).
  - Final interactive playtest (no `?demo`) at 1280×720 and 390×844 passed with `errors: []` across food drops, right-drag basalt barrier carving, presets 1–4, Space ring re-seed, M mute, R reset, and portrait framing.

## Inspiration
- Sage Jenson's *Physarum* transport networks and Sebastian Lague's GPU slime mold explorations.
- Dark-field fluorescence microscopy and luxury brass/obsidian optical instrumentation.
- Repo craft cues from `x/cymatics` (studio lighting, brushed brass bezel, tight high-threshold bloom) and `x/unicorn-runner` (post-bloom CanvasTexture HUD captured in WebGL video).

## Review Log & Polish Passes

### v1 Capture & Playtest (`fps: 59.5`, `htmlGzip: 21276`, `errors: []`, `warnings: []`)
- **Critique (ranked by impact/effort)**:
  1. Severe HDR whiteout & bloom washout (`deposit 0.145–0.175` + `bloom threshold 0.90, strength 0.36` clipped highways to pure white, hiding coral/cyan/violet saturation and wet-vein shading).
  2. Initial colonies clustered in the central 40% of the dish instead of filling the full glass lens.
  3. Bright yellow specular flares exploding off the brass bezel + bottom hint text colliding with the rim glare.
  4. Underglow stage pool and fog too bright, reducing dark-field contrast.
  5. Carved barrier wall needed deeper dark basalt bevels, crisp AO crevices, and smoother stroke layering.
  6. `orbMat` copied `curFood` by value at init, leaving food beacons yellow when switching presets.
  7. Mobile 390×844 framing cropped the left/right edges of the brass bezel.
- **v1 Scores**: Hook 3.2 · Feel 3.8 · Clarity 3.5 · Perf 4.8 · Craft 3.0 → **avg 3.66**.

### Polish Pass 1 (`fps: 59.4`, `htmlGzip: 21717`, `errors: []`, `warnings: []`)
- Recalibrated HDR exposure (`0.96`), raised bloom threshold (`1.18`, strength `0.22`, radius `0.18`), lowered `deposit` (`0.082–0.112`), applied logarithmic energy curve + chroma saturation lift so veins stay deeply luminous instead of white-clipped.
- Expanded initial seeding to span the dish, dulled brass roughness (`0.42`) and `keyLight` (`12.5`) to eliminate bezel glare flares, tightened stage pool falloff, added dark translucent pill behind bottom hint (and bumped tool bar upward for clean gap), added multi-layer soft barrier stroke bevels, synced `orbMat.color` each frame, and pulled camera back.
- **Post-Pass-1 Scores**: Hook 4.4 · Feel 4.4 · Clarity 4.5 · Perf 4.7 · Craft 4.4 → **avg 4.48**.

### Polish Pass 2 — Final (`fps: 59.5`, `htmlGzip: 21910`, `readyMs: 9254` under concurrent GPU load, `errors: []`, `warnings: []`)
- Replaced geometric ring/circle-hole seeding with organic full-dish disk + 5 logarithmic spiral arms (with 88–92 prewarm steps) and shifted demo transition to Coral Veins earlier (`t = 6.8s`) so frame 4 showcases vivid braided arteries.
- Added aspect-aware `computeFitDist()` FOV/distance framing so the entire brass vessel sits centered with generous breathing room on 390×844 portrait mobile as well as 1280×720 desktop.
- Softened `wallH` (`0.155`) and widened basalt bevel feather (`smoothstep(0.24, 0.62, wall)`) to remove polar triangle edge ticks; refined Neural Web species attraction matrix for richer cyan/mint/cobalt layering.
- **Final Scores**:
  - **Hook in 5 s**: **4.8 / 5** — Swirling full-dish neural spirals on frame 1, sculptural basalt dam re-routing, and vivid crimson/gold/cyan Coral Veins reveal.
  - **Feel/juice**: **4.6 / 5** — Instant pulsing food drops with ripple waves, tactile basalt wall carving, reactive WebAudio synth + obsidian etch noise, smooth preset morphs.
  - **Clarity**: **4.7 / 5** — Crisp post-bloom typography, clickable canvas pills synced with hitboxes, zero overlap, clear tool & audio indicators.
  - **Performance/robustness**: **4.8 / 5** — 59.5 fps with 262k agents + 1024² ping-pong FBO on ANGLE D3D11, 0 errors/warnings, aspect-aware resize & mobile framing, WebGL2 RT completeness probe.
  - **Craft**: **4.7 / 5** — Brushed satin brass + knurled obsidian bezel, dark-field meniscus contrast, raised glossy multi-species veins with Laplacian spine highlights.
  - **Average**: **4.72 / 5** (`shipped`).

## Interesting Techniques & Discoveries
- **WebGL2 FBO Precision Split**: Probing `gl.checkFramebufferStatus` directly lets the 512×512 agent state FBO prefer `FloatType` (24-bit mantissa prevents low-speed quantization stalling) while the 1024×1024 trail FBO uses `HalfFloatType` (native linear filtering + additive `CustomBlending` `OneFactor, OneFactor` with half the memory bandwidth and zero warnings on ANGLE D3D11).
- **Order-A Splatting + Laplacian Spine Relief**: Running `Diffuse+Decay` *before* additive `gl.POINTS` splatting preserves crisp 1-pixel active agent leading fronts on top of smoothed highways; combining finite-difference gradient normals with a Laplacian ridge boost in the 3D polar lens shader gives gelatinous veins crisp wet highlights without blowing out bloom.
- **High-Threshold Saturated HDR Curve**: Switching from linear gain (`rho * 1.18`) to `1.0 - exp(-rho * 0.68)` with a `1.32` chroma saturation boost and `bloom.threshold = 1.10` completely eliminates multi-species pastel whiteout while letting dense arterial crests shimmer delicately.
- **Aspect-Aware Portrait Camera Fit**: Computing `fitDist = 4.15 / (tan(fov/2) * aspect)` alongside gentle portrait FOV widening keeps a circular hero vessel cleanly framed from desktop widescreen down to 390×844 phones.

## What to Try Next
- Optional GPU eraser mode (carve channels back open in existing basalt barriers) and user-drawn brush size slider.
- Optional async PBO downsample for true trail-density feedback driving the WebAudio harmonic shimmer without pipeline stalls.
- Pre-warming across 2 animation frames behind a fade-in if reducing cold-load `readyMs` on lower-end laptops is desired.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `93,001` B raw / **`26.2 KB` gz** (`26,786` B) · **`59.1 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Fresnel pulsing translucent nutrient-agar food droplets + additive nuclei; inner brass bezel bioluminescent rim-bounce (`brassRimMat`); volcanic micro-grain, fracture veins & capillary meniscus glow on basalt walls; eliminated polar-mesh center pinch shimmer.
- **UI/UX & Mobile**: Fixed first-click Audio/Mute inversion, cold-`M` burst & `cancelScheduledValues`; fixed `390px` bottom pill overlap (clean `2×4` `42 CSS px` dock + `44 CSS px` species presets retaining colour dots, safe-area inset, CSS-pixel scaling, `hudTex.dispose()`); fixed portrait pinch snap-crop clamp (`d > 4` guard) + 2-finger orbit; paused `autoOrbit` during painting; added **`PAUSE` (`P`)**, **`ERASE` (`E`)**, **`CLEAR FOOD` (`C`)**; split cold-load warm-up (`42` sync + live finish, `readyMs: 3.9 s`); `DEMO` yields cleanly; coarse DPR cap `<= 1.5`.
- **Science- & Pop-Culture Homages**: **Preset 5: Tokyo Rail · 2010** (16 Greater Tokyo hubs + carved Tokyo Bay, `10 km` bar); **Preset 6: Nakagaki Maze** (verified 5×4 basalt labyrinth, `1 cm` bar); **Preset 7: Cordyceps** (`?seed=2013` amber mycelium); `100 Mpc` scale bar on Cosmic Web.
