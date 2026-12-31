# Neural Abyss (`neural-reef`)

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: `x/neural-reef/index.html` and `x/neural-reef/NOTES.md` (capture writes `media/neural-reef.*` and `tmp/neural-reef.*`).
  A single-file, zero-external-asset Three.js (`three@0.188.0`) showcase combining two flagship AI + Three.js trends:
  1. **Live Evolving CTRNN Artificial Life**: ~20 bioluminescent reef swimmers (foragers + twilight apex hunter) each driven by a real Continuous-Time Recurrent Neural Network (8 sensory inputs → 6 recurrent hidden neurons → 3 motor/glow outputs; 111 Float32 parameters per brain), powering zero-keyframe traveling-spine swimming, foraging, energy metabolism, heritable mitosis with mutated weights & morphology, and multi-generation evolution.
  2. **Real-Time GPU Wave-Heightfield & Optical Water Caustics Tank**: A rimless architectural low-iron glass aquarium on dark honed slate with a 2D ping-pong GPU wave-equation water surface (`192×112`), live chromatic refractive caustics projected across sculpted dark-quartz sand dunes, smooth water-worn basalt stones, swaying translucent kelp, and swimmers, plus Tyndall light shafts and rising micro-bubbles.
  3. **Live Holographic Neural Brain X-Ray**: Click any creature (auto-focused in `?demo`) to illuminate a crisp post-bloom CanvasTexture HUD tracking generation, energy, meals, offspring, and real-time firing synaptic topology connected via precision 4-corner optical brackets.
- **Preserve**: Left gallery `index.html`, `tools/*`, `AGENTS.md`, other `x/*` experiences, and active concurrent WIP folders (`x/flash-*`, `x/stack-balance`) untouched during build. Met every Experience Contract must-have.
- **Proof**:
  - Final capture: `node tools/capture.mjs neural-reef --seconds 14` exited 0 (`ok: true`, `errors: []`, `warnings: []`, **59.0 fps** at native **1280×720**, `worstFrameMs: 35.3`, `htmlGzip: 25100` / **24.5 KB**).
  - Live Playwright playtest (without `?demo`) at 1280×720 and 390×844 mobile (`dpr: 2`): `errors: []`, `warnings: []`, **16.4 MB desktop / 12.5 MB mobile JS heap**, exercising click-feed, orbit drag, ripple brush, mutate speciation pulse, 3× time warp, mute, and reset.

## Inspiration
- `Neural Aquarium` (`CircuitGhost/neuralaquarium`) — evolving CTRNN aquatic creatures with clickable live-firing neural pathway inspection.
- ScottieFox's Three.js real-time water caustics tanks & `aquarium-night` — zero-asset midnight optical glass aquariums with dynamic surface ripples, refracted caustics, and procedural aquatic audio.
- `Tidemote` & bioluminescent deep-sea glass-cube showcases — zero-keyframe segmented spine motion and tiny-memory instant load.

## Review Log

### v1 (`fps: 58.9`, `27.0 KB` gz, `0` errors, `16.2 MB` heap)
- Fixed initial mitosis parent-genome reference bug (`parent.genome`) caught immediately during prewarm reproduction.
- **Candid r/threejs critique**:
  1. Creatures were oversized/overcrowded (`25–28` large swimmers), chalky-pastel under additive glow, and had bright white bullet-nose caps (`bodyPart == 2.0` covered 22% of nose).
  2. River rocks built from non-indexed `IcosahedronGeometry` shaded with flat low-poly triangle facets.
  3. Bright grey-white sand washed out the caustic ribbons and lowered creature contrast.
  4. Hard horizon seam where the dark slate floor plane met the backdrop dome.
  5. Redundant double target rings (3D ring + 2D HUD circle) and thick opaque eat/birth burst rings.
  6. Mobile `390×844` tank clipped slightly near horizontal edges and `ENERGY` label touched the bar.
- **v1 Scores**: Hook 4.0 · Feel 4.2 · Clarity 4.2 · Perf 4.8 · Craft 3.2 → **avg 4.08**.

### Polish Pass 1 (`fps: 59.0`, `24.3 KB` gz, `0` errors, `14.5 MB` heap)
- Re-sculpted reef swimmers with streamlined hydrodynamic bodies, protruding glossy obsidian eyes with bright specular glints, arched dorsal veils, forked swallowtail caudal fins, and saturated dark-core→electric-rim bioluminescence; scaled down to a breathable 16–20 shoal with soft fluid personal-space separation.
- Replaced unindexed icosahedrons with indexed weathered `SphereGeometry(1, 24, 18)` for silky water-worn basalt river stones.
- Deepened sandbed to dark volcanic-quartz so prismatic aquamarine/gold caustic webs pop dramatically; added radial alpha fade to `tableMat` eliminating the horizon seam; swapped black wires for sleek rim-mounted LED brackets; replaced double circles with precision 4-corner optical brackets; cleaned mobile energy bar spacing.
- **Pass 1 Scores**: Hook 4.8 · Feel 4.7 · Clarity 4.9 · Perf 4.9 · Craft 4.6 → **avg 4.78**.

### Polish Pass 2 — Final (`fps: 59.0`, `24.5 KB` gz, `0` errors, `16.4 MB` desktop / `12.5 MB` mobile heap)
- Tapered swallowtail ribbon lobes into wispy pointed Betta/Veiltail silhouettes with silky alpha tip feathering (`smoothstep(1.40, 1.12, vUv.x)`).
- Upgraded golden plankton to soft radial-faded glowing marine snow halos.
- Finished overhead reef lamp in brushed gunmetal-titanium with a subtle cyan architectural face strip.
- Centered mobile Brain X-Ray card and widened portrait camera framing (`halfSpan = 6.65`) for generous side margins on `390×844` phones.

