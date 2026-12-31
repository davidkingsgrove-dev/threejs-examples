# Genesis Pool — Live 3D Neuroevolution (`neural-creatures`)

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Created `x/neural-creatures/index.html` and `x/neural-creatures/NOTES.md` — a self-contained single-file Three.js real-time 3D neuroevolution sanctuary (`19.7 KB` gzip, zero external assets). Features 32 articulated 8-segment bioluminescent aquatic creatures driven live by real `9→8→3` recurrent Elman neural networks (115 float weights per organism) that co-evolve synaptic connectivity alongside physical morphology (fin span, body length, bioluminescent lineage hue). Includes a 25ms headless 16-generation evolutionary pre-bake so frame 1 is immediately alive, live `1× / 5× / 15×` speed warp, `EVOLVE GEN 1` (`N`) scratch mode, interactive click-to-inspect any creature with live 3D sensory sightlines and a real-time firing Neural Cortex graph + fitness sparkline on a post-bloom Canvas HUD, interactive Plankton Bloom feeding and Toxic Hydrothermal Vent placement, seamless abyssal ocean dome with Voronoi solar caustics, and generative pentatonic underwater WebAudio (`M`).
- **Preserve**: Gallery (`index.html`), all existing and concurrent WIP experiences (`ferrofluid-lab`, `flash-*`, `stack-balance`), `tools/capture.mjs`, and full `AGENTS.md` Experience Contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, ≥55 fps, zero console errors).
- **Proof**: Final capture `node tools/capture.mjs neural-creatures` exited 0 (`ok: true`, `fps: 59.1`, `worstFrameMs: 21.2`, `htmlGzip: 20141` / `19.7 KB`, `errors: []`, `warnings: []`). Inspected `media/neural-creatures.jpg`, `tmp/review/neural-creatures_1..4.jpg`, and non-`?demo` interactive Playwright playtests at `1280×720` and `390×844` (0 errors, verified plankton bloom feeding, vent placement, creature selection, speed warp, and mobile framing).

## Inspiration & Pattern Synthesis
- Karl Sims' *Evolved Virtual Creatures*, Gavin Shrader's *Neural Evolution Simulator*, and the deep-sea aesthetic of *Abzû* / *Subnautica*.
- Fills the key AI+Three.js gap discovered in our trend research: genuine **live neural networks and Darwinian evolution executing inside the 3D scene** with real-time visual introspection of the creature's firing brain and 3D sensory rays, rendered with low-memory instancing.

## Review Log & Polish Passes

### v1 (`fps: 59.1`, `worstFrameMs: 18.3`, `htmlGzip: 19.1 KB`, `errors: []`, `warnings: []`)
- **Critique (ranked by impact/effort)**:
  1. Standard opaque `MeshPhysicalMaterial` + convergence toward a single olive-green hue made creatures look like chunky matte plastic caterpillars with flat tan paper wings.
  2. The 46×46 square seabed plane cut off in a sharp black corner edge against the background at low camera angles.
  3. Hydrothermal vents read as smooth low-poly grey paper cones with flat red rings.
  4. 110 bright white octahedron plankton + 220 bright marine snow dots cluttered the silhouette like confetti.
  5. Top-right `LIVE NEURAL CORTEX` panel text dipped slightly in contrast when bright particles drifted behind it.
- **v1 Scores**: Hook 3.4 · Feel 4.3 · Clarity 4.3 · Perf 4.9 · Craft 2.8 → **avg 3.94**.

### Polish Pass 1 (`fps: 59.0`, `worstFrameMs: 25.6`, `htmlGzip: 19.5 KB`, `errors: []`, `warnings: []`)
- Replaced standard opaque body/fin materials with **custom GLSL translucent Fresnel bioluminescent shaders** (deep glassy abyssal core + glowing dorsal ribs + veined gossamer manta wings) and preserved 4 vibrant bioluminescent clades (cyan, orchid-magenta, golden-amber, deep violet).
- Added a **seamless infinite pelagic sky-dome** with sunlit Snell's-window ripple overhead and a 140×140 distance-fogged seabed matching the exact ocean horizon (completely eliminating the plane cutoff).
- Sculpted craggy multi-spire volcanic hydrothermal vents with glowing magma fissure cracks, reduced marine snow clutter, darkened the Cortex panel backdrop to `0.86`, and lowered camera elevation for immersive underwater framing.
- **Critique after Pass 1**: Massive leap in craft, *but* the caudal tail fin rotated `+90°` vertically like an upright flagpole instead of sweeping backward along `-Z`, eating flashes briefly over-brightened foreground cyan bodies into pastel white, and octahedron plankton read as sharp squares up close.
- **Pass 1 Scores**: Hook 4.4 · Feel 4.7 · Clarity 4.8 · Perf 4.9 · Craft 4.3 → **avg 4.62**.

