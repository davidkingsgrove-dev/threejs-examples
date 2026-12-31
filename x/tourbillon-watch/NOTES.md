# Horology: Flying Tourbillon (`tourbillon-watch`)

## Change / Preserve / Proof Brief
- **Change**: Built experience #125 `tourbillon-watch` (**"Horology: Flying Tourbillon"**) as a self-contained single-file Three.js experience in `x/tourbillon-watch/index.html` and documented build/review notes in `x/tourbillon-watch/NOTES.md` (part of the *Wunderkammer: Cabinet of Curiosities* collection).
  - Owned paths: `x/tourbillon-watch/index.html`, `x/tourbillon-watch/NOTES.md`.
- **Preserve**:
  - Zero edits outside `x/tourbillon-watch/` (gallery, manifest, docs, tools, and other experiences untouched).
  - Full Experience Contract compliance: `three@0.188.0` via jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract mode with in-canvas HUD, `window.__ready = true` after first frame, mouse + keyboard + touch orbit/pinch, resize-safe, `PR <= 2`, gesture-gated WebAudio with `M` mute, `R` reset without reload, 0 errors/warnings, ≥ 55 fps, `htmlGzip <= 26 KB`.
- **Proof**:
  - `node tools/capture.mjs tourbillon-watch --seconds 14` → exit 0, `ok: true`, `htmlGzip: 24722` (24.1 KB), `fps: 59.1`, `worstFrameMs: 25.8`, `0 errors`, `0 warnings`.
  - Real Playwright live playtest (without `?demo`) at `1280×720` and `390×844` exercising Wind (`W`), Slow-Mo (`Space`), orbit drag + wheel zoom, Reset (`R`), Exploded Blueprint (`E`), Platinum & Obsidian finishes (`F`), and Mute (`M`) — `0 errors`, `0 warnings`, all 11 screenshots visually verified across v1, Pass 1, and Pass 2.

## Inspiration
- Haute horlogerie macro photography (Breguet Classique Tourbillon, Patek Philippe Openworked, A. Lange & Söhne Tourbograph): negative-fill lighting tents, broad Côtes de Genève bridge striping, engine-turned Perlage mainplates, heat-blued slotted screws & Breguet pomme hands, synthetic ruby bearings in gold chatons.
- Precision technical museum exploded-view watchmaking blueprints.

## Interesting Techniques Discovered / Created
1. **Exact Pitch-Circle Interlocking Gear Train + Stepped Escapement Impulse**: Every meshing gear pair solves exact pitch-radius center distances ($d_{12} = \frac{m(Z_1+Z_2)}{2}$) and phase offsets ($\theta_B = \alpha_{AB} + \pi + \frac{\pi}{Z_B} - \Delta\theta_A \frac{Z_A}{Z_B}$) so the Mainspring Barrel, Center Pinion/Great Wheel, Third Pinion/Wheel, 72H Power Reserve gear, Tourbillon Drive Gear, and 3-gear Winding Train mesh tooth-for-tooth without slipping. Driving the going train from the Swiss lever escapement's stepped impulse phase (`smooth(0, 0.16, uBeat)`) makes every gear subtly step in lockstep during `0.15×` macro slow-mo!
2. **Real-Time Vertex-Animated Breathing Breguet Hairspring**: Updating a 180-segment Archimedean spiral ribbon (`hsGeo`) each frame with pinned outer stud and rotating inner collet (`innerTwist = (1-u)^2 * balRad * 0.65`, `radialBreath = 1 + 0.15 * breath * sin(u * PI)`) creates an authentic radially breathing cobalt-blue hairspring at negligible CPU cost.
3. **World-Unit UV Calibration for `ExtrudeGeometry` Guilloché/Côtes de Genève/Perlage**: Because Three.js `ExtrudeGeometry` assigns planar UVs in raw shape units (~`[-3..+3]`), setting `repeat` to `0.28` (Côtes de Genève) and `0.36` (Perlage) instead of `>1` instantly transformed overly dense pinstripes into authentic broad scalloped Geneva stripes and crisp engine-turned mainplate swirls.
4. **Negative-Fill Studio PMREM + Double-AR Sapphire Shader**: Placing dark black negative-fill flags opposite softbox light strips inside the procedural `PMREMGenerator` environment creates genuine luxury watchmaking specular contrast, while a Fresnel-focused anti-reflective sapphire shader (`alpha <= 0.24`) adds subtle curved glass rim glint without clouding or blowing out the dial.
5. **Twin-Impulse Swiss Lever WebAudio Synthesis**: Each balance-wheel zero crossing fires two closely-spaced bandpass-filtered metallic micro-transients (unlocking click @ ~4.6 kHz followed by ruby impulse/locking ping @ ~6.3 kHz + subtle brass case resonance, alternating slightly for authentic tick/tock asymmetry) whose gap widens naturally in `0.15×` slow-mo.

## Review Log

