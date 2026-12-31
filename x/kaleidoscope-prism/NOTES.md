# Brass Kaleidoscope (`x/kaleidoscope-prism`)

Series #124 — *Cabinet of Horology & Lost Inventions*

## Brief (Change / Preserve / Proof)

- **Change**: Build a self-contained single-file Three.js experience (`x/kaleidoscope-prism/index.html`) presenting a dual-mode Victorian engraved brass kaleidoscope:
  1. **Inside Eyepiece Optical Chamber (default view)**: 40 physically simulated cut gemstones, Venetian millefiori glass murrine discs, 24k gold-leaf filigree flakes, and iridescent liquid-oil droplets tumbling under rotational barrel gravity inside a circular glycerin object cell, rendered at `1024×1024` HDR (`HalfFloatType`) in a single instanced draw call (`cellRT`) and folded through 4 exact GLSL multi-mirror optical geometries (`1` 60° Equilateral 3-Mirror Infinite Tessellation, `2` 36° Isosceles 10-Fold Cathedral Rose Star, `3` 90° / `(2,4,4)` Byzantine 8-Fold Stained-Glass Vault, `4` 3D Ray-Traced Tapered 6-Mirror Brewster/Novascope Tunnel) with real front-surface bounce attenuation, beveled mirror seams, 3-channel flint-glass chromatic dispersion, 3 curated jewel chambers (`Venetian Gems`, `Liquid Oil & Dichroic`, `Pressed Botanical`), and a rotating diamond-knurled antique brass eyepiece bezel with engraved vernier ticks.
  2. **External 3D Victorian Brass Kaleidoscope (`V` toggle)**: Sculpted 3D engraved brass & inlaid mahogany barrel with procedural celestial filigree `CanvasTexture` + bump map (`"LONDON · NO. 124 — PATENT OPTICAL PRISM · 1851"`), knurled brass collars, turned brass pedestal & crimson-velvet swivel cradle on a seamless varnished mahogany table with organic prism caustics, counter-rotating spoked Tiffany stained-glass side carousel wheel, live front jewel cell disc, and live glowing optical mosaic shining inside the flared brass eyepiece cup.
  3. **Tactile Controls & Audio**: Circular crank / drag / wheel / arrow barrel turning, `Space` shake cascade, `1–4` mirror geometries, `C` chamber swap, `V` view toggle, cold-`M` safe WebAudio glass-bead collision chimes + velvet brass sleeve whisper, `R` reset, `?seed=` deterministic jewel seeding, `?demo` 14s showcase choreography, and aspect-matched post-bloom `CanvasTexture` HUD.
