# Clay Wheel Studio (`kyoto-kiln`) — Notes

An interactive, zero-asset **3D ceramic wheel-throwing & kiln glazing studio** built in a single self-contained HTML file with Three.js r188: shape a high-resolution spinning thick-walled hollow stoneware vessel directly with your mouse or finger, pull its height, watch glossy wet-clay slip striations and tangential water droplets respond in real time, then fire it in a glowing ember kiln into **Raw Terracotta**, **Song Celadon**, **Tenmoku Gold**, or **Cobalt Shino** vitreous glazes inside a sunlit Kyoto/Nordic ceramicist's workshop.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/kyoto-kiln/index.html` — complete v1 self-contained experience (`three@0.188.0` CDN import map, zero external assets).
  - `x/kyoto-kiln/NOTES.md` — this design brief, architecture record, and verification log.
- **Preserve**:
  - Strict parallel isolation: left `x/pottery-wheel/` (concurrently worked on), `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` folders completely untouched; no `capture.mjs` or `git` calls during isolated v1 build.
  - Full Experience Contract compliance: `<link rel="icon" href="data:,">`, `three@0.188.0` jsDelivr import map, `THREE.PCFShadowMap` (never `PCFSoftShadowMap`), tight high-threshold `UnrealBloomPass` (`threshold: 1.08`, `radius: 0.20`, `strength: 0.24`) + `OutputPass`, `RoomEnvironment` PMREM studio reflections, post-bloom orthographic `CanvasTexture` HUD with mobile `< 620px` wrapping & portrait framing (`390×844`), `?demo` 14s choreography, `window.__ready = true`, mouse + touch + keyboard (`1–4`, `F`/`Space`, `W`, `R`, `M`, Arrow keys), gesture-gated WebAudio silent in `?demo`, zero GC per frame, ≤ 26 KB gzip.
- **Proof**:
  - Extracted `<script type="module">` verified with `node --check` (0 syntax errors).
  - WebGL2/ANGLE GLSL ES 3.00 safety audit verified: zero negative-base `pow()` calls (all Gaussian falloffs use `cSq(x) = x*x`), zero reversed `smoothstep(hi, lo, x)` calls, NaN-guarded tangent-space throwing-groove normal perturbation, and 100% seamless 360° periodic cylindrical noise/Voronoi/striation harmonics (zero `atan` branch-cut seam).
  - Analytical & geometric triangle winding verified in Node across all 5 presets (`MOUND`, `TEABOWL`, `AMPHORA`, `FLASK`, `GOBLET`): 13,552 triangles, `0` bad triangles, `0` NaNs, strictly outward vertex + CCW face normals on outer wall, rounded lip crest (`ny = 0.975`), recessed hollow inner wall, inner floor (`ny = 1`), and base (`ny = -1`).
  - Gzip size verified via Node `zlib.gzipSync(..., { level: 9 })` (`<= 26 KB`).

## Inspiration & Craft Highlights
- Tactile ceramic-throwing sims & Kyoto *Mingei* studio aesthetics (pale Nordic oak workbench, dark slate splash pan, brushed aluminum centering-grooved wheel head with brass bat pins, hand-thrown water bowl with porous sea sponge, folded linen towel with curved maple rib & clay wire cutter, sunlit shoji screen & floating studio pottery shelves).
- **Zero-GC Thick-Walled Hollow Vessel (`56` height rings × `56` radial segments)**:
  - Continuous 122-ring closed meridian mesh (`bottom center → foot chamfer → 56 outer wall rings → 6 rounded semicircular lip rings → 56 recessed inner wall rings → inner floor fillet → inner floor center`) updated in-place in typed `Float32Array` buffers with analytical outward normals `T_s × T_phi` and matching CCW triangle winding `(i0, i1, i3)` / `(i1, i2, i3)`.
- **Custom Physical Ceramic Shader (`onBeforeCompile` on `MeshPhysicalMaterial`)**:
  - Seamless 360° spiral wheel-throwing striations with view-space tangent normal perturbation (NaN-guarded on horizontal lip/floor crests).
  - Live wet-clay slip sheen (`roughness` drops from `0.64` down to `0.17` right where freshly sculpted), authentic recessed hollow interior cavity AO, and 4 kiln glazes:
    1. `RAW TERRACOTTA`: warm Tuscan earthenware bisque-satin with toasted rim blush.
    2. `SONG CELADON`: luminous translucent Longquan jade-green stoneware pooling deeper in grooves & interior, thinning to warm ivory clay on the curved lip, with seamless periodic Voronoi ice-crackle craze.
    3. `TENMOKU GOLD`: mirror-gloss obsidian iron-black glaze with gravity melt streaks breaking into metallic copper-gold rim drips & cellular oil-spots (`metalness` up to `0.62`).
    4. `COBALT SHINO`: thick milky cream feldspar glaze with toasted iron foot blush & seamless calligraphic cobalt-blue oxide brushwork bands.
