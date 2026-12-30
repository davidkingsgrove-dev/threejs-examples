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
