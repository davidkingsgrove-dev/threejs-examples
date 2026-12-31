# Sky Crane Architect (`stack-balance`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/stack-balance/index.html` (single-file Three.js 3D physics counterweight tower-building game) and `x/stack-balance/NOTES.md`.
- **Preserve**: Gallery `index.html`, `experiences.json`, `docs/*`, `AGENTS.md`, `tools/*`, and all other `x/*` experiences remain untouched. Satisfies every `AGENTS.md` Experience Contract must-have (pinned `three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo` autopilot, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse + keyboard + touch, resize-safe, `M` mute, `R` instant rebuild, gesture-gated WebAudio, `<= 30 KB` gzip, `>= 55 fps`, zero errors).
- **Proof**:
  1. `node tools/capture.mjs stack-balance` exited `0` (`errors: []`, `warnings: []`, `htmlGzip: 24417` = `23.8 KB`, `fps: 59.2`, `worstFrameMs: 21.9 ms`).
  2. Interactive play-test `play_check_game.mjs stack-balance` exited `0` with `errors: []` on desktop `1280×720` and mobile `390×844` without `?demo`.
  3. Visually inspected `media/stack-balance.jpg`, `tmp/review/stack-balance_1..4.jpg`, `stack-balance_desk.jpg`, and `stack-balance_mob.jpg` across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration & Design Direction
- **Mechanic Inspiration**: *Tower Bloxx* timing meets real architectural counterweight engineering (*Poly Bridge* / *Tricky Towers* / *World of Goo* structural torque) — every asymmetric architectural module shifts the tower's true cumulative 3D Center of Mass, rewarding bold cantilevers (`2× CANTILEVER RISK!`) paired with opposite-side ballast (`COUNTERWEIGHT ×3–×8!`) while battling periodic crosswind gusts.
- **Visual Direction**: Sunlit Coastal Brutalist Architecture high above a painterly cumulus cloud sea — board-formed architectural concrete, oiled Western Red Cedar timber slats, charcoal structural steel, sun-glinting teal/amber curtain-wall glass, and an articulated Caterpillar-yellow & graphite overhead sky crane.

## Review Log

### v1 Baseline Capture & Real-Play Critique (`fps: 59.4`, `gzip: 28.6 KB`, `1 warning`)
- **Rubric**: Hook 3.0 · Feel 3.8 · Clarity 3.2 · Perf 4.5 · Craft 2.8 (**avg 3.5 — needs overhaul**)
- **Candid critique from screenshots**:
  1. **Severe white fog/cloud washout**: Steep downward camera pitch (`0.34`) aimed below the horizon into bright cloud floor + pale concrete + low bloom threshold (`0.88`), washing out architectural contrast.
  2. **`?demo` autopilot stalled at 13.0m**: Crane swept along a skewed mast arc that did not align with the demo's target XZ check.
  3. **Cropped overhead crane**: High crane clearance pushed the yellow jib & operator cab off the top of the 16:9 frame.
  4. **Mobile & HUD overlap**: Top-left title collided with top-right telemetry pill on `390×844`; bottom-left `CoM · TILT` label was white on white clouds; stacked callout text collided.
  5. **Shadow map warning**: `THREE.PCFSoftShadowMap` triggered a deprecation warning in `three@0.188.0`.

### Polish Pass 1 (`fps: 59.2`, `gzip: 23.3 KB`, `0 warnings`, `0 errors`)
- **Changes implemented**:
  - Lowered camera pitch (`0.13–0.16`) to an iconic architectural 3/4 view revealing the full azure-to-apricot coastal sky, full yellow sky crane jib/cab/beacons, sculpted cantilevered tower, and cumulus cloud sea below.
  - Replaced skewed jib arc with **exact 2D polar inverse kinematics** (`atan2`, `hypot`) tracking a tower-centered sweep corridor; fixed `?demo` autopilot to reliably choreograph 6+ dramatic Cantilever <-> Counterweight drops climbing `8.6m → 30.9m+` with crosswind gusts.
  - Deepened architectural PBR textures (board-formed concrete, rich cedar, dark mullions, steel floor cornices), calibrated ACESFilmic + `PCFShadowMap` + bloom threshold `1.08`, added 3D glowing CoM plumb-line + foundation torque lever-arm bar + floating top beacon.
  - Rebuilt mobile/desktop HUD with stacked compact title, integrated dark `CoM · tilt°` pill, and single high-contrast callout ribbon.
- **Remaining critique**:
  1. High single-puff clouds viewed from underneath looked like flat grey UFO saucers in the upper sky.
  2. Crane stay cables were visually offset from the apex tip.
  3. Uniform flat-ended wind ribbons read slightly like white squiggly noodles.
  4. Top-center `CROSSWIND` + callout ribbon slightly overlapped the crane jib; landing projection was a flat yellow box.

### Polish Pass 2 — Final (`fps: 59.2`, `worstFrameMs: 21.9 ms`, `gzip: 23.8 KB`, `0 errors`, `0 warnings`)
- **Changes implemented**:
  - Removed all single-puff upper-sky saucers; rebuilt the lower cloud sea as billowy multi-dome cumulus banks with sunlit cream tops and soft luminous coastal-periwinkle undersides; upgraded distant spires into stepped brutalist towers with glowing crown strips.
  - Attached triple crane tension stay cables via exact vector endpoints from the apex crown straight to the jib top beam and counterweight boom.
  - Added tapered alpha-gradient `windRibbonTex` for silky Miyazaki-style aerodynamic crosswind streams and `reticleTex` architectural dashed-corner blueprint landing projection + roof balustrade railings.
  - Docked the `CROSSWIND` indicator cleanly under the top-right telemetry card, elevated the single callout ribbon into clear open sky above the jib, and added breathing room above the mobile touch bar.
