# Mesh Slicer (`mesh-slicer`)

## Brief — Change / Preserve / Proof
- **Change**: Build a self-contained single-file Three.js (`three@0.188.0`) real-time arbitrary-plane 3D triangle-mesh slicer in `x/mesh-slicer/index.html` and document design, review log, and metrics in `x/mesh-slicer/NOTES.md`.
  - 5 closed watertight procedural sculptures with contrasting exterior and luminous volumetric interior core materials (`vec4 aOrigPos`-space 3D procedural PBR shaders):
    1. **Basalt-Amethyst Crystal Geode** (volcanic obsidian basalt shell -> banded agate rind + sparkling royal amethyst crystal druzy core)
    2. **Glazed Donut Torus** (golden toasted pastry + berry drip glaze & sprinkles -> porous honey brioche crumb + crust & glaze lip)
    3. **Gold-Veined Marble Column** (fluted Calacatta marble -> blazing 24k molten-gold kintsugi arteries)
    4. **Faceted Ruby Star** (watertight 12-point stellated dodecahedron -> sparkling crimson faceted ruby heart)
    5. **Layered Terracotta Vase** (ribbed amphora -> concentric polychrome nerikomi clay strata & kiln amber core)
  - Exact arbitrary-plane 3D triangle clipping with order-independent edge interpolation and symbolic vertex perturbation, multi-loop cut-edge stitching, hole-bridged 2D ear-clipping cross-section cap triangulation, signed-tetrahedron volume/CoM recentering, and recursive re-slicing of every resulting half.
  - Impulse-based 26-direction extremal convex-hull rigid-body tumbling physics on a sunlit honed Roman travertine gallery pedestal + fluted drum + limestone studio floor, piece-to-piece clatter, 32ms cleave hit-stop, HDR circular soft-core spark bursts, micro-shake, and WebAudio laser-katana zip + sculpture-specific cleave chimes + mass-pitched tumbling clacks.
- **Preserve**: Left `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` folders untouched. All Experience Contract must-haves verified (`three@0.188.0` static import map, `window.__ready`, `?demo` attract mode yielding on input, CanvasTexture HUD rendered post-post-processing, mouse + keyboard + touch controls, `R` clear, `M` mute, zero errors, `57.9 fps >= 55`, `26.5 KB <= 30 KB` gzipped).
- **Proof**:
  - `node tools/capture.mjs mesh-slicer`: exit `0`, `ok: true`, `errors: []`, `warnings: []`, `fps: 57.9`, `htmlGzip: 27087` (`26.5 KB`).
  - Interactive play-test `play_check_any.mjs mesh-slicer`: exit `0`, `ok: true`, `errors: []` on both desktop (`1280×720`) and mobile (`390×844`).
  - Visual inspection completed across v1, Polish Pass 1, and Polish Pass 2 (`media/mesh-slicer.jpg`, `tmp/review/mesh-slicer_1..4.jpg`, desktop & mobile play-test screenshots).

## Inspiration
- Tactile real-time 3D mesh slicing showcases on r/threejs & r/gamedev (Fruit Ninja / Metal Gear Rising blade-mode precision), blended with museum lapidary amethyst geodes, kintsugi gold-veined marble, and Nerikomi layered pottery on a sunlit architectural gallery pedestal.

## Review Log

### v1 Baseline Review
- **Metrics**: `ok: true`, `errors: []`, `fps: 53.9` (below 55 target), `htmlGzip: 32107` (`31.4 KB` — over 30 KB cap), `readyMs: 9854`.
- **Visual critique (top issues)**:
  1. Overexposed white-out lighting & fog: bright travertine albedo (`#dfd4c5`) + stacked lights (`2.45 + 0.72 + 0.88 + 0.42`) pushed diffuse surfaces above the `0.94` bloom threshold, washing out the pedestal, marble column, and donut crumb into milky haze.
  2. Basalt exterior looked pale grey with a uniform Voronoi grid instead of deep obsidian basalt; marble column vanished into white-on-white.
  3. Bottom canvas controls hint overlapped HTML buttons on both desktop (`H - 76`) and mobile (`H - 134`).
  4. 10 separate shaders with 27-tap 3D Voronoi + 4× MSAA hurt FPS (`53.9`) and bloated gzip size (`31.4 KB`).
  5. Poster frame (`4.8s`) caught the donut just before slice #3.
- **v1 Scores**: Hook 3.0 · Feel 3.5 · Clarity 3.5 · Perf 3.0 · Craft 2.5 · **Avg 3.1**

