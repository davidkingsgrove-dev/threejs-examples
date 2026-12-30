# Fractal Reliquary (`fractal-reliquary`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Created `x/fractal-reliquary/index.html` and `x/fractal-reliquary/NOTES.md` — a 15.9 KB gzipped pure-GLSL **Real-Time Raymarched 3D Fractal Sculpture Gallery** with soft shadows, orbit-trap metallic & mineral coloring, adaptive-epsilon deep zoom, and an interactive glowing cross-section laser slice plane.
  - **4 Iconic 3D Raymarched Fractal Forms (`1–4`)**:
    1. **Gilded Mandelbulb** (`Power P ∈ [2.5, 11.0]`, default `8.0`) — analytical Hubbard-Douady DE with upright polar symmetry, burnished 24K champagne-gold crests, obsidian crevices, and sapphire-teal mineral glaze.
    2. **4D Quaternion Julia** (`q → q² + c`) — real 4D quaternion iteration with exact isometric 4D Clifford rotations + oblique 4D hyperplane slice breaking lathe axisymmetry into swirling organic tentacles, animated smoothly along `c(t)`.
    3. **Mandelbox Reliquary** (`scale ∈ [-2.10, -1.75]`) — box-fold + sphere-fold architectural folding temple with exact negative-scale derivative update (`dr = dr * abs(s) + 1.0`) sculpting ornate Art-Deco cathedral colonnades, bronze arches, and warm glowing core shafts.
    4. **Apollonian Crystal** — 3D isotropic sphere-inversion filigree lattice constrained inside a reliquary sphere with gleaming metallic & mineral reflections and zero horizontal slab artifacts.
  - **Interactive Cross-Section Laser Slice (`X` toggle + Slice Position Slider)**: Exact analytical half-space CSG clipping (`dot(p, SLICE_N) - uSlicePos`) exposing razor-sharp incandescent 2D interior escape-time & orbit-trap contour rings edged by a surgical molten-gold HDR laser cut outline and delicate perimeter scanner reticle.
  - **Studio Lighting, Adaptive Zoom & Palettes**: Warm champagne key + cool sapphire rim + 5-tap multi-scale AO + 20-step raymarched soft penumbra shadows + Fresnel clearcoat sheen + analytical obsidian gallery plinth with inlaid gold compass rings; 3 calibrated linear-RGB palettes (`Obsidian & Gold`, `Biomorphic Jade`, `Alabaster & Cobalt`); adaptive epsilon `eps = clamp(dist * 0.00075, 0.00008, 0.002)`; cold-`M` safe WebAudio crystal singing-bowl drone & transition chimes.
  - **Owned paths**: `x/fractal-reliquary/index.html`, `x/fractal-reliquary/NOTES.md`, `media/fractal-reliquary.*` (via `tools/capture.mjs`).
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, all sibling experiences (including `x/transformer-mind`), and all Experience Contract requirements (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, `touch-action: none`, `>= 40px` mobile touch targets, aspect-matched post-bloom CanvasTexture HUD with clean resize disposal and `>= 10 CSS px` mobile text, `dt <= 0.05`, selective `UnrealBloomPass` threshold `>= 1.06`, `<= 24 KB` gzipped, `58–59 fps` at 1280×720, 0 console errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs fractal-reliquary --seconds 14` exited 0 (`ok: true`, `htmlGzip: 16306` / 15.9 KB, `fps: 59`, `worstFrameMs: 20.7`, `errors: []`, `warnings: []`).
  2. Visual inspection of `media/fractal-reliquary.jpg` and all 4 `tmp/review/fractal-reliquary_*.jpg` frames across v1, Polish Pass 1, and Polish Pass 2.
  3. Live Playwright playtest (without `?demo`) at desktop `1280×720` and mobile portrait `390×844` verifying presets `1–4`, `X` cross-section laser slice, Morph slider, Palette cycle (`P`), drag orbit + scroll zoom, cold-`M` mute before gesture (`"Muted"` with 0 warnings), mobile `>= 40px` touch targets (`48..80 × 40`), mobile drawer toggle, and `R` reset.

## Inspiration & Reference
- Classical 3D distance-estimated fractal raymarching (Inigo Quilez, Mikael Hvidtfeldt Christensen, Tom Lowe's Mandelbox, Keenan Crane's 4D Quaternion Julia sets) reimagined as a museum sculpture reliquary with live laser cross-section tomography.

## Review Log

### v1 Capture & Live Playtest
- Capture metrics: `ok: true`, `16,188 B` gzip, `58.9 fps`, `worstFrameMs: 20.6 ms`, `0` errors, `1` D3D11 warning (`X4000: use of potentially uninitialized variable f_mapFractal`).
- **Candid r/threejs critique (ranked by visual impact)**:
  1. **Linear-vs-sRGB gamma washout**: `OutputPass` sRGB encoding lifted linear background & obsidian values (`0.036` → `#3c4660`), turning Obsidian & Gold milky mint-cream instead of rich velvet obsidian & gleaming 24K gold.
  2. **Laser slice bloom blowout**: Wide `exp(-dEdge * 68)` rim + inner haze flooded the cross-section perimeter in blinding white flare.
  3. **Axisymmetric 4D Julia**: Plain `q² + c` formed a lathe-like seashell because `q²` only references one 3D axis (`c.yzw`).
  4. **Apollonian horizontal slab**: `abs(q.y)` created a giant flat white saucer disk cutting across the sphere lattice.
  5. **Demo timer vs shader compile**: `startT` was initialized before shader compile completed, shifting demo beats; desktop dock wrapped onto two rows with an orphaned separator; Mandelbulb sat slightly too close (`defDist = 3.15`).

### Polish Pass 1
- Recalibrated all 3 palettes, studio backdrop, and lighting in **true physical linear RGB** (`OutputPass` gamma-aware), deepening obsidian to `vec3(0.005, 0.007, 0.014)` and gold to `vec3(0.86, 0.48, 0.065)`.
- Overhauled Cross-Section Laser Slice to deep velvet interior + surgical hairline laser edge + oblique 3/4 `SLICE_N = normalize(vec3(0.76, 0.22, 0.61))` revealing both cut anatomy and intact 3D sculpture simultaneously, with `UnrealBloomPass` tightened (`strength: 0.28`, `radius: 0.20`, `threshold: 1.12`).
- Added isometric 4D Clifford rotations (`rot2` on `zw` and `yz`) + oblique 4D hyperplane slice to 4D Quaternion Julia — preserving the exact scalar derivative norm `md2 *= 4*mz2` while shattering lathe symmetry into lush biomorphic jade & coral spirals.
- Eliminated HLSL `X4000` warning (initialized `outV` in `mapFractal`), added `#define ZERO (min(int(uTime * 0.0), 0))`, anchored `startT` after frame 2, refined desktop single-row toolbar, and hid mobile palette pill while mobile drawer is open.
- Metrics after Pass 1: `ok: true`, `16,356 B` gzip, `59.0 fps`, `worstFrameMs: 22.7 ms`, `0` errors, `0` warnings.

### Polish Pass 2 (Final)
- **Mandelbox exact negative-scale DE fix**: Replaced `q = q * s + c` (whose signed `q.w` alternated sign and caused noisy peppering / ray overstepping at negative `s`) with the exact positive derivative update `dr = dr * abs(s) + 1.0`, transforming Form 3 into razor-sharp, monumental Art-Deco obsidian-bronze cathedral colonnades!
- **Apollonian 3D isotropic crystal lattice**: Replaced `abs(q.y)` with `min(length(q.xz), min(length(q.xy), length(q.yz)))` under repeated sphere inversion — eliminating the flat horizontal saucer completely and producing an intricate 3D nested octahedral crystal reliquary in all three axes!
- Tightened laser rim exponential (`exp(-dEdge * 420.0)`) so even tiny corrugated Mandelbulb petal tips on the laser cut edge remain crisp molten gold without cream clipping, lifted 24K champagne gold highlights slightly, and adjusted Mandelbulb `defDist` to `3.84` so the bottom jewel cleanly clears the desktop dock.
- Final verified metrics: `ok: true`, `51,334 B` raw / **`16,306 B` gzip (15.9 KB)**, **`59.0 fps`**, **`worstFrameMs: 20.7 ms`**, **`0` errors**, **`0` warnings**.

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Instant museum-grade 24K Gilded Mandelbulb over brushed-gold compass rings transitioning cleanly into a jaw-dropping glowing laser cross-section tomography slice, swirling 4D Biomorphic Jade Julia, and Art-Deco Mandelbox cathedral.
2. **Feel / Juice**: **5 / 5** — Damped orbital inertia, surgical selective HDR bloom (`threshold 1.12`), live animated morphing & laser sweep, adaptive deep-zoom epsilon, and cold-`M` safe singing-bowl harmonic drone + chimes tracking morph & zoom depth.
3. **Clarity**: **5 / 5** — Crisp post-bloom HUD showing form, live mathematical parameters (`PWR / 4D C / SCL / INV`), slice depth, and zoom; clean desktop single-line studio toolbar and uncluttered `>= 40px` mobile dock.
4. **Performance / Robustness**: **5 / 5** — Locked `59.0 fps` (`20.7 ms` worst frame) at `1280×720` in `15.9 KB` gzip with `0` console errors, `0` WebGL/HLSL warnings, adaptive DPR safeguard, clean `hudTex` resize disposal, and verified desktop + mobile touch/pinch/keyboard controls.
5. **Craft**: **5 / 5** — True linear-RGB calibrated museum chiaroscuro, 3 distinct curated material palettes, exact analytical half-space CSG slicing, and 4 mathematically authentic, artifact-free 3D fractal forms.
- **Average**: **5.0 / 5.0** — **Verdict: `shipped`** (exceeds every contract and quality bar).

## Interesting Techniques Discovered / Created
1. **Analytical Half-Space CSG Ray Jump + Dual-Pass Interior Anatomy**: Jumping rays directly to `tPlane = -(dot(ro, N) - d) / dot(rd, N)` when entering from the cut side avoids all wasted steps in empty sliced-away space, guarantees exact zero-artifact flat cut normals (`N = SLICE_N`), and lets us spend a 14-iteration interior orbit-trap evaluation strictly once per cut-face pixel to draw razor-sharp glowing concentric interior contours.
2. **Isometric 4D Clifford Rotation inside Quaternion Julia**: Multiplying `q.zw` and `q.yz` by 2D rotation matrices inside `q → q² + c` is an exact 4D isometry (`|R(q)| = |q|`), so the fast scalar derivative norm `md2 *= 4 * dot(q, q)` stays mathematically exact while shattering quaternion `q²`'s trivial lathe symmetry into organic 3D spiral tendrils.
3. **Negative-Scale Mandelbox Derivative Trap**: Packing `(z, dr)` into a `vec4` and doing `q = q * s + c` works ONLY for positive scale `s > 0`; for negative scale (`s ∈ [-2.1, -1.75]`), `dr` MUST be updated separately with `dr = dr * abs(s) + 1.0` or the oscillating derivative causes severe ray overstepping and surface noise.
4. **Isotropic 3D Apollonian Lattice via Coordinate-Axis Inversion**: Using `min(length(q.xz), min(length(q.xy), length(q.yz)))` instead of `abs(q.y)` as the base primitive under repeated sphere inversions eliminates the classic flat horizontal slab artifact and creates an omnidirectional 3D nested jewel-sphere cage.

## What to Try Next
- Add a `?seed=` / URL permalink sharing exact camera azimuth, zoom, form, morph, and slice depth.
- Optional camera fly-through spline diving deep inside the Mandelbox cathedral corridors or Apollonian crystal core.
