# Micro-Biome Director (`x/biome-director`)

## Brief (Change / Preserve / Proof)
- **Change (AAA 2026-12-31 Upgrade)**: Elevated `x/biome-director/index.html` and `x/biome-director/NOTES.md` to AAA studio standard:
  - **Filmic Color Science (`THREE.AgXToneMapping`)** + structured studio-sky **PMREM IBL** (solar softbox, cerulean zenith, negative-fill contrast, warm bounce).
  - **Sculpted Photorealistic Diorama Geometry**: Replaced flat stacked-cone pines and icosahedron-blob cherry trees with **curved root-flared branching trunks (`CatmullRomCurve3` tapered limbs with buttress fluting)** crowned by **layered organic sweeping pine boughs & ruffled multi-tiered blossom pads** featuring baked vertex AO + warm backlit subsurface rim translucency; fixed outward-facing CCW cutaway geological cliff skirt with chamfered mossy overhang lip; upgraded boulders/shards to stratified faceted granite with vertex AO; upgraded deer/foxes to beveled `RoundedBoxGeometry` forms with forked stag antlers & fluffy fox tails; added a **heightfield-conforming 3D sculpting reticle** draping dynamically over slopes and ridges.
  - **Terraforming & Camera Craft**: Added **Undo Terraforming (`Z`)** (16-step grid+forest snapshot stack) and **3 smooth damped Camera Bookmarks** (`Island Hero`, `Waterfall Macro`, `Ridge Summit` via `V` or rail popover).
  - **UI Archetype — Krea Minimal `Lucide` God-Hand Rail + Collapsible HTML AI Director Console**: Retired the bottom canvas pill dock completely! `?demo` renders ONLY a clean top-left editorial title + hairline rule/telemetry and the top-right AI Ecological Director card inside WebGL (zero bottom button rows in MP4). Normal interactive play mounts crisp HTML/CSS glass chrome (`lucide@0.469.0/+esm` left vertical icon rail with `Mountain`, `Waves`, `Trees`, `CloudLightning`, `Sun` Weather/Time popover, `Compass` Camera Views popover, `Undo2`, `RotateCcw`, `Volume2`/`VolumeX`, plus collapsible top-right AI Director console starting collapsed on `< 720px` mobile), keeping **`93.05%`** of desktop viewport unobstructed on load.
  - **Platform Integration (`shared/`)**: Wired `gallery-bridge.js` (`reportScore` for peak Biodiversity/Harmony index, `showToast`), `studio-capture.js` (`mountStudioToolbar` bottom-left with Photo Mode `P`, PNG/6s clip, on-demand vertex-colored `.GLB`/`.STL` 3D export of the sculpted floating island, `#s=` shareable seed+regime+sculpt history hash via `decodeStateHash()`, and local Display Cabinet), and `lab-missions.js` (`mountLabMissions` bottom-right with 4 Ecological Director Commissions + CSV telemetry export).
- **Preserve**: Strict owned-path isolation (`x/biome-director/index.html`, `x/biome-director/NOTES.md`, plus `tools/capture.mjs` outputs `media/biome-director.*` & `tmp/`). Preserved all living ecosystem features (65×65 live terraformable heightfield, 3,400 wind-swept wildflower grass tufts, cascading turquoise lagoon & waterfall + mist, 6 deer/fox wildlife with `GRAZE`/`DRINK`/`SHELTER`/`SCATTER` FSM, 18 soaring flapping birds, 140 twilight fireflies, 3D branching lightning bolts, 4 weather regimes Dawn/Squall/Dusk/Snow, WebAudio procedural soundscape, and Autonomous AI Ecological Director).
- **Proof**:
  - `node tools/capture.mjs biome-director --seconds 14` → `ok: true`, `htmlGzip: 30659` (`29.94 KB <= 30 KB`), `fps: 57.2`, `0 errors`, `0 warnings`.
  - Visual inspection of `media/biome-director.jpg` and all 4 `tmp/review/biome-director_1..4.jpg`.
  - Live non-`?demo` Playwright playtest (`playtest_aaa_biome.mjs`) at `1280×720` and `390×844` exercising the `Lucide` God-Hand rail, heightfield 3D brush reticle, `Raise Peak`, `Undo [Z]`, `Plant Grove`, Weather popover, Camera Views (`Waterfall Macro`, `Ridge Summit`, `Island Hero`), `Call Storm [X]`, all 4 Lab Missions (`🏆 LAB COMPLETE 4/4`), Studio Capture toolbar, and Clean Photo Mode (`P`), with visual inspection of all desktop & mobile screenshots.

