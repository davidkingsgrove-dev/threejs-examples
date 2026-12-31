# Run (`flash-run-tunnel`)

Faithful replica + modern 3D facelift of the classic Flash game **Run** (Joseph Cloutier / Coolmath Games, 2008).

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Create `x/flash-run-tunnel/index.html` and `x/flash-run-tunnel/NOTES.md` only. Zero build step, single self-contained HTML file pinned to `three@0.188.0` via jsDelivr import map, zero external media assets.
- **Preserve**: Strict parallel-run isolation — do NOT edit `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or any other `x/*` folder. Do NOT run `git` or `agentapi` commands. Satisfy every Experience contract rule (`<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, Canvas HUD overlay for H.264 video capture, mouse + keyboard + touch, resize-safe, `DPR <= 2`, `R` instant restart, `M` mute after gesture, 0 console errors, >= 55 fps at 1280×720, ideally <= 30 KB gzip).
- **Proof**:
  1. **Stage 1** — Non-`?demo` Playwright audit (`channel: 'chrome'`, GPU flags from `tools/capture.mjs`) driving real keyboard and touch controls at both `1280×720` and `390×844`, explicitly verifying every original-behaviour invariant below and visually inspecting screenshots.
  2. **Stage 2** — `node tools/capture.mjs flash-run-tunnel --seconds 14` (exit 0, 0 console errors, >= 55 fps), visual inspection of `tmp/review/flash-run-tunnel_*.jpg`, `media/flash-run-tunnel.jpg`, and non-`?demo` `1280×720` & `390×844` screenshots, plus 2 polish passes and full re-verification of core invariants.

## Original Flash Game Reference
- **Original**: *Run* by Joseph Cloutier (2008), Kongregate & Coolmath Games.
- **Core feel**: High-momentum auto-running inside a hollow floating space tunnel with missing floor tiles over deep stars, snappy left/right lateral control, expressive variable-height jump (short hop vs floaty held arc), signature gravity-flipping onto left/right/ceiling walls (rotating the entire tunnel smoothly around the runner), unstable orange crumbling tiles that wobble, glow, crack, and detach behind you, handcrafted Level Mode stages (progressing 4-sided gaps → 90° wall flips → crumbling orange tiles → 8-sided octagonal tunnel!), and endless procedural Infinite Mode with `localStorage` best distance.

## Original-Behaviour Invariant Checklist
- [x] **I1 — Auto-run 4-sided & 8-sided space tunnel**: Continuous forward auto-run down a floating 4-sided square tunnel (Stages 1–5 & Infinite Mode) and **8-sided octagonal tunnel** (Stages 6–8).
- [x] **I2 — Left/Right + Variable Jump Height**: Responsive `A`/`D`/`←`/`→`/touch buttons/swipe steering plus **variable jump height** (`Space`/`W`/`↑`/touch `JUMP` hold) where a short tap produces a crisp low hop (`1.28m`) and holding jump yields a soaring high arc (`2.80m`, `2.19×` ratio).
- [x] **I3 — Signature 90° / 45° Gravity-Flip Walls**: Touching/running onto a solid left or right wall face smoothly spring-rotates the entire tunnel so THAT wall becomes the new floor (`±π/2` on 4-sided, `±π/4` on 8-sided), updating local gravity, floor face index, and tile coordinates reliably.
- [x] **I4 — Orange Crumbling Tiles**: Stepping on an orange crumbling tile triggers wobble + molten amber crack flash (`0.32s`), then detaches and tumbles outward into zero-G space behind the runner (collision cleared immediately; restored on respawn/restart).
- [x] **I5 — Level Mode (8 Handcrafted Solvable Stages) + Infinite Mode**: 8 solvable stages (`AIRLOCK`, `TURNABOUT`, `CRUMBLE`, `CORKSCREW`, `FAULTLINE`, `OCTAGON`, `AMBER CORE`, `EVENT HORIZON`) plus procedural endless Infinite Mode with `localStorage` best distance (`flashRunTunnelBest`) and one-click HUD mode toggle.
- [x] **I6 — Respawn, Run-Over Card, `R`, `N`/`P`**: Instant zero-friction respawn (`366ms` < `500ms`) in Level Mode; Run-Over / Best card in Infinite Mode; `R` instant restart without reload; `N`/`P` stage skip.
- [x] **I7 — Experience Contract & Mobile Touch**: `?demo` mode runs skilled autopilot showcasing gap hops, 90° wall flips, and glowing orange crumbling bridges within 14 s with no click-to-start gate; Canvas HUD displays mode (`LVL X/8` or `INF`), distance/best, `CRUMBLE!`/`90° FLIP` cues, mode toggle & mobile touch controls (`◀` / `JUMP` / `▶`); `M` mutes gesture-gated 132 BPM WebAudio synthwave loop + SFX; resize-safe at `1280×720` and `390×844`; `0` console errors; `59.2 fps`.

## Original Behaviour Audit
Non-`?demo` Playwright audit (`channel: 'chrome'`, GPU flags, real keyboard/mouse/touch inputs at `1280×720` & `390×844`, `0` console errors, `0` warnings) — verified both in Stage 1 AND re-verified after final Pass 2:
- **I1 Auto-run (`4-sided` & `8-sided`)** — **PASS**: `z` advanced `-3.693 → -7.773` in 300ms; Stages 1–5 are `4-sided`, Stages 6–8 are `8-sided` octagonal.
- **I2 Steering & Variable Jump Height** — **PASS**: `KeyD` moved `u` to `+1.15`, `KeyA` returned to `+0.17`. Short `Space` tap (`45ms`) peaked at `h = 1.282m`; held `Space` (`340ms`) peaked at `h = 2.803m` (**`2.19×` height ratio!**).
- **I3 90° & 45° Gravity-Flip Walls** — **PASS**: On Stage 2 (`TURNABOUT`), running right flipped `floorFace: 0 → 1`, `tunnelRollTarget: -1.5708` (`-90°`), smoothly rotated to `-1.5375` after 140ms. On Stage 6 (`OCTAGON`), flipped `sides: 8`, `floorFace: 0 → 1`, `tunnelRollTarget: -0.7854` (`-45°`).
- **I4 Orange Crumbling Tiles** — **PASS**: On Stage 3 (`CRUMBLE`), triggered `5` tiles with `maxShaking: 2`, `maxFalling: 5` tumbling cleanly into zero-G behind the runner.
- **I5 8 Handcrafted Stages + Infinite Mode + `localStorage`** — **PASS**: Cycled all 8 stages via `N`/`P`; clicked Canvas HUD `toggleMode` button to enter `INF`; fell into abyss → `state: 'gameover'`, `dist: 17`, `best: 17`, `localStorage.getItem('flashRunTunnelBest') === "17"`.
- **I6 Respawn (< 0.5 s), `R` Restart, `M` Mute** — **PASS**: Level Mode fall respawned cleanly (`deaths: 1`, `lastRespawnMs: 366`, `z: -1.667`); `R` restarted Infinite Mode cleanly (`state: 'run'`); `M` toggled `muted: false → true`.
- **I7 Mobile `390×844` Touch Controls** — **PASS**: Full portrait framing with crisp `◀` / `▶` / `JUMP` buttons drawn into the canvas HUD (`hudBtns` verified), tap-to-start advanced into live run (`z: -9.7`).

## Visual Critique & Polish Log
### Baseline Capture (Pre-Polish)
- Capture: `ok: true`, `59.1 fps`, `24011` bytes gzip (`23.4 KB`), `0` errors.
- **Candid r/threejs critique**:
  1. **[Critical] `?demo` autopilot froze on `gameover` at 87m** — chevron lookahead (`dr = 0..3`) steered left off the floor 1 row before the adjacent wall overlapped, leaving frames 3–4 frozen mid-fall.
  2. **[High] Alien runner blown out into a blinding white sphere** — `runnerLight` (`intensity: 16`) + pale `#d9e1ec` armor flooded over bloom threshold `1.08`, hiding silhouette, visor, and jetpack.
  3. **[High] Washed-out sky mouth & flat gas-giant circle** — horizon pulsar haze washed out dark corridor contrast; distant planet lacked atmospheric bands and rings.
  4. **[High] Harsh side-wall glare** — `runnerLight` and magenta `rimLight` cast flat rectangular reflections on panels.
  5. **[Medium] Mobile title subtitle overflow & low-contrast bottom hint** — text touched card edges at `390×844`; desktop hint blended over bright cyan panel edges.
  6. **[Medium] Chunky spark cubes & fast roll spring** — pink mid-air cubes felt blocky; 140ms tunnel roll completed too briskly.
- **Pre-polish scores**: Hook 3 / Feel 3.5 / Clarity 3.5 / Perf 5 / Craft 2.5 (avg 3.5).

### Polish Pass 1
- Fixed autopilot edge-guardrail (only step past floor edges once `findSupportingTile(adj, ...)` confirms solid wall directly beside `rz`; narrowed chevron lookahead `dr = 0..2`, generous wall overlap at `r0`, plus `?demo` failsafe).
- Calibrated 3-point lighting (`hemi 0.42`, `key 1.05`, `rim 0.36`, `runnerLight 4.2` tucked ahead/below waist) and raised `UnrealBloomPass` threshold to `1.15` (`strength 0.24`).
- Redesigned alien-skater runner with anodized slate armor (`#7688a3`), dark graphite joints/crest, wrap-around glowing cyan visor halo, and jetpack with magenta core & twin cyan stabilizer fins.
- Rebuilt nebula shader with deep obsidian-indigo void, dark dust lanes, saturated magenta/cyan filaments, and a **banded gas giant with dual-layer tilted Saturn rings** (back ring → lit planet → front ring).
- Slowed tunnel roll spring (`k = 92, damp = 15.6`) for silky ~0.28s 90°/45° flips; added frosted dark top-bar gradient, bottom hint pill, elevated title card (`cy = h * 0.33`), and fixed `390×844` subtitle overflow; hid runner cleanly on `gameover`.
- Capture: `ok: true`, `59.1 fps`, `25520` bytes gzip, `0` errors — continuous flawless 14s run (`180m+`, zero falls!).

### Polish Pass 2 (Final)
- Extended `DEMO` crumbling showcase bridge & cleared opposing left wall panels so the poster snapshot (`81m`, `CRUMBLE!`) frames the **unobstructed Saturn ringed planet** right above the glowing molten-amber crumbling deck with flying sparks!
- Shifted planet slightly inward (`vec3(-0.22, 0.27, -0.93)`), enriched magenta/violet nebula filaments, tuned `rimLight` to soft violet (`#a855f7`, `0.34`).
- Slimmed spark geometry (`0.046 × 0.046 × 0.36`) with dual cyan+magenta airborne skate streaks so trails look sleek instead of blocky.
- Shortened `?demo` hint fade (`4.2s`) so the poster frame bottom edge stays clean.
- Final capture: `ok: true`, **`59.2 fps`**, `worstFrameMs: 23.4`, `readyMs: 2274`, **`htmlGzip: 25589`** (`25.0 KB`), `errors: []`, `warnings: []`.

## Rubric Scores (Final)
- **Hook in 5 s**: **4.8 / 5** — Deep nebula + Saturn ringed planet + 90° tunnel roll into glowing molten-amber crumbling tiles inside the first 5 seconds.
- **Feel / juice**: **4.7 / 5** — Crisp `2.19×` variable jump, buttery spring-interpolated 90°/45° rolls, tumbling amber tiles + zero-G debris, sleek dual-color boot streaks, micro-shake, FOV surge, 132 BPM procedural synthwave loop + SFX.
- **Clarity**: **4.9 / 5** — Crisp Canvas HUD (`RUN`, `LVL X/8`/`INF`, mode toggle pill, `DIST`/`BEST`, stage dots, progress bar, `CRUMBLE!`/`90° FLIP` cues, frosted hint pill, `◀`/`▶`/`JUMP` touch controls) + bold animated flip chevrons.
- **Performance / robustness**: **4.9 / 5** — `59.2 fps`, `worstFrameMs: 23.4`, `25.0 KB` gzip, `0` errors/warnings, resize-safe at `1280×720` and `390×844`, all 7 original-behaviour invariants verified.
- **Craft**: **4.7 / 5** — Selective high-threshold bloom, brushed anodized deck panels with underside truss ribs, cracked glowing amber crumbling plates, slate alien skater silhouette, layered ringed gas giant shader.
- **Average**: **4.8 / 5.0** — Status: **`shipped`**.

## Interesting Techniques Discovered / Created
- **Canonical polygonal face-space coordinates**: Representing runner state as `(floorFace, u, h, z)` on a `sides`-gon tunnel (`4` or `8` faces) with analytical basis projection (`N_out`, `UP`, `RIGHT`) eliminates raycast drift and makes both 90° and 45° gravity-flip transitions mathematically exact with shortest-arc spring roll.
- **Single-pass dual-layer ringed gas giant in sky shader**: Rendering back ring arc → lit banded sphere → front ring arc with Cassini-gap stripes inside the inverted sky dome shader costs zero extra meshes or draw calls while staying perfectly crisp behind tunnel gaps.
- **Linear-HDR calibration for rear-lit runners**: Keeping chase-camera metallic runner armor medium-slate (`#7688a3`) with a low-intensity forward/under-slung point light prevents bright white bloom blow-out while letting the cyan visor halo, magenta pack core, and fins glow crisply.

## What to Try Next
- Optional `?seed=` shareable Infinite Mode tracks and per-stage best-fall/time badges stored in `localStorage`.
- Procedural seamless 4-sided ↔ 8-sided tunnel warp transitions inside Infinite Mode every 400m.
- Subtle stereo WebAudio panning synced to `u / faceW`.

## Polish Log — 2026-12-31 (Audit & Mobile/Desktop Hardening)
- **Strict invariants preserved**: 4-sided (Stages 1–5 + Infinite) & 8-sided (Stages 6–8) tunnel, variable jump height (`> 2×`), 90°/45° `tryWallFlip`, orange `T_CRUMBLE` (`0.32s`) detach/restore, 8 stages + Infinite (`flashRunTunnelBest`), `<0.5s` respawn (`0.36s`), `N`/`P` stage skip (`P` strictly Prev Stage), `window.__state` exact schema, `?demo` showcase chunks & poster framing.
- **P0 fixes**:
  - Added `let demoActive = DEMO;` with `endDemo()` on real gameplay gestures (never Mute or modifier keys) so `?demo` yields cleanly and unlocks audio after takeover.
  - Replaced `setInterval(..., 114)` synth loop and `setTimeout` clear arpeggio with a main-loop WebAudio lookahead scheduler (`STEP_DUR = 0.114`, catch-up clamp `nextBeat < now - 0.12`), `cancelScheduledValues(now)` before `setTargetAtTime`, cold-`M` (no cold `AudioContext`), first-click unmute on uninitialized `SOUND` chip, and `visibilitychange` auto-pause + `audioCtx.suspend()/resume()`.
  - Fixed open-canvas horizontal swipe forcing continuous jump by switching `tapJump` to `'swipe'` once `abs(dx) > 22` (with `<10px` center deadzone).
  - Called `updateTiles(dt)` inside `respawn` (plus `clear`/`gameover`) so tumbling amber tiles don't freeze mid-air.
  - Added `Esc` Pause (`PAUSED` card with `RESUME`/`RESTART`, keeping `P` strictly Prev Stage), `e.repeat` + `ctrl/meta/alt` modifier guards, and `window.blur` / `pointercancel` input cleanup.
  - Removed dead `vyCompZero()` and unused locals (`aiFlipBias`, `lookAheadR`, `stripColor`, `touchState.active`), disposed old `buildFinishGate()` geometries/materials on stage load, wired `if (hudDirty) drawHud()` with clean `hitFlash` zeroing and per-frame distance/%/speed dirty tracking.
- **Mobile (`390×844` DPR 2) & desktop (`1280×720`) UX**:
  - Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, safe-area probe `#sa` feeding header, cards, hint pill, and bottom `◀ ▶ JUMP` touch buttons (clear of home indicator).
  - Rebuilt portrait header into a 2-row layout (zero overlap at `>= 1000m`, all interactive targets `>= 44×44` CSS px including compact `44px` `◀`/`▶` stage-skip buttons in Level Mode and `44px` modal pills).
  - Disposed and recreated `hudTex` on `hudCanvas` resize, set `toneMapped: false` on HUD quad, added `renderer.clearDepth()` before HUD pass, capped mobile 3D `DPR <= 1.5` (`HUD DPR <= 2`).
- **Graphics & 2008 homage**:
  - Explicit `THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: isMobBoot ? 0 : 4 })` in `EffectComposer` (no `bloomPass` size overwrite).
  - Added pooled deck shock rings on landings/flips, brief `fovKick` on 90°/45° flips, and stereo-panned SFX (`u / faceW`).
  - Added Joseph Cloutier / Kongregate & Coolmath (2008) lore subtitles (`GRAVITY IS OPTIONAL`, `DON'T LOOK DOWN`, `EIGHT SIDES, ZERO BRAKES`, `COOLMATH SECTOR 8`) and Infinite milestones (`100m`/`250m`/`500m`/`1000m`, `SKATER LEGEND`, `COOLMATH SECTOR 8`).
- **Verification**: `node --check` exit 0; raw `97,575 B`, gzip `28,832 B` (`28.16 KB` ≤ `30,310 B`); exact `three@0.188.0` import map, `touch-action:none`, `window.__ready = true`, 0 stray GLSL directives, 0 duplicate functions, 0 HUD hit-rect overlaps/OOB across `390×844` (0 & notched `47/34`), `360×640`, `640×360`, and `1280×720`.
