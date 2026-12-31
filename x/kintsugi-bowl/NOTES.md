# Kintsugi: Golden Seam (`kintsugi-bowl`)

## Brief — Change / Preserve / Proof

### Change
- Created `x/kintsugi-bowl/index.html` (single-file, zero-build Three.js `0.188.0` experience) and `x/kintsugi-bowl/NOTES.md`.
- Built an interactive 3D Kyoto Kintsugi lacquer-artisan workbench featuring:
  - A procedurally sculpted thick-walled handcrafted Japanese tea bowl (*Chawan*) with carved foot ring (*kōdai*), organic potter's-wheel ribs, glazed body + wavy hand-dipped unglazed stoneware foot transition, and 3 artisan glazes (**Tenmoku Obsidian**, **Kyoto Celadon**, **Hagi Cream**).
  - Exact watertight 3D Voronoi ceramic fracture partitioning (13 thick shards with glazed outer/inner/rounded-rim surfaces and exposed raw porous stoneware cross-section fracture walls).
  - Shatter rigid-body bounce physics on an oiled walnut workbench with woven linen craft cloth, red *urushi* 24k gold-dust saucer (*kinfun*), bamboo *makie* gold brush (*kebo*) on ceramic rest, and lacquer jar + cypress *hera* spatula.
  - Magnetic shard reassembly (all at once via `Space` / pill or individual click/swipe-to-snap) paired with proud 3D sculpted fracture seam veins (exterior, interior, over-rim arches, and flush triple-junction caps) animated by a molten-to-burnished-24k-gold cooling shader with dark *urushi* lacquer hairline borders, crisp 4-point gold-leaf star sparkles, interactive cursor seam shimmer, and procedural WebAudio.
  - Post-bloom in-canvas HUD (`CanvasTexture` overlay, `toneMapped: false`) responsive at 1280×720 desktop and 390×844 mobile, plus a 14 s `?demo` showcase.

### Preserve
- Strict isolation respected: only `x/kintsugi-bowl/index.html` and `x/kintsugi-bowl/NOTES.md` modified inside the repo (plus capture outputs in `media/` and `tmp/`).
- All contract requirements met: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `window.__ready = true`, `THREE.PCFShadowMap`, procedural `PMREMGenerator` studio environment, constant lights + single boot `renderer.compile()`, `htmlGzip ≤ 28 KB`, `0 errors`, `0 warnings`, `≥ 55 fps` at 1280×720, audio gated on user gesture, mouse + keyboard + touch + resize safe.

### Proof
- `node tools/capture.mjs kintsugi-bowl --seconds 14` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `htmlGzip: 24839` = 24.3 KB, `fps: 58.6`, `worstFrameMs: 73.3`, `w: 1280, h: 720`).
- Live Playwright playtest (`kb_playtest.mjs`, without `?demo`) at 1280×720 and 390×844 passed with `0 errors`, `0 warnings`, verifying shatter click, scattered shard clicks, `Space` mend + molten gold flow, all 3 glazes (`1–3`), cursor seam shimmer, `B` new Voronoi crack seed, orbit drag, and `M` mute.
- Visual inspection completed on `media/kintsugi-bowl.jpg`, all 4 `tmp/review/kintsugi-bowl_*.jpg` frames, and live desktop/mobile screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Traditional Japanese *Kintsugi* (*kintsukuroi*) — mending broken *Chawan* pottery with *urushi* lacquer dusted in 24k gold (*kinfun*), honoring breakage as heirloom beauty.
- Entry #126 in the 10-piece *Wunderkammer: Cabinet of Curiosities* collection.

---

## Review & Polish Log

### Build v1 Critique (after capture + live desktop/mobile playtest)
- Telemetry: `27.4 KB` gzip (`28078 B`), `58.9 fps`, `worstFrameMs: 44.3`, `0 errors`, `1 warning` (`THREE.Clock` deprecation).
- Ranked issues found by visual inspection:
  1. **Swapped neighbor edge tags in `clipPolyHalfPlane`**: internal fracture edges were tagged `-1` (rim) and projected onto `r = 1.0`, ripping jagged wedge holes through the intact and mended bowl.
  2. **Oversized blurry particle blobs**: 24k gold sparkles rendered as huge fuzzy yellow snowballs (`26–44 px`) obscuring the bowl.
  3. **Pinpoint interior `PointLight` artifact**: `goldLight` at `(0, 0.85, 0)` reflected as an artificial yellow sun-dot on the glossy concave interior wall.
  4. **Mobile `390×844` cropping**: camera distance didn't adapt to portrait aspect ratio, clipping the left and right edges of the bowl.
  5. **Shatter impulse too wide**: scattered shards flew to the extreme frame corners, leaving the center of the linen cloth empty.
  6. **Deprecated `THREE.Clock`** emitted a console warning in Three.js r188; HUD canvas re-uploaded every frame unnecessarily.