## Final Scores
- **Hook in 5 s**: **5.0 / 5** — Instant rimless glass gallery tank with physical surface ripples, dancing chromatic caustics on smooth stones, luminous veiltail shoals, and live firing Brain X-Ray.
- **Feel / juice**: **4.9 / 5** — Tactile ripple waves, interactive plankton drops, golden-violet speciation pulse, smooth 3× evolution warp, and harmonic pentatonic aquatic chimes.
- **Clarity**: **5.0 / 5** — Self-explanatory live 3-layer synaptic graph (`FOOD L/R`, `WALL`, `THREAT` → `THRUST`, `STEER`, `GLOW`), crisp 4-corner reticle, clean clickable dock.
- **Performance / robustness**: **5.0 / 5** — 59.0 fps native 1280×720, 24.5 KB gzip, 12.5–16.4 MB JS heap, 0 errors/warnings, responsive mobile portrait framing.
- **Craft**: **4.9 / 5** — Takashi Amano-inspired aquascape balance, smooth basalt stones, jewel bioluminescence without bloom blowout, seamless studio cyclorama.
- **Average**: **4.96 / 5.0** — **Status: `shipped`**.

## Interesting Techniques Discovered / Created
1. **Tiny-memory real CTRNN artificial life (`444 B` per brain)**: 8 sensory inputs → 6 continuous-time leaky recurrent hidden neurons → 3 outputs (`thrust`, `steer`, `glow`) initialized around noisy instinctive priors so Gen 1 already exhibits cohesive foraging/schooling/evasion while genuinely improving and speciating over generations via mitosis.
2. **Dual-scale optical caustics from a `192×112` HalfFloat GPU wave FBO**: Combining finite-difference wave curvature focusing (`-laplacian(h)`) with wave-gradient-warped harmonic caustic filaments and RGB UV chromatic dispersion creates museum-grade live water caustics across sand, stones, kelp, and creatures at ~170 KB VRAM.
3. **Dark-core → electric-rim bioluminescence**: Grounding creature undersides in deep saturated velvet tones while driving Fresnel edges, radial fin veins, and traveling dorsal neural impulses up to electric cyan/magenta/gold keeps glowing shoals crisp and jewel-like under `UnrealBloomPass` instead of washing out to chalky pastel.

## What to Try Next
- Optional lineage family-tree sparkline toggle showing how dominant CTRNN traits drift over 20+ generations.
- Click-drag sand sculpting or dropable sunken glass marbles that roll down the dunes and cast secondary caustic shadows.

## Polish Pass 3 (`2026-12-31`)
- **Identity & HUD correctness**: Renamed `<title>` and top-left Canvas HUD header from `NEURAL ABYSS` to `NEURAL REEF` (eliminating confusion with open-ocean `neural-abyss`), added `toneMapped: false` on the HUD quad material (with `renderer.clearDepth()`), fixed mobile X-Ray leader line to anchor at card bottom-center `(bx + bw * 0.5, by + bh)` (and nearest edge on desktop, skipping when reticle overlaps card), blocked tank click-through/drag on the X-Ray card, and kept `BRAIN` mode pure (no near-miss food drop).
- **Audio, `?demo`, & input robustness**: Added `autoDemo = DEMO` clean takeover yielding on real gameplay gestures (never Mute/modifiers) with audio unlocked post-takeover; fixed first-click `SOUND` mute inversion and cold-`M` burst (no cold `AudioContext` on `M`, `cancelScheduledValues` before `setTargetAtTime`, `actx.resume()` on suspended gestures, `visibilitychange` suspend/resume, direct WebAudio chord scheduling); added `e.repeat` + modifier guards and `pointercancel`/`blur` cleanup.
- **Mobile, perf, & rendering**: Added `env(safe-area-inset-*)` probe feeding Canvas HUD margins; disposed/recreated `hudTex` on resize; added explicit `HalfFloatType` `WebGLRenderTarget(1, 1, { samples: isMob ? 0 : 4 })` to `EffectComposer`, synced `composer.setPixelRatio(PR)`, and removed CSS-px `bloomPass.setSize()` overwrite; hoisted reusable `_hNext = new Float32Array(N_HID)`; throttled HUD redraws to ~24 Hz (`42 ms`) or dirty; raised mobile dock and X-Ray micro-pill hit targets to `>= 44 CSS px` non-overlapping inside `390px` with `>= 10 CSS px` mobile typography and `camTarget.y` portrait centering nudge.
- **Interpretability & bio-lighting**: Added subtle bioluminescent `PointLight` + shader glow following the inspected swimmer and crimson pursuit bio-pulse on the Apex Hunter (`pursuing`), color-coded synaptic polarity legend (`+ Excitatory · − Inhibitory · ⌒ Recurrent · 8→6r→3`), live plain-science behavior decoder, clickable `NEXT / APEX / TOP GEN` X-Ray pills, and live `BIRTHS` & `AVG GEN` telemetry.
- **Verification**: `node --check` passed on extracted `<script type="module">`; exact `three@0.188.0` import map, `touch-action:none`, `window.__ready`, and balanced GLSL shaders confirmed; size `93,225 B` raw / `28,375 B` (`27.71 KB`) gzip (`<= 30,310 B` cap). Not visually re-captured (capture tool skipped per polish constraints).
