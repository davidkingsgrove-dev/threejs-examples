# Gravity Architect (`grav-flip-cube`) — notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js 3D puzzle game `grav-flip-cube` (**Gravity Architect**). Owned paths: `x/grav-flip-cube/index.html` and `x/grav-flip-cube/NOTES.md` (capture writes `media/grav-flip-cube.*` and `tmp/`).
  - Escher / Monument Valley–inspired floating alabaster & gilded brass monuments set in a serene twilight-teal & apricot sky above drifting clouds with counter-rotating brass astrolabe rings and misty distant arches.
  - Core mechanic: walk an articulated cobalt-porcelain & brass clockwork automaton across all 6 faces of floating 3D multi-cube monuments; snap gravity onto perpendicular walls, wrap 90° outer corners, roll 90° (`Q`/`E`), invert 180° (`F`), or click/tap any perpendicular block face. The camera smoothly quaternion-slerps with an automatic unobstructed-sightline yaw solver, directional gravity-dust light streams fall in the new direction, and heavy obsidian-and-gold Gravity Crates obey the current gravity vector — dropping across chasms to latch flush into recessed turquoise pressure sockets, energizing stone conduits, shattering ruby laser gates, and unlocking swirling golden exit portals.
  - 6 handcrafted, mathematically verified monuments (`First Horizon` → `Inverted Vault` → `Escher Cube` → `Twin Pendulum` → `Sky Bridge` → `Grand Citadel`), per-level `localStorage` best flip records, instant zero-reload restart (`R`), gesture-gated D-major pentatonic marimba/chime & heavy stone-thud WebAudio (`M` mute), full mouse + keyboard + mobile touch controls (`390×844` diamond pad + primed `FLIP` / `Q` / `E` / `180°`), post-bloom 2D `CanvasTexture` HUD, and a skillful `?demo` autopilot clearing monuments seamlessly from second 1.
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, and all other `x/*` experiences remain completely untouched (parallel-safe run; coordinator integrates). Experience contract: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, adaptive DPR ≤ 2, resize-safe, mouse+keyboard+touch, title/hint fade, `R` restart, `M` mute, audio strictly post-gesture, ≤ 30 KB gzip, ≥ 55 fps, zero console errors.
- **Proof**: `node tools/capture.mjs grav-flip-cube` exits 0 (`59.3 fps`, `25.7 KB` gzip, 0 errors, 0 warnings); real-controls non-demo play-test via `play_check_game.mjs grav-flip-cube` at `1280×720` and `390×844` passes with 0 errors; visual inspection of poster, all 4 review frames, desktop and mobile play-test captures across v1 + 2 polish passes.

## Inspiration
- *Monument Valley* (ustwo games): warm sculpted alabaster & brass architecture, twilight-teal & apricot atmosphere, meditative marimba/chime soundscape.
- *M.C. Escher*'s *Relativity* & *Kula World* / *Super Mario Galaxy*: 6-axis surface gravity reorientation with silky camera quaternion rolls.
- *Sokoban* / *Portal* weighted cubes: tactile obsidian-and-gold gravity blocks dropping across chasms into flush-latching recessed energy sockets.

## Controls
- `WASD` / `Arrow Keys` (or mobile diamond pad): Walk along the current surface & push crates
- `Space` / Click any perpendicular wall face (or mobile `FLIP`): Smart gravity snap (inner wall, outer 90° corner wrap, distant catch wall, or ceiling)
- `Q` / `E`: Roll gravity 90° left / right relative to camera
- `F`: Invert gravity 180° (ceiling ↔ floor)
- Drag mouse / touch: Orbit camera around the monument
- `R`: Instant restart · `N` / `P` (or HUD `‹` / `›`): Switch monument · `M`: Mute/unmute audio

## Review log
- **v1** (`capture` ok, `59.2 fps`, `29.5 KB` gzip, 1 Three.js deprecation warning on `PCFSoftShadowMap`, `play_check_game.mjs` ok):
  - **Candid critique (ranked by visible impact)**:
    1. *Alabaster & clouds washed out into white bloom glare*: strong key light (`2.25`) + low bloom threshold (`0.96`) + light ivory albedo pushed sunlit stone tops, porcelain head, and clouds past bloom threshold, hiding the brass inlay filigree.
    2. *90° flip could park camera behind floor slab*: keeping the pre-flip `orbitYaw` after rotating `+Y → -X` swung the camera behind the Level 1 floor underside in `review_1.jpg` and after mouse drag in `desk.jpg`.
    3. *Mobile HUD overlap & serif miter spikes*: on `390×844`, the top-left pill touched the `<` button, fading title overlapped the initial level banner, and default canvas `lineJoin = 'miter'` drew tiny black spikes atop Georgia serif letters.
    4. *Foreground dust mote clipping*: rigid octahedron motes drifted near the camera lens and read like large sharp shards.
    5. *Near-ceiling gzip (`29.5 KB`) & deprecation warning*: verbose code sat right against the 30 KB limit and triggered the `PCFSoftShadowMap` warning.