### Polish Pass 1 (Fixes & Review)
- Rewrote `clipPoly` with mathematically exact edge-start neighbor tagging (`a.nb`) and zero-length edge collapse preserving all neighbor tags; increased radial shard tessellation (`RINGS = 7`) → **100% watertight, glass-smooth Chawan with zero gaps or faceting** across all 13 shards.
- Replaced blurry circle sprites with crisp **4-point diamond gold-leaf star sparkles** (`gl_PointSize ≤ 16 px`) and subtle ceramic micro-dust.
- Added portrait-aware `aspectDistScale()` camera framing so `390×844` mobile cleanly frames the entire bowl, scattered shard ring, and bottom pills.
- Tuned shatter impulse so all 13 chunky ceramic shards scatter in an artful museum ring around the carved foot-ring base on the woven linen mat; elevated `goldLight` to eliminate the interior pinpoint reflection dot; replaced `THREE.Clock` with `performance.now()` (`0 warnings`); added HUD dirty-key gating; pre-compiled `goldSeamMat` at boot.
- **Remaining bug caught on Pass 1 visual inspection**: in `addRibbon`, `tan × side = -up` wound the 3D gold seam ribbon triangles back-facing (`FrontSide` culled), leaving only the triple-junction beads visible as gold studs across the front belly!

### Polish Pass 2 (Final Fixes & Verification)
- Added auto-oriented winding verification (`fn.dot(refN) < 0` swap) inside `buildGoldSeamNetwork`'s triangle emitter and flattened the triple-junction caps to match exact ribbon height (`0.0135` outer / `0.011` inner) → **entire 29-seam 3D sculpted 24k gold web now gleams continuously across the exterior, arched over the rounded rim lip, and across the interior cavity!**
- Added dark *urushi* lacquer hairline contact borders (`aAcross`) at the seam skirts so 24k gold seams pop crisply even against light ivory **Hagi Cream** and jade **Kyoto Celadon**.
- Added `roughnessMap` + higher roughness (`0.82`) on the oiled walnut workbench to eliminate grazing specular glare on oblique orbits, softened the carved foot-ring spline transition, and timed `?demo` mending (`t = 3.50 s`) so the `t = 5.6 s` poster captures the blazing live molten-to-24k gold flow with rising diamond sparkles.

---

## Final Telemetry & Rubric Verdict

- **Status**: `shipped`
- **Size**: `24.3 KB` gzip (`24839` bytes; `82749` bytes raw HTML)
- **Performance**: `58.6 fps` @ 1280×720 (`worstFrameMs: 73.3`, RTX 5080 D3D11)
- **Health**: `0 errors`, `0 warnings` (capture + desktop live playtest + mobile live playtest)

| Criterion | Score | Notes |
|---|---:|---|
| 1. Hook in 5 s | **5.0** | Immediate museum Tenmoku Chawan → dramatic 13-shard 3D porcelain shatter on linen cloth → levitating magnetic reassembly with glowing molten 24k gold flowing across every fracture seam. |
| 2. Feel / Juice | **5.0** | Real rigid-body bounce + pairwise separation + natural flat resting poses, micro-shake + impact flash, molten-to-burnished gold cooling + Bloom, 4-point gold star sparkles, cursor gilding wave, layered WebAudio shatter/clinks/Yo-scale chimes. |
| 3. Clarity | **4.8** | Crisp post-bloom in-canvas HUD with live state readout, 1-click `SHATTER` / `MEND · GOLD` toggle, `1–3` glaze pills, `NEW CRACK`, fading controls hint, and responsive 390×844 layout. |
| 4. Performance / Robustness | **4.8** | Steady 58.6 fps, 0 console errors/warnings, 24.3 KB gzip, resize-safe, mouse + keyboard + touch swipe-to-mend verified at 1280×720 and 390×844. |
| 5. Craft | **5.0** | Authentic Kyoto workshop composition (backlit Shoji lattice, oiled walnut, woven linen, *urushi* gold-dust saucer, bamboo *makie* brush, jar + *hera*), seamless 3D procedural glazes with wavy unglazed clay foot (*kōdai*), and proud *urushi*-edged 24k gold seams. |
| **Average** | **4.92 / 5.0** | **Good enough: PASS** (all contract musts pass, min 4.8 ≥ 3, avg 4.92 ≥ 3.8). |

## Interesting Techniques Discovered / Created
1. **Bit-exact watertight organic Voronoi fracture in polar disk space**: Clipping a 72-gon unit disk with edge-start neighbor-tagged Sutherland-Hodgman half-planes (`a.nb`) and canonicalizing shared internal edge endpoints `(min(i,j), max(i,j))` lets both adjacent shards evaluate identical jagged organic crack paths with zero gaps, while evaluating analytical bowl surface normals from `(px, pz)` keeps the intact Chawan 100% seamless before breakage.
2. **Original-bowl-space (`aOrigPos`) procedural glazes**: Evaluating Tenmoku oil-spots, Celadon 3D Voronoi *kan'nyu* crackle, Hagi blush/mineral pinpoints, potter's-wheel ribs, and the hand-dipped wavy unglazed *kōdai* clay foot line in unshifted `aOrigPos` keeps every ceramic texture locked to tumbling shattered shards with zero UV seams.
3. **Per-pair reactive 3D gold seam flow**: Passing `aShardPair` + `uShardHome[16]` into the proud half-round 3D seam ribbon shader makes molten 24k gold ignite immediately between any two adjacent shards the moment the user clicks or swipes them home individually, then race progressively across the full network during full reassembly.

## What to Try Next
- Optional gold-fill lacquer "repair missing chip" (*yobitsugi* patchwork shard from a contrasting Celadon bowl fitted into a Tenmoku vessel!).
- Subtle steam wisp rising when pouring matcha tea into a freshly completed heirloom Chawan.
