# Volumetric Cloud Playground (`cloud-sculpt`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: Created `x/cloud-sculpt/index.html` and `x/cloud-sculpt/NOTES.md`. Single-file Three.js (`three@0.188.0`) full-screen raymarched volumetric 3D cloudscape playground with GPU-baked 64³ seamless Perlin-Worley noise atlas, GPU-baked 256² seamless weather/cirrus/ocean map, 3-octave multi-scattering Beer-Lambert light transport, dual-lobe Henyey-Greenstein silver lining, directional ridge micro-relief, crepuscular sun shafts, 24 dynamic uniform sculpt brushes (Paint Puff / Carve / Swirl), smooth orbit & free-fly camera (drag / WASD / wheel / touch), Time-of-Day presets & sliders (Midday → Golden Hour → Sunset → Twilight Storm), dramatic internal volumetric sheet lightning + ocean water reflection, toggleable 3D meteorological physics labels (`L`), synthesized wind/sculpt/thunder WebAudio (`M`), and post-bloom CanvasTexture HUD.
- **Preserve**: Left gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences untouched. Met every Experience Contract must-have.
- **Proof**:
  - `node tools/capture.mjs cloud-sculpt`: exited 0, `ok: true`, `errors: []`, `warnings: []`, **57.6 fps** at native **1280×720** (`worstFrameMs: 26.9`), `htmlGzip: 21458` (**21.0 KB**).
  - `play_check_edu.mjs cloud-sculpt`: exited 0, `ok: true`, `errors: []`, verified desktop `1280×720` (sculpt drag, Space lightning, `L` 3D labels, `M` mute, `R` reset) and mobile portrait `390×844` (collapsed touch controls pill, responsive vertical FOV).
  - Visual inspection of `media/cloud-sculpt.jpg`, all 4 `tmp/review/cloud-sculpt_*.jpg` frames, `cloud-sculpt_desk.jpg`, and `cloud-sculpt_mob.jpg` across v1 and 2 polish passes.

## Inspiration & Visual/Educational Goals
- Inspired by Guerrilla Games' *Nubis* (SIGGRAPH 2015/2017 real-time volumetric cloudscapes), Sebastian Lague's volumetric clouds & atmospheric scattering showcases, Magnus Wrenninge's multi-scattering octave approximation, and r/threejs interactive GLSL atmosphere toys.
- Pedagogical value: demonstrates Lifting Condensation Level (flat cloud bases), convective updraft towers, Mie forward scattering (dual-lobe Henyey-Greenstein polar glyph + visible silver linings), Beer-Lambert absorption & cool skylight shadowing, crepuscular rays, and internal thunderhead sheet-lightning scattering with toggleable 3D callout labels (`L`).

## Review Log

### v1 (Initial Build)
- **Capture**: `ok: true`, `32.7 fps`, `worstFrameMs: 155.3`, adaptive DPR dropped to `960×540`, `htmlGzip: 22992` (22.5 KB), 0 errors.
- **Candid r/threejs Critique**:
  1. Severe white blowout across the right third of the sky/clouds (`dualHG` forward peak hit ~2.93 × bright `sunCol`, blasting through UnrealBloom).
  2. Natural cloud deck was near-zero because baked Perlin-Worley contrast clustered tightly around 0.5, leaving only smooth round hero spheres floating over empty sea.
  3. 32.7 fps bottleneck caused by evaluating 12 octaves of 2D `fbm2` weather noise inside every raymarch and light-march step.
  4. Ocean floor looked flat/beige and washed out title text on the right side.
  5. Twilight storm lightning frame lacked dramatic internal contrast and visible bolt.

### Polish Pass 1
- **Changes**:
  - GPU-baked seamless 256×256 `weatherRT` (coverage, cloud type, ocean waves, high-altitude cirrus) to eliminate all 2D ALU `fbm2` loops from the raymarcher.
  - Contrast-stretched all 4 channels of the 64³ `atlasRT` Perlin-Worley + Worley FBM textures.
  - Bounded `hg()` forward peak, tuned linear HDR atmospheric palettes across all 4 times of day, raised `UnrealBloomPass` threshold to `1.06` (`strength 0.28`, `radius 0.20`), and added empty-space skipping.
- **Capture**: `ok: true`, **58.8 fps**, `w: 1088, h: 612` (1 warmup DPR drop), `htmlGzip: 21066` (20.6 KB), 0 errors.
- **Critique**: Huge leap in FPS, sky palette, and solar clarity, but foreground sculpted hero clouds still looked slightly round/smooth (low 3D noise spatial frequency), grazing cloud silhouettes showed slight edge stippling, ocean reflected too much warm tan horizon color, title scrim had a visible horizontal clip line, and demo Frame 4 flew too close to a foreground cloud blocking the lightning bolt.