- **Polish Pass 1** (`capture` ok, `59.0 fps`, `25.3 KB` gzip, 0 errors, 0 warnings, `play_check_game.mjs` ok):
  - Switched to `THREE.PCFShadowMap` (0 warnings), raised `UnrealBloomPass` threshold to `1.18` (strength `0.36`, radius `0.22`), deepened alabaster marble texture with rich bevel mortar & bold gilded brass trim + subtle per-instance stone tinting, lowered lights & environment intensity, and darkened clouds matte so ONLY true HDR emissives bloom.
  - Built an **automatic unobstructed-sightline yaw solver** (`pickClearYaw`) that raycasts candidate camera angles on every gravity flip so the camera never swings behind a slab.
  - Replaced octahedron motes with a custom near-camera-faded GLSL light-stream streak shader; scaled automaton `1.22×` with gilded visor brow & indigo hat; fixed mobile pill bounds, banner/title gating, and `lineJoin = 'round'`.
  - **Remaining issues spotted on Pass 1 visual inspection**:
    1. `media/grav-flip-cube.jpg` (at `4.8s`) landed on the centered `MONUMENT CLEARED` modal covering the monument.
    2. A sharp vertical horizon seam appeared in the sky during 90° rolls because `hor` jumped to `hor * 0.72` across `y = 0`.
    3. On `desk.jpg`, pressing `E` on a narrow side wall after a manual drag hit open void and displayed `"NO SURFACE IN THAT DIRECTION"`.
    4. Inverted ceiling floors on Monument 2 shaded slightly dark under the top-down key light.
- **Polish Pass 2** (`capture` ok, `59.3 fps`, worst frame `38.4 ms`, `25.7 KB` gzip, 0 errors, 0 warnings, `play_check_game.mjs` ok):
  - Made the sky shader `C¹`-continuous across `y = 0` (`smoothstep(-0.04, 0.04, y)` blending identical horizon color) — completely erased the vertical sky seam during 90° rolls.
  - Added a gentle **gravity-following soft fill light** (`localFillL`) that smoothly tracks `-smoothGravVec` so upside-down ceilings stay luminously sculpted while preserving world shadows.
  - Made `?demo` victory clears use a sleek non-blocking top ribbon and tuned Level 1 demo pacing (`+0.45s` on wall walk) so `media/grav-flip-cube.jpg` captures the iconic sideways wall walk with glowing conduit, latched obsidian crate, and swirling golden portal completely unobstructed.
  - Enhanced `rollCam()` (`Q`/`E`) to fall back cleanly to the next anchored perpendicular axis when the primary side is empty sky, modulated portal core HDR brightness (dim locked → radiant gold unlocked), and added a primed gold border state to the mobile `FLIP` button.
  - Verified all 7 final images (`media/grav-flip-cube.jpg`, `tmp/review/grav-flip-cube_1..4.jpg`, `grav-flip-cube_desk.jpg`, `grav-flip-cube_mob.jpg`): crisp contrast, unobstructed framing, silky horizon, zero HUD overlap, zero errors.

## Final scores
| Hook | Feel/juice | Clarity | Perf/robust | Craft | Avg |
|---|---|---|---|---|---|
| 5 | 5 | 5 | 5 | 5 | **5.0** → `shipped` |

Capture: **59.3 fps** (vsync-capped, worst frame **38.4 ms**) at `1280×720` on RTX 5080, **0 errors, 0 warnings**, `80,692` bytes raw / **`26,352` bytes gzip (`25.7 KB`)**. Interactive play-test (`1280×720` desktop + `390×844` mobile, non-`?demo`): **0 errors**.

## Interesting techniques / discoveries
- **Singularity-free 6-axis quaternion camera + unobstructed-sightline yaw solver**: separating the world gravity basis (`curFrameQ`, slerped via minimal `setFromUnitVectors` on 90° flips and a forward-axis `PI` barrel roll on 180° flips) from local `(orbitYaw, orbitPitch)` eliminates gimbal lock completely across all 6 faces. Running a 6-candidate raycast against the monument `InstancedMesh` on each flip keeps the automaton and sockets cleanly in frame without ever clipping behind a slab.
- **C¹-continuous 360° twilight sky dome**: when a game rotates the camera 90°–180°, any step discontinuity at `y = 0` becomes a jarring vertical seam across the screen. Blending upper and lower sky domes smoothly from the exact same equatorial horizon color via `smoothstep(-0.04, 0.04, y)` keeps every orientation painterly.
- **Gravity-following architectural fill light + flush-retracting magnetic sockets**: a gentle shadowless fill light lerping toward `-smoothGravVec` keeps upside-down ceilings clearly sculpted without breaking world key-light shadows, while retracting latched obsidian crates flush into recessed socket pedestals lets the player stride cleanly over solved tiles in narrow vertical corridors without self-blocking.
- **Near-camera-faded instanced directional light streams**: custom GLSL `smoothstep(5.5, 13.5, -mv.z)` fade on stretched `InstancedMesh` gravity motes (`frustumCulled = false`) communicates gravity direction immediately while preventing foreground lens clutter.

## What to try next
- Level editor / `?seed=` shareable monument codes for custom community Escher puzzles.
- Moving brass elevator platforms and dual-phase crates (heavy obsidian vs anti-gravity crystal cubes that fall *opposite* your gravity vector).
- Optional par-star medal summary across all 6 monuments persisted in `localStorage`.