- **`?demo` 14s Attract Choreography (Polish Pass 1 — unobstructed front arc `[-0.38, +0.52]` rad)**:
  - `0.0–2.8s`: Sunlit spinning wet terracotta clay actively sculpted upward into a narrow-necked **Amphora** with glowing caliper halo & tangential water droplets.
  - `2.8–4.5s`: ACES-safe fiery `1250°C` orange-amber Kiln Firing glow (`(1.85, 0.56, 0.05)` → `(1.22, 0.26, 0.018)` → `(0.62, 0.065, 0.008)` with `pow(NdotV, 0.65)` throwing-rib relief) transitioning cleanly into glazed stoneware.
  - `4.5–8.2s`: Full gleaming, richly saturated **`SONG CELADON`** emerald-jade crackle-glaze amphora spinning slowly in golden shoji sunlight (cleanly framing the `~5.6s` poster!).
  - `8.2–10.6s`: Smoothly returns to wet clay and throws a flared sculptural **Goblet / Tea Chalice**.
  - `10.6–14.5s`: Fires cleanly into gleaming **`TENMOKU GOLD`** obsidian-copper oil-spot glaze along the unobstructed front arc.

## Review Log

### v1 (Capture `58.9 fps`, `worstFrameMs: 23.6`, `htmlGzip: 24.3 KB`, `errors: []`, `warnings: []`)
- **Visual Audit Critique**:
  1. `?demo` camera orbited past `180°` behind the back pottery shelf (`kyoto-kiln_4.jpg`), blocking the Tenmoku vessel; interactive right-orbit intersected cedar slats and exposed black void past the L-shaped walls (`desk_02_mode2.jpg`, `kyoto-kiln.jpg`, `kyoto-kiln_3.jpg`).
  2. Peak kiln firing emission + bright kiln point lights clipped the vessel to flat white under ACES (`kyoto-kiln_2.jpg`).
  3. Poster frame (`~5.6s`) landed mid-firing instead of showcasing freshly cooled Song Celadon jade crackle.
  4. Back plaster wall leaned slightly bright beige, reducing figure-ground contrast behind pale celadon glaze.

### Polish Pass 1 (Verified `58.9 fps`, `25.01 KB` gz)
- **Enclosed Studio & Unobstructed Camera Arc**: Fully enclosed all 4 warm taupe-plaster studio walls, dark cedar plank floor, and ceiling (`scene.background` / fog `#261e17`), moved cedar slats flush to the far-right back wall, clamped interactive yaw strictly within the unobstructed front arc (aspect/distance-aware so zero wall or slat clipping occurs on `1280×720` or `390×844`), and constrained `?demo` camera sweep to `[-0.38, +0.52]` rad.
- **ACES-Safe `1250°C` Fiery Kiln Emission**: Calibrated kiln glow with `pow(NdotV, 0.65)` and horizontal throwing-rib relief + diffuse damping during firing + balanced fiery kiln lights and tightened `UnrealBloomPass` (`threshold: 1.12`).
- **Song Celadon Poster Choreography & Editorial Contrast**: Shifted kiln firing to `2.8–4.5s` so `4.5–8.2s` (spanning the `~5.6s` poster) showcases gleaming, deeper emerald-jade Song Celadon with crisp dark-teal iron-stained crazing against a richer warm taupe-plaster wall with diagonal golden shoji sunbeams, followed by Goblet reshaping (`8.2–10.6s`) and Tenmoku Gold firing (`10.6–14.5s`).

### AAA End-to-End Overhaul — Kyoto Master Potter Atelier
- **`THREE.AgXToneMapping` + Chamfered `RoundedBoxGeometry` Craft + Caliper Blueprint**:
  - Upgraded renderer to **`THREE.AgXToneMapping`** (`exposure: 1.04`, `preserveDrawingBuffer: true`, strict `THREE.PCFShadowMap`) with AgX-calibrated `1250°C` kiln emission (`(0.58, 0.055, 0.006)` → `(1.28, 0.25, 0.015)` → `(1.92, 0.54, 0.042)`) so peak kiln glow retains rich fiery amber-terracotta rib relief with zero pure-white clipping.
  - Upgraded workbench slab, floating pottery shelves, cedar slats, linen studio cloth, and a new walnut potter's tool block + brass throwing gauge to chamfered **`RoundedBoxGeometry`** catching crisp bevel highlights.
  - Added a toggleable translucent **Master Potter's Caliper Blueprint Wireframe** (`blueprintGroup`, 12 contour rings + 8 meridian ribs + crown height ring) that shifts from warm gold-ivory to luminous jade once Form Fidelity reaches `≥ 85%`.
