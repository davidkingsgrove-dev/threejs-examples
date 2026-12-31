# Living Zen Bonsai (`bonsai-garden`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js experience `x/bonsai-garden/index.html` (+ this `NOTES.md`).
  Procedural interactive Japanese Maple bonsai nestled in a kiln-glazed Shigaraki stoneware basin on a Hinoki cedar display plinth inside an enclosed Kyoto *tokonoma* alcove with translucent backlit Washi Shoji sliding doors, raked Karesansui Zen gravel tray, and water-worn Kyoto Kurama *suiseki* viewing stones.
  Runs a live botanical node-tree generator with **Murray's pipe-model tapering**, smooth Cubic Hermite parallel-transport trunk/branches, flared surface roots (*nebari*), furrowed mossy bark, and **4,000+ single-draw-call GPU-instanced crossed-sprig Momiji maple clusters** with pad-level ambient occlusion, vertex wind sway, and backlit Ghibli subsurface translucency. Users can **PRUNE** living branches with shears (releasing fluttering showers of cut leaves), **WATER** (`W`) with 160 sparkling cascade droplets to sprout fresh unfurling buds & lateral shoots around pruned stubs, **WIRE-BEND** (`B`) the sculptural windswept lean, and switch **4 Seasons** (`1` Spring Sakura, `2` Summer Jade, `3` Autumn Crimson Momiji, `4` Winter Frost with moonlight Shoji + warm interior room lantern contrast), accompanied by WebAudio wind-chime ambience, metallic shears *snip*, and sparkling water pour (`M` mute, `R` fresh seed).
  Owned paths: `x/bonsai-garden/index.html`, `x/bonsai-garden/NOTES.md`.
- **Preserve**: Gallery, other experiences (including all concurrent WIPs), tools, and experience contract musts preserved (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, `M` mute, `R` reset, 0 errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzip).
- **Proof**:
  1. `node tools/capture.mjs bonsai-garden --seconds 12` exits 0 (`ok: true`, 0 errors/warnings, ≥ 55 fps, ≤ 30 KB gzip).
  2. Live Playwright playtest (without `?demo`) at desktop `1280×720` and mobile portrait `390×844` exercising watering regrowth (`W`), season switching (`1–4`), orbit drag, mute, and reset.
  3. Visual inspection of `media/bonsai-garden.jpg`, all 4 `tmp/review/bonsai-garden_*.jpg` frames, and live desktop/mobile screenshots across v1 + 2 polish passes.

## Inspiration & Research Pattern
- Cozy procedural botanical worlds (*Tiny Glade* / Studio Ghibli backlit foliage / Murray-law L-system bonsai sculpture) rendered completely procedurally in ~22.5 KB gzip with zero external models or textures.

## Review Log

### v1 Capture + Live Playtest (desktop 1280×720 & mobile 390×844)
- **Metrics**: Capture `ok: true`, `59.0 fps`, `htmlGzip: 17424` (`17.0 KB`), 0 errors, 0 warnings. Live playtest: desktop `61.1 fps`, mobile `61.2 fps`, 0 errors/warnings.
- **Candid r/threejs Critique**:
  1. *Crown cropped on 16:9 desktop*: Camera was too close (`camDist = 9.4`) and trunk too tall, chopping off the top crown pad.
  2. *Polygonal seams at trunk bends & hidden nebari*: Straight per-segment cylinders (`RAD_SEGS = 7`) left angular cracks where segments joined, and surface roots sat buried below the moss mound (`y = 0.92` vs moss crest `1.23`).
  3. *Blotchy camo moss & flat ceramic pot*: Low-frequency 2-octave noise looked speckled; ceramic basin lacked kiln glaze variation and had boxy cube feet.
  4. *Distracting flat orange falling leaves*: Unshaded `MeshBasicMaterial` leaves looked like large orange paper cutouts in the foreground.
  5. *Left wall cut off into black void*: Orbiting left revealed empty dark background past the back Shoji plane.
  6. *Sparse foliage pads*: Single flat leaf shapes (~1,440 instances) lacked classic Japanese horizontal *tamamono* cloud-pad density and internal shadow depth.

### Polish Pass 1 Capture + Live Playtest
- **Fixes Applied**:
  - Rebuilt wood mesh with **Cubic Hermite splines + parallel-transport frames** (`RAD_SEGS = 10, RINGS = 6`), subtle organic bark fluting, inward branch seat overlaps, flared *nebari* collar, and compact museum-grade Moyogi horizontal cloud-pad proportions.
  - Upgraded to **4,800-capacity crossed 2-leaf cupped Momiji sprigs** with per-pad ambient occlusion (`padAO`), deep shadow cores, sunlit tips, and backlit translucent SSS.
  - Built an **enclosed Kyoto Tokonoma alcove** (full back Washi Shoji sliding doors with swaying exterior garden shadows, clay-plaster side walls, Hinoki timber posts & lintel, woven *igusa* tatami seam, and floating golden sun motes).
  - Upgraded the ceramic basin with kiln-drip indigo-celadon glaze, toasted stoneware rim, tucked curved feet, velvety 4-octave FBM moss + Fresnel sheen, 160 sparkling water droplets, and warm-lantern-vs-moonlight Winter Frost lighting.