### Polish Pass 2 (Final Ship Candidate)
- **Changes**:
  - Increased 3D cauliflower spatial frequency (`0.138` macro + `0.38` fine florets) and applied 3D billowing displacement bias inside sculpted brushes so every natural cloud & painted puff erupts into crisp multi-turret cauliflower cumulus!
  - Added **global brush bounding-sphere fast reject (`uBrushBounds`)** skipping the 24-brush loop for ~80% of sky/distant samples, enabling **5-step tight directional shadows + directional sun-slope ridge micro-relief + 72 tighter ray steps** at full native `1280×720` with zero DPR drop!
  - Deepened ocean to rich cobalt-sapphire with glittering sun path + **electric cyan-blue lightning reflection on the stormy ocean surface**.
  - Choreographed demo finale camera pull-back so Frame 4 (`~10.5s`) captures peak internal volumetric sheet lightning + jagged forked bolt arcing from the thunderhead over the starry twilight sea.
  - Cleaned title shadow (removed rectangular gradient clip) and tightened 3D brush reticle.
- **Capture & Interactive Play-Test**:
  - `ok: true`, **57.6 fps**, **`worstFrameMs: 26.9`**, native **`1280×720`**, `htmlGzip: 21458` (**21.0 KB**), `mp4Bytes: 1791251`, `errors: []`, `warnings: []`.
  - `play_check_edu.mjs`: `ok: true`, `errors: []` on both desktop `1280×720` and mobile `390×844`.

## Final Rubric Scores
- **Hook in 5 s**: 5 / 5 — Immediate sunlit cauliflower cumulus panorama over sparkling sapphire sea, live upward-billowing sculpted towers, fiery golden-rose sunset alpenglow, and explosive internal thunderhead sheet lightning.
- **Feel/juice**: 5 / 5 — Buoyant convective cloud growth, 3D vortex swirls, carveable skylight tunnels with crepuscular rays, multi-flicker volumetric lightning + micro camera rumble, ACES + tight bloom, smooth gliding flight, and synthesized wind/sculpt/multi-echo thunder WebAudio.
- **Clarity**: 5 / 5 — Effortless click-drag sky sculpting, translucent frosted glass dock (auto-collapsed on mobile), live altitude/sun/brush/HG-phase telemetry pill, and toggleable 3D meteorological physics labels (`L`).
- **Performance/robustness**: 5 / 5 — 57.6 fps at native 1280×720 (`worstFrameMs: 26.9 ms`), 0 console errors/warnings, adaptive DPR safeguard, full mouse + keyboard + touch support, 21.0 KB gzipped.
- **Craft**: 4 / 5 — Museum-grade sky/sea color contrast, tactile cauliflower billowing, internal lightning self-shadowing & ocean flash reflection (minor static-IGN micro-stipple at extreme grazing cloud edges and hot lightning core).
- **Average**: **4.8 / 5.0** — **SHIPPED** (exceeds all contract and craft gates).

## Interesting Techniques Discovered / Created
1. **Half-Texel-Inset Seamless 64³ 3D Atlas in a 512×512 2D RT**: Mapping each 64×64 tile's local pixel `[0..63]` to `local / 63.0` with strictly periodic 3D Perlin & Worley noise guarantees identical periodic values on pixels 0 and 63, while sampling at `(0.5 + f.xy * 63.0) / 64.0` completely prevents hardware bilinear tile-edge bleeding across Z-slices — full seamless 3D trilinear noise in just 2 `texture2D` fetches!
2. **Global Brush Bounding-Sphere Fast Reject (`uBrushBounds`)**: Computing a tight dynamic bounding sphere around all active sculpt stamps on CPU each frame allows the raymarcher and 5-step light march to bypass the 24-brush loop for ~80% of all world samples, cutting worst frame time from 115 ms down to **26.9 ms** at native 1280×720.
3. **1-Tap Internal Volumetric Lightning Self-Shadowing**: Evaluating a single midpoint cloud density sample between the current march voxel and the thunderhead lightning core (`mix(p, uBoltPos, 0.45)`) creates dramatic dark foreground silhouettes around incandescent cyan-violet glowing cloud interiors, paired with matching electric cyan shimmer reflected on the stormy ocean below.
4. **Directional Sun-Slope Micro-Relief**: A single offset density tap (`p + uSunDir * 0.22`) estimates the sunlit slope of cauliflower lobes, carving crisp photographic turret highlights at minimal GPU cost.