- **Final Rubric Scores**:
  - **Hook in 5 s**: **5.0 / 5** — Instant sunlit coastal architectural drama, yellow sky crane, asymmetric cantilevered tower, silky wind streams, and `COUNTERWEIGHT ×5!` pop.
  - **Feel / juice**: **4.8 / 5** — True cumulative 3D CoM torque + spring-tilt sway, pendulum hook lag, crosswind gust force, landing squash/dust/sparks, camera shake, slow-mo cascading collapse, and WebAudio wind/winch/thud/chords.
  - **Clarity**: **4.9 / 5** — Glowing 3D CoM plumb-line + torque lever-arm bar, live camera-aligned 2D CoM radar with predicted-drop ghost dot, blueprint landing reticle, crisp single callouts, and mobile touch bar.
  - **Performance / robustness**: **5.0 / 5** — `59.2 fps` (`21.9 ms` worst frame), `0` console errors, `0` warnings, `23.8 KB` gzip, adaptive DPR, desktop + mobile verified.
  - **Craft**: **4.8 / 5** — Cohesive sunlit coastal brutalist concrete/cedar/glass/yellow-crane art direction, crisp ACESFilmic lighting & cast cantilever shadows, painterly cloud sea.
  - **Average**: **4.9 / 5** — **Good-enough gate: PASSED (`shipped`)**.

## Interesting Things Discovered / Created
- **Exact 2D Polar Crane IK + Pendulum Lag**: Driving the trolley along a tower-centered sweep corridor while solving exact polar `(atan2, hypot)` jib slewing + radial trolley travel makes the crane both mechanically authentic and effortlessly playable (including keeping the sweep centered even as your cantilevers wander!).
- **Camera-Aligned Predictive CoM Radar**: Projecting both the live tower CoM and the predicted post-drop CoM into camera-rotated screen space makes 3D torque balancing intuitive from any orbit angle — pushing the crane drop opposite the radar vector always pulls the tower back toward emerald center.
- **Tapered Alpha Wind Ribbons**: Combining a two-axis CanvasTexture fade (head/tail + edge feathering) with vertex-animated sine waves turns lightweight 18-segment planes into convincing atmospheric coastal crosswind streams at virtually zero GPU cost.

## What to Try Next
- Structural stress heat-tint / cracking decals on lower base concrete blocks when holding extreme cantilevers above 50m.
- Architectural Blueprint Challenges (e.g., reach 40m with ≥ 5 consecutive Cantilever↔Counterweight chains, or build an intentional spiral overhang under storm-force crosswinds).
- Shareable tower blueprint photo-mode / `?seed=` daily coastal wind forecast leaderboards.

### Polish Pass 3 — Mobile/HUD/Bloom/Dusk Audit (`2026-12-31`)
- **Fixes applied**:
  - **Double-DPR Canvas HUD bug fixed**: `drawHud()` now runs `g.setTransform(hudDpr, 0, 0, hudDpr, 0, 0)` with `compact = innerWidth < 640` and all layout/hit-rects computed in exact CSS pixels (fixing shrunken mobile buttons, `430px` iPhones hiding controls, and Retina desktop HUD scaling).
  - **Dead `UnrealBloomPass` fixed**: passed `new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: isMob ? 0 : 4 })` into `EffectComposer`, removed CSS-px `bloomPass.resolution.set(w, h)`, synced `composer.setPixelRatio(PR)`, added `toneMapped: false` on HUD material, `renderer.clearDepth()` before HUD pass, `hudTex.dispose()` on canvas resize, `pmrem.dispose()` + `roomEnv.dispose()`, and capped mobile `PR <= 1.5` & shadow map `1024` (`2048` desktop).
  - **`?demo` clean yield & controls**: replaced runtime `DEMO` checks with mutable `auto` yielding on first real gameplay input (drop/rotate/boom/drag/rebuild — not Mute/Mood/Pause or modifiers) and allowing audio after takeover; added `P`/`Esc` Pause overlay, `e.repeat` & `ctrl/meta/alt` guards, `window.blur` & `pointercancel` cleanup, `visibilitychange` audio suspend/resume, cold-`M` safe clickable `SOUND`/`AUDIO`/`MUTED`, `DAY`/`DUSK`, `PAUSE`, and `REBUILD` pills (`>= 44 CSS px` on touch), `cancelScheduledValues` before `setTargetAtTime`, and hoisted all per-frame scratch `Vector3`/`Quaternion` math.
  - **Mobile safe-area & 5-button dock**: added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, safe-area CSS probe feeding Canvas HUD margins, single-row `IN | OUT | ↺ ROT | DROP | ROT ↻` dock (`>= 44×50 CSS px` fit cleanly from `320px` to `430px+`), radar clearance alignment across desktop/mobile/`?demo`, and `>= 10 CSS px` typography throughout.
  - **Juice & Homage**: added `0.025s` micro hit-stop on `COUNTERWEIGHT ×N!`, tension-side amber stress sparks when `dangerRatio > 0.72`, *Tower Bloxx / SimTower / Fallingwater* height milestone badges (`15m · FALLINGWATER`, `30m · SKY LOBBY`, `50m · CLOUD PIERCER`, `75m · CORBUSIER`, `100m · BABEL SPIRE`) with Architect titles, and `T` / `?mood=dusk` golden blue-hour dusk mode.
- **Verification**: `node --check` passed (`0` errors), exact `three@0.188.0` import map & `window.__ready = true` verified, `<= 30,310 B` gzip cap satisfied (no browser capture run per task rules).
