# Chronometer Pinball (`pinball-chronicle`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Build **Chronometer Pinball** (`x/pinball-chronicle/index.html` and `x/pinball-chronicle/NOTES.md`) — Experience #129 of *The Wunderkammer Collection*: a playable `240 Hz` horological brass, French-polished walnut/mahogany, and Nixie-tube 3D pinball cabinet (`7°` slope) featuring:
  - Analytical `240 Hz` sub-stepped zero-allocation 2D/3D pinball physics (`Float32Array` state) with exact tapered-capsule rotating watch-hand flippers (`v_flipper = omega_flipper * r_contact`), 3 pitched electromagnetic solenoid bell bumpers (`18 m/s` radial kick + piston-snap brass domes + ruby coils), 2 elastic slingshot kicker triangles, 3 mechanical Roman-numeral brass drop-targets (`I - II - III`) unlocking **3-Ball Chrono Multiball**, an elevated curved 3D brass wireform sky-ramp with escapement spinner gate, top `XII · I · II` rollover multiplier lanes, spring-loaded knurled brass plunger, `W` table nudge, and **Pinball Wizard AI** (`?demo` mid-rally at `t = 0` + toggleable `P` chip).
  - Illuminated **Nixie-Tube Backbox Marquee** with 6 live-score 3D glass `IN-18` Nixie tubes and rotating astrolabe gears, procedural `1024×2008` engraved astrolabe/chronometer walnut playfield (`roughness = 0.56`), high-threshold bloom (`threshold = 1.22, strength = 0.22`), warm amber under-cabinet glow, synthesized post-gesture WebAudio, and post-bloom `CanvasTexture` HUD with auto-wrapping 2-row responsive bottom pill chips and portrait mobile framing (`390×844`).
