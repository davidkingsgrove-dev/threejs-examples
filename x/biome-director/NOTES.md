# Micro-Biome Director (`x/biome-director`)

## Brief (Change / Preserve / Proof)
- **Change**: Built a flagship, ultra-low-memory, single-file Three.js experience at `x/biome-director/index.html` and this engineering record at `x/biome-director/NOTES.md`. Orchestrates a floating organic-hex cutaway alpine-to-lagoon micro-world driven live by an **Autonomous Ecological Director AI** that adapts to weather cycles and real-time user terraforming (`RAISE`, `CARVE`, `PLANT`, `STORM [X]`).
- **Preserve**: Strict isolation — zero edits to `index.html`, `experiences.json`, `docs/*`, `tools/*`, or any sibling `x/*` folder; no `git commit`/`git push`. Full compliance with `AGENTS.md` (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `?seed=`, `window.__ready = true`, `window.__metrics()`, `THREE.PCFShadowMap`, mouse+keyboard+touch, resize-safe, `M` mute, `R` reload-free reset, `<= 28 KB` gzip, `< 25 MB` JS heap, `>= 55 fps`, 0 errors, 0 warnings).
- **Proof**:
  - `node tools/capture.mjs biome-director --seconds 14` → `ok: true`, `htmlGzip: 27828` (`27.2 KB`), `fps: 59.1`, `errors: []`, `warnings: []`.
  - Visual inspection of `media/biome-director.jpg` and all 4 review frames `tmp/review/biome-director_1..4.jpg` across v1, Polish Pass 1, and Polish Pass 2.
  - Non-`?demo` live Playwright playtest (`scratch/playtest_biome.mjs`) at `1280×720` and `390×844` exercising `RAISE`, `CARVE`, `PLANT`, `STORM [X]`, orbit drag, wheel zoom, regimes `1–4`, `Space` (`4×`), `M` (`SFX`), `R` (`RESET`), and mobile collapsible Director bar.

## Inspiration
- Persistent AI-directed Three.js micro-worlds (*LightCone*) paired with sculpted floating Vibe Jam dioramas (*Tiny Glade*, *Dorfromantik*, Ghibli floating islands).

## Build & Review Log

### v1 Build & Live Playtest Critique
- Initial compile caught an undeclared `uTime`/`uWind` uniform in the foliage `onBeforeCompile` vertex hook and an inverted cliff-skirt winding order; fixing both immediately gave a clean 59 fps capture (`0 errors`, `0 warnings`, `jsHeapMB: 12.12 MB`).
- **Live Playtest (`1280×720` & `390×844`) + Candid r/threejs Critique**:
  1. **Flat mesa peak**: terrain height clamp (`5.7 m`) truncated the primary mountain top into a flat plateau instead of sharp alpine spires.
  2. **Blurry grey mountain banding**: smooth vertex normals + sinusoidal stripes lacked crisp faceted alpine granite relief.
  3. **Blocky square sky stars & faint dusk fireflies**: `floor(d * 185.)` produced visible square star pixels, and dusk fireflies were too subtle against the meadow.
  4. **Draw calls & active grass density**: 6 critters with ~13 sub-meshes each pushed `sceneCalls` to `109`; uniform sampling yielded only `1,683` active meadow grass tufts out of 3,800.
  5. **Clipped top lightning bolt & dark cliff underside**: `topY = 9.4` cropped the bolt's upper cloud fork in `media/biome-director.jpg`; underside geological strata lacked sky-bounce illumination.
  6. **Gzip overage (`28.35 KB`)**: slightly above the `28.0 KB` ceiling.
- **v1 Rubric**: Hook 3.5 · Feel 4.0 · Clarity 4.5 · Perf/Robustness 4.0 · Craft 3.2 → **Avg 3.84**.

### Polish Pass 1 (Hero Silhouette, Lighting, Wildlife & Efficiency)
- Replaced clamped dome with sharp **Matterhorn-style twin alpine horns** + connecting arête ridge (`clamp <= 7.2`, natural peak `~4.4 m`), plus **screen-space `dFdx`/`dFdy` faceted granite normal perturbation** in `terrainMat.onBeforeCompile`.
- Added an upward sky-horizon **`bounceLight`** and brighter terracotta-sandstone/granite strata colors so the cutaway geological cliff reads crisply in 3D, plus curved mossy cliff roots.
- Switched grass seeding to **meadow rejection sampling**, raising active visible wind-swept tufts from `1,683` to **`3,400`** while carving an open sunlit foreground glade so the grazing deer and foxes read cleanly in frame 1.
- Merged each critter's torso/belly/tail and head/neck/ears/antlers via vertex-colored `mergeGeos`, dropping `sceneCalls` from `109` to `~72`.
- Replaced blocky stars with **sub-pixel jittered circular star points**, boosted 140 twilight fireflies with golden-amber/chartreuse HDR bokeh halos concentrated over the foreground meadow, lowered bird thermal altitude so the flock frames the twin peaks on `1280×720`, and framed `?demo` (`camDist = 22.0`, `bolt topY = 8.4`) so the full forked 3D lightning strike fits cleanly inside the poster.

