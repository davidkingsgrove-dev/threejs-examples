# Latent Dreamer (`diffusion-sculpt`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/diffusion-sculpt/index.html` — self-contained single-file Three.js (`three@0.188.0`) real-time 3D Flow-Matching / Reverse-Diffusion particle sculpture & interactive Gaussian re-noise brush gallery.
  - `x/diffusion-sculpt/NOTES.md` — design brief, inspiration, review log, final rubric scores, and techniques discovered.
  - Capture outputs (via `tools/capture.mjs`): `media/diffusion-sculpt.mp4`, `media/diffusion-sculpt.jpg`, `media/diffusion-sculpt.gif` (local), `tmp/diffusion-sculpt.capture.json`, `tmp/review/diffusion-sculpt_*.jpg`.
- **Preserve**:
  - Strict isolation: `x/wfc-cliff-town/*`, `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` directories left completely untouched; zero `git` commands executed.
  - Full experience contract: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` 14s attract mode, `window.__ready = true` after first frame, aspect-matched post-bloom `CanvasTexture` HUD (`hudTex.dispose()` on resize, `>= 10 CSS px` mobile text, `>= 42 CSS px` mobile touch targets), `touch-action: none`, mouse + keyboard + touch + pinch zoom, `dt <= 0.05`, cold-`M` safe WebAudio started only on user gesture, `R` reset without reload, tight selective `UnrealBloomPass` (`threshold = 1.08`), `<= 28 KB` gzipped, `>= 58 fps` at `1280×720`, `0` console errors/warnings.
- **Proof**:
  - Final `node tools/capture.mjs diffusion-sculpt --seconds 14` exited 0: `ok: true`, **`58.9 fps`**, **`worstFrameMs: 21.1 ms`**, **`htmlGzip: 25,504 B` (`24.9 KB`)**, `0 errors`, `0 warnings`, RTX 5080 ANGLE D3D11.
  - Live interactive Playwright playtest (without `?demo`, `channel:'chrome'`, D3D11) at `1280×720` and `390×844` (`dpr: 2`) exercising cold-`M` mute before gesture, 3D Gaussian noise-brush dragging across sculptures, target switching `1–5`, CFG scale push (`6.5 → 11.3`), `Space` Re-Diffuse mid-pass & convergence, background orbit, mobile target tap & touch brush drag, and `R` reset: `ok: true`, `0 errors`, `0 warnings`; all full-res screenshots visually inspected across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Modern 3D Flow-Matching & Rectified-Flow generative models (Lipman et al., Flux/SD3, TRELLIS) translated into a dark-gallery crystal sculpture emerging along curved ODE trajectories from 3D Gaussian noise.
- Refik Anadol's luminous data sculptures, Japanese *kintsugi* vermilion lacquer & porcelain museum staging, and high-density GPU particle shaders from `x/particle-morph` (re-architected with depth-buffered normal-lit micro-crystal splats so front geometry genuinely occludes back faces without additive white-out).

## Review Log
- **v1** (capture ok, `59.2 fps`, `worstFrameMs: 18.5 ms`, `24.6 KB` gz, `0` errors/warnings; live desktop + mobile playtested):
  The depth-buffered 114,688-particle Kyoto Torii, Astrolabe, and DNA Cathedral already showed crisp 3D self-occlusion and jewel-like studio lighting, and the desktop/mobile CanvasTexture HUD rendered cleanly with zero errors.
  **Candid r/threejs critique (ranked by visible impact/effort)**:
  1. *(Critical 10/10)* **Mid-diffusion full-screen whiteout** (`Step 32/50`): multiplying noise particles by `1.25–1.70 × 1.22` pushed all 114k stretched particles above bloom threshold `1.08`, triggering an overexposed white flashbang.
  2. *(Critical 9.5/10)* **Nautilus Shell oversized (`r ~ 3.56`) & CFG `11.3` whiteout**: the exponential spiral outgrew the top frame edge, and additive high-CFG iridescence blew out pale cream faces to blinding white-cyan.
  3. *(Critical 9/10)* **Demo poster & brush explosion obscured 80% of Torii**: side-on orbit angle plus large `1.55`-unit brush radius turned the poster into a pink cloud hiding the shrine silhouette.
  4. *(High 8.5/10)* **Origami Crane foreshortened head-on**: facing `+Z` hid the iconic neck/beak/tail silhouette, and the thick white base ring competed with the bird.
  5. *(High 8/10)* **Framing & dusty backdrop**: DNA Helix clipped the top viewport edge, mobile Torii wingtips clipped at `390×844`, and light purple-grey horizon + `16k` scattered halo dust reduced obsidian museum contrast.
  6. *(Medium 7/10)* **Hint pill overlapped Torii front steps**; per-frame `new THREE.Color()` allocations in `tick()`.
  Scores v1: Hook `3.5` · Feel `4.2` · Clarity `4.4` · Perf `5.0` · Craft `3.4` → avg **4.10**.

- **Polish Pass 1** (capture ok, `58.2 fps`, `worstFrameMs: 22.7 ms`, `24.7 KB` gz, `0` errors/warnings; live desktop + mobile re-verified):
  Capped 93% of mid-diffusion noise particles below `1.08` bloom with saturated sapphire/magenta/gold nebula hues + energy-conserving streak scaling (`col /= pow(vStretch, 0.52)`) while letting only the top 7% energy filaments spark past `1.38` HDR; rewrote high-CFG (`8–12`) into bismuth-crystal crease refraction (deepening shadow contrast and clamping flat faces `< 0.92` so only ridges/Fresnel edges shimmer); scaled Nautilus Shell to `r ~ 1.95` exposing its turquoise/gold cutaway Fibonacci chambers; rotated Origami Crane `+52°` into soaring 3/4 profile with deep sapphire undersides; deepened obsidian gallery backdrop and tightened ambient halo motes; focused demo brush ribbon onto the right *kasagi* wingtip at a heroic front-3/4 angle; tuned mobile portrait `fitDist` (`1.92×`) and compact DNA (`H = 3.30`); moved hint pill cleanly below header; pre-allocated target `THREE.Color`s.
  Huge visual leap across every target, zero mid-diffusion or high-CFG whiteout, museum-grade mobile framing!
  Remaining minor details caught by full-res inspection:
  1. Hint pill froze at ~15% opacity in the `5.6s` poster because `Math.abs(hintAlpha - prevHint) > 0.01` stopped triggering `drawHUD()` during exponential tail decay.
  2. Switching targets during an active brush stroke carried leftover brush disruption onto the incoming Crane's chest; Crane wing chord could be fuller and demo Crane yaw slightly cleaner.
  3. Mid-diffusion nebula center lacked front-to-back depth shading; desktop Torii plinth sat ~8 px close to the bottom dock.

- **Polish Pass 2** (final capture ok, **`58.9 fps`**, **`worstFrameMs: 21.1 ms`**, **`24.9 KB` gz** [`25,504 B`], `0` errors, `0` warnings; live desktop + mobile re-verified):
  Snapped `hintAlpha` cleanly to exact `0.0` (completely eliminating phantom hint freeze in poster!); nudged demo brush arc slightly down-left for clean negative space below the top-right telemetry pill; cleared lingering brush stamps on target switch so every morphed sculpture arrives crystal-clean; broadened Origami Crane wing chord and tuned demo Crane 3/4 angle; added camera-axis 3D depth shading (`depthNeb`) to mid-diffusion nebula particles for richer volumetric depth; adjusted `camTarget.y` (`-0.34` desktop / `-0.38` mobile) and `tDist = 8.55` for balanced breathing room above the bottom dock.

## Final Scores
| Hook in 5s | Feel / Juice | Clarity | Perf / Robustness | Craft | Average |
|---|---|---|---|---|---|
| **5.0** | **5.0** | **4.9** | **5.0** | **4.9** | **4.96** (`shipped` quality) |

Final capture (`tmp/diffusion-sculpt.capture.json`): `ok: true`, **`fps: 58.9`**, **`worstFrameMs: 21.1`**, **`htmlGzip: 25504`** (`24.9 KB`), `errors: []`, `warnings: []`, `1280×720`, RTX 5080 ANGLE D3D11.

## Interesting Things Discovered / Created
- **Depth-buffered normal-lit micro-crystal splats (`NormalBlending` + `depthWrite: true` + circular `discard`)**: Unlike pure additive particle clouds (which lose 3D form and blow out to white whenever front and back faces overlap), rendering 114,688 surface points with exact analytical normals, depth writes, and studio 3-point + Fresnel lighting gives sculptures genuine 3D self-occlusion, crisp origami fold contrast, and lacquered material solidity while still shattering seamlessly into stretched velocity streaks during reverse diffusion and brush storms.
- **Selective HDR spark thresholding for non-blowout diffusion clouds**: Keeping 92% of noisy/mid-diffusion particles in deeply saturated chroma (`luminance 0.68–0.94`, strictly below `UnrealBloomPass` threshold `1.08`) while letting only 8% deterministic energy filaments cross `1.45` HDR produces crisp Refik Anadol-style glowing flow trails without ever washing out the screen.
- **Bismuth-crystal CFG extrapolation (`CFG 1 → 12`)**: Implementing Classifier-Free Guidance directly in the vertex & fragment shader—Gaussian scatter at low CFG (`1–4`), equilibrium sharpness at sweet-spot CFG (`6.5`), and normal-extruded crease ridges with tone-clamped flat faces + prismatic Fresnel iridescence at high CFG (`8–12`)—makes a core generative-AI hyperparameter immediately tactile and visually legible.
- **Exact exponential-PDF surface sampling for logarithmic spirals**: Sampling the Nautilus Shell's angle $\theta$ with PDF $\propto e^{2k\theta}$ (`theta = log(lerp(1, exp(2k*thMax), u)) / (2k)`) distributes particles at uniform physical area density across 3.25 exponentially growing whorls, while wrapping front-facing `sin(phi) > 0.22` cleanly carves a museum cutaway exposing concave golden-rimmed Fibonacci septa chambers.
- **Zero-freeze HUD fade threshold**: When dirty-flagging a CanvasTexture HUD on an exponentially decaying `hintAlpha = lerp(hintAlpha, 0, dt * k)`, checking only `|delta| > 0.01` stops redrawing around 15% alpha; snapping `if (Math.abs(hintAlpha - th) < 0.015) hintAlpha = th` guarantees clean fade to exact `0.0`.
