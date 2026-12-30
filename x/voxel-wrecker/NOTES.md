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