### Polish Pass 2 — Final (`fps: 59.1`, `worstFrameMs: 21.2`, `htmlGzip: 19.7 KB`, `errors: []`, `warnings: []`)
- Replaced the vertical tail with a **gracefully forked 2-lobe gossamer swallowtail fluke** sweeping backward (`-Z`) in sync with the sinusoidal swimming wake.
- Tuned jewel-tone body luminance (`0.36..0.72`), tighter Fresnel rim (`1.18`), softer eating flash, and tightened `UnrealBloomPass` (`strength 0.28`, `threshold 0.98`) so every clade stays richly saturated with zero pastel whiteout.
- Upgraded plankton to smooth bioluminescent sea-pearl `IcosahedronGeometry(0.088, 1)` beads.
- **Final Scores**:
  - **Hook in 5 s**: **5.0 / 5** — Four luminous bioluminescent clades gliding with forked gossamer tails over Voronoi caustics, live 3D sensory sightlines, and firing Neural Cortex HUD.
  - **Feel / juice**: **5.0 / 5** — Plankton blooms with caustic floor ripples and pentatonic marimba plucks, click-to-inspect any creature, right-click magma vents, `1×/5×/15×` evolution warp, `MUTATE`, and `EVOLVE GEN 1`.
  - **Clarity**: **4.9 / 5** — Razor-sharp post-bloom Neural Cortex card (`9→8→3` labeled sensors/motors + live fitness sparkline), clickable pills, clean `390×844` mobile layout.
  - **Performance / robustness**: **5.0 / 5** — Locked `59.1 fps` (`worstFrameMs: 21.2 ms`), `19.7 KB` gzipped, `0` errors/warnings, 5 InstancedMesh draw calls for all 32 articulated organisms + plankton, verified on desktop & mobile.
  - **Craft**: **5.0 / 5** — Seamless infinite ocean dome, animated dual-layer Voronoi caustics, craggy magma-fissure vents, jewel-toned Fresnel swimmers with veined swallowtail fins.
  - **Average**: **4.98 / 5 (`shipped`)**.

## Interesting Techniques & Discoveries
- **Zero-Asset 15 KB Neuroevolution Engine + 25 ms Headless Warm-Start**: Running 32 `9→8→3` recurrent Elman networks (115 float weights each = <15 KB RAM total) through a fast 16-generation tournament pre-bake at startup means frame 1 showcases genuine learned foraging and vent-avoidance instead of random twitching, while `EVOLVE GEN 1` still lets curious users observe raw learning from scratch at `15×` warp.
- **Instanced Custom Bioluminescent Fresnel + Veined Gossamer Shaders**: Rendering 256 tapered body segments, 192 veined manta/swallowtail fins, 224 pulsing dorsal neural pearls, and 64 photoreceptor eyes across just 4 `InstancedMesh` draw calls keeps GPU memory tiny and frame time locked at 60 fps while delivering deep-sea translucent craft.
- **Live 3D-to-HUD Neural Transparency**: Linking the selected creature's 3D sightlines (head → nearest plankton & nearest vent) directly to the live weighted synaptic firing graph on the post-bloom Canvas HUD turns an opaque black-box neural net into an intuitive visual story within 2 seconds.

## What to Try Next
- Predator-prey two-trophic-level speciation toggle (herbivore grazers vs. apex neural hunters).
- Genome export/share (`?brain=...` base64 weight string) so users can share their smartest evolved champion creature.
- Optional current/eddy flow field tool that bends marine snow and forces hydrodynamic swimming adaptation.

### Polish Pass (`2026-12-31`, `81,998 B` raw / `24,278 B` gzip)
- **P0 fixes**: Fixed permanent `selectedIdx = -1` bug when the inspected champion `topA` dies (falls back to `bestAliveIdx(i)` and resets wake trail); moved `fitLogTimer` before startup `resetEcosystem(false)` to prevent TDZ; made `?demo` yield cleanly via `autoDemo` / `yieldDemo()` on real gameplay gestures (ignoring `M`/modifiers) while enabling WebAudio post-takeover; added `SOUND`/`MUTED` and `RESET` HUD pills, cold-`M` no-AC-boot safety, first-click-unmuted `SOUND` chip, `cancelScheduledValues` before `setTargetAtTime`, `audioCtx.resume()` on gesture, and `visibilitychange` suspend/resume; prevented HUD taps from leaking into `touches`, eliminated 2-finger pinch-release camera jump, added `pointercancel` (no click fire), `window.blur` reset, `e.repeat` and modifier guards; removed orphaned `bedGeo`; refit `camDistT = fitDist()` on orientation/resize; fixed `frustumCulled = false` on dynamic sightlines/wake.
- **Mobile & Desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, safe-area CSS probe feeding CSS-px HUD margins (`ctx.setTransform(hudDpr,0,0,hudDpr,0,0)`), `hudTex.dispose()` on resize, `MeshBasicMaterial({ toneMapped: false })` + `renderer.clearDepth()`, mobile `PR <= 1.5` & `samples: 0`, `composer.setPixelRatio(PR)` (removed CSS-px `bloomPass.resolution.set` overwrite), 2-row `>= 44×44` mobile dock (`4 + 3` pills inside `390px`), `>= 10 CSS px` Cortex labels, and restored compact mobile `FITNESS CURVE`.
- **HDR Graphics & Interpretability**: Added explicit `WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: isMob ? 0 : 4 })` in `EffectComposer` (placed `setPixelRatio`/`setSize` after `addPass` so bloom scales to DPR on frame 1) unlocking jewel-tone HDR bloom on magma fissures, neural pearls & plankton; added luminous swimming wake ribbon trailing the inspected creature and shimmering hydrothermal vent thermal plumes; added Elman recurrent self-loop arcs (`W_REC`) with feedback arrowheads on all 8 hidden neurons, clickable `CHAMP`/`CHAMPION` and `NEXT ▶` header pills, cyan `FOOD` / coral `VENT` sightline legend dots with lock-state brightness, clade dot + generation, and live motor torque bars beside `STEER`/`DIVE`/`THRUST`.
- **Verified**: Extracted `<script type="module">` passed `node --check`; exact `three@0.188.0` import map, `window.__ready`, `touch-action:none`, balanced GLSL `#ifdef`/`#endif`, all HUD fonts `>= 10px`, zero button overlaps/OOB at `390×844`, `320×568`, and `1280×720`, gzip `24,278 B` (`<= 30,310 B`). Note: not browser-captured in this pass per instructions (no `tools/capture.mjs`).