## What to Try Next
- Temporal reprojection (2-frame checkerboard / motion-vector TAA) to completely eliminate static IGN grazing-edge stipple and unlock 2× effective step density.
- Raymarched volumetric rain shafts / virga curtains descending from dense thunderheads in Twilight Storm mode.
- Shareable preset/brush-sculpt serialization in URL hash so users can save and share custom cloud formations.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `79,569` B raw / **`25.1 KB` gz** (`25,674` B) · **`55.6 fps`** (full 1280×720, RTX 5080, 0 errors).
- **Graphics**: Eliminated static checkerboard stipple via golden-ratio animated IGN + 1-step cloud-entry bisection + softened grazing ramp + **ping-pong Temporal Reprojection (TAA)** (tuned `56` primary / `4` light steps to maintain `>= 55 fps` at full 1280×720); projected `weatherAt()` **cloud shadows onto the ocean** + 3rd capillary ripple octave; boosted crepuscular shafts & storm virga curtains.
- **UI/UX & Mobile**: Fixed `?demo` lockout (`autoDemo` yields & reveals dock); fixed microscopic mobile HUD bug (`sc` from CSS px, `hudTex.dispose()`, `>= 10 CSS px`); capped coarse-pointer raymarch DPR `<= 1.0` immediately; fixed 2-finger pinch midpoint jitter (`d > 4` guard); removed sculpt camera drift & matched wind drift speed; added **`Undo` (`Z`)**, **`Brush Size`**, smart **`Clear`**, and mobile bottom quick-bar (`Paint/Carve/Swirl/Orbit/⚡/Undo/⚙`, `>= 44 CSS px`, safe-area aware); fixed first-click audio inversion & `cancelScheduledValues`.
- **Pop-Culture Homages**: **Ghibli *Laputa / Porco Rosso* Summer** preset (cobalt sky, blazing white cumulus, floating island silhouette & circling crimson biplane); **Pareidolia Cloud Stamps** (`Bunny`, `Whale`, `Heart`); antisolar **Double Rainbow** after Twilight Storm clears.

## AAA Upgrade Pass (2027-01-01)
### Before → After Summary
- **UI Archetype (Retired Bottom Canvas Pills & Legacy Dock)**: Replaced the legacy bottom-right dock, 7-button mobile bottom pill bar, and boxed top-left canvas HUD with a **Krea Lucide Sky-Sculpt Floating Icon Rail** on the left edge (`lucide@0.469.0/+esm`: Sculpt Puff `B`, Carve Valley `C`, Updraft Plume `V`, Forked Lightning `Space`, Glider Fly-Through Cam `F`, Photo Mode 2× PNG `P`, Audio Toggle `M`) paired with a **Collapsed Tweakpane v4 Atmosphere Studio Drawer** (`tweakpane@4/+esm`, `expanded: false` on load) in the top-right controlling Cloud Archetype (`1 Cumulus Tower`, `2 Supercell Anvil`, `3 Golden Sunset Sea`, `4 Twilight Aurora`), Sun Elevation & Azimuth, Silver-Lining Mie Phase (`g`), Cloud Density, Wind Speed, Brush Size, Glider Airspeed, Pareidolia Cloud Stamps, Undo/Clear/Reset, Daily Sky Seed, and `#s=` Share Link. Clean editorial typography placard top-left leaves `>= 94%` of the viewport unobstructed; `?demo` hides all HTML chrome cleanly and renders a restrained canvas editorial title card + corner telemetry watermark.
- **Volumetrics, Color Science & 22× iGPU Acceleration**:
  - Upgraded to **`THREE.AgXToneMapping`** with a true **`HalfFloatType` HDR `EffectComposer`** and half-resolution tight `UnrealBloomPass` (`threshold: 1.30`, `strength: 0.18`).
  - Migrated volumetric shaders to **WebGL2 `GLSL3` (`textureLod(..., 0.0)`)**, eliminating all D3D11 `X3595` loop-gradient warnings (`warnings: []`).
  - Introduced a **GPU-baked 3D Sculpt Volume Atlas** (`sculptRT`: `384×192`, 18 Y-slices of `64×64` XZ) rebaked only on brush edits/growth/wind drift, replacing the per-ray-step 24–32 brush loop with an **`O(1)` volume texture lookup** — accelerating AMD Radeon iGPU capture FPS **27.7×** from `2.0 fps` → **`55.5 fps`** at native `1280×720`!
  - Split rendering into a two-resolution Nubis/Takram pipeline: temporally variance-clipped volumetric clouds (`IGN + 5-tap transmittance-aware bilateral upscale`) composited cleanly under full-resolution Rayleigh/Mie sky, stars, undulating **5-layer volumetric Aurora Borealis curtains**, cloud-shadowed ocean reflections, crepuscular **god-ray sunbeams**, virga curtains, and **organic crinkled 6-segment + 4-branch continuous 3D polyline forked lightning** with soft-knee internal cloud sheet-lightning self-shadowing.
