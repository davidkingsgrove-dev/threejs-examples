# World's Hardest Game (`flash-worlds-hardest`)

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Create `x/flash-worlds-hardest/index.html` and `x/flash-worlds-hardest/NOTES.md` only. Faithful replica + neo-minimalist glass-and-ceramic 3D tabletop facelift of *World's Hardest Game* (Snubby Land / Coolmath, 2008). Zero build step, single HTML file, Three.js `0.188.0` via jsDelivr import map, zero external media assets.
- **Preserve**: Strict parallel-run isolation — do NOT modify `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or any other `x/*` folder. Do NOT run git or `agentapi` commands.
- **Proof**:
  1. Stage 1 non-`?demo` Playwright audit at `1280x720` and `390x844` driving real keyboard (`WASD`/`Arrows`/`N`/`P`/`R`/`M`) and touch controls, verifying every original-behaviour invariant below and inspecting screenshots.
  2. Stage 2 `node tools/capture.mjs flash-worlds-hardest --seconds 14` (exit 0, 0 console errors, >= 55 fps, htmlGzip ideally <= 30 KB), visually inspecting `tmp/review/flash-worlds-hardest_*.jpg`, `media/flash-worlds-hardest.jpg`, and Playwright screenshots.

## Inspiration / Classic Reference
- **Original**: *World's Hardest Game* (Stephen Critoph / Snubby Land, hosted on Armor Games & Coolmath Games, 2008).
- **Signature feel**: Zero-inertia arcade grid precision, unforgiving constant-speed blue patrols on a fair learnable clock, emerald start/checkpoint/goal safe zones, white/lavender checkerboard arena framed by heavy dark walls, instant crisp ruby-square death + fast respawn, infectious Eurodance synth loop ("Snubby Land" energy — original procedural 138 BPM homage).

## Original-Behaviour Invariant Checklist
- [x] **Zero-inertia, constant-speed 4/8-direction movement** (`WASD`/`Arrows` + responsive touch virtual D-pad & drag-follow) — instant stop on key release, zero floaty acceleration, crisp tight corner-sliding wall collision.
- [x] **Safe zones & board readability**: Green start/checkpoint/goal safe zones + crisp white/lavender checkerboard floor framed by dark outer walls.
- [x] **Deterministic clock-driven enemies**: Exact periodic motion (alternating linear oscillating rows, counter-rotating windmills/crosses, orbiting rings, breathing pulse rings, perimeter loop trains) — NO random wander, fair learnable timing.
- [x] **All coins required**: All yellow coins in the stage MUST be collected before entering the green goal completes the stage.
- [x] **Instant death & fast respawn (< 0.4 s)**: Touching any blue circle increments `DEATHS` immediately, respawns quickly (< 0.4 s) at start or active checkpoint, and resets ONLY **un-checkpointed** coins (coins collected before crossing a checkpoint stay saved).
- [x] **8 handcrafted stages + controls**: Stage 1 corridor weave, Stage 2 coin grid sweep, Stage 3 spinning windmill, Stage 4 pulsing room (mid-stage checkpoint), Stage 5 twin counter-rotating gears, Stage 6 orbital gauntlet (central checkpoint island), Stage 7 perimeter patrol train, Stage 8 finale multi-sector gauntlet. `N`/`P` stage skip & `R` reset work cleanly.
- [x] **Experience contract**: `?demo` mode runs scripted/lookahead bot flawlessly through Stage 1 (horizontal oscillating rows + coins -> clear) and cuts to Stage 3 (spinning windmill -> weave + coins -> clear), hides start gates, draws crisp Canvas HUD (`STAGE X/8`, `COINS X/Y`, `DEATHS`, stage-skip pills, fading controls hint, mobile touch controls when narrow/touch), `window.__ready = true` after first frame, resize-safe, DPR <= 2, `M` mutes WebAudio (gesture-gated).

## Original Behaviour Audit
Non-`?demo` Playwright audit (`channel: 'chrome'`, real keyboard & touch inputs, `1280x720` and `390x844`, 0 console errors):

1. **Zero-inertia constant-speed 4/8-direction movement & tight corner-sliding** — **PASS** (after fixing flush wall snap):
   - Initial v1 audit found `wallClampZ = 0.2939` (0.0089 residual step gap). Fixed flush axis clamping in `moveWithSlide` to exact `PLAYER_HALF = 0.285`.
   - Re-audit (and final Pass 2 re-check): `vxDuringMove = 4.35`, `vxAfterStop = 0`, `coastDelta = 0`, `diagSpeed = 4.35` (exact normalized 8-dir), `wallClampZ = 0.285`, `slidDX = 1.127`, `slidDriftZ = 0`.
2. **Safe zones & board readability** — **PASS** (after fixing mobile fog clipping):
   - Initial `390x844` screenshot revealed `scene.fog.far = 60` hid the entire board on portrait viewports (camera distance `~68`). Fixed dynamic fog range (`near = d + 35, far = d + 120`) + adaptive portrait FOV (`44°`) + elevated board above virtual D-pad (`zShift = 2.6`).
3. **Deterministic clock-driven blue circles** — **PASS**:
   - Stage 1 linear ping-pong periodicity error: `0.000000` (1 & 2 full periods).
   - Stage 3 spinning windmill periodicity error: `0.000000` (`2π/ω`).
   - Stage 5 (`TWIN GEARS`) initially reached `minZ = 0.758` (clipping wall at `z=1.0`). Expanded to 7 rows (`z=[1,6]`) and tuned outer gear radius to `2.15`; verified `minZ = 1.35`, `maxZ = 5.65` with zero clipping.
4. **All yellow coins required before goal clears stage** — **PASS**:
   - On Stage 4, player entered green goal (`x = 16.702`) with `1/4` coins collected; `stageStill4 = true`, `clearTimerZero = true`.
5. **Instant death, fast respawn (< 0.4 s), `DEATHS++`, un-checkpointed coin reset only** — **PASS**:
   - Grabbed Chamber A coin -> crossed green checkpoint `(9, 3.5)` (`coinsSaved = 1`) -> grabbed Chamber B coin (`coinsCollected = 2`) -> touched pulsing sphere -> `deaths` incremented, respawn `342 ms` / `348 ms` (< 0.4 s), respawned at checkpoint `(9, 3.5)`, Chamber A coin stayed saved (`savedAfterDeath = 1`), Chamber B coin reset (`collectedAfterDeath = 1`).
6. **8 handcrafted stages + `N`/`P`/`R`/`M` + mobile touch D-pad** — **PASS**:
   - `N`/`P` stage skip across all 8 stages, `R` reset snaps to spawn, `M` mute toggle works, mobile touch D-pad moved player `Δx = 1.086` and stopped cleanly (`vx = 0`) on release.

## Review & Polish Log
### Stage 2 Capture v1 (initial facelift)
- **Critique**: Severe HDR bloom blow-out on the white/lavender marble floor (`threshold = 0.88` + `keyLight = 1.85` + `envIntensity = 0.42` flooded the checkerboard above linear `1.0`, washing out coins, spheres, and ruby cube). `PCFSoftShadowMap` triggered a Three.js 0.188 deprecation warning. Wall trim squares read too bright/blue. `?demo` bot stalled at `(2.715, 5.2666)` because its 0.58s lookahead overshot waypoint `(3.5, 5.5)`.
- **Pre-polish scores**: Hook 2 / Feel 3 / Clarity 2 / Perf 5 / Craft 2 (avg 2.8).

### Polish Pass 1 (bloom calibration, obsidian walls, demo bot fix)
- Calibrated porcelain/lavender marble albedo below HDR `1.0` (`#d9d7e8` / `#b3aadf`), balanced studio lights (`hemi 0.42`, `key 1.08`, `envIntensity 0.24`), raised `UnrealBloomPass` threshold to `1.12` (`strength 0.22, radius 0.34`), keeping marble razor-sharp while ruby core, gold coins, emerald portal, and FX glow cleanly.
- Switched to `THREE.PCFShadowMap` (0 warnings), darkened walls to anodized obsidian `#101625`, enriched cobalt-chrome spheres and golden coin-orbs.
- Fixed `?demo` lookahead to score **minimum distance reached along the lookahead horizon** (`bestWpDist` + `earlyDist`), eliminating corner overshoot. Re-capture showed flawless zero-death Stage 1 clear -> Stage 3 windmill weave!

### Polish Pass 2 (coin clearance, ribbon trail, windmill spokes, table ring)
- Moved Stage 3 windmill coins slightly outside the outer spinning sphere radius (`[5.35, 1.35]`, etc., `r = 3.04 > 2.52 + 0.245`) to eliminate torus/sphere clipping.
- Switched velocity ribbon trail to saturated crimson `NormalBlending` (`w = 0.25`, `opacity 0.92`, `y = 0.20`) so right-angle weaves pop clearly in H.264 video.
- Thickened translucent laser-glass windmill spokes (`0.10`, `opacity 0.48`) and tightened pedestal table ring (`r = 0.50`, softer opacity) so it no longer clips behind the top HUD bar.
- Final capture: `ok: true`, `fps: 59.5`, `worstFrameMs: 22.2`, `readyMs: 2137`, `htmlGzip: 19465` (19.0 KB), `errors: []`, `warnings: []`.
- Final non-`?demo` desktop/mobile + `?demo` bot verification: all invariants **PASS**, `?demo` completes Stage 1 (`2/2`, `deaths: 0`) and Stage 3 (`4/4`, `deaths: 0`).

### Final Rubric Scores
- **Hook in 5 s**: 4.5 / 5 (Stage 1 iconic silhouette + crisp 3D glass-and-ceramic diorama + zero-death weave cutting to Stage 3 spinning windmill).
- **Feel / juice**: 4.5 / 5 (flush zero-inertia physics, crimson velocity ribbon, ruby shatter shards + shockwave ring + hitstop + shake, coin sparkle bursts, shimmering finish portal, 138 BPM Eurodance WebAudio loop + SFX).
- **Clarity**: 4.8 / 5 (luminous cyan magnetic groove tracks telegraph every enemy trajectory on frame 1; crystal-clear Canvas HUD with `STAGE`, `1..8` skip pills, `COINS`/`GOAL OPEN!`, `DEATHS`, mobile D-pad).
- **Performance / robustness**: 4.9 / 5 (`59.5 fps`, `19.0 KB` gzip, 0 errors, 0 warnings, resize-safe, DPR <= 2, verified at `1280x720` and `390x844`).
- **Craft**: 4.6 / 5 (veined marble checkerboard, anodized obsidian bevelled walls, studio softbox reflections, selective high-threshold jewel bloom, balanced deep-indigo void).
- **Average**: **4.66 / 5.0** — status: **`shipped`**.

## Interesting Techniques / Discoveries
- **Linear-HDR bloom calibration with white marble**: Bright PBR dielectric floors under `RoomEnvironment` + key lights easily exceed `1.0` linear luminance and trigger full-board glare in `UnrealBloomPass` (which runs pre-tonemap). Lowering floor albedo slightly (`#d9d7e8` / `#b3aadf`), dialing directional/env intensity, and raising bloom threshold to `1.12` yields crisp porcelain readability alongside jewel-like emissive bloom on ruby/gold/emerald cores.
- **Anti-overshoot receding-horizon demo bot**: Standard endpoint-distance scoring causes lookahead bots (`~0.5s` horizon) to stall near 1-tile doorways when the waypoint is closer than the horizon distance. Scoring `min(dist)` over the simulated rollout eliminates stalls without god-mode or teleporting.
- **Flush wall snap on sub-stepped AABB slide**: Snapping the rejected axis flush to the exact tile face (`ceil`/`floor ± PLAYER_HALF`) eliminates micro step gaps on wall hugging and makes 1-tile corridor entry feel authentically Flash-crisp.

## What to Try Next
- Add optional speedrun timer + `localStorage` best-death PB badge per stage (`?seed=` isn't needed for a deterministic classic).
- Reset `portalUniforms.uOpen = 0.08` instantaneously inside `loadStage()` so the Stage 3 portal doesn't briefly fade down from Stage 1's open burst.
- Add Stage 9+ community gauntlet stages or a level-editor URL hash share mode.

## Polish Pass (2026-12-31)
- **Bug & lifecycle fixes**: Added mutable `demoActive` so `?demo` yields cleanly on real gameplay inputs (never on Mute or modifier keys) and enables audio after takeover; reset `portalUniforms.uOpen.value = 0.08` inside `loadStage()` to stop portal glow bleed across stages; disposed per-stage `boardGroup` geometries/materials and cleared FX on stage load; added `Space`/`Esc` pause toggle plus HUD Pause pill (keeping `P` strictly Prev Stage) with tappable `RESUME`; added prominent tappable `PLAY AGAIN` pill to the victory `hitRegions`; added `e.repeat` + modifier guards and `window.blur`/`pointercancel` held-input release.
- **Audio hardening**: Pre-generated one shared `hatBuf` in `ensureAudio()` to eliminate 9/sec `AudioBuffer` GC churn; prevented cold-`M` `AudioContext` instantiation and first-click visible Sound button inversion; added `cancelScheduledValues(now)` before `setTargetAtTime`, sequencer catch-up clamping, and `visibilitychange` suspend/resume (plus delta reset).
- **Mobile & rendering standards**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, and `#sa` safe-area CSS probe feeding HUD bar and D-pad margins; explicit `WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: isMob ? 0 : 4 })` in `EffectComposer`; synced `composer.setPixelRatio(PR)` (removed CSS-px `bloomPass.resolution.set()` overwrite); capped mobile 3D DPR `<= 1.5` and HUD DPR `<= 2`; `toneMapped: false` on HUD material, `renderer.clearDepth()` before HUD pass, `hudTex.dispose()` on canvas resize, and throttled HUD redraws via state key + 30 fps animation cap. Upgraded compact (`< 760px`) HUD to a balanced 2-row top bar with `48×44px` (`>= 44px`) non-overlapping icon buttons (`◀ ▶ R ⏸ 🔊`), vector icons, and `>= 10px` text.
- **Juice & Snubby Land homage**: Added visual-only directional lean/squash on `playerGlass`/`playerCore` (zero collision AABB change), live speedrun timer, `localStorage` best-death PB (`fwhg_pb_v1`, gated outside `?demo` and skipped runs), shimmering `"FLAWLESS!"` badge on 0-death stage clears, deadpan 1.8 s stage taunts (`"YOU DON'T KNOW WHAT YOU'RE GETTING INTO."`, `"EASIER THAN IT LOOKS."`, `"DON'T EVEN BOTHER."`, `"NOT POSSIBLE."`, etc.), and victory ranks (`"SNUBBY GOD"`, `"COOLMATH LEGEND"`, etc.).
- **Invariants & verification**: Preserved `PLAYER_SPEED=4.35`, `PLAYER_HALF=0.285`, `BALL_R_HIT=0.22`, `COIN_R_HIT=0.27`, `RESPAWN_DUR=0.34`, zero-inertia flush `moveWithSlide`, deterministic `evalEnemy(state.stageTime)`, all 8 `STAGES`, checkpoint coin-save, all-coins-before-goal, `N`/`P` stage skip, `window.__gameState`, `window.__evalEnemy`, and pinned `three@0.188.0` import map. Verified via `node --check` (exit 0), GLSL/invariant check, 320–1280 px button rect overlap audit (0 overlaps, all compact buttons `48×44`), and size check: **87,699 B raw / 24,682 B (24.10 KB) gzip** (`<= 30,310 B`).

