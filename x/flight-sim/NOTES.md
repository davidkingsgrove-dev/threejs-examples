# Vibe Flight Sim (`flight-sim`)

## Change / Preserve / Proof Brief

- **Change (Owned Scope)**: Built a single-file Three.js arcade low-poly biplane flight simulator in `x/flight-sim/index.html` and documented design, review iterations, and techniques in `x/flight-sim/NOTES.md`.
- **Preserve**:
  - Zero edits outside `x/flight-sim/` (gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, and sibling `x/*` folders untouched).
  - Full Experience Contract compliance: single-file HTML, pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `touch-action: none`, `?demo` autopilot with immediate action in the first 2 seconds and zero start gate, `window.__ready = true` after first rendered frame, post-bloom 2D `CanvasTexture` HUD (with `hudTex.dispose()` on resize), desktop mouse+keyboard & mobile touch (`390×844` with ≥44px boost & mood buttons), restart without reload (`R`), gesture-gated WebAudio (`M` mutes, silent in `?demo`), zero console/page/request errors, `>= 55 fps` at `1280×720`, `<= 30 KB` gzipped.
- **Proof**:
  - Final `node tools/capture.mjs flight-sim` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `fps: 58.6`, `htmlGzip: 25786` = `25.2 KB`).
  - Final interactive play-test without `?demo` via `play_check_any.mjs flight-sim` exited 0 across desktop `1280×720` and mobile `390×844` (`ok: true`, `errors: []`).
  - Visually inspected `media/flight-sim.jpg`, all 4 `tmp/review/flight-sim_*.jpg` frames, `flight-sim_desk.jpg`, and `flight-sim_mob.jpg` across v1 and 2 polish passes.

## Inspiration & Design Pillars

- **Inspiration**: *Pilotwings 64*, *A Short Hike*, *Superflight*, *Porco Rosso*, and sunlit stylized low-poly alpine flight showcases on r/threejs.
- **Core Loop**: Joyful, responsive arcade aerodynamics in a sculpted crimson-and-ivory biplane over endless procedural alpine peaks, emerald pine valleys, reflective turquoise glacial lakes, drifting volumetric-style cumulus clusters, glowing golden sky-rings, and shimmering helical thermal updrafts. Thread rings in sequence to build a timed Sky Chain multiplier (`localStorage` best score), dive through cumulus clusters for tactile mist bursts, skim lakes for turquoise wake spray, and catch thermals for climb lift & turbo refill.
- **Controls**: `W/S` or `↑/↓` pitch, `A/D` or `←/→` roll/bank, `Shift`/`Space` turbo boost with wingtip condensation trails, pointer/touch virtual drag stick + ≥44px on-canvas `BOOST ⚡` and `1 NOON / 2 SUNSET / 3 DAWN` sky mood pills, `R` instant reset, `M` audio mute.
- **Audio**: Gesture-gated WebAudio synthesizer generating a speed/boost-reactive propeller & engine drone (sawtooth + sub-triangle + 3-blade chopper AM), bandpass airspeed wind rush, boost whoosh, cloud-slice puff, thermal wind-harp lift, and ascending pentatonic sky-ring chimes.

## Review Log

### v1 Baseline (`59.2 fps`, `27.1 KB` gz, `ok: true`, `play_check: ok`)
- **Play-test & Visual Critique**:
  1. **Gentle green foothills instead of towering snow peaks**: Wide valley mask (`smooth(28, 215)`) and high snowline (`74m`) kept surrounding ridges low and mostly green in opening frames.
  2. **Milky lake sun-glare**: Broad water specular (`pow(NdotH, 24) * 0.28`) washed out half the turquoise river in `_1.jpg` and `_mob.jpg`.
  3. **Faceted cloud polygons**: Calling `toNonIndexed()` before `computeVertexNormals()` split shared vertices and turned smooth cloud puffs into flat-shaded facets.
  4. **Over-wide contrails & camera-photobombing shards**: Expanding contrails entered the lower lens like chalk cones, radial speedlines were slightly heavy, and a ring-shatter shard flew directly in front of the camera in `_4.jpg`.
  5. **Biplane contrast & stacked callouts**: Biplane read a bit small/pink-lit from chase cam, and passing nearby thermals stacked duplicate `▲ THERMAL LIFT +50` labels.
- **v1 Scores**: Hook 4 · Feel 4 · Clarity 4 · Perf 5 · Craft 3 → **avg 4.0**.

### Polish Pass 1 (`58.8 fps`, `25.0 KB` gz, `ok: true`, `play_check: ok`)
- **Fixes Applied**:
  - Narrowed valley walls (`smooth(28, 148)`) and boosted alpine spire amplitude with a `56m` snowline + distant snow-tipped horizon range on the sky dome.
  - Deepened jewel-turquoise lake linear HDR palette and tightened sun specular (`pow(NdotH, 240)`).
  - Preserved smooth vertex normals on 7-lobe cumulus clusters + biplane fuselage and added world-space volumetric billow shading.
  - Scaled biplane `1.16×`, deepened crimson lacquer (`#c41628`), added crisp dark navy cel outline (`polygonOffset`), and moved chase camera closer (`9.6m`).
  - Tapered wingtip contrails downward behind the plane, launched sleeker ring-shatter arcs radially outward + forward away from camera (`camD < 9.5` cull), softened peripheral speedlines, deduplicated HUD callouts, and hid close-range (`< 88m`) on-screen ring diamonds.