- **Metrics**: Capture `ok: true`, `59.1 fps`, `htmlGzip: 22700` (`22.2 KB`), 0 errors, 0 warnings. Live playtest: desktop `60.8 fps`, mobile `61.1 fps`, 0 errors/warnings.
- **Remaining micro-issues noticed on Pass 1 high-res inspection**:
  1. Thin crescent gap between moss edge and inner ceramic basin wall (`phiLength = 0.36π` ended short of the pot lip).
  2. Non-indexed `IcosahedronGeometry` made *suiseki* viewing stones render with flat-shaded polygonal triangles.
  3. Bright neon-green cone tufts looked spiky against the velvet moss.
  4. Lower *nebari* tips needed steeper root anchor angle (`-0.45`) and Spring Sakura bloom tightened (`0.18`, threshold `1.04`) for crisp rose shadow depth.

### Polish Pass 2 (Final) Capture + Live Playtest
- **Fixes Applied**:
  - Widened `mossGeo` (`r = 1.80, phiLength = 0.49π`) for a 100% flush fit into the ceramic pot lip; replaced cone tufts with 140 low rounded Kyoto moss cushions; added 28 fallen seasonal leaves/petals resting naturally on the moss and raked sand.
  - Switched all viewing & *ishitsuki* stones to indexed `SphereGeometry(1.0, 32, 24)` with smooth water-worn rock displacement.
  - Grounded trunk base (`y = 0.96`) and *nebari* root ends firmly into the moss dome, tightened bloom (`0.18`, threshold `1.04`), and deepened Spring Sakura & Autumn Momiji shadow cores.
- **Final Metrics**:
  - Capture (`node tools/capture.mjs bonsai-garden --seconds 12`): `ok: true`, **58.9 fps**, `htmlGzip: 23046` (**22.5 KB**), `errors: []`, `warnings: []`.
  - Live Playtest (desktop `1280×720` & mobile `390×844`, without `?demo`): `ok: true`, desktop **60.7 fps**, mobile **61.3 fps**, 0 errors/warnings.
  - Visual inspection confirmed across `media/bonsai-garden.jpg`, `tmp/review/bonsai-garden_1..4.jpg`, and desktop/mobile live playtest screenshots.

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Warm backlit Shoji doors, flared gnarled Moyogi trunk, plush *tamamono* foliage clouds, raked Karesansui gravel, and live watering/seasonal transformation read instantly as a miniature Kyoto sanctuary.
2. **Feel / Juice**: **5 / 5** — Sparkling 160-droplet watering cascade, unfurling new shoots with golden bud pulse, snipping branches with leaf showers, elastic wire-bending, swaying sun motes, and WebAudio wind-chime / shears / water SFX.
3. **Clarity**: **5 / 5** — Instant crisp HUD controls (`WATER · GROW`, `PRUNE SHEARS`, `WIRE BEND`, `SPRING / SUMMER / AUTUMN / WINTER`, `AUDIO`, `NEW BONSAI`) with keyboard shortcuts and hover highlight on branches in prune mode.
4. **Performance / Robustness**: **5 / 5** — 58.9 fps capture, 60.7–61.3 fps live desktop/mobile, 22.5 KB gzip, 0 console errors/warnings, responsive mobile portrait framing with pinch zoom and touch controls.
5. **Craft**: **5 / 5** — Zero-seam Cubic Hermite wood geometry, crossed-sprig cupped Momiji foliage with pad-AO and translucent backlighting, flush velvet moss inside kiln-glazed stoneware, smooth water-worn Kurama stones, and warm-lantern-vs-moonlight Winter Frost lighting.
- **Average**: **5.0 / 5** — Status: **`shipped`**.

## Interesting Techniques Discovered / Created
- **Parallel-Transport Cubic Hermite Bonsai Skeleton**: Evaluating continuous Cubic Hermite curves per node with parent-aligned tangents, parallel-transport normal frames (eliminating twist around 3D S-bends), inward seat overlaps, and Murray's pipe-model tapering ($r_{\text{parent}}^{2.32} = \sum r_{\text{child}}^{2.32}$) yields organic, crack-free ancient bark in a single merged draw call that still supports instant interactive pruning and elastic wire-bending.
- **Crossed-Sprig Cupped Leaf Instances with Pad-AO**: Pairing two curved 5-lobe Momiji maple leaves per instance and encoding each leaf's radial/vertical cloud-pad depth (`padAO`) lets 4,000+ leaves shade with velvety deep crimson/rose interiors and luminous backlit edges without expensive shadow maps.
- **Indexed vs. Non-Indexed Procedural Rocks**: Switching rock displacement from `IcosahedronGeometry` (non-indexed → flat normals) to indexed `SphereGeometry` immediately eliminates harsh polygonal facets on water-worn *suiseki* stones.
- **Warm Interior vs. Cool Moonlight Winter Contrast**: Pairing cool cobalt Shoji moonlight with a warm amber interior room fill (`fillCol`) transforms Winter Frost from flat grey-blue into a cozy Japanese snow-evening diorama.

## What to Try Next
- Optional bonsai *jin* / *shari* weathered deadwood carving brush or miniature koi pond edge outside an open *engawa* veranda.