- **Owned paths**: `x/pinball-chronicle/index.html`, `x/pinball-chronicle/NOTES.md`.
- **Preserve**: Strict parallel isolation — do not modify `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any other `x/*` directory, and run no `git` commands. Satisfy all `AGENTS.md` Experience Contract musts (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `DEMO` attract mode, `window.__ready = true` after first rendered frame, `pixelRatio <= 2`, `<= 27 KB` gzip, `>= 55 fps`, 0 console errors/warnings).
- **Proof**:
  - `node tools/capture.mjs pinball-chronicle --seconds 14` (exit 0, 0 errors/warnings, `>= 55 fps`).
  - Throwaway Playwright real-control playtest (`1280×720` desktop & `390×844` mobile) in scratch folder exercising plunger launch (`Space`), flippers (`KeyA`/`KeyD` + left/right touch zones), Wizard AI / Multiball (`P`), Nudge (`KeyW`), camera angle (`C`), mute (`M`), and reset (`R`).
  - Visual inspection of `media/pinball-chronicle.jpg`, `tmp/review/pinball-chronicle_*.jpg`, and desktop/mobile PNGs via `read_file`, followed by candid r/threejs critique and polish passes.

## Inspiration
- Classic electromechanical & solid-state pinball tables (Williams *Medieval Madness* / *Theatre of Magic* wireform ramps and multiball flow) fused with 19th-century Swiss marine chronometers, brass celestial astrolabes, French-polished mahogany instrument cases, and Soviet `IN-18` glass Nixie-tube laboratory counters.

## Key Techniques
1. **Zero-Allocation `240 Hz` Sub-Stepped Analytical Pinball Solver**:
   - Up to 3 simultaneous steel balls simulated in preallocated `Float32Array` state buffers (`>= 240 Hz` substeps so max displacement per substep `< 0.17` units `< R_BALL = 0.24`, eliminating tunneling).
   - Unified exact circle-vs-rotating-tapered-capsule flipper impulse (`v_flip = (-ω * r_contact * uz, +ω * r_contact * ux)`) supporting ball cradling/trapping when held (`e = 0.22`), aimed cross-court shots into the right `I-II-III` drop-targets and left Sky-Ramp, and elastic steel-on-steel multiball collisions (`e = 0.88`).
2. **3D Helical Brass Wireform Sky-Ramp**:
   - Precomputed 128-sample arc-length `Float32Array` table along a 3D `CatmullRomCurve3` matching 4 extruded continuous brass wireform rails, 18 U-shaped cradle ribs, turned brass stanchions, and a swinging escapement spinner gate, lifting fast shots `1.98` units above the playfield before dropping them into the 3 ruby bell bumpers.
3. **Live 3D `IN-18` Nixie-Tube Backbox & Engraved Astrolabe Playfield**:
   - 6 borosilicate glass Nixie tubes inside the mahogany backbox display the live 6-digit score with zero per-frame texture uploads via shared 10-digit cathode atlas UV offsets (`color = (2.55, 1.65, 1.15)`, selectively catching `threshold = 1.22` bloom while the `roughness = 0.56` walnut astrolabe playfield remains razor-crisp).
4. **Synthesized Horological Pinball WebAudio**:
   - Dual-transient solenoid flipper thwacks, 3-partial inharmonic bronze bell-bumper chimes (`D5 / F#5 / A5`, shifted in Multiball), escapement spinner ratchet ticks, helical plunger spring *boing*, and Multiball jackpot arpeggio.

## Candid r/threejs Critique of v1 (`59.1 fps`, `30.4 KB` gzip)
1. **Desktop `1280×720` `ARCADE` Camera Framing Cropped Flippers & Nixie Domes**: On `1280×720`, `ARCADE` camera sat too close (`pos = (0, 18.2, 16.4)`), cropping the Dual Brass Watch-Hand Flippers and Knurled Brass Plunger below the bottom HUD pills and clipping the domed tips of the 6 glass Nixie tubes at the top.
2. **3D Wireform Sky-Ramp Continuous Rails Missing (`TubeGeometry` Duplicate Point Bug)**: `u = Math.max(0.06, i / 64)` generated 4 duplicate start vertices (`i = 0..3`), causing `CatmullRomCurve3` Frenet tangents to NaN out and hiding the 4 continuous brass wireform rails (leaving only the 18 U-ribs visible).
3. **Watch-Hand Flippers Under-Lit**: Flat `7°` brass flipper top plates reflected the dark overhead negative-fill flag and lacked a dedicated lower-deck lamp or contrasting crimson rubber bumper rim.
4. **Motion Ribbon Angular Kinks**: `16`-frame ribbons showed sharp zigzag corners on bumper/slingshot rebounds.
5. **First-2s `?demo` Sky-Ramp Shot & Gzip Budget**: v1 gzipped at `30.4 KB` (over the `<= 27 KB` cap), and Ball 0 in `?demo` didn't immediately climb the Sky-Ramp within the first second.

## Polish Pass 1 Fixes Applied
- **Full-Cabinet `1280×720` Framing**: Widened desktop `ARCADE` camera (`fov = 43`, `pos = (0, 21.4, 20.2)`, `look = (0, 0.22, 0.42)`) and repositioned desktop toast pill to top-center `y = 18px` so the entire cabinet — from 6 Nixie tube glass tips to Dual Brass Watch-Hand Flippers, `SAVE` medallion, front brass lockbar, and helical plunger spring — frames cleanly above the bottom HUD bar.
- **4 Gleaming 3D Helical Wireform Rails Restored**: Fixed rail sampling to strictly monotonic `u = lerp(0.04, 1.0, i / 64)` with `0.046 / 0.040` tube radii and widened the ramp entry funnel (`r = 0.60`), plus launched Ball 0 directly through the Sky-Ramp spinner gate at `t = 0` in `?demo`.
- **Illuminated 18K Watch-Hand Flippers & Sleek 10-Node Comet Ribbons**: Added `flipperDeckLight` (`0xffe2b0`), crimson elastic rubber outer flipper sleeves around raised openworked 18K gold Breguet blades, ruby jewels on slingshot caps, and sleek 10-node comet trails.
- **Size Optimization**: Streamlined audio/HUD helpers to bring gzip size down from `30.4 KB` to `24.8 KB` (`<= 27 KB` cap).

## Polish Pass 2 Fixes Applied (Surgical Visual Refinements)
- **Eliminated Right-Flipper Tip Specular Hotspot**: Raised and centered `flipperDeckLight` to `(-0.45, 7.8, 5.2)` (`intensity = 4.8`), moving its reflection off the direct camera specular vector so both left and right 18K gold watch-hand flippers glow evenly without an over-bloomed hotspot on the right flipper tip.
- **Round Incandescent Ember Spark Sprites**: Added a procedural `32×32` radial-gradient `CanvasTexture` (`makeSparkTex()`) to `PointsMaterial` so bumper, flipper, and drop-target sparks render as glowing round golden/ruby embers instead of untextured square `gl_PointCoord` quads.
- **Full Ruby-Capped Plunger T-Handle Clearance & Live 6-Digit Nixie Pacing**: Tuned external plunger shaft overhang (`1.78`), satin-brushed 18K gold roughness (`0.25`), `% 1,000,000` 6-digit Nixie rollover with classic electromechanical scoring increments so all 6 backbox Nixie tubes continuously tick (`042,500 → 119,500+`) across the 14s clip, and desktop `ARCADE` camera (`fov = 43.5`, `pos = (0, 22.0, 20.8)`, `look = (0, 0.20, 0.62)`) so the ruby-capped brass plunger knob clears the bottom pill bar cleanly on `1280×720`.

## Review Log & Final Verdict
- **v1 capture**: `59.1 fps`, `30.4 KB` gzip (`31,133 B`), `0` errors/warnings — rock-solid 240 Hz physics, glowing Nixie backbox, and clean portrait mobile layout, but desktop camera cropped the flippers/plunger, duplicate start points hid the 4 continuous `TubeGeometry` wireform rails, and gzip exceeded the `27 KB` cap.
- **Polish Pass 1**: Restored all 4 continuous gleaming 3D helical brass wireform rails, framed the entire cabinet on `1280×720`, added `flipperDeckLight` + crimson rubber flipper sleeves, launched Ball 0 straight up the Sky-Ramp at `t = 0` in `?demo`, and reduced gzip to `24.8 KB` (`59.2 fps`).
- **Polish Pass 2 (final)**: Centered/elevated `flipperDeckLight` + softened 18K gold roughness (`0.25`), added radial-gradient ember spark sprites (`makeSparkTex()`), tuned full plunger T-handle clearance above the bottom HUD bar, and paced 6-digit Nixie score progression (`042,500 → 119,500+`).
- **Final Verified Metrics (`tmp/pinball-chronicle.capture.json` + Playwright Desktop/Mobile)**:
  - `ok: true`, **59.2 fps** (`worstFrameMs: 26.0 ms`), **24.9 KB gzip** (`htmlGzip: 25,509 B`, raw `85,756 B`), **0 errors**, **0 warnings** across 14s `?demo` capture (`1280×720`) and real-control Playwright playtests at `1280×720` desktop and `390×844` mobile.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
1. **Hook in 5 s**: **5 / 5** — Instant 3-ball Chrono Multiball at `t = 0` in `?demo`: one steel ball blasts through the whirling brass escapement spinner and climbs the elevated 3D helical brass wireform sky-ramp while two more ricochet through piston-snapping ruby bell bumpers and 18K watch-hand flippers.
2. **Feel / juice**: **5 / 5** — `240 Hz` analytical rotating-capsule flipper shots & cradling, piston-snapping bell bumpers (`18 m/s`), flexing slingshot rubber cords, dropping Roman targets (`I-II-III`), compressing helical plunger spring, cabinet nudge shake, round incandescent ember sparks, comet light-ribbons, and synthesized horological WebAudio.
3. **Clarity**: **5 / 5** — Crisp walnut/gold figure-ground contrast (`roughness = 0.56`, high bloom threshold `1.22`), live 6-tube 3D `IN-18` Nixie scoreboard synced with post-bloom `CanvasTexture` HUD, shot-callout chevrons (`SKY-RAMP`, `MULTIBALL`), and auto-wrapping responsive bottom pills across `1280×720` and `390×844`.
4. **Performance / robustness**: **5 / 5** — `59.2 fps` (`worstFrameMs: 26.0 ms`), zero per-frame allocations (`Float32Array` physics, trails, and spark ring-buffer; UV-offset Nixie digits), adaptive DPR safeguard, 0 errors/warnings.
5. **Craft**: **5 / 5** — Cohesive French-polished mahogany, satin 18K horological brass, engraved `CHRONOMÈTRE 240 HZ · GENÈVE` astrolabe playfield, borosilicate Nixie tubes, and warm amber parlor under-glow in `24.9 KB` gzipped.

## Interesting Things Discovered / Created
- **Unified Rotating Tapered-Capsule Flipper Impulse**: Parameterizing both left (`0.48 -> -0.56 rad`, `ω < 0`) and right (`π - 0.48 -> π + 0.56 rad`, `ω > 0`) flippers in the same polar frame makes contact surface velocity a single sign-free vector expression `v_flip = (-ω * r_contact * uz, +ω * r_contact * ux)`, naturally producing backhands, cross-court ramp rips, and soft `e = 0.22` ball cradling when held stationary.
- **`CatmullRomCurve3` / `TubeGeometry` Duplicate-Point NaN Trap**: Clamping curve parameter `u = Math.max(0.06, i / 64)` produces repeated identical points at the start of the array, causing Three.js `TubeGeometry` Frenet frame tangents (`0 / 0 = NaN`) to silently drop the entire rail geometry without throwing a console error. Strictly monotonic `lerp(0.04, 1.0, i / 64)` restored all 4 continuous 3D helical wireform rails immediately.
- **Zero-Upload Live 3D `IN-18` Nixie Scoreboard**: Baking digits `0–9` with ghost wire stacks and plasma halos into a single horizontal `1280×220` `CanvasTexture` atlas lets all 6 3D glass Nixie tubes in the backbox update the live 6-digit score every frame via simple `map.offset.x = digit * 0.1` shifts with zero GPU texture re-uploads.

## What to Try Next
- Add a recessed horological tourbillon saucer kick-out hole in the center astrolabe dial that locks balls physically on playfield before releasing Chrono Multiball, or an upper mini-playfield escapement balance bridge with micro-flippers.