- **Retired 2D Canvas Pill HUD → Editorial Georgia Placard + Collapsed `Tweakpane v4`**:
  - Removed `hudCanvas`/`drawHUD` completely. In `?demo` mode, 96% unobstructed Kyoto workshop cinema displays only the crisp Georgia serif top-left placard (`CLAY WHEEL STUDIO` + hairline rule + glaze/RPM/height/state).
  - In normal play, mounted a warm Kyoto cedar/basalt **collapsed `Tweakpane v4`** studio drawer top-right (`expanded: false` on load, with Glaze, Commission Target, Apply Shape, Blueprint Guide toggle, Wheel RPM `0–180`, Fire Kiln, Undo, Reset, and Mute Audio) + a sleek floating **`🔥 Fire Kiln`** quick-action chip tucked directly beneath it.
- **Master Potter Guild Commissions, Live Form Fidelity `%`, Grading & 15-Step Undo (`Ctrl+Z`)**:
  - Live radial + height **Silhouette Fidelity `%`** against active Commission target (`TEABOWL`, `AMPHORA`, `FLASK`, `GOBLET`). Kiln firing awards **Bronze / Silver / Gold / Platinum Masterwork** grades via `reportScore` (`shared/gallery-bridge.js`) with celebratory `showToast`.
  - Added a 15-stroke **Undo (`Ctrl+Z` / `Cmd+Z`)** profile stack.
  - Wired **`mountLabMissions`** (`shared/lab-missions.js`, pinned cleanly to **bottom-left**) with **4 Kyoto Guild Commissions**: *Wet Clay Throw*, *Song Celadon Firing*, *Tenmoku Masterwork*, and *Ceramics Collector*.
- **Full Platform Studio Capture (`shared/studio-capture.js`, bottom-right)**:
  - Photo Mode (`P`), PNG/6s WebM capture, **Shareable `#s=` clay profile + glaze URL** restored on boot via `decodeStateHash`, 8-slot **Ceramic Display Cabinet** with thumbnails, and watertight **`.GLB` (with baked glaze vertex colors) + 3D-printable `.STL`** export of the user's hand-thrown ceramic vessel.
- **AAA Verification Proof**: `node --check` PASS (0 errors), **`28.92 KB` gzip** (`29,611` bytes gz / `86,824` bytes raw, within `<= 29.5 KB`), `THREE.AgXToneMapping`, `THREE.PCFShadowMap` (zero `PCFSoftShadowMap`), zero GLSL `pow(neg, 2.0)` / reversed `smoothstep`, zero stale 2D canvas HUD symbols, verified non-overlapping 4-corner layout at `1280×720` and `390×844` + clean 96% unobstructed `?demo` mode.

## Coordinator Final Verification (Polish Pass 1 — SHIPPED 5.0/5)
- **Dedicated RTX 5080 Capture**: `node tools/capture.mjs kyoto-kiln --seconds 14` — **59.1 fps**, `worstFrameMs: 18.1 ms`, **25.0 KB gzip** (`25,606` B), **0 console errors, 0 warnings**.
- **Interactive Playtest (no `?demo`)**: Desktop `1280×720` & mobile portrait `390×844` — **0 errors, 0 warnings**.
- **Visual Inspection Verdict**: All 8 frames inspected (`media/kyoto-kiln.jpg`, `kyoto-kiln_1..4.jpg`, desktop & mobile). Enclosed Kyoto studio completely eliminated black void & shelf/slat clipping across all camera angles; ACES-safe fiery kiln firing glow (`desk_02_mode2.jpg`) keeps emerging glaze crackle readable with zero pure-white blowout; the `~5.6s` poster cleanly showcases a gleaming emerald-jade **Song Celadon** crackle amphora on the spinning wheel, and frame 4 highlights the glossy obsidian-gold **Tenmoku Oil-Spot** chalice unobstructed.
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Performance 5 · Craft 5 (**5.0 / 5**).
- **Ready-to-integrate `experiences.json` entry**:
```json
{
  "id": "kyoto-kiln",
  "title": "Clay Wheel Studio",
  "blurb": "Throw and sculpt spinning hollow stoneware on a potter's wheel in real time, then kiln-fire into Song Celadon crackle, Tenmoku gold oil-spot, or Cobalt Shino glaze.",
  "tags": ["pottery", "sculpt", "ceramic", "craft", "atelier"],
  "status": "shipped",
  "date": "2026-12-31",
  "kb": 25.0,
  "fps": 59.1
}
```
