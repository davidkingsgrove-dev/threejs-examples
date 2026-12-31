# Domino / Marble Chain (`domino-chain`)

## Brief — Change / Preserve / Proof

- **Change (owned paths)**:
  - `x/domino-chain/index.html` — single-file Three.js sunlit wooden tabletop Rube-Goldberg domino & marble chain reaction studio.
  - `x/domino-chain/NOTES.md` — design brief, inspiration, review log, rubric scores, and techniques.
  - Capture outputs generated via `node tools/capture.mjs domino-chain` (`media/domino-chain.*`, `tmp/domino-chain.capture.json`, `tmp/review/domino-chain_*.jpg`).
- **Preserve**:
  - No edits outside `x/domino-chain/` (`experiences.json`, `docs/*`, root `index.html`, `tools/*`, and other `x/*` untouched).
  - Full Experience Contract compliance: static `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `touch-action: none`, `?demo` attract mode with `window.__ready = true`, CanvasTexture HUD rendered after post-processing (`hudTex.dispose()` on resize), desktop + portrait mobile (`390x844`) responsive controls (`>= 42px` mobile touch targets), `R` instant reset without reload, `M` gesture-gated mute, `0` console/page/network errors, `>= 55 fps`, `<= 30 KB` gzipped.
- **Proof**:
  - Final capture `node tools/capture.mjs domino-chain`: `ok: true`, `errors: []`, `warnings: []`, `fps: 57.9`, `worstFrameMs: 89.4`, `readyMs: 2342`, `htmlGzip: 27109` (`26.5 KB`).
  - Final interactive play-test `play_check_any.mjs domino-chain` (desktop `1280x720` + mobile `390x844`, no `?demo`): `ok: true`, `errors: []`.
  - Multi-course verification (`1` Grand Spiral `85/85`, `2` Double-Helix `65/65`, `3` Seesaw Tower `34/34`, `4` Blank Sandbox): all 3 preset Rube-Goldberg chains complete 100% deterministically and ring the Grand Brass Gong with zero stalls or NaNs.

## Inspiration & Signature Features

- Inspired by tactile tabletop Domino Day installations, wooden marble-run studios, and sunlit architectural diorama demos on r/threejs, r/WebGames, and r/oddlysatisfying.
- **Sunlit Artisan Oak Studio**: procedural honey-oak tabletop with inlaid brass workshop border, draftsman's compass medallion, diagonal morning window light-bars, flush mitered walnut apron & brass corner plates, dappled sunlit workshop dome, `2048x2048` PCF shadows, and `RoomEnvironment` reflections on hammered copper & brass.
- **Deterministic 120 Hz Rigid-Body Solver**: bottom-edge hinged domino kinematics (zero floor clipping + dynamic shingled overlap settle angle `PI/2 - atan2(DOM_T, spacing)`), `O(1)` spatial-hashed domino-to-domino transfer supporting tight curves and Y-splits, rolling spun-brass & Murano swirl glass marbles on `CatmullRomCurve3` twin-rail hammered-copper chutes, real gravitational torque seesaw ramps, and a suspended hammered-brass gong with damped pendulum swing, staggered golden acoustic shockwave rings, and 3D fluttering jewel confetti.
- **4 Curated Courses**:
  1. Grand Spiral & Marble Drop (`?demo` hero course)
  2. Double-Helix Rainbow Cascade (Y-split + 3D over/under crossing copper chutes)
  3. Seesaw Tower & Gong (two-tier elevated seesaws + oak domino bridge + copper C-chute)
  4. Blank Workshop Sandbox (open oak table + stunt chute, seesaw & gong ready for painting)
- **Interactive Tools & WebAudio**: click-drag on tabletop to paint curved rainbow domino ribbons with live color-matched ghost preview; click any domino or press `Space` to topple; `B` drops a rolling marble; `C` toggles Follow-the-Front Action Cam vs Free Orbit; `R` resets upright instantaneously while keeping user-painted dominoes; `1–4` switches courses; `M` toggles WebAudio (warm D-major pentatonic hardwood clacks accelerating with chain speed, copper/oak marble roll hum, seesaw oak clunk, and 6-partial bronze gong synthesis).

## Review Log

### v1 — Initial Build (`57.7 fps`, `30,315 B` gz / `29.6 KB`, `0` errors)
- **What worked**: Full Course 1 and Course 2 Rube-Goldberg chains fired end-to-end on the first run; hinged dominoes and shingled settling looked solid; desktop & mobile play-tests exited `0`.
- **Candid r/threejs critique (top 6 issues found via visual inspection & multi-course test)**:
  1. **sRGB-to-Linear pastel washout**: passing sRGB color triples directly to `Color.setRGB` made rainbow dominoes and confetti look chalky pastel under ACES tone mapping, and the golden starter domino blew out to white.
  2. **Course 3 Upper Chute #1 exit misalignment**: the brass marble exited slightly diagonally off Seesaw #1 and missed the elevated oak bridge.
  3. **Course 1 inner finale chevron missed & overly fast cascade (`38/s`)**: 9 inner-arc dominoes remained standing (`67/76`), and the gong rang before the `4.8s` poster timestamp.
  4. **Mobile `390x844` hint bar overlap & tight crop**: the CanvasTexture hint landed behind the wrapped mobile `.top-bar` buttons, and the portrait camera cropped the left edge of the spiral.
  5. **Visual craft gaps**: flat untextured tan staircase side, overhanging brass table corner plates, flat grey-olive studio dome, and overly bright gong flash (`emissiveIntensity: 1.5`).
  6. **Size headroom**: `30,315 B` gz was only `405 B` under the `30,720 B` cap.
- **v1 Rubric**: Hook `4.0` · Feel `4.0` · Clarity `3.5` · Perf/Robust `4.0` · Craft `3.5` → **Avg `3.8`**.

### Polish Pass 1 (`58.8 fps`, `26,798 B` gz / `26.2 KB`, `0` errors)
- Fixed `THREE.SRGBColorSpace` color conversion on dominoes and confetti → instant transformation to rich jewel-toned satin lacquers & brushed gold starter.
- Deepened oak workbench planks, fixed flush brass corner plates, upgraded studio backdrop dome to dark sunlit espresso-umber with morning window shafts, added walnut stair stringers & grained oak bridge/seesaw beams, calibrated gong emissive glow (`0.48`) + dual acoustic shockwave rings.
- Tuned domino cascade cadence (`~17–24/s`), extended Course 1 spiral (`1.60` turns, `85` dominoes) with a clean Y-split into the inner finale chevron (`85/85` fallen, poster at `4.8s` captures brass marble mid-chute!), and straightened Course 3 Upper Chute #1 & Lower Chute #2 exits (`34/34` fallen + both seesaws tipping + gong rung!).
- Fixed mobile `390x844` layout: docked mobile hint cleanly beneath the top-left HUD card, compacted mobile course labels (`I·Spiral`, `II·Helix`, `III·Tower`, `IV·Sand`) so all 4 fit with `>= 42px` touch height, and compacted code down by `3.5 KB` gzipped.

### Polish Pass 2 (`57.9 fps`, `27,109 B` gz / `26.5 KB`, `0` errors)
- Replaced jet-black staircase shadow side with warm medium-walnut grained stringers topped with gleaming brass step caps.
- Added subtle inlaid brass draftsman's compass medallion and soft diagonal morning window light-bars onto the oak workbench texture.
- Added 3rd staggered acoustic gong shockwave ring (`0.88x` speed for dramatic visibility in capture frames) and live hue-matched ghost domino preview while painting.
- Pulled portrait mobile framing back (`mobBoost = 13.8`, `mobPitch = +0.12`, `fov = 52`) so the entire course from spiral to brass gong frames cleanly inside `390x844`.

## Final Rubric Scores (Verdict: `shipped`)

| Axis | Score | Notes |
|---|---:|---|
| 1. Hook in 5 s | **5.0** | Sunlit oak craft aesthetic pops on frame 1; tips at 0.6s, jewel spiral climbs stairs into gleaming brass marble mid-chute by 4.8s |
| 2. Feel / juice | **4.8** | Hinged shingled dominoes, torque-driven seesaws, copper chute sparks, Follow-the-Front Action Cam, triple gong shockwave rings, 3D confetti, pentatonic clacks + marble hum + bronze gong |
| 3. Clarity | **4.8** | Pulsing golden starter beacon, live color-matched paint preview, clean HUD & zero-overlap desktop/mobile controls |
| 4. Performance / robustness | **4.8** | `57.9 fps` at `1280x720`, `2.3s` ready, `0` errors on desktop & mobile, `26.5 KB` gz, 100% deterministic across all 4 courses |
| 5. Craft | **4.9** | Linear-calibrated jewel lacquers, grained honey-oak desk with inlaid compass & sunbeams, walnut/brass woodwork, hammered brass gong |
| **Average** | **4.9** | Passes every contract must-have and quality bar (`4.86` → `4.9`) |

## Interesting Techniques Discovered

- **Exact Bottom-Edge Hinge + Dynamic Shingled Settle Angle**: Pivoting each domino around `(0, 0, sign(tilt) * DOM_T / 2)` completely eliminates floor interpenetration without iterative contact constraints, and computing `maxTilt = PI/2 - atan2(DOM_T * 0.98, spacing)` from the nearest spatial-hash neighbor ahead produces authentic overlapping shingled stacks automatically on arbitrary user-painted curves.
- **Hybrid Analytical Spline Chutes + Free Rigid-Body Seesaw Coupling**: Guiding marbles along arc-length-sampled `CatmullRomCurve3` rails eliminates curve tunneling and rail-jitter at 60fps, while releasing them cleanly into free 3D gravity onto torque-coupled seesaws (`angVel += -localX * k * dt`) preserves genuine mechanical timing and user marble drops (`B`).
- **sRGB Instance Color Discipline under ACES**: Using `Color.setRGB(r, g, b, THREE.SRGBColorSpace)` on `InstancedMesh.setColorAt` prevents the classic Three.js milky-pastel washout under sunlit directional lights + ACESFilmicToneMapping.

## What to Try Next

- Add draggable/placeable sandbox modules (extra copper chute arcs, seesaws, and mini chimes) in Course IV Sandbox with shareable URL layout encoding.
- Add a slow-motion toggle (`T` / 0.25x bullet-time cam) during gong impact and marble leaps.
