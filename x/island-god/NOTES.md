# Island God Game (`x/island-god`)

## Brief (Change / Preserve / Proof)
- **Change**: Self-contained single-file Three.js experience at `x/island-god/index.html` — a sunlit floating hex-tile island god-game (*Dorfromantik* / *Islanders* vibe) hovering over sparkling turquoise Gerstner ocean waves with animated shoreline foam. Players sculpt and grow a living archipelago by playing 3 glowing Choice Cards (`Sunlit Village`, `Ancient Forest`, `Windmill Farm`, `Volcanic Peak`, `Coastal Lighthouse`, `Coral Harbor`, `Cherry Grove`, `Blessed Rain`), triggering elastic tile spring pop-ups, adjacency synergies (`+SYNERGY` arcs, floating callouts, forest-adjacent log cabins & chimney smoke, spinning windmills, sweeping golden lighthouse beams, cruising sailboats, rainbow rain blossoms), shifting `Sunlit Day` / `Golden Hour` / `Lantern Dusk` ambiences, and WebAudio marimba/harp/ocean SFX.
- **Preserve**: Only `x/island-god/index.html` and `x/island-god/NOTES.md` created/edited (plus standard capture outputs in `media/` and `tmp/`). Gallery, backlog, handoff, log, tools, and sibling experiences remain completely untouched. Full Experience Contract verified (`three@0.188.0` static import map, `?demo` autopilot, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse + keyboard + touch + portrait 390×844 framing, `R` seed reset, `M` mute, zero errors, ≥55 fps, ≤30 KB gzipped).
- **Proof**:
  - Final capture (`node tools/capture.mjs island-god`): `ok: true`, `errors: []`, `warnings: []`, `fps: 58.2`, `htmlGzip: 28137` (`27.5 KB`), `readyMs: 2213`.
  - Final interactive play-test (`play_check_any.mjs island-god` without `?demo`, desktop `1280×720` + mobile `390×844`): `ok: true`, `errors: []`.
  - Visual inspection completed across v1, Polish Pass 1, and Polish Pass 2 (`media/island-god.jpg`, `tmp/review/island-god_1..4.jpg`, desktop & mobile interactive captures).

## Review Log

### v1 Capture & Play-Test (`58.7 fps`, `31.2 KB gz` — over 30 KB cap)
- **What worked**: Cozy tabletop composition, crisp glowing 3-card dock, floating `+SYNERGY` callouts, working desktop & mobile interaction with zero errors.
- **Critique (top issues identified from rendered frames)**:
  1. `htmlGzip` was `31,930 B` (`31.2 KB`), exceeding the `30 KB` cap — needed clean DRY refactoring.
  2. `shallow` tiles rendered flat beige hexagonal slabs that clipped awkwardly with passing ocean waves.
  3. Lighthouse volumetric beam cones were too wide/opaque at Dusk, washing across the sky.
  4. Cherry Grove blossom canopy had a blown-out white bloom hotspot caused by an interior PointLight + `0.94` bloom threshold.
  5. Ocean shoal mask used 64×64 circular distances, making shoreline foam soft/blurry around hex corners; camera angle hid the sunlit horizon & clouds.
  6. Seagull wings looked like straight rectangular bars and sailboats read too dark/pointy.
- **v1 Scores**: Hook 3.5 · Feel 4.0 · Clarity 4.5 · Perf/Robustness 4.0 (size breach) · Craft 3.5 — **Avg 3.9**.

### Polish Pass 1 (`57.3 fps`, `27.3 KB gz`)
- Refactored geometry builder (`makeGB` / `P()`) and synergy tables cleanly, bringing gzipped size down by ~4 KB to `27,999 B` (`27.3 KB`).
- Replaced flat `shallow` slabs with organic submerged coral reef heads & stepping pebbles inside a live **128×128 exact pointy-top hex-SDF (`sdHex`)** bathymetry/foam DataTexture.
- Raised `UnrealBloomPass` threshold to `1.06`, removed interior Cherry Grove PointLight, and darkened sakura shade gradients -> eliminated all milky bloom hotspots while keeping HDR windows/beacons/lava vibrant.
- Slimmed and angled the volumetric lighthouse beam downward over the water (`uStrength: 0.14–0.44`), sculpted curved billowing sailboat sails + crimson masthead pennants, and rebuilt seagulls with swept two-segment gull wings.
- **Critique after inspecting Pass 1 frames**:
  1. Volcanic Peak reused the downward-tapering cliff prism (`hexTap`), making its mountain tiers flare outward like a goblet instead of tapering inward into a volcano peak.
  2. Poster frame (`t ≈ 4.8s`) fired just before the Coastal Lighthouse appeared (`5.15s`), missing the iconic lighthouse in `media/island-god.jpg`.
  3. Camera elevation (`0.46`) still cropped the sunlit golden horizon on 16:9 desktop; Blessed Rain rainbow arch needed camera-facing orientation so its colors always face the viewer.

