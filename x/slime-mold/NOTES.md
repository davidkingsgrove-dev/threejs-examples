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

## AAA Upgrade Pass (2027-01-01)
### Change / Preserve / Proof
- **Change (`x/slime-mold/index.html`, `x/slime-mold/NOTES.md`)**:
  - **UI Archetype**: Retired the old 2D canvas bottom-pill bar and top-right preset pills. Implemented a matte graphite **Teenage Engineering / Dieter Rams Technical Corner Module** (safety-orange LED, dual-dot terrarium selector, SVG brush switches, adjustable brush-radius slider, tabular telemetry + live activity sparkline, action deck) paired with a lazy-loaded **Collapsible Tweakpane v4 Bio-Lab** (`expanded: false`, high-contrast custom tokens, Terrarium selector, 1/2/3-strain Colony picker, Ecology presets, live editable 3×3 Attraction/Repulsion Matrix, Dynamics, Optics/Brush, live FPS graph, Clear, and `#s=` Bio Link button). `?demo` hides all HTML chrome and draws only a crisp editorial title card onto the WebGL canvas.
  - **AAA Gameplay & Juice**: Added **Multi-Species Colony Mode** (`1–3` strains with editable 3×3 interaction matrix + `Symbiotic` / `Competitive` / `Predator-Prey` / `Balanced` ecology modes), **4 core Terrarium Presets** (`Tokyo Rail`, `Neural Coral` default, `Fungal Labyrinth`, `Dual-Species War` with hemisphere armies, twin basalt choke-points, contested golden nutrient bridge, and flanking toxin mines — plus classic `Cosmic Filaments`, `Mitosis Pulses`, and `?seed=2013` `Cordyceps` in Tweakpane / keys `5–7`), **Toxin / Repellent brush** (separate 256² mask + negative-`z` pulsing hazard orbs with dark cores and exclusion halos), **adjustable brush radius** with live projected **3D cursor reticle**, and truthful live agent telemetry.
  - **Visuals & Lighting**: Switched to **`THREE.AgXToneMapping`** (`exposure: 1.08`), built a **structured dark-lab PMREM IBL** (cool condenser softbox, warm tungsten brass strip, cool rim, dark negative-fill baffles, dark-field under-bounce), tuned bioluminescent ridge relief, chroma separation (`1.44`), basalt volcanic fracture sheen, and Fresnel food/toxin droplets. Fixed `K` vs `P` hotkey documentation (`P` stays dedicated to Studio Capture Photo Mode; `K` pauses).
  - **AMD Radeon iGPU Performance**: Added automatic integrated-GPU capability detection (`AGENT_RES = 320` / `102K` + `TRAIL_RES = 640` with thicker splat `1.55` & `1.32×` deposit on iGPUs; `512` / `262K` + `1024` on discrete GPUs, honestly reflected in UI telemetry), `uOrbMax` loop pruning, 4-tap bilinear isotropic trail blur, half-res `UnrealBloomPass` (`threshold: 1.14`), `64×128` polar lens mesh, and live progressive warmup (`+1` extra step/frame on iGPU).
- **Preserve**: 100% preserved `shared/audio-react.js` (`connectAudioReact`, `onBeat`, `top-right-below` placement) and `shared/studio-capture.js` (`mountStudioToolbar`, expanded with `renderNow`, full `#s=` bio-params share state + live `hashchange` restore, and **Display Cabinet** save/load callbacks). Preserved `?seed=2013` Cordyceps, mouse/touch/pinch controls, cold-`M` mute logic, resize safety, and zero mobile overlaps with `.zz-ar` / `.zz-st`.
- **Proof**:
  - `node tools/capture.mjs slime-mold` exited `0` (`ok: true`, `errors: []`, `warnings: []`, `htmlGzip: 28612` / **`27.9 KB`**, `fps: 58.8`, `worstFrameMs: 47.9`, `mp4Bytes: 3586260`, `gifBytes: 2015044`, GPU: `ANGLE (AMD, AMD Radeon(TM) Graphics (0x000013C0) Direct3D11 vs_5_0 ps_5_0, D3D11)`).
  - Desktop (`1280×720`, `liveFps: 61.7`) and Mobile (`390×844`, `hasTouch: true`) Playwright playtests passed with `errors: []`, `warnings: []`, `overlaps: []`, `smallBtns: []` (all 12 mobile buttons `74×40 px`), verified `TOK` / `LBY` / `WAR` / `CRL`, `TOX` / `WALL` painting, `Space` seed, `K` pause, `M` mute, `R` reset, Tweakpane v4 open (`tpOpen: true`, `tpContentOp: "1"`), `#s=` live hash restore (`102K · 2S · TOKYO RAIL`, `1 / 1`), and Studio Capture Display Cabinet (`hasDisplayCabinet: true`, `hasShare: true`, `hasSave: true`).