- **Pass 1 Visual Check**: Dramatic jump in craft (`_1.jpg`, `_3.jpg`, `_4.jpg`, `_desk.jpg`, `_mob.jpg` looked super crisp). Remaining issues caught on close inspection:
  1. `OPENING_RINGS[3..4]` drifted off the curving `valleyCenterX(z)` river channel onto a green hillside shoulder, causing `media/flight-sim.jpg` to catch a ridge partially occluding the next ring.
  2. Grazing-angle Fresnel alpha on overlapping cloud spheres (`depthWrite: true`) produced faint concentric lobe-overlap halos on upper-right clouds in `_desk.jpg`.
  3. Gentle wave normals still produced one small white sun reflection hotspot in portrait `_mob.jpg`.
  4. Close terrain skims showed slightly broad `13m` low-poly facets.

### Polish Pass 2 (`58.6 fps`, `25.2 KB` gz, `ok: true`, `play_check: ok`)
- **Fixes Applied**:
  - Aligned `OPENING_RINGS`, hero cloud clusters, and opening thermals cleanly along the sweeping `valleyCenterX(z)` turquoise fjord so the biplane dives through sunlit clouds and threads 3+ glowing golden rings unobstructed down the alpine valley flanked by snow-capped peaks on both sides.
  - Made cumulus cloud clusters cohesive & opaque beyond `20m` (removing inner-lobe Fresnel alpha cutouts while retaining silky `4.5m–20m` fly-through mist fade and soft grazing sunlit scatter), eliminating all lobe-overlap rings.
  - Tightened endless snapped terrain mesh (`10.5m` cell, `152×152` grid) and added procedural geological rock strata shading to mountain cliffs.
  - Added dual high-frequency micro-ripple normal layers to the glacial lake shader, breaking sun reflection into sparkling turquoise water ripples even in portrait mobile view, and slightly enriched tapered contrail glow.
- **Pass 2 Visual Check**: `media/flight-sim.jpg` nails the gallery poster — banking crimson-and-ivory biplane skimming a sparkling turquoise glacial lake with towering snow-capped peaks, emerald pines, rising helical thermal spiral, glowing golden rings ahead, cohesive Miyazaki clouds, and `×3 SKY CHAIN`! All 4 review frames (including the Golden Sunset `×6 SKY CHAIN` ring-shatter finale in `_4.jpg`) plus `_desk.jpg` and `_mob.jpg` verified clean with zero artifacts.

## Final Rubric & Verdict

- **Hook in 5 s**: **5 / 5** — Immediately launches into a sunlit banked dive through puffy cumulus clouds, threading 3 glowing golden sky-rings above a sparkling turquoise alpine fjord flanked by snow-capped peaks within the first 4.8 seconds, then builds into a Golden Sunset showcase.
- **Feel / Juice**: **5 / 5** — Buttery arcade aerodynamics (dive-speed energy exchange, smooth banking turns, live animated ailerons/elevator/rudder, fluttering golden scarf, ground-effect cushion & lake-skim spray), tapered luminous wingtip contrails, FOV punch, camera-safe curved golden ring shatters, helical thermal lift, and reactive WebAudio propeller + wind + pentatonic chimes.
- **Clarity**: **5 / 5** — Crisp post-bloom aviation HUD with score/combo bar, airspeed/altitude arcs, boost gauge, next-ring off-screen arrow, clear title/controls fade, and ≥44px touchable `BOOST ⚡` and `1/2/3` sky mood pills cleanly adapted for both `1280×720` and `390×844`.
- **Performance / Robustness**: **5 / 5** — Steady `58.6 fps` at `1280×720`, `25.2 KB` gzipped, zero console/page/request errors across `?demo`, desktop interactive, and mobile touch play-tests, zero runtime allocations, `hudTex.dispose()` on resize, adaptive DPR.
- **Craft**: **4 / 5** — Cohesive sunlit alpine art direction across 3 smooth-lerping linear-HDR skies (Alpine Noon, Golden Sunset, Dawn Mist), bit-identical infinite JS/GLSL terrain & lakes, cohesive Henyey-Greenstein silver-lined clouds, and cel-outlined stunt biplane (honest 4/5 noting slightly broad faceted triangles only during extreme close-up valley skims).
- **Average**: **4.8 / 5.0** — **SHIPPED**.

## Interesting Techniques Discovered / Created

- **Bit-Identical Analytic Ridged-Wave Terrain in JS & GLSL**: Writing explicit scalar 2D rotations (`(px*c - pz*s, px*s + pz*c)`) inside 4-octave squared ridged-wave fBM (`(1 - |sin(...)|)^2`) guarantees exact CPU/GPU height parity with zero hash mismatches, enabling deterministic pine forest placement, lake-skim wake spray, safe ring/thermal altitudes, and zero-swimming world-snapped terrain streaming (`10.5m` cell snap) with blended `dFdx/dFdy` low-poly mountain facets.
- **Halo-Free Multi-Lobe Cumulus Clouds with Silky Fly-Through**: Avoiding grazing-angle alpha fade on overlapping `depthWrite: true` cloud lobes eliminates internal sphere-intersection rings; keeping clouds cohesive/opaque beyond `20m` while applying distance-only alpha fade (`smoothstep(4.5, 20.0, dist)`) paired with a viewport-edge mist veil and particle puffs delivers both sculptural cloud silhouettes and seamless cloud fly-throughs.
- **Camera-Safe Forward-Biased Ring Shatter**: Launching curved torus-arc ring fragments radially outward plus forward along the aircraft heading (`+fwd * 26`) with a near-camera cull (`< 9.5m`) produces symmetric, framing golden fireworks without shards ever colliding with the chase-camera lens.

## What to Try Next

- Add optional **biplane vs. sleek composite glider** aircraft toggle (`G`) with higher thermal glide efficiency and longer swept wings.
- Add **procedural alpine villages / suspension bridges** spanning narrow valley river bends for optional daredevil under-bridge bonus points.
- Add a **Time Trial / Daily Seed Ghost Biplane** using the existing `?seed=` PRNG.