### Polish Pass 2 — Final (`58.2 fps`, `27.5 KB gz`)
- Added dedicated upward-tapering `hexPeak` geometry (`CylinderGeometry(0.54, 0.98, 1, 6)`) for Volcanic Peak with sloped glowing magma ribbons — dramatic true volcanic silhouette!
- Sharpened concentric lacy shoreline foam waves (`rimFoam + wave1 + wave2` in the ocean fragment shader).
- Lowered desktop camera elevation (`0.39`, `camTarget.y = 0.82`) and cloud ring altitude so the warm sunlit Golden Hour / starry Lantern Dusk horizon and drifting clouds frame the top of the viewport.
- Made the Blessed Rain miniature 6-band rainbow arch rotate smoothly toward `camAz`, tightened `?demo` pacing so the poster captures the glowing Coastal Lighthouse + golden sparkles + spinning windmills + villages + cherry grove + harbor pier + sailboats, and added a subtle dark outline/shadow to the title for crisp readability against bright skies.

## Final Rubric Scores (Good Enough = all ≥ 3, avg ≥ 3.8)
| Axis | Score | Notes |
|---|---:|---|
| 1. Hook in 5 s | **5.0** | Immediate sunlit hex archipelago charm, sparkling turquoise reef, animated hex-hugging foam, spinning windmills, glowing lighthouse, volcanic peak, rainbow raincloud, and glowing 3-card dock |
| 2. Feel / juice | **5.0** | Elastic spring tile pops, flying golden synergy orbs, soft-core circular particles (sparkles/petals/smoke/embers/rain), camera micro-shake, sailboats with wakes, swept-wing gulls, mood shifts, WebAudio marimba/harp/ocean surf |
| 3. Clarity | **5.0** | 3 crisp vector-emblem choice cards (`1–3`), synergy hints, pulsing valid-hex outlines, live 3D curved synergy preview arcs + hover bonus badges, Prosperity/Pop/Harmony bar |
| 4. Performance / robustness | **5.0** | `58.2 fps` at 1280×720, `27.5 KB` gzipped (≤30 KB), zero console/page/request errors on desktop & mobile `390×844`, coarse-pointer DPR cap, clean geometry & HUD texture disposal |
| 5. Craft | **4.5** | Per-vertex AO low-poly architecture, 128×128 exact hex-SDF shoreline foam & caustics, calibrated linear HDR bloom (`threshold: 1.06`), cohesive Golden Hour ↔ Lantern Dusk atmosphere |
| **Average** | **4.9** | **Verdict: `shipped`** |

## Interesting Techniques Discovered / Created
1. **Per-Tile Vertex-Colored Merged Dioramas (`makeGB`)**: Baking each hex's cliff skirt, grass rim, cottages, roofs, trees, and rocks into a single flat-shaded vertex-colored `BufferGeometry` with height-based vertical AO and subtle facet jitter keeps the entire 61-hex archipelago around ~80 draw calls (~58+ fps) while enabling trivial per-tile elastic spring-bounce animations (`tile.group.scale`).
2. **Live 128×128 Exact Pointy-Top Hex-SDF Bathymetry Map**: Updating a compact RGBA `DataTexture` on every tile placement using an analytical pointy-top hex SDF (`sdHex`) lets the Gerstner ocean shader render razor-sharp concentric shoreline foam waves, submerged sandbars, and turquoise caustics hugging every individual coastline edge as the player reshapes the island.
3. **Selective Linear HDR Bloom (`threshold: 1.06`)**: Setting `UnrealBloomPass` just above `1.0` in a `HalfFloatType` composer completely protects bright sunlit surfaces (sakura blossoms, cream stucco, white sails) from milky over-bloom while letting HDR emissive cottage windows, lighthouse beacons, volcanic magma, and sparkles glow richly at Lantern Dusk.

## What to Try Next
- Bridge/road auto-connecting between adjacent Villages and Harbors with tiny walking villagers or lantern-lit stone stairways.
- Seasonal card packs (Winter Frost Shrine with aurora & ice floes) or endless Archipelago Milestones that unlock expanded outer ring islets (`GRID_R = 5`).
