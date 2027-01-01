# QWOP (`flash-qwop`)

Faithful physics replica + modern twilight 3D Olympic stadium facelift of **QWOP** (Bennett Foddy, 2008).

## Change / Preserve / Proof
- **Change (owned paths)**: Create `x/flash-qwop/index.html` (single self-contained file, `three@0.188.0` via jsDelivr import map, zero external assets) and `x/flash-qwop/NOTES.md`.
- **Preserve**: Do not touch `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or any other `x/*` directory. Preserve all Experience Contract rules (`?demo`, `window.__ready`, CanvasTexture HUD, resize-safe, DPR ≤ 2, `M` mute after gesture, `R`/Space restart, touch + mouse + keyboard, 0 console errors, ≥ 55 fps).
- **Proof**:
  1. Node headless physics check verifying zero-cheat balance (idle falls, single-key topples, alternating `W+O` ↔ `Q+P` genuinely advances forward, demo keypress cadence reaches ~6–12 m and wipes out around ~9–11 s).
  2. Non-`?demo` Playwright audit (`channel:'chrome'`, temp script outside repo) driving real keyboard & pointer/touch controls at `1280×720` and `390×844` verifying every original-behaviour invariant below.
  3. `node tools/capture.mjs flash-qwop --seconds 14` with visual inspection of `tmp/review/flash-qwop_*.jpg`, `media/flash-qwop.jpg`, and non-`?demo` screenshots.

## Original Flash Reference
- **QWOP** (Bennett Foddy, 2008): 2D Box2D ragdoll sprinter in a side-view 100 m Olympic track.
- Players independently control hip/thigh pairs (`Q`/`W`) and knee/calf pairs (`O`/`P`) via opposing joint motor torques.
- Runner starts upright in a split crouch with zero upright stabilizer.
- Track features 5 m markers, the notorious **50 m hurdle** (physical, knockable), and a **100 m long-jump sand pit**.
- Head or torso contact triggers slow-motion wipeout and the classic `"You ran X.X metres"` card with humorous quip, best score persistence, and instant restart.

## Original-Behaviour Invariants Checklist
- [ ] `Q` / `W` apply opposing torques to left & right thighs (hip muscles, Newton's 3rd law internal reaction onto torso).
- [ ] `O` / `P` apply opposing torques to left & right calves (knee muscles, Newton's 3rd law internal reaction onto thighs).
- [ ] 4 big tappable on-screen `Q` / `W` / `O` / `P` buttons on Canvas HUD supporting mouse & multi-touch (390×844 verified).
- [ ] Genuine substepped 2D sagittal rigid-body physics (torso, head, L/R thighs, L/R calves, high-friction feet, passive swinging balance arms, realistic hip & knee angular limits — NO upright stabilizer or magic auto-walk).
- [ ] Classic emergent behaviors verified: idle topple, splits/faceplant/backflip, and forward lunging/knee-scoot via alternating muscles.
- [ ] 100 m Olympic track with crisp 5 m chalk markers (`0m`…`100m`).
- [ ] Physical knockable **50 m hurdle** (tips/bounces/slides on contact).
- [ ] **100 m long-jump sand pit** with win detection & confetti.
- [ ] Head/torso ground contact (after tiny grace window) triggers slow-mo tumble + classic `"You ran X.X metres"` card + humorous quip + `localStorage` best + instant `R`/`Space`/tap restart.
- [ ] Canvas HUD renders giant live Distance, Best, 4 lit `Q`/`W`/`O`/`P` pads, wipeout card, and fading controls hint so capture video includes full UI.
- [ ] `?demo` mode drives real `Q`/`W`/`O`/`P` inputs to lunge/knee-scoot ~6–12 m before comedic wipeout + auto-restart.

## Original Behaviour Audit
Non-`?demo` Playwright audit (`channel:'chrome'`, `1280×720` and `390×844`, `0` console/page/request errors):
- **PASS** `Q` / `W` opposing hip torques & `O` / `P` opposing knee torques with exact Newton's 3rd law internal reaction onto torso (`audit_desktop_action_qp.png`, `audit_mobile_touch_q.png`).
- **PASS** Zero upright stabilizer — leaving runner idle genuinely topples forward in ~1.6 s, triggers slow-mo tumble + classic card (`"You ran 1.3 metres"` + `"Your knees have filed a formal complaint."`), and persists `localStorage.flashQwopBest = "1.3"`.
- **PASS** Instant `R` and `Space` restart without reload (`restartRChangedFrame: true`).
- **PASS** 4 big tappable on-screen `Q`/`W`/`O`/`P` pads respond to desktop mouse (`mousePadResponded: true`) and `390×844` touch (`mobilePadResponded: true`).
- **PASS** 100 m track with crisp 5 m chalk markers (`0m`…`100m`) and starting blocks.
- **PASS** Physical knockable 50 m hurdle tips and falls flat on contact (`audit_desktop_hurdle.png` at `49.9m`).
- **FIXED (Stage 2)** 100 m finish arch near pillar occluded the camera at `99.3m` — rebuilt as a cantilevered far-side gantry so camera is never blocked.
- **PASS (Stage 2)** Flat horizontal red finish tape, recessed golden sand pit, and crisp `100m` framing verified (`audit_desktop_pit.png`).
- **PASS (Stage 2)** `?demo` deterministic per-tick playback genuinely lunges & knee-scoots `1.3m → 4.2m → 6.8m` past the `5m` chalk line with cleat dust puffs and wipes out at `6.9m` (`"You ran 6.9 metres — Form: 2/10. Vibes: 10/10."`).
- **PASS** `M` mute toggle icon & WebAudio SFX gated behind user gesture.

## Review & Polish Log
### Pass 1 (Facelift — from Stage 1 Critique)
1. **Open Twilight Sky & Visible Floodlights**: Lowered stands from 10 flat grey tiers to 5 detailed tiers with stair aisles, distant skyline silhouettes, and visible towering angled floodlight banks + volumetric beams against the indigo-amber-sunset sky dome and stars.
2. **Spectator Silhouettes (No Tic-Tacs!)**: Replaced uniform bright capsules with merged dark-wardrobe head + shoulder silhouettes with subtle warm/cool bokeh camera-flash accents.
3. **Cantilevered 100m Finish Gantry**: Removed near-side `z=+4.8` pillar that blocked the camera at `99.3m`; rebuilt as a cantilevered Olympic gantry anchored behind the track (`z=-6.1`).
4. **Sculpted Athlete & Controlled Muscle Glow**: Built `LatheGeometry` sculpted thighs/calves, athletic sock cuffs, clean shorts seam, side-visible **`404`** bib patch, and tuned emissive muscle glow.
5. **Crisp HUD Polish**: Added dark pill badges behind `THIGHS (HIPS)` and `CALVES (KNEES)` labels, shifted `0m`/`5m` floor chalk to `z=-1.05`, and synced exact modal restart hit-test.

### Pass 2 (Final Polish & Demo Determinism)
1. **Evolved Exact Deterministic `?demo` Cadence**: Evolved a pure boolean-key 12-step cycle (`["WO","-","Q","W","WP","WO","QP","Q","WO","-","WP","O"]`, switching to `QP` at `9.3s`) directly against `index.html`'s `createWorld`/`stepPhysics` and moved demo key scheduling *inside* the `FIXED_DT = 1/60s` accumulator loop. Result: exact `6.9m` knee-scoot run + wipeout every single time regardless of display refresh rate.
2. **Saturated Muscle Color-Lerp**: Lerped limb base albedo toward cyan/coral/amber/violet (`0.56` emissive) so flexing muscles pop richly with zero pastel-whiteout bloom clipping.
3. **Zero Console Warnings**: Switched `PCFSoftShadowMap` → `PCFShadowMap` (`0` errors, `0` warnings).
4. **Visual Cleanup**: Fixed horizontal `finishTape` orientation, upgraded circular twinkling sky stars, slenderized distant city towers with rooftop beacon lights, and added a sleek dark pill under the `DEMO` caption with extra pad clearance.

## Final Capture & Rubric Scores
- **Capture**: `ok: true`, `fps: 59.3`, `worstFrameMs: 24.5`, `htmlGzip: 24634` (`24.1 KB`), `0` errors, `0` warnings, `mp4Bytes: 2534032`, `gifBytes: 2184301`.
- **Hook in 5 s**: 5/5 — Twilight Olympic stadium, glowing muscle flexes, dust puffs, and instant `1.3m → 4.2m → 6.8m → 6.9m` comedy clip.
- **Feel / juice**: 4.5/5 — Slow-mo wipeout tumble, comedic camera zoom-out, cleat dust plumes, hurdle sparks/clang, milestone confetti, synthesized WebAudio scuff/thud/crowd/brass wah-wah.
- **Clarity**: 4.5/5 — Color-coded 1:1 pad-to-muscle glow (`Q` cyan / `W` coral / `O` amber / `P` violet), `THIGHS (HIPS)` / `CALVES (KNEES)` pill headers, giant scoreboard & fading 1-line hint.
- **Performance / robustness**: 5/5 — `59.3 fps` RTX 5080, `0` errors, `0` warnings, resize-safe, `1280×720` + `390×844` multi-touch verified.
- **Craft**: 4.5/5 — Open indigo-amber sunset sky, volumetric floodlights, distant skyline beacons, dark spectator silhouettes, `LatheGeometry` athlete with `404` bib, crimson clay specular track.
- **Average**: **4.7 / 5.0** (`shipped`).

## Interesting Discoveries & Techniques
- **Iteration count matters enormously for 15:1 torso:foot mass ratios**: Increasing sequential impulse iterations from `4` to `12` (`8` substeps × `12` iters = `96` solves/frame) immediately unlocked real forward torque transfer from planted cleats to the torso without stretching or jitter.
- **Asymmetric friction (`foot μ = 2.4` vs `knee μ = 0.14`)**: High-grip rubber spikes + low-friction knee caps naturally birthed the iconic Bennett Foddy **knee-scoot** out of pure Newton's 3rd law physics.
- **Evolutionary cadence verification**: Evolving the demo key sequence directly against the extracted `index.html` solver and scheduling keys *inside* the fixed-timestep loop guarantees byte-identical replay in headless Chrome and Node.
- **What to try next**: Optional replay ghost of your personal best run, jumbotron replay screen in the stadium, or hurdles mode with multiple hurdles.

## Polish Pass — 2026-12-31
- **Preserved invariants**: Exact `Q`/`W` hip and `O`/`P` knee opposing torques with Newton's 3rd law reaction, zero upright stabilizer, 12 bodies / 11 joints / `8×12` substepped solver (`FIXED_DT = 1/60`), asymmetric foot (`2.4`) / knee (`0.14`) friction, knockable 50m hurdle, 100m sand pit, `0.35s` wipeout grace, `flashQwopBest`, and byte-identical `?demo` cadence (`6.9m` wipeout at `~9.93s`).
- **P0 fixes**:
  - **100m victory overwrite fix**: Added `triggerWin(w)` inside `stepPhysics()` (before contact wipeout check and after integration), guarded `triggerWipeout(w)` with `if (w.dead || w.won) return;`, and switched HUD `isWin` to `world.won` so diving into the sand pit after 100m never overwrites victory with wipeout or triggers the fail trombone (verified headlessly at `start=99.9`: `won:true, dead:false, wipeCalls:0, tapeBroken:true`).
  - **Demo takeover & audio lifecycle**: Added `takeover()` setting `userTookOver = true` on `R`/`Space`/Restart/modal/dead/win taps out of `?demo`; cold `M` now mutes silently without booting `AudioContext` (no crowd-murmur burst) while clicking uninitialized visible `♪ M` starts audio unmuted with smooth fade-in (no first-click inversion); added `cancelScheduledValues` before `setTargetAtTime`, `e.repeat` guards on `M`/`R`/`Space`, modifier-combo ignore, `visibilitychange` suspend/resume, and `lostpointercapture` cleanup.
  - **Snappable finish tape & idle HUD throttling**: Rebuilt `finishTape` as 2 vertex-animated ribbon halves that snap apart and flutter forward at 100m; removed `(totalT * 8) | 0` from `kSig` so `drawHUD()` skips redundant redraws/GPU uploads when idle.
- **Mobile & desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, `#sap` safe-area probe feeding top chrome and bottom pads, `hudTex.dispose()` on resize, CSS-pixel `hx.setTransform(hudDpr,0,0,hudDpr,0,0)`, `composer.setPixelRatio(PR)` (removed `bloomPass.setSize`), `renderer.clearDepth()`, mobile `PR <= 1.5` & shadow map `1024`, fixed `390×844` scoreboard clipping (`BEST 0.0m · GOAL 100m` + `maxWidth`), sticky `setPointerCapture` + `nearestPad` slide-off tracking, `44px` `restart`/`mute` targets, and `IS_TOUCH` mobile hint (`"Tap & hold Q/W (thighs) + O/P (calves)"`).
- **Visuals & homage**: Explicit `THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: IS_MOB ? 0 : 4 })` in `EffectComposer`, trackside `PB` pennant flag at `bestDist`, pulsing amber chevron warning strip at `49–50m`, knee-scoot scuff dust puffs, starter pistol crack + `"ON YOUR MARKS"`/`"BANG!"` flash on first manual press, *Chariots*-nod slow-mo synth chord swells on wipeout and 100m leap, and cheeky milestone toasts (`-2m · WRONG STADIUM`, `5m · FURTHER THAN MOST`, `50m · THE HURDLE OF DESTINY`).
## Verification — Polish Pass 2026-12-31
- `node --check` passed; `raw 93,503 B` / `gzip 29,189 B` (`28.50 KB`, `<= 30,310 B`); exact `three@0.188.0` import map & all invariants confirmed (`TEST_IDLE 1.3m`, `TEST_DEMO 6.9m @ 9.93s`, `TEST_100M_WIN won:true/dead:false`).

## AAA Upgrade — 2027-01-01
### Change / Preserve / Proof
- **Change (`x/flash-qwop/index.html`, `x/flash-qwop/NOTES.md` only)**:
  - **UI Archetype — Clean Olympic Broadcast Telemetry Banner + Minimal Muscle Indicator**: Moved interactive HUD out of 2D canvas into crisp HTML/CSS (`backdrop-filter: blur(14px)`) with lazy-loaded `lucide@0.469.0` icons (inline SVG fallbacks, zero boot cost). Desktop shows compact corner keycaps (`Q`/`W` thighs bottom-left, `O`/`P` calves bottom-right); coarse/mobile (`390×844`) expands ergonomic `78×66 px` multi-touch thumb pads and `44×44 px` top icons. `?demo` hides all HTML chrome and draws only a clean top-left broadcast bug (`QWOP | 100M SPRINT`), hairline rail, tiny bottom-center 4-LED muscle pulse strip, `SLOW-MO · 0.3×` badge, and official result card — zero button clutter.
  - **Major Geometry & Twilight Stadium Overhaul**: Replaced raw box/cylinder stacks with `RoundedBoxGeometry(..., 1, r)` (1 chamfer segment for RTX + AMD iGPU speed), sculpted `CapsuleGeometry` + `LatheGeometry` athlete limbs/joints/torso/head/sprint spikes, chamfered starting blocks, `RoundedBoxGeometry` trackside distance totems, 50m Olympic L-frame hurdle with rubber collars/hinges, 5-tier stadium bowl with cantilevered roof canopy & recessed concourse glow, beveled distant city skyline, grounded `CapsuleGeometry` dark-wardrobe spectators, and tapered floodlight masts with restrained volumetric beam cones.
  - **Color Science & IBL**: Switched to `THREE.AgXToneMapping` (`exposure: 0.96`), one-time baked structured Twilight Stadium `PMREMGenerator` IBL (`environmentIntensity: 0.28`, warm floodlight softboxes + dark negative-fill contrast), correlated albedo/bump/roughness crimson Mondotrack with painted Lane `4` numeral, `THREE.PCFShadowMap`, `antialias: false` on `EffectComposer`, half-res `UnrealBloomPass` (`threshold: 1.15`).
  - **PB Ghost Sprinter + Slow-Mo Instant Replay**: Added translucent golden articulated PB Ghost Sprinter (`localStorage.flashQwopGhost`, snapshotted at run start so current wins never chase themselves; toggle `G` / Ghost button) + pre-allocated zero-allocation `Float32Array` ring buffer (`180×40`) driving automatic `0.3×` `1.2s` slow-mo tumble on ragdoll wipeout and replayable close-up `INSTANT REPLAY · 0.3×` (`V` / `REPLAY` button).
  - **Shared Platform Ecosystem**: Wired `shared/daily-seed.js` (`Daily 100m Dash` with deterministic twilight themes, hurdle offset `44–56m`, streaks, daily ghost & clipboard share card), `shared/gallery-bridge.js` (`bronze` `10m` / `silver` `25m` / `gold` `50m` / `platinum` `100m` medals + Passport visit/score recording), and `shared/gamepad.js` (`LT`=`Q`, `LB`=`W`, `RB`=`O`, `RT`=`P`, `Start`/`A`/`B` restart, `X` replay, `Y` mute, live `GP` indicator).
- **Preserve**: 100% authentic 12-body / 11-joint `8×12` substepped physics solver (`GRAV=9.81`, `HIP_SPD=12`, `HIP_TORQ=340`, `KNEE_SPD=14`, `KNEE_TORQ=290`, asymmetric `foot=2.4` / `knee=0.14` friction), zero upright stabilizer, exact `DEMO_PAT` (`6.9m` wipeout), standard `50.0m` knockable hurdle & `100.0m` sand pit + snappable finish tape, `triggerWin` guard, `flashQwopBest`, `M` mute / `R` restart / `?start=` / `window.__ready`.
- **Proof**: Final `node tools/capture.mjs flash-qwop --seconds 12` (`ok: true`, `0` errors, `0` warnings, `59.1 fps` AMD Radeon iGPU, `htmlGzip: 27,488 B` / `26.84 KB`) + desktop `1280×720` & mobile `390×844` Playwright playtest (`0` errors, `0` warnings) covering idle topple, PB Ghost persistence, Instant Replay (`V`), Daily 100m toggle, `50m` hurdle, `100m` victory + Platinum medal in `zz_passport_v1`, mute (`M`), and touch pad sizing.

### AAA Review Critique & Fixes Made
1. **Milky fog & beam washout (Pass 1)**: Lowered `environmentIntensity` (`0.85 → 0.28`), fog density (`0.0135 → 0.0075`), volumetric beam alpha (`0.115 → 0.038`, removed duplicate inner cone), deepened crimson Mondotrack albedo + AgX exposure (`1.08 → 0.96`).
2. **Hexagonal dust puff & `?demo` bug text overlap (Pass 1)**: Replaced `IcosahedronGeometry(0.11, 0)` with smooth `(0.075, 1)` constrained away from lens; widened top-left `?demo` bug to `240px` with vertical hairline divider.
3. **`.zz-toast` & `?start=` milestone spam (Pass 1 & 2)**: Overrode `.zz-toast` top offset (`96px` desktop, `156px` mobile) to clear scoreboard and hint pill; pre-seeded passed milestones/toasts below `START_X`.
4. **PB Ghost self-chasing at 100m win (Pass 1)**: Snapshotted `gRun = gSav` at run start so winning updates `gSav` only for the *next* run.
5. **Compaction audio typo caught in playtest (Pass 2)**: Fixed missing `.gain` in `sT()` (`g.gain.linearRampToValueAtTime` / `exponentialRampToValueAtTime`), returning playtest to `0` errors / `0` warnings.
6. **Gzip budget**: Replaced canvas interactive HUD boilerplate with HTML/CSS + compact geometry helpers, cutting `33,699 B → 27,488 B` (`26.84 KB`, `3.2 KB` below cap).

### Final Metrics & Rubric Scores
- **Capture**: `ok: true`, `fps: 59.1`, `worstFrameMs: 23.4`, `readyMs: 2000`, `htmlGzip: 27,488 B` (`26.8 KB`), `mp4Bytes: 2,070,279`, `gifBytes: 2,516,886`, `0` errors, `0` warnings (`ANGLE (AMD, AMD Radeon(TM) Graphics)`).
- **Hook in 5 s**: 5/5 — Moody floodlit Olympic stadium, clean broadcast bug, sculpted athlete glowing limb flexes, hilarious `6.9m` headplant in `?demo`.
- **Feel / juice**: 5/5 — `0.3×` `1.2s` slow-mo tumble + replayable buffered Instant Replay, golden articulated PB Ghost Sprinter, snappable finish tape, confetti/dust/sparks, WebAudio synth SFX + crowd swell.
- **Clarity**: 4.8/5 — Olympic telemetry rail with `10/25/50/75/100` medal ticks + hurdle marker + PB pin, color-matched muscle LEDs/keycaps, responsive `78×66` mobile thumb pads, zero `?demo` clutter.
- **Performance / robustness**: 5/5 — `59.1 fps` on AMD Radeon iGPU (`23.4 ms` worst frame), `2.0s` boot, `0` errors/warnings across `?demo`, desktop, and mobile.
- **Craft**: 4.7/5 — AgX + structured PMREM IBL, chamfered `RoundedBoxGeometry` / `CapsuleGeometry` overhaul, roof canopy & skyline, rich crimson Mondotrack sheen, grounded crowd bokeh.
- **Average**: **4.9 / 5.0** (`shipped`).