## Inspiration
- Persistent AI-directed Three.js micro-worlds (*LightCone*), tactile diorama builders (*Tiny Glade*, *Dorfromantik*), and Krea/Runway minimal vertical-rail studio interfaces.

## AAA Upgrade & Polish Log

### AAA v1 Build & Candid Live Critique
- Upgraded renderer to `AgXToneMapping`, built curved root-flared branching trunks & organic sweeping pine boughs / ruffled sakura cloud pads, added heightfield-draping 3D reticle, Undo (`Z`), 3 Camera Bookmarks, Krea `Lucide` vertical rail + popovers, collapsible HTML AI Director console, and `shared/` integrations (`gallery-bridge`, `studio-capture`, `lab-missions`).
- **Live Capture & Desktop/Mobile Playtest Critique**:
  1. **Inverted cliff-skirt winding (`cliffIdx`)**: Front exterior of the cutaway cliff skirt was wound CW (back-face culled), showing the shadowed concave inside rear wall instead of the sunlit terracotta/sandstone/granite exterior.
  2. **Triangle & capture FPS regression**: Complex tree pads/trunks + un-trimmed `InstancedMesh.count` (rendering all 100 slots even with 40 trees) pushed `sceneTriangles` to `349,816` and dropped capture FPS to `34.4` on the AMD GPU.
  3. **Gzip ceiling overage (`37.5 KB`)**: Verbose CSS, multi-block UI templates, and long data arrays pushed `htmlGzip` above the `30 KB` budget.
  4. **Mobile top-bar overlap (`390×844`)**: Top-right `.bm-dir` overlapped the top-left `.bm-hdr` title on narrow screens.
  5. **Planting & alpine peak mission sensitivity**: Strict slope/height filters rejected some meadow tree clicks, and clicking lower alpine flanks didn't credit peak uplift until the main spire rose.
  6. **Minor visual polish**: Dusk sky stars looked slightly large/soft vs foreground fireflies, water briefly glared bright during Storm→Dusk transition, and long Director log lines truncated with `…` on the compact desktop card.

### Polish Pass 1 (Outward Cliff Cutaway, Triangle Optimization, Mobile Stacking & Mission Ergonomics)
- Flipped `cliffIdx` to outward-facing CCW with a subtle chamfered mossy turf/soil rim (`r=0..2`) and lifted upward horizon `bounceLight`, immediately revealing rich sunlit terracotta → sandstone → granite → basalt geological strata.
- Set live `InstancedMesh.count = pi / bi` on tree meshes, optimized pine fronds (8-tri sculpted arched sprays across 5 tiers), sakura pads (`8×3` smooth ruffled domes), branch limbs (`6/5` segs), stratified rocks (`Icosahedron(r, 1)`), chamfered critters (`RoundedBoxGeometry` segs=1), half-res `UnrealBloomPass`, and `1024²` shadow map — slashing `sceneTriangles` from `349,816` to `121,168`.
- Stacked mobile `.bm-dir` cleanly beneath `.bm-hdr` (`top: 48px`) on `< 720px` viewports, tightened desktop UI to `6.95%` (`93.05%` unobstructed), sharpened pinpoint Dusk stars, added a water specular highlight knee, and relaxed user planting + tracked alpine ridge uplift (`maxAlpineLift`) → `🏆 LAB COMPLETE 4/4` verified!

