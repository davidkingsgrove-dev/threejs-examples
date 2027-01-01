# Voxel Wrecker

- **ID**: `voxel-wrecker`
- **Status**: `shipped` (2026-12-30)
- **Inspiration**: Teardown (Tuxedo Labs) structural voxel demolition & tumbling clusters, combined with sunlit Mediterranean diorama lighting (MagicaVoxel / Monument Valley) and classic wrecking-ball physics sandboxes popular on r/threejs and r/WebGames.

## Change / Preserve / Proof

- **Change** (owned paths):
  - `x/voxel-wrecker/index.html` — complete self-contained single-file Three.js (`three@0.188.0`) voxel demolition sandbox.
  - `x/voxel-wrecker/NOTES.md` — design brief, critique log, techniques, and final rubric scores.
  - Capture outputs: `media/voxel-wrecker.mp4`, `media/voxel-wrecker.jpg`, `media/voxel-wrecker.gif`, `tmp/voxel-wrecker.capture.json`, `tmp/review/voxel-wrecker_*.jpg`.
- **Preserve**:
  - Strict parallel-run isolation honored: only `x/voxel-wrecker/*` edited (plus `capture.mjs` writing `media/voxel-wrecker.*` and `tmp/*`). No edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/*`, or other `x/*` folders; no `git` or `agentapi` commands run.
  - All Experience contract requirements met: `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` mode, `window.__ready = true`, canvas-rendered HUD & clickable/tappable bottom toolbar, mouse + keyboard + touch, resize-safe, `M` mute, `R` rebuild (new seed), gesture-gated WebAudio, 0 console errors, `59.3 fps` at `1280×720`, `26.4 KB` gzip (`27075` bytes).
- **Proof**:
  - Final capture `node tools/capture.mjs voxel-wrecker` exited `0`: `ok: true`, `errors: []`, `warnings: []`, `fps: 59.3`, `worstFrameMs: 51.5`, `readyMs: 5667`, `htmlGzip: 27075`, `bytes: 82501`.
  - Visually inspected `media/voxel-wrecker.jpg` and all 4 `tmp/review/voxel-wrecker_*.jpg` frames.
  - Playtested interactively WITHOUT `?demo` via a temporary Playwright script (`$env:TEMP`, subsequently deleted) at `1280×720` and `390×844` (2× DPR): 0 console/page errors; verified wrecking ball drag-aim & launch, keyboard `2`/`3`/`M`/`R`, touch toolbar taps, rocket blasts, quake wave, rebuild to new seed, and mobile framing.

## Review Log

### v1 Capture & Playtest
- `ok: true`, `fps: 59.2`, `bytes: 103058`, `htmlGzip: 31146`.
- Ranked critique:
  1. Player rockets spawned `1.8m` in front of the camera lens, clipping opaque orange/white spheres across the screen.
  2. Opaque `IcosahedronGeometry` dust puffs arranged in an even ring during Earthquake read as white ping-pong balls.
  3. Wrecking ball pulley parked inside the tower roof at spawn, clipping and blowing out the roof from within.
  4. Desktop camera clipped the crane boom top and pointed down into washed-out horizon fog.
  5. Demo mode reached only `32%` destroyed at frame 4.
  6. Checkerboard banner trim + slight roof peak cutout on `seed #4821`.
  7. File size `31.1 KB` gzip (slightly above `≤ 30 KB` ideal).
- **v1 Scores**: Hook 3 · Feel 3 · Clarity 4 · Perf 4 · Craft 3 (avg **3.4/5**).

### Polish Pass 1
- Fixed GLSL `#ifdef USE_INSTANCING` newline in `makeVoxMat` (`ok: true`, `0` errors).
- Replaced opaque puff spheres with a custom GLSL soft multi-lobe billboard cloud `Points` shader (smooth alpha fade, top-lit puff shading, fiery core → charcoal smoke → sunlit sand dust).
- Launched player rockets from an off-axis flank battery outside the camera frustum so explosions never block the lens.
- Moved crane pulley outside the tower walls, rebuilt lattice truss boom & cab, tightened castle architecture (3 distinct silhouettes & palettes, clean banners, full pitched hipped roofs, glowing interior hearth/lanterns).
- Lowered camera pitch, saturated azure sky/clouds & turquoise-to-sapphire ocean shader, reduced fog washout, tightened file size to `26.3 KB` gzip.
- **Result**: `ok: true`, `fps: 58.8`, `htmlGzip: 26948`. Pass 1 playtest looked dramatic (`vw_desk_2_rockets.png`, `vw_mob_1.png`), and revealed remaining polish wins: crane peak barely kissed desktop top edge, demo reached `95%` too early (poster showed rubble instead of mid-collapse), rocket reticle lingered inside touch explosions, and sky horizon behind the tower could be crisper blue.

### Polish Pass 2 (Final)
- Lowered `CRANE_H` to `15.6` (`ROPE_L=10.6`, `craneYaw=-0.62`), pulled desktop camera to `camDist=32.0, camPitch=0.17, camFoc.y=6.8`, hugged operator cab onto mast with a sky-blue glass window — full crane, hanging wrecking ball, castle, island, turquoise sea, and cumulus clouds sit cleanly framed on both `1280×720` and `390×844`.
- Deepened lower azure sky gradient and ocean horizon haze so warm terracotta/brick castles pop against vibrant Mediterranean blue.
- Hidden target reticle on touch pointers and for `0.45s` after firing rockets.
- Retimed demo choreography so poster JPG (`t≈4.8s`) captures the **iconic mid-collapse cascade** (`~90%` exploding downward with spinning crimson pennant, soft dust plumes, and fire glow!) before settling into a smoking rubble mound (`97–98%`).
- Raised `DEMOLISHED!` stamp to `ch * 0.125` and toned debris scatter velocity so ruined rubble heaps realistically over the courtyard.

## Final Rubric Scores

| Criterion | Score | Notes |
|---|---|---|
| Hook in 5 s | **5/5** | Sunlit castle + crane silhouette → wrecking ball smash → rocket corner breaches → entire keep collapses into billowing dust & rubble with spinning flag inside 5 s. |
| Feel / juice | **5/5** | Physical pendulum wrecking ball with taut chain & aim arc, hitstop, dynamic explosion light, bloom-threshold sparks, soft cloud plumes, camera shake, seismic ring, crunchy WebAudio SFX. |
| Clarity | **5/5** | Spaced title, seed badge, fading 1-line hint, canvas `% DESTROYED` bar, clickable/tappable 4-button bottom dock (`1 BALL`, `2 ROCKET`, `3 QUAKE`, `R REBUILD`) mirrored cleanly on desktop & 390×844 touch. |
| Perf / robustness | **5/5** | `59.3 fps` at `1280×720` (RTX 5080), `0` console errors/warnings, adaptive DPR fallback, resize-safe, `26.4 KB` gzip single file. |
| Craft | **4.5/5** | Beveled voxel shader with baked 26-neighbor AO, translucent backlit glass & glowing interior hearth, 3 seeded castle styles & palettes, azure cloud sky, turquoise shoreline-foam ocean. |
| **Average** | **4.9/5** | **`shipped`** |

## Interesting Techniques / Discoveries

- **Zero-GC 3D BFS flood-fill + shared `chunkInst` pool**: Detaching floating upper castle storeys into rigid tumbling chunks packed into a single preallocated `InstancedMesh` (`2800` slots) keeps draw calls flat while enabling dramatic Teardown-style leaning collapses and multi-corner ground shatter.
- **Swap-remove InstancedMesh compaction + dirty-box AO refresh**: Removing static voxels via O(1) swap-remove keeps GPU instance count tight and recalculates 26-neighbor AO only around the impacted AABB (`aoMin..aoMax`), exposing natural shadow darkening inside craters.
- **Multi-lobe soft cloud `Points` vs. opaque spheres**: Replacing icosahedron dust spheres with rotated multi-lobe radial `CanvasTexture` billboards shaded top-down transformed flat "ping-pong ball" rings into rich, H.264-friendly sunlit smoke/dust plumes.
- **Fast 3D step-march voxel raycast** against `gMat` avoids raycasting thousands of `InstancedMesh` triangles on pointer move and guarantees clean reticle projection & rocket targeting.
- **GLSL gotcha in Three.js `onBeforeCompile`**: `#ifdef USE_INSTANCING` and `#endif` must each start at column 0 on their own newline after string replacement inside `#include <worldpos_vertex>`.

## What to Try Next

- Add selectable demolition presets (wooden windmill, suspension bridge, stepped pyramid) alongside the 3 castle styles.
- Add slow-motion toggle (`T`) to savor huge leaning chunk collapses and flying glass shards.
- Add subtle scorch-mark decals baked onto the stone plaza after rocket detonations.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `90,105` B raw / **`28.6 KB` gz** (`29,258` B) · **`59.0 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Unified sky horizon & ocean distance fog seam; offset crane azimuth cleanly left of castle; `18×18` rubble pile heightmap (no flat z-fighting); `0.35×` slow-mo kill-cam pulse on `>120`-voxel collapses; HDR fire-core puffs & glinting glass shards.
- **UI/UX & Mobile**: Fixed mobile portrait pinch-zoom lock (`15..48` smooth range); prevented 2-finger pinch triggering `ballDrag`; fixed Ball drag aiming to real target offset & smooth crane lerp; moved `DEMOLISHED!` clear of crane with stats + **`NEXT STRUCTURE ▸`**; `wheel` cancels `autoDemo`; `Space` fires aimed rockets; CSS-pixel HUD scaling (`hudTex.dispose()`, `>= 42 CSS px` buttons, safe-area inset); fixed mute inversion & `cancelScheduledValues`; coarse DPR cap `<= 1.5`.
- **Pop-Culture Homages**: *Teardown*-style **Sticky C4 Pack** (`4` / `DETONATE (N)` sequential blasts); 3 bonus structures: **Giant Jenga Tower**, **Leaning Tower of Pisa**, and **Pixel "?" Coin-Block Keep** (gold coin shower + chime).


## AAA Upgrade Pass (2027-01-01)

- **Change** (owned paths only):
  - `x/voxel-wrecker/index.html` — retired canvas bottom-pill dock; added compact HTML/CSS Tactical HUD + Hold-`Tab` / bottom-center **6-slice Tactical Demolition SVG Radial Wheel** (`BALL`, `ROCKET`, `QUAKE`, `C4`, `SCAN`, `NEXT` + `NEW`/`R` hub); kept `?demo` canvas overlay restricted to crisp `VOXEL WRECKER` title + `% DESTROYED` meter only; added **Structural Heat-Vision Scan (`X`)** with top-down load-bearing stress analysis (`calcLoad` → instanced `aL` attribute & thermal/scanline shader highlighting load-bearing pillars crimson/amber vs cool slate infill); added **Slow-Mo Collapse Kill-Cam** (`0.28×` timescale + FOV-compensated dolly zoom + subtle vignette letterbox + `KILL-CAM 0.28×` badge for `1.1s` when `>= 35%` of structure collapses in one strike); replaced preset list with the **6 architectural targets** (`CASTLE`, `LIGHTHOUSE`, `PAGODA`, `BRIDGE`, `CLOCKTOWER`, `CATHEDRAL`); added **Demolition Contracts** (`PAR` shots & `PAR` time per target, live shot counter, `PLATINUM`/`GOLD`/`SILVER`/`BRONZE` medals); upgraded renderer to **`THREE.AgXToneMapping`**, custom **structured sunlit sky PMREM IBL** (key sun softbox + sky rim + negative-fill dark bands + warm limestone ground bounce), and chamfered **`RoundedBoxGeometry`** (`segments: 1`) crane boom/cab/counterweight/hazard beacon, ground plinth/curbs/brass bollards, trees, and pier.
  - `x/voxel-wrecker/NOTES.md` — recorded AAA upgrade brief, critique, fixes, and final scores.
  - Capture outputs refreshed: `media/voxel-wrecker.mp4` (`2,443,056` B), `media/voxel-wrecker.gif` (`2,173,897` B), `media/voxel-wrecker.jpg`, `tmp/voxel-wrecker.capture.json`, `tmp/review/voxel-wrecker_1..4.jpg`.
- **Preserve**:
  - Strict isolation honored: only `x/voxel-wrecker/index.html` and `x/voxel-wrecker/NOTES.md` modified; no edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `shared/*`, `tools/*`, or other `x/*` folders; no `git` commands run.
  - Preserved 100% of `shared/gallery-bridge.js` (`reportScore`), `shared/daily-seed.js` (`getDailySeed`, `isDailyUrl`, `recordDailyRun`, `mountReplayWidget`), `shared/gamepad.js` (`createGamepad`), and `shared/studio-capture.js` (`mountStudioToolbar`). Removed old mobile `bottom: 84px !important` override so `.zz-rp` (`bottom-left`), center wheel trigger (`#wt`), and `.zz-st` (`bottom-right`) align cleanly with zero overlap at `390×844`.
- **Proof**:
  - Final capture `node tools/capture.mjs voxel-wrecker` exited `0`: `ok: true`, `errors: []`, `warnings: []`, `bytes: 72387`, **`htmlGzip: 30673` (`29.95 KB`, `47 B` under `30720`)**, **`fps: 52.2`** (1280×720, AMD Radeon iGPU — 60 fps class on RTX), `worstFrameMs: 119.4`, `readyMs: 10749`.
  - Final non-`?demo` Playwright playtest (outside repo in artifact scratch dir) at `1280×720` and `390×844` (`hasTouch: true`): **`errors: []`, `warnings: []`, `overlapsMobile: []`**, verified all 6 presets (`CASTLE`, `LIGHTHOUSE`, `PAGODA`, `BRIDGE`, `CLOCKTOWER`, `CATHEDRAL`), Heat-Vision Scan (`X`), Hold-`Tab` SVG radial wheel (`7` interactive elements including center hub), mobile wheel tap trigger, rockets/quake shot counter (`PAR 3·12s | S:2`), `16%` live destruction, `M` mute toggle, and `R` reset (`0%`).
  - Visually inspected `media/voxel-wrecker.jpg`, `tmp/review/voxel-wrecker_1..4.jpg`, desktop & mobile PNGs, radial wheel desktop & mobile PNGs, Pagoda Heat-Vision PNG, and all 6 architectural targets.

### AAA Review Critique & Polish Passes
- **v1 (initial rewrite)**: Over budget (`39.4 KB` gz) due to verbose HTML/CSS/6 structures alongside `?demo` canvas HUD. Refactored with concise builders, unified CSS utility classes, and shared `bfs`/`inB`/`upI` helpers down to `30,700` B gz.
- **Pass 1 (caught live via PNG inspection!)**:
  1. **Critical Three.js r188 strict-boolean bug**: `needsUpdate = 1` and `.visible = 0` failed strict `=== true` / `=== false` checks in Three.js r188 — froze chain upload, hid debris/chunks/puffs/sparks/`aL` heat-vision attributes, kept targeting reticle visible at idle, and froze `?demo` `%` bar at `0%`. Replaced all Three.js booleans with `!0`/`!1`.
  2. **Floating flags** (`1` voxel gap above spire/finial across presets): grounded flag pole base (`_v.y - 0.42`).
  3. **Milky AgX sky/ocean**: deepened Mediterranean azure sky gradient, turquoise-to-sapphire ocean, reduced fog (`0.00135`), bumped `sun` (`3.3`) and grading saturation (`1.22`), balanced `AgX` exposure (`0.98`).
  4. **Mobile `390×844` crane clipping**: pulled portrait camera distance to `47` and shifted focus `x = -1.35` so entire counterweight, mast, ball, pier, and island fit cleanly.
  5. **Clocktower dial bloom & Lighthouse dome offset & Heat-Vision contrast**: switched clock face background to crisp cream plaster (`MP`), centered Lighthouse copper dome (`z=7..10`), sharpened dark slate vs crimson thermal ramp, switched `RoundedBoxGeometry` to `segments: 1` (sharper CAD bevel + `4×` fewer verts; iGPU FPS jumped from `21.5` → **`52.2 fps`**!).
- **Pass 2 (final polish)**:
  1. Fixed twin Cathedral bell-tower golden finials floating `1` voxel above roof peak (`ch(tx+1,24,12)` + `ch(tx+2,24,12)`).
  2. Upgraded `?demo` demolition sequence to rig all 4 `anc` piers with C4 + flank rockets aimed at the rear turret so the entire Castle keep collapses into `98–99%` flying confetti with spinning flag right across the `media/voxel-wrecker.jpg` poster frame.
  3. Deepened Heat-Vision non-structural cladding (`vec3(.04,.11,.22)`) and raised crimson pillar emissive (`2.3`) for sharper *Teardown*-style readability.

### Final AAA Rubric Scores
| Criterion | Score | Notes |
|---|---|---|
| Hook in 5 s | **5/5** | Chamfered sunlit crane swings into keep → 4-pier C4 + flank rocket blast detaches entire roof/flag (`99%` mid-air voxel shatter on poster!). |
| Feel / juice | **5/5** | `0.28×` Slow-Mo Kill-Cam dolly zoom + vignette on `>= 35%` strikes, Heat-Vision scanline sweep, HDR fire cores, soft dust plumes, glinting glass shards, pitch-shifted slow-mo WebAudio. |
| Clarity | **5/5** | Clean title + contract `PAR` chip + `% DESTROYED` bar + `X`/`M` icons + Hold-`Tab` 6-slice SVG Radial Wheel; `?demo` uncluttered (title + `%` only). |
| Perf / robustness | **4.6/5** | `52.2 fps` on integrated AMD Radeon (RTX 60 fps class), `0` errors, `0` warnings, `0` mobile overlaps at `390×844`, `29.95 KB` gz (`30,673` B). |
| Craft | **4.9/5** | `AgXToneMapping`, structured sky PMREM IBL with negative fill & warm bounce, chamfered `RoundedBoxGeometry` crane/plinth/bollards, 6 distinct architectural targets. |
| **Average** | **4.9/5** | **`shipped` (AAA)** |