### Polish Pass 1
- **Fixes**:
  - Recalibrated sunlit architectural gallery lighting (`toneMappingExposure = 0.96`, `UnrealBloomPass` threshold `1.14`, warm architectural plaster backdrop, medium honed travertine pedestal + darker limestone floor) eliminating all diffuse white-out.
  - Replaced 10 separate shaders + 27-tap Voronoi with **2 shared volumetric PBR shaders** (`sharedExtMat`, `sharedCapMat`) reading `sculptId` from `vec4 aOrigPos.w` and fast 8-tap 2×2×2 cellular noise.
  - Fixed HUD controls-hint positioning cleanly above `.dock` (desktop) and `.top-bar` (mobile) with zero overlap; moved demo donut cleave to `3.72s` so the `4.8s` poster captures mid-air cleavage above glowing amethyst halves; tightened code to `26.2 KB` gzipped.
- **Metrics**: `ok: true`, `errors: []`, `fps: 55.9`, `htmlGzip: 26811` (`26.2 KB`), `worstFrameMs: 705.3`.
- **Remaining issues spotted visually**:
  1. Frame 1 (`mesh-slicer_1.jpg`) showed a tiny `0.01`-scale spawning dot instead of the full-scale hero geode.
  2. Uniform post-cut `uHeat` glow washed out the freshly sliced Donut brioche pores and Ruby Star crystal facets into pale flat pastel.
  3. Lathe UVs wrapped pedestal travertine veins into concentric wood-like rings instead of straight architectural slab veining.
  4. First-slice lazy compilation of `sharedCapMat` caused a `705ms` spike, and multiple branch-local `fbm`/`cell3` calls slowed HLSL compile (`readyMs: 15.9s`).
  5. Upper half of cleaved donut grazed top viewport border at `camDist: 5.55`.

### Polish Pass 2 (Final)
- **Fixes**:
  - Spawn initial hero sculpture at instant 100% scale so Frame 1 opens heroically and cleaves cleanly in the first second.
  - Hoisted a single shared `fbm` + `cell3` call outside the `id` branches in both volumetric PBR shaders AND pre-warmed `sharedCapMat` via `renderer.compile(scene, camera)` before `window.__ready = true` — boosting FPS to **`57.9`** and cutting `worstFrameMs` by more than half.
  - Replaced flat cap heat wash with perimeter-focused laser sear, exposing crisp porous honey-brioche crumb + golden crust + berry glaze rim on the Donut and razor-sharp sparkling crimson Voronoi crystal facets on the Ruby Star.
  - Remapped pedestal tabletop top-face UVs to planar top-down coordinates for authentic straight-grained Roman travertine slab veining; pulled `camDist` to `5.95` so both flying halves frame cleanly inside the viewport; tuned electric-cyan laser blade halo.
- **Final Metrics**: `ok: true`, `errors: []`, `warnings: []`, `fps: 57.9`, `htmlGzip: 27087` (`26.5 KB`), `play_check_any.mjs` desktop & mobile `ok: true`.

## Final Rubric Scores
- **Hook in 5 s**: `5.0 / 5`
- **Feel / juice**: `4.8 / 5`
- **Clarity**: `4.8 / 5`
- **Performance / robustness**: `4.7 / 5`
- **Craft**: `4.9 / 5`
- **Average**: **`4.8 / 5`** — **Verdict: `shipped`**

## Interesting Techniques Discovered / Created
- **`vec4 aOrigPos` Volumetric Material Space**: Storing each vertex's original sculpture-space 3D coordinate `(ox, oy, oz)` plus `sculptId` in `.w` and linearly interpolating it across every clipped triangle edge lets just **2 shared `MeshStandardMaterial` programs** (exterior + cap) render 5 totally distinct 3D solid materials whose mineral veins, agate bands, donut glaze drips, and clay strata align continuously across unlimited recursive cuts with zero UV seams.
- **Order-Independent Canonical Edge Clipping + Symbolic Perturbation**: Sorting edge endpoints lexicographically before computing `t = s0 / (s0 - s1)` ensures adjacent triangles produce bit-identical intersection vertices, while symbolic perturbation (`|s| < 1e-5 => ±1e-5`) eliminates coplanar degenerate edge cases so directed cut segments always stitch cleanly into closed loops (including multi-loop torus cuts and concave stellated ruby cross-sections) for hole-bridged 2D ear-clipping triangulation.
- **Signed-Tetrahedron CoM Recentering + 26-Direction Extremal Hull Physics**: Recomputing exact polyhedral volume & center of mass after every cut and sampling extremal hull vertices along 26 cardinal/diagonal axes gives authentic asymmetric polyhedral tumbling, flat-face settling, and pedestal-lip drops in ~100 lines of zero-dependency JS.

## What to Try Next
- Live glowing intersection contour projected onto the sculpture surface during drag before release.
- Slow-motion "blade time" toggle (`Shift`/hold) to carve multi-slice geometric sculptures mid-air before gravity resumes.
- Optional "Assemble / Reverse Time" rewind button that magnetically re-joins sliced halves along their cut seams.