- **Owned paths**: `x/kaleidoscope-prism/index.html`, `x/kaleidoscope-prism/NOTES.md`, `media/kaleidoscope-prism.*` (via `tools/capture.mjs`).
- **Preserve**: Untouched `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` directories. Full Experience Contract compliance (`three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, `touch-action: none`, `>= 42px` mobile touch targets, resize-safe HUD texture disposal/recreation, `dt <= 0.05`, tight selective `UnrealBloomPass` at `threshold = 1.14`, `<= 25 KB` gzipped, `>= 58 fps`, 0 errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs kaleidoscope-prism --seconds 14` — exit 0, `59.1 fps`, `worstFrameMs: 30.6 ms`, `htmlGzip: 23,573 B (23.0 KB)`, `0` errors, `0` warnings; visually inspected `media/kaleidoscope-prism.jpg` and all 4 `tmp/review/kaleidoscope-prism_*.jpg`.
  2. Live Playwright playtest (`kaleido_playtest.mjs`, Chrome D3D11) WITHOUT `?demo` at `1280×720` and `390×844` exercising cold-`M` mute (`audioCreated: false`), unmute, circular drag spin, `Space` shake, mirrors `1–4`, `C` chamber cycling, `V` External 3D view + orbit drag, `R` reset, and mobile button touch targets (`69×42` and `88×42`); visually inspected all 7 screenshots.

## Inspiration
- Sir David Brewster's 1816 optical patent & 1850s London parlor brass table kaleidoscopes on turned swivel pedestals with dual stained-glass object wheels.
- Contemporary tapered front-surface mirror optical sculptures (Novascopes) and Venetian murrine glasswork.

## Review Log

### v1 Capture & Live Playtest Critique
- **Metrics**: `47.8 fps`, `worstFrameMs: 2786.3 ms`, `htmlGzip: 26,497 B (25.9 KB)`, 1 warning (`PCFSoftShadowMap` deprecated in `three@0.188.0`).
- **Top issues identified on real screenshots**:
  1. **Linear-vs-sRGB washout**: Jewels & brass eyepiece ring were authored in sRGB while rendered inside linear HDR `EffectComposer` + ACES + `OutputPass`, turning ruby/sapphire/emerald into milky pastels and burnished brass into pale cream.
  2. **Mobile portrait framing bug**: Eyepiece scale divided instead of multiplied by `aspect.x`, cropping the brass bezel off `390×844`.
  3. **Mid-demo shader stall (`2.78 s`)**: First-render compilation of the 36-object fragment loop inside `scene3D` tanked FPS to `47.8`.
  4. **External 3D lighting & table horizon**: Over-bright spotlight blew out the brass barrel specular; circular tabletop had a sharp edge against black and a striped pinwheel caustic; pedestal foot clipped bottom edge.
  5. **UI layout**: Desktop bottom pill wrapped `Space Shake` onto a 2nd row; mobile duplicated the chamber button into 3 rows; toast pill overlapped the upper brass bezel; `window.__state().barrelDeg` captured frame-1 closure value.

### Polish Pass 1 (True Linear HDR Color Space + 3D Studio Upgrade + UI Fix)
- Converted all jewel palettes, velvet optical cavity, and brass bezel BRDF to true linear HDR space (deep ruby/sapphire/emerald/citrine stained glass, obsidian velvet, rich antique burnished brass).
- Replaced `PCFSoftShadowMap` → `PCFShadowMap` (`0` warnings), fixed mobile portrait eyepiece scaling & 2-row dock, lowered `keyLight` (`36 → 16`), deepened barrel engraving patina, expanded seamless fog-blended mahogany desk, replaced pinwheel caustic with 6-lobe jewel prism caustics, and added the counter-rotating Victorian spoked stained-glass side carousel wheel.
- **Result**: Dramatically richer museum-grade visuals (`0` warnings, `23.1 KB` gzipped), but the 36-iteration loop in two shaders still kept `fps: 52.8` and `worstFrameMs: 1525 ms`.

### Polish Pass 2 (HDR `1024×1024` `cellRT` Instanced Architecture + Chromatic Dispersion + Final Polish)
- Refactored the 40 physically tumbling jewels into a single `InstancedMesh` draw call rendered into a `1024×1024` `HalfFloatType` `WebGLRenderTarget` (`cellRT`) — eliminating the 36-iteration pixel loop entirely while enabling real 3-channel flint-glass chromatic dispersion across all 4 mirror geometries and sharing the exact live jewels across the eyepiece lens and front brass wheel!
- Upgraded eyepiece bezel knurling to crisp diamond-milled horological cross-hatching, unrolled the 3D Tapered Tunnel 6-mirror ray-tracer without dynamic array indexing, warmed up all passes prior to `window.__ready = true`, tuned External 3D demo camera sweep (`yaw -0.96 → -0.58`) so both the glowing eyepiece mosaic and spoked stained-glass side wheel shine simultaneously, and lifted the mobile controls hint cleanly clear of the bottom dock (`cssH - 144`).
- **Final Metrics**: **`59.1 fps`**, **`worstFrameMs: 30.6 ms`**, **`htmlGzip: 23,573 B (23.0 KB)`**, **`0` errors**, **`0` warnings**.

## Interesting Things Discovered / Created
- **Linear HDR vs. sRGB in Post-Processed Shaders**: Authoring procedural jewel and metallic colors directly in linear HDR (with low dark-channel values `0.008–0.025` for velvet/shadows and `>1.2` strictly reserved for pinpoint facet-edge dispersion glints) makes ACES + selective `UnrealBloomPass` (`threshold 1.14`) produce authentic backlit stained-glass saturation instead of milky pastel bloom.
- **Single-Draw `1024×1024` `HalfFloatType` `cellRT` + Mirror Folding**: Rendering the 40 tumbling jewels once per frame via a single `InstancedMesh` into an HDR render target cut worst-frame latency from `2,786 ms` → `30.6 ms` (`59.1 fps` locked), eliminated heavy D3D11 loop-unrolling stalls, and made real 3-channel radial optical dispersion practically free.
- **Analytical 3D Ray-Traced Tapered 6-Mirror Brewster Cone**: Tracing rays inside a gently outward-flaring hexagonal silvered prism (`R(z) = 0.24 + 0.076·z`) guarantees rapid forward convergence in `<= 7` bounces while computing exact 2nd-closest-wall hexagonal corner seams analytically (`h1+h2+h3 - max - min`).

## Final Rubric Scores (1–5)
1. **Hook in 5 s**: **5 / 5** — Instant blazing Venetian rubies, emeralds, amethysts, millefiori flowers & gold filigree inside a macro-machined rotating antique brass eyepiece, transitioning to 10-fold liquid-oil rose star, 3D museum brass tube, and tapered 3D jewel corridor.
2. **Feel / Juice**: **5 / 5** — Real rotational gravity + viscous rim-catch physics, `Space` swirl cascade + micro-jolt, selective diamond-fire bloom, flint-glass chromatic dispersion, smooth Inside ↔ External 3D camera swoop, and collision-triggered pentatonic crystal glass chimes + brass sleeve whisper.
3. **Clarity**: **5 / 5** — Self-evident museum placard HUD, clean single-row desktop / 2-row mobile dock (`>= 42px` touch targets), keycap badges, live barrel° & mode telemetry, and non-overlapping transient feedback toasts.
4. **Performance / Robustness**: **5 / 5** — `59.1 fps` locked (`worstFrameMs: 30.6 ms`), `23.0 KB` gzipped, `0` console errors/warnings, cold-`M` safe audio, resize-safe HUD texture lifecycle, crisp desktop `1280×720` and mobile `390×844`.
5. **Craft**: **5 / 5** — True linear HDR stained-glass optics, exact reflection-group math across 4 distinct mirror chambers, procedural Victorian celestial brass engraving + bump map, mahogany grip, velvet swivel cradle, and glowing dual-wheel stained-glass carousel.

**Average: 5.0 / 5.0 — Verdict: `shipped` (Good Enough & Exceeds Target)**

## What to Try Next
- Optional webcam "Teleidoscope" mode feeding live camera frames through the 4 mirror chambers.
- Interactive custom jewel tray allowing users to drop specific gemstones, dried flowers, or custom stained-glass shards into the chamber.