### AAA Review Critique & Polish Passes
- **Initial AAA Capture (`fps: 27.9`, `htmlGzip: 30608`, `errors: []`, `warnings: []`)**:
  1. Mobile `.bm-hdr` overlapped `TOK`/`CRL` buttons because `backdrop-filter` on `#bio-ui` trapped `position: fixed`.
  2. Tweakpane v4 expanded body had low label contrast and was captured mid-opacity transition.
  3. AMD Radeon iGPU ran at `27.9 fps` (bursting down to `7 fps` during preset warmup) due to `512²` agents + `1024²` 9-tap diffuse + full-res bloom + 16-orb loops.
  4. Brass bezel inner emissive bounce and background `poolMesh` underglow tinted the dish rim/backdrop too heavily.
  5. `gzip9` sat at `30,608 B` (only 112 B margin); `#s=` hashchange didn't apply live without reload.
- **Polish Pass 1 & 2 Fixes**:
  - Moved card background/blur onto `.bm-body` on mobile so `.bm-hdr` pins cleanly to viewport top-left (`y: 10, x: 10`), leaving 88 px gap before `BIO-LAB`.
  - Upgraded Tweakpane v4 CSS contrast tokens (`opacity: 1 !important`, `#cddae8` labels, `#f4f7fa` button text, `#0e1116f5` background).
  - Implemented iGPU-aware `320²`/`640²` scaling with honest `102K` telemetry, `uOrbMax` loop break, 4-tap bilinear blur, half-res bloom, `64×128` lens mesh, and gentle warmup pacing → **`58.8 fps` capture / `61.7 fps` live**.
  - Tamed `brassRimMat` emissive bounce (`0.05 + 0.16 * vRimIn`), reduced `poolMesh` spill, clamped dense food core HDR peaks (`vec3(2.4)`), raised mobile `.bm-act .bm-btn` targets to `40 px`, added `hashchange` listener, and compacted comments/CSS/preset table → **`28,612 B` gzip9 (`27.9 KB`)**.

### Final AAA Rubric Scores
- **Hook in 5 s**: **4.9 / 5** — Instant multi-species braided cyan/coral/amber glass arteries swirling around a glowing purple toxin vortex, dynamic basalt dam carving, and seamless Dual-Species War reveal under `AgXToneMapping`.
- **Feel/juice**: **4.8 / 5** — Tactile Food/Toxin/Wall/Erase brushes with live 3D radius reticle, real-time 3×3 symbiosis/war matrix morphing, Fresnel droplet ripples, WebAudio synth + beat-reactive `audio-react.js`, and smooth preset transitions.
- **Clarity**: **4.8 / 5** — Iconic Dieter Rams corner module + collapsed `BIO-LAB` drawer, clean title-only `?demo`, crisp high-contrast Tweakpane labels, accurate `K` pause / `P` photo hotkeys, zero desktop/mobile overlaps.
- **Performance/robustness**: **4.8 / 5** — `58.8 fps` capture (`61.7 fps` live) on AMD Radeon iGPU with `worstFrameMs: 47.9`, `0` errors/warnings, `27.9 KB` gz9, `74×40 px` mobile buttons, full `#s=` share + Display Cabinet.
- **Craft**: **4.9 / 5** — Structured dark-lab PMREM reflections on brushed satin brass & knurled obsidian, deep bioluminescent vein relief, volcanic basalt micro-grain, and museum-grade UI typography.
- **Average**: **4.84 / 5** (`shipped`).