### Polish Pass 2 (Clean Gzip Optimization `<= 30 KB` & Final Capture Polish)
- Removed unused `Golden Day` 5th regime row (retaining all 4 weather regimes Dawn Bloom / Monsoon Squall / Dusk Fireflies / Alpine Snow), unified shared `barV()`, `setI()`, `mkG()`, and `#define S smoothstep` helpers, shortened Director log messages so zero lines clip with `…`, and disabled redundant default-buffer MSAA under `EffectComposer`.
- Result: `htmlGzip = 30,659 B` (**`29.94 KB <= 30 KB`**), **`57.2 fps`** during 14s VP9 capture (`58.8 fps` desktop / `57.6 fps` mobile live), `115,584` scene triangles, `71` draw calls, `14.14 MB` JS heap, `0` errors, `0` warnings.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| **Hook in 5 s** | **5 / 5** | Museum-grade floating cutaway diorama with sunlit terracotta/granite strata, sculptural branching sakura & alpine pines, soaring birds, turquoise waterfall pouring unobstructed to bottom edge, and dramatic 3D forked lightning strike in `media/biome-director.jpg`. |
| **Feel / juice** | **5 / 5** | Heightfield-conforming pulsing 3D brush reticle, AgX filmic lighting & selective HDR bloom, 3,400 wind-swept wildflower grass blades, Undo (`Z`), 3 smooth damped Camera Bookmarks, 3D lightning + shake + sparks, spring-pop tree planting, WebAudio soundscape. |
| **Clarity** | **5 / 5** | Krea minimal `Lucide` left God-Hand rail (`9` SVG icons + hover tooltips + Weather & Views popovers), collapsible top-right AI Director console (zero truncation, clean mobile strip), `93.05%` unobstructed canvas, Clean Photo Mode (`P`), and `4/4` Ecological Director Commissions. |
| **Performance / robustness** | **5 / 5** | `57.2 fps` in 14s capture (`58.8` desktop / `57.6` mobile live), `14.14 MB` JS heap, `71` calls, `115,584` tris, `29.94 KB` gzip (`<= 30 KB`), `0` errors, `0` warnings, reload-free reset, `#s=` URL restore, `.GLB`/`.STL` export, Display Cabinet, full touch/mouse/keyboard. |
| **Craft** | **5 / 5** | Zero lollipop trees or stacked-box wildlife; outward-facing beveled stratified cliff, backlit translucent branching flora with baked vertex AO, pinpoint dusk stars, golden meadow fireflies, zero bottom pill clutter in `?demo`. |
| **Average** | **5.0 / 5** | **AAA UPGRADE VERIFIED — SHIPPED-READY** |

## Final Verified Metrics
- **Size**: `74,572` bytes raw · **`30,659` bytes gzip (`29.94 KB <= 30 KB`)**
- **Capture (14s `?demo`, 1280×720)**: **`57.2 fps`**, `worstFrameMs: 83.7`, `0 errors`, `0 warnings`
- **Live Playtest (`window.__metrics()` at boot, 1280×720 / 390×844)**:
  - `fps`: **`58.8`** (desktop) / **`57.6`** (mobile)
  - `jsHeapMB`: **`14.14 MB`** (desktop) / **`14.08 MB`** (mobile) (`< 30 MB`)
  - `sceneCalls`: **`71`** · `sceneTriangles`: **`115,584`** · `geometries`: `24` · `textures`: `17` · `programs`: `49`
  - `UI Archetype`: Krea Minimal `Lucide` Vertical God-Hand Rail + Weather/Views Popovers + Collapsible HTML AI Ecological Director Console (`6.95%` desktop UI footprint → **`93.05%` unobstructed**)
  - `Missions`: **`4/4` (`🏆 LAB COMPLETE 4/4`)** verified end-to-end; Photo Mode (`P`), Undo (`Z`), 3 Camera Bookmarks, and Studio Capture toolbar (`.GLB`/`.STL`/`#s=`/Cabinet) verified with `0` errors / `0` warnings.

## Interesting Techniques Discovered
1. **Outward CCW Polar Cutaway + Chamfered Turf Overhang Lip**: Fixing the cutaway ring triangle winding to `(b0+s, b0+sn, b1+s, b0+sn, b1+sn, b1+s)` with a 3-ring top chamfer (`r=0..2`) turns a flat cutaway into a sunlit museum-grade geological cross-section that shares the exact rim heightfield without cracks under live terraforming.
2. **Sculpted Branching Flora with Baked Vertex AO + Instance-Count Trimming**: Combining `CatmullRomCurve3` root-flared curved trunks, radiating 3D arched pine bough sprays, and tilted ruffled sakura cloud-pads with per-vertex AO + backlit sun translucency delivers rich botanical silhouettes in only 4 instanced draw calls while dynamically setting `.count = pi / bi` eliminates unused vertex/shadow overhead.
3. **Terrain-Conforming 3D Sculpting Reticle**: Updating a 44-segment concentric dual-ribbon mesh's vertex `y` directly from `max(WATER_Y, sampleGrid(px, pz)) + 0.095` drapes the cursor cleanly across alpine peaks and basins with zero clipping.
4. **Pure-Canvas `?demo` + Pure-HTML Interactive Chrome Split**: Drawing only the editorial title + AI Director card onto the WebGL overlay in `?demo` while mounting pure DOM chrome in interactive mode keeps MP4 captures razor-sharp and bottom-dock-free while letting `studio-capture.js`'s Clean Photo Mode (`P`) hide 100% of interactive UI automatically.
