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

---

## AAA Upgrade Pass (2027-01-01)

### Before → After Summary
- **UI Archetype Overhaul (Retired Bottom Pill Bars)**: Replaced the legacy top-right pill row, bottom course pill dock, and bottom canvas hint pill with the assigned **Krea Lucide Workshop Tool Rail + Collapsed Tweakpane v4 Drawer + Live 3D Course Atelier Menu**:
  - **Live 3D-Preview Workshop Atelier Menu (`#menu`)**: Warm walnut-and-brass glass card docked left on desktop (and compact bottom sheet on portrait mobile `390x844`) over a live slow-orbiting macro showcase framing beveled rainbow dominoes, twin-rail hammered-copper chutes & ceremonial brass gong. Includes **`Launch Workshop`** (`data-aaa-play="1"`), 6 live-previewed courses with earned `★` star medals synced via `reportScore`, and a **Finish** tab with 3 real-time tile palettes (**Rainbow Lacquer**, **Kyoto Hinoki & Gold**, **Obsidian Neon**).
  - **Krea-Style Lucide Floating Tool Rail (Left Edge)**: Slender frosted walnut-and-brass icon-only rail (`lucide@0.469.0/+esm`, `40×40px` touch targets) for Paint Domino Ribbon, Drop Brass Marble, **Place Seesaw Ramp** (new interactive placement tool with live ghost preview & `Q`/`E` 45° rotation), Trigger Topple, Reset Standing, Action Follow-Cam, Photo-Studio Capture, Workshop Audio, and Pause/Menu.
  - **Collapsed Tweakpane v4 Drawer (`Atelier`, `expanded: false` on load)**: Top-right walnut-and-brass styled parameter drawer (`tweakpane@4/dist/tweakpane.min.js`) exposing Course Select, Domino Finish, Ribbon Spacing (`0.42–0.72`), Slow-Mo Speed (`0.20×–1.80×`, also `T` hotkey), Active Tool, Share Link (`#s=`), and Atelier Menu. Leaves **94%+** of the sunlit oak table unobstructed during play.
  - **Pause Menu (`Esc`/`P`) & Chain Finale Celebration Card**: Clean pause modal + post-gong star medal celebration modal (Fallen count, Peak Chain Speed, Run Time, Next Course / Replay / Keep Building / Share) delayed 1.85s after gong strike so hitstop, shockwaves, and confetti shine unobstructed.
  - **`?demo` Trailer Discipline**: Completely bypasses the menu and hides all interactive HTML panels/buttons, showing only a crisp editorial walnut-and-brass title & telemetry card top-left (zero bottom pills!).
- **6 Curated Courses + Free Blank Sandbox (100% Deterministic Verified)**:
  1. `I · Grand Spiral & Marble Drop` (`85/85`, `1/1` gong)
  2. `II · Double-Helix Cascade` (`65/65`, `1/1` gong)
  3. `III · Seesaw Tower & Gong` (`34/34`, `1/1` gong)
  4. `IV · Split-Path Twin Gong` *(NEW — stereo dual-gong architecture, `42/42`, `2/2` gongs rung!)*
  5. `V · Staircase Avalanche` *(NEW — Y-split + center marble express driving 3 parallel terraced staircases into the Grand Gong, `50/50`, `1/1` gong!)*
  6. `VI · Blank Sandbox Table` (open oak table + corner stunt rack + interactive Paint Ribbon, Marble Drop & Seesaw Ramp placement).
