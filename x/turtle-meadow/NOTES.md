# Mossback Meadow (`turtle-meadow`)

## Brief — Change / Preserve / Proof
- **Change:** `x/turtle-meadow/index.html` + `NOTES.md` — a calm, non-violent Three.js (`three@0.188.0` WebGPU + TSL) cozy gardening & creature-befriending game for ages 3–9 starring a giant gentle floating sea-turtle island.
- **Preserve:** Zero edits to `index.html`, `tools/capture.mjs`, `shared/*`, or other experiences; adheres to Experience Contract (`<= 30 KB` gz, `?demo`, `window.__ready`, zero errors, mouse/keyboard/touch, mobile 390×844 safe).
- **Proof:** `node tools/capture.mjs turtle-meadow` (`ok: true`, `16.7 KB` gz, `57.4 fps`, `0` errors/warnings), visual inspection of poster & 4 review frames, interactive Playwright playtest at 1280×720 & 390×844 (`0` errors).

## Inspiration & Cozy Mechanics (2025–2026 Research)
- ***OddFauna: Secret of the TerraBeast*** (Steam): Nurturing a living giant creature whose mossy back becomes a blooming sanctuary that attracts wild critters.
- ***Terra Nil*** & ***Garden Galaxy***: Zero-pressure ecological blooming with zero timers or fail states.
- **Ages 3–9 Design:** Direct tap/paint gardening on Mossback's shell (wildflowers, spotted toadstools, berry bushes, dew-ponds), chin-scratch petting on Mossback's head for rainbow Fresnel soap bubbles & happy squinted smiles, 6 adorable plush friends arriving automatically (Pip Bunny, Dot Ladybug, Bibi Bluebird, Puddle Frog, Flutter Butterfly, Twinkle Firefly), blooming sky rainbow reward, pastel ceramic-bead right-edge icon rail (`>= 44–50px` targets), and 3 sky moods (Morning, Peach Sunset, Firefly Starlight).

## Review Log & Polish Passes
- **v1 (`22.9 fps`, `18.1 KB` gz):** Zero console errors, adorable UI, but milky over-bright ambient lighting, regular grid caustics, giant rainbow photobombing rear orbit, and mid-frame shader compile stalls from runtime material allocation.
- **Pass 1 (`43.9 fps`, `16.5 KB` gz):** Pre-shared all flora & particle material palettes (zero runtime WGSL compiles), tuned vivid sunlit contrast, framed rainbow behind camera axis, enlarged Mossback's eyes & front-hemisphere demo sweep. Caught inverted Lathe winding on mushroom caps and Euler sway overwriting shell-normal quaternion.
- **Pass 2 (`57.4 fps`, `16.7 KB` gz, `0` errors/warnings):** Reversed `LatheGeometry` mushroom dome winding + raised white cap spots, wrapped sway inside child group to preserve shell-normal orientation, upgraded lagoon water to 3-wave non-orthogonal organic caustics, added iridescent Fresnel soap-bubble TSL shader, and raised resting eyelids for bright sparkly eyes.

## Final Rubric Scores
1. **Hook in 5 s:** 5.0 — Instantly heartwarming giant smiling turtle island with sparkling lagoon ripples and sprouting pastel garden.
2. **Feel/juice:** 4.8 — Spring pop-in flora, squinting happy pet reaction, iridescent soap bubbles, kalimba pentatonic chords, celebration rainbow.
3. **Clarity:** 5.0 — Pure icon-first ceramic bead rail + 6 illustrated animal friend dots readable by pre-readers aged 3–5 and older kids 6–9 alike.
4. **Performance/robustness:** 5.0 — 57.4 fps at 1280×720 on AMD iGPU, 16.7 KB gz, 0 errors/warnings across desktop & 390×844 mobile.
5. **Craft:** 4.9 — Rich mossy scute TSL shading, organic caustics, distinct plush critter silhouettes, charming sunlit cove backdrop.
- **Average:** **4.94 / 5.0** — **Shipped**

## Interesting Things Discovered
- In `three@0.188.0` WebGPU, cloning or constructing `NodeMaterial`s inside click handlers triggers mid-frame WGSL compilation stalls (`~270ms`). Pre-allocating a tiny shared material palette at boot eliminated stutters completely and doubled capture FPS to 57.4 fps.
- Setting `.rotation.z` on an object oriented via `.quaternion.setFromUnitVectors(...)` silently overwrites the quaternion; wrapping animated sway in an inner child group keeps surface alignment rock solid.