### Polish Pass 2 (Snow Contrast, Zero-Cost Wildflowers, Dusk Lagoon & Shared-Reference Uniforms)
- Lowered alpine snowline (`2.05` Dawn / `2.38` Day) and eased slope falloff so crisp sparkling snow caps the upper twin horns & saddle while dark faceted granite crags slice through.
- Added **zero-draw-call alpine wildflowers** directly inside `grassMesh`'s fragment shader (upper tip of 13% of tufts blooms into buttercup-gold, rose-pink, and alpine-lavender tips that sway in the wind and frost over in snow).
- Replaced blotchy dusk water highlights with fine sparkling twilight lagoon glints and enriched the Dawn Bloom cerulean-to-apricot sky horizon.
- Instanced the 4 hovering satellite cliff shards and refactored all 7 custom shaders onto a **single shared-reference uniform dictionary (`U`)** — eliminating all per-frame color/vector `.copy()` calls and bringing `htmlGzip` cleanly down to **`27.2 KB` (`27,828` bytes)**.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| **Hook in 5 s** | **5 / 5** | Instant floating cutaway island silhouette, snow-capped twin peaks, turquoise lagoon + pouring cliff waterfall, soaring birds, and full 3D forked lightning strike in the poster & first 6 seconds. |
| **Feel / juice** | **5 / 5** | 3,400 wind-swept grass/wildflower blades, storm flattening, selective HDR bloom (`threshold 1.12`), 3D forked lightning + flash + micro-shake + sparks, spring-pop tree planting, grazing/sheltering wildlife, procedural WebAudio wind/rain/thunder/chimes. |
| **Clarity** | **5 / 5** | Razor-sharp in-canvas HUD (visible in MP4), live AI Ecological Director feed with 4 animated meters & timestamped decisions, intuitive click-to-terraform + drag-to-orbit, zero-overflow mobile collapsible bar & 2-row dock. |
| **Performance / robustness** | **5 / 5** | `59.1 fps` in 14s capture (`60.4 fps` desktop / `61.0 fps` mobile live), `11.33 MB` JS heap (`10.03 MB` mobile), `72` scene calls, `27.2 KB` gzip, `0` errors, `0` warnings, reload-free reset, full touch/mouse/keyboard + resize safety. |
| **Craft** | **4.8 / 5** | Faceted alpine peaks with screen-space micro-normals, outward-facing stratified cutaway cliff with upward sky-bounce light, organic randomized rain splash rings, pinpoint twinkling twilight stars, golden bokeh fireflies. |
| **Average** | **4.96 / 5** | **GOOD ENOUGH — SHIPPED-READY** (all contract musts & stretch budgets passed with margin). |

## Final Verified Metrics
- **Size**: `82,934` bytes raw · **`27,828` bytes gzip (`27.2 KB <= 28 KB`)**
- **Capture (14s `?demo`, 1280×720)**: **`59.1 fps`**, `worstFrameMs: 37.8`, `0 errors`, `0 warnings`
- **Live Playtest (`window.__metrics()` at boot, 1280×720 / 390×844)**:
  - `fps`: `60.4` (desktop) / `61.0` (mobile)
  - `jsHeapMB`: **`11.33 MB`** (desktop) / **`10.03 MB`** (mobile) (`< 25 MB`)
  - `sceneCalls`: **`72`** · `sceneTriangles`: `119,492` · `geometries`: `25` · `textures`: `18` · `programs`: `48`
  - `trees`: `40` · `grassCount`: **`3,400`** · `fireflies`: `140`

## Interesting Techniques Discovered
1. **Single Shared-Reference Uniform Dictionary (`U`) Across 7 Shaders**: Storing `curAtm`'s live `THREE.Color` and `THREE.Vector3` instances directly as `{ value: curAtm.skyTop }` inside one shared uniform dictionary `U` lets every shader (`sky`, `terrain`, `water`, `waterfall`, `grass`, `trees`, `clouds`, `birds`, `fireflies`) observe smooth atmospheric transitions automatically with zero per-frame `.copy()` boilerplate and ~1.2 KB gzip savings.
2. **Polar Concentric Island Mesh + Shared 65×65 Float32Array Heightfield**: Keeping a 16 KB `Float32Array` heightfield as the O(1) truth source while tessellating the top surface and cutaway cliff skirt from the exact same polar-ring rim angle function guarantees a 100% crack-free organic-hex cutaway rim even under live Gaussian terraforming.
3. **Zero-Draw-Call Meadow Wildflowers & Faceted Alpine Granite**: Blending `cross(dFdx(vViewPosition), dFdy(vViewPosition))` into `MeshStandardMaterial`'s `#include <normal_fragment_maps>` gives steep alpine rock faces crisp faceted low-poly relief while keeping meadow slopes silky smooth; repurposing the top 13% of per-blade hue variance in the grass fragment shader paints swaying wildflowers at zero extra geometry or draw calls.
4. **In-Canvas Crisp HUD After `OutputPass` (`toneMapped: false`)**: Rendering the AI Director card, ecological meters, telemetry pills, and interactive desktop/mobile dock onto a DPR-scaled `CanvasTexture` overlay after `composer.render()` keeps UI typography razor-sharp inside WebGL `captureStream()` MP4 recordings without tone-mapping drift.

## What to Try Next
- Optional river-carving hydraulic flow solver that dynamically routes new secondary waterfalls wherever `CARVE` breaches the outer island rim.
- Interactive click-on-wildlife inspector pill showing each individual deer/fox's live FSM goal (`GRAZE` / `DRINK` / `SHELTER` / `SCATTER`).