### v1 Baseline Capture & Live Playtest
- Telemetry: `htmlGzip: 24085` (23.5 KB), `fps: 59.3`, `worstFrameMs: 21.8`, `0 errors`, `0 warnings`.
- Candid r/threejs critique (top issues ranked by visible impact):
  1. Low-angle sapphire glare patch washed out the right dial in Frame 4; bloom threshold `1.08` caused hot halos on gold balance wheel & platinum bezel.
  2. Walnut bench reflected overhead softbox as cool grey-blue and showed an abrupt rectangular box edge against black void.
  3. Right bridge (`b3`) hid the 0–72H Power Reserve gauge in assembled view, and the winding clutch slightly clipped through `b3`.
  4. `ExtrudeGeometry` world-unit UVs made `genevaTex` and `perlageTex` tile too tightly (`repeat: 1.35 / 1.6`).
  5. Desktop & `390×844` mobile framing was slightly too tight (cropping lugs/crown on mobile and pushing Exploded Stratum 5 onto the top title).

### Polish Pass 1
- Changes: Retuned double-AR sapphire shader (`alpha <= 0.24`) and surgical bloom (`strength: 0.11, threshold: 1.32`); replaced rectangular bench with seamless circular espresso-walnut studio desk (`r = 36`) blending into `FogExp2(0x07080d, 0.044)`; carved openworked windows across bridges `b1`, `b2` and redesigned `b3` + `b3b` to frame the 0–72H Power Reserve sector cleanly with zero clutch clipping; calibrated `genevaTex` (`0.28`) & `perlageTex` (`0.36`) for authentic broad Côtes de Genève & crisp Perlage; added 12 small-seconds chapter ticks around the 6 o'clock tourbillon aperture; improved desktop/mobile `fitDist` & tightened `STRATA_DY`; added top gradient scrim & dark translucent hint pill.
- Telemetry: `htmlGzip: 24670` (24.1 KB), `fps: 59.0`, `worstFrameMs: 26.4`, `0 errors`, `0 warnings`.
- Pass 1 live playtest critique (4 surgical fixes for Pass 2):
  1. Toast banner (`topPillY - 48`) overlapped the upper edge of the hint pill (`topPillY - 30`) when both were active.
  2. Direct mirror reflection of `keyLight` on horizontal rhodium bridges (`roughness: 0.25`) caused one remaining bright glare patch in Frame 4.
  3. Watch lug tips were slightly squared off; Power Reserve arm `b3b` could open slightly further around 4:30.
  4. Demo Platinum finish transition at `9.0s` occurred just after Review Frame 3 (`~8.75s`).

### Polish Pass 2 (Final)
- Changes: Offset toast cleanly above hint pill (`topPillY - 66`) eliminating all overlap on desktop and mobile; raised bridge satin roughness to `0.34` (`envMapIntensity: 0.94`) and repositioned `keyLight` to `(-3.8, 12.8, 5.6)` eliminating the Frame 4 glare patch completely; tapered and rounded the 4 curved watch lugs; opened `b3b` further around the 0–72H sector; shifted demo Platinum reveal to `8.2s` so Frame 3 showcases Exploded Platinum & Cobalt cleanly.
- Telemetry: `htmlGzip: 24722` (**24.1 KB**), `fps: 59.1`, `worstFrameMs: 25.8`, `0 errors`, `0 warnings`.

## Final Rubric Scores
| Criterion | Score | Justification |
|---|---|---|
| 1. Hook in 5 s | **5 / 5** | Immediate macro haute-horlogerie hero reveal of rose-gold skeletonized movement, spinning 6 o'clock Flying Tourbillon, breathing cobalt hairspring & gleaming rubies; transitions into 0.15× slow-mo and 6-stratum exploded blueprint. |
| 2. Feel / juice | **5 / 5** | Critically damped spring exploded-blueprint strata with alignment guides, stepped Swiss lever escapement impulse kinematics, dynamic winding crown/ratchet/mainspring coil, surgical specular bloom, damped orbit/pinch camera, and twin-impulse WebAudio tick-tock & ratchet clicks. |
| 3. Clarity | **5 / 5** | Live VPH / Hz / Power Reserve telemetry, live Witschi escapement beat phase gauge, tactile labeled bottom pills (`EXPLODE`, `SPEED`, `WIND`, `FINISH`, `R`, `M`), non-overlapping toasts, and crisp fading 1-line hint across 1280×720 and 390×844. |
| 4. Performance / robustness | **5 / 5** | 59.1 fps (25.8 ms worst frame), 24.1 KB gzip, 0 console errors, 0 warnings, resize-safe, full mouse/keyboard/touch pinch support, verified on desktop and mobile viewports. |
| 5. Craft | **5 / 5** | Authentic broad Côtes de Genève bridges, engine-turned Perlage mainplate, exact pitch-radius meshing spoked involute gears, heat-blued Breguet hands & slotted screws, gold-chaton crimson rubies, sculpted tapered lugs, and 3 curated luxury finishes (Rose Gold, Platinum, Obsidian). |

- **Average**: **5.0 / 5.0** — **Verdict: `shipped`** (exceeds all contract musts and rubric thresholds).

## What to Try Next
- Interactive loupe magnification ring (`L`) that moves a 3× circular watchmaker's loupe lens under the pointer.
- Optional perpetual calendar moonphase disc complication at 12 o'clock coupled to the hour wheel.
