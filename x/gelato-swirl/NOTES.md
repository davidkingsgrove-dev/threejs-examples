# Gelateria Fiorentina — Star-Fluted Gelato Swirl Extruder (`gelato-swirl`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/gelato-swirl/index.html`, `x/gelato-swirl/NOTES.md`, `media/gelato-swirl.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs gelato-swirl --seconds 12`, visual inspection of `media/gelato-swirl.jpg`, `tmp/review/gelato-swirl_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 8 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. A sunlit Florentine gelateria counter with a crisp diamond-embossed waffle cone seated in a brushed-brass cone cradle beneath a gleaming chrome soft-serve star nozzle. Hold **`Swirl`** (`Space`) to continuously extrude a star-fluted spiral soft-serve spire in real time, drag horizontally to wobble and sculpt custom curves, toggle **`Toppings`** (`T`) for toasted pistachio crumbs & glossy Amarena cherry crown, and switch across 4 dual-flavor Italian gelato swirls (`1–4`).

## Interesting Techniques
- **Dynamic Star-Nozzle Fluted Helical Mesh**: Continuously sweeps a 7-lobe fluted star cross-section along a tapering rising spiral spine with smooth analytical Frenet frames and live user horizontal offset sculpting.
- **Dual-Flavor Frost-Crystal Gelato & Diamond Waffle Shaders**: Renders barber-pole marbled twin Italian flavors with micro-ice frost velvet sheen and procedural baked golden diamond-grid waffle-cone relief normals.
- **Florentine Accordion-Pluck & Cream-Dispense WebAudio**: Filtered soft-serve swirl hum + crisp celebratory cherry-drop chimes.

## Review Log
- **v1** (`59.3 fps`, `9.4 KB` gzip, 0 errors): Crisp diamond-waffle cone, star-fluted dual-flavor spiral, and glossy Amarena cherry landed cleanly, but visual inspection caught blocky square frost-sparkle pixels, a few floating pistachio crumbs near the narrow spire, top-edge cherry tightness, resting nozzle peeking over the mobile title, and mobile dock/hint overlap.
- **Polish Pass 1** (`59.3 fps`, `9.5 KB` gzip, `8.9 MB` JS heap, `25.0 ms` worst frame, 14 geos, 0 errors): Replaced square frost noise with silky round micro-ice crystal shimmer, snapped all 34 roasted pistachio/chocolate crumbs directly onto the exact star-fluted spiral surface, parked the idle chrome nozzle off-frame (`y = 4.8`), raised camera framing for generous cherry headroom, and compacted the mobile dock below the hint pill. Verified `media/gelato-swirl.jpg` and desktop/mobile live playtest screenshots — authentic Florentine gelateria showpiece.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 5/5 — live star-fluted twin-flavor gelato spiraling smoothly into a chocolate-dipped diamond waffle cone crowned with a glossy Amarena cherry.
2. **Feel/juice**: 4.7/5 — live extrusion sweep (`Space`), interactive orbit, toggleable roasted toppings (`T`), 4 Italian flavor swirls, and celebratory chime WebAudio.
3. **Clarity**: 4.9/5 — clean serif HUD, zero overlap on desktop and `390×844` mobile, immediate controls comprehension.
4. **Performance/robustness**: 5/5 — `59.3 fps` at `1280×720`, `9.5 KB` gzip, `8.9 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 4.9/5 — diamond-embossed waffle cone in brushed-brass cradle, barber-pole fluted gelato ribbon, silky cream subsurface sheen, glossy cherry.
- **Average**: **4.9 / 5.0** — **SHIPPED**.

## What to Try Next
- Add horizontal cone-wobble steering while holding `Swirl` so players can sculpt playful tilted soft-serve towers.


## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Preserved 100% of live 200-ring hand-guided star-fluted extrusion, toppings shower, bouncing Amarena cherry, WASD/mouse/touch controls & scoring; retired the bottom dock for a **4-Flavor Sculptural SVG Radial Gelato Wheel** (with central `TOP! / +CRUNCH` hub) + hairline top-right Gelateria bar.
- **Visual Craft**: Upgraded to `THREE.AgXToneMapping`, half-res bloom, Photo Mode (`P`), PNG Snapshot Export, and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`17.1 KB` gz, `59.3 fps` on iGPU, `19.2 ms` worst frame, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (zero layout overlap).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