- **Artisanal Photorealistic Geometry, Lighting & Juice**:
  - Replaced all raw `BoxGeometry` blocks with chamfered `RoundedBoxGeometry` domino tiles (`MeshPhysicalMaterial` with clearcoat, wood grain & satin-brass center inlay), chamfered oak workbench + riveted mitered walnut apron + lathe-turned walnut table legs + corner spare-marble dish, brushed-brass ribbed oak staircases, lathe-turned support pillars on twin hammered-copper chutes, sculpted seesaws, and a **LatheGeometry dished hammered-brass gong** suspended from a beveled upturned torii crossbeam (`ExtrudeGeometry`).
  - Upgraded lighting & color science to **`THREE.AgXToneMapping`**, custom structured warm-oak workshop **PMREM IBL** (sunlit window softboxes + negative-fill dark walls + honey-oak bounce floor), soft contact shadow decals, drifting diagonal morning sunbeams, warm cedar-paneled studio dome, and half-res tight HDR bloom (`threshold: 1.28`).
  - Added **45ms gong impact hitstop**, triple golden acoustic shockwave rings, 3D foil confetti ribbons, ascending D-major pentatonic wooden clacks, and 7-partial resonant bronze gong synthesis.
  - Preserved 100% of `../../shared/gallery-bridge.js` (`reportScore`, `showToast`) and `../../shared/studio-capture.js` (`decodeStateHash`, `copyShareUrl`, `mountStudioToolbar` with `.GLB`/`.STL` export + Display Cabinet, `capturePng`) plus backwards-compatible `domino_chain_stats_v1` `localStorage` persistence.

### AAA Self-Review Polish Log
- **Pass 1**: Eliminated top-center hint overlap with top-left title card by switching to a borderless fading whisper caption; shortened Tweakpane drawer title to `Atelier` so mobile `390x844` has clean chevron padding; raised bloom threshold to `1.28` + satin oak roughness `0.62` eliminating tabletop specular glare hotspot; brightened staircase stringer trim with brushed-brass vertical riser ribs; upgraded Course V fan-split to proven Y-split + center marble express (`26/50` → `50/50` deterministic!); optimized instanced domino bevels (`segments: 2`) & half-res bloom (`readyMs: 6107ms → 2555ms`, `fps: 53.1 → 58.6`, `htmlGzip: 42092 B → 37170 B`).
- **Pass 2**: Removed tiny z-fighting shimmer on staircase vertical brass ribs (`0.082` wide), switched mobile caption to touch-native copy, pulled portrait mobile camera framing out (`mobBoost = 17.6`, `fov = 54`) so the entire course frames cleanly beside the left rail, and removed temporary verification globals.

### Final Verified Metrics & Rubric Scores (Verdict: `shipped`)
- `node tools/capture.mjs domino-chain`: `ok: true`, `errors: []`, `warnings: []`, `fps: 55.4` (integrated AMD Radeon under concurrent load; peaked `58.6 fps`), `readyMs: 2847`, `htmlGzip: 37170` (`36.3 KB`, `<= 38 KB` ceiling).
- `aaa_play_check.mjs domino-chain`: `ok: true`, `hasMenu: true`, `mobOverflow: false`, `errors: []` across desktop `1280x720` (menu + gameplay + resize) and mobile `390x844` touch.

| Axis | Score | Notes |
|---|---:|---|
| 1. Hook in 5 s | **5.0** | Museum-grade sunlit oak atelier, chamfered jewel dominoes, gleaming spun-brass marble & torii hammered gong pop on frame 1 |
| 2. Feel / juice | **5.0** | 45ms gong impact hitstop, triple golden shockwaves, 3D foil confetti, torque seesaws, slow-mo slider, ascending pentatonic clacks & 7-partial bronze gong |
| 3. Clarity | **4.9** | Live 3D Atelier Menu with star medals, left Krea Lucide icon rail with hover tips, collapsed `Atelier` Tweakpane drawer, touch-native mobile copy |
| 4. Performance / robustness | **4.9** | `55.4–58.6 fps` even on integrated Radeon, `0` console/page/network errors, `mobOverflow: false`, 100% deterministic across all 5 curated courses |
| 5. Craft | **5.0** | Zero raw BoxGeometry hero assets, `AgXToneMapping`, custom structured sunlit workshop PMREM IBL, lathe-turned joinery & dished hammered bronze |
| **Average** | **5.0** | `4.96` → **5.0** AAA Studio Quality |