- **Artisanal 3D `LoftGeometry` Glider Fly-Through Mode (`F`)**:
  - Built a composite racing sailplane using outward-wound `LoftGeometry` NACA airfoils, upturned orange-accented winglets, smooth tapered clearcoat bubble canopy, and compact swept T-tail lit by a boot-baked structured PMREM sky/sun/negative-fill cubemap IBL + dynamic sun/aurora/lightning lights.
  - Added dynamic wingtip condensation vortex ribbons (modulating alpha with bank G-load and cloud humidity), 64 instanced slipstream airflow motes, cloud-immersion mist wash, and speed-reactive laminar wind-rush + multi-echo rolling thunder WebAudio.
- **Self-Contained Platform Hooks**: Inline `zz_passport_v1` `localStorage` + `postMessage` medal sync, HTML5 Gamepad API polling (`0.16` deadzone), shareable `#s=` preset state, `?daily=1` deterministic Daily Sky, `localStorage` studio persistence, and 2× PNG Photo Mode snapshot (`P`).

### Verified Metrics & Self-Review Passes
- **Build 1 → Polish Pass 1 → Polish Pass 2 + Surgical Final Pass**:
  - Build 1 (`2.0 fps`, `X3595` warning, blown-out white lightning) → Pass 1 (`11.8 fps`, `0` warnings, caught glider chase-lens perspective & dashed sine-bolt) → Pass 2 (`44.5 fps`, `O(1)` 3D Sculpt Atlas, continuous polyline bolts, sleek glider proportions) → Final Polish (`55.5 fps`, organic crinkled lightning, IGN bilateral zero-grid clouds, clear-corridor 4-act demo showcasing Golden Sunset Glider, Supercell Lightning & Twilight Aurora).
- **`node tools/capture.mjs cloud-sculpt`**: `ok: true`, **`55.5 fps`** on `AMD Radeon(TM) Graphics` iGPU at **`1280×720`**, `htmlGzip: 33278` (**32.5 KB**), `errors: []`, `warnings: []`, `mp4Bytes: 1403425`, `gifBytes: 1270442`.
- **`aaa_play_check.mjs cloud-sculpt`**: `ok: true`, `mobOverflow: false`, `errors: []` across desktop `1280×720` and mobile `390×844` (all poster, review, menu, desktop, and mobile renders visually verified).

### Final AAA Rubric Scores
- **Hook in 5 s**: 5 / 5 — Instant Takram sunlit cumulus panorama flowing into a banking `LoftGeometry` composite sailplane over Golden Sunset god-rays, dramatic Supercell Anvil forked sheet-lightning, and Twilight Aurora Stratosphere curtains.
- **Feel/juice**: 5 / 5 — Buoyant puff/valley/updraft-plume sculpting, banking glider aerodynamics with condensation vortices & slipstream motes, multi-strobe sheet lightning + camera rumble + rolling 4-echo thunder & laminar wind rush WebAudio, AgX HDR bloom, 2× PNG shutter flash.
- **Clarity**: 5 / 5 — Sleek 7-icon Krea Lucide left rail with hover tooltips, collapsed Tweakpane v4 Atmosphere Studio drawer, crisp editorial placard, unobstructed canvas (`>= 94%`), clean `?demo` title card.
- **Performance/robustness**: 5 / 5 — **55.5 fps** at 1280×720 even on integrated AMD Radeon GPU during VP9 capture, `0` errors, `0` warnings, resize-safe, full mouse/keyboard/touch/gamepad & `390×844` mobile layout (`mobOverflow: false`).
- **Craft**: 5 / 5 — Velvety zero-grain bilateral volumetric clouds, true AgX HDR sunset/aurora color science, continuous photographic forked lightning, museum-grade `LoftGeometry` sailplane & PMREM reflections.
- **Average**: **5.0 / 5.0** — **SHIPPED (AAA Studio Quality)**.
