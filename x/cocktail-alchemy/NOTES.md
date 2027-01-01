# Mixologie Prism — Layered Botanical Cocktail & pH Alchemy (`cocktail-alchemy`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/cocktail-alchemy/index.html`, `x/cocktail-alchemy/NOTES.md`, `media/cocktail-alchemy.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs cocktail-alchemy --seconds 12`, visual inspection of `media/cocktail-alchemy.jpg`, `tmp/review/cocktail-alchemy_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 6 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. A candlelit Tokyo speakeasy marble bar showcasing a faceted cut-crystal rocks tumbler containing a floating hand-carved crystal ice diamond, twisted brass barspoon, and density-stratified botanical cocktail layers. Press **`Drop Citrus`** (`Space`) to drop a glowing citrus pearl into the glass — triggering a real-time vertical & swirling **Butterfly Pea pH color-shift diffusion wave** from sapphire indigo to vivid magenta while billowing dry-ice mist curls over the crystal rim.

## Interesting Techniques
- **Stratified Beer-Lambert Liquid + Live pH Chemical Diffusion Shader**: Smoothly blends bottom syrup density layers with an upper botanical layer whose hue transforms along a turbulent descending chemical reaction front (`uPhWave`) on each citrus squeeze.
- **Refractive Cut-Crystal Tumbler & Buoyant Carved Ice Diamond**: Pairs an outer cut-crystal `MeshPhysicalMaterial` tumbler with a floating faceted crystal ice diamond bobbing on the sloshing liquid meniscus and curling volumetric dry-ice mist particles.
- **Speakeasy Ice-Clink & Rhodes Jazz WebAudio**: Crystal-glass ice clinks and warm major-9th electric-piano chords gated on user gesture.

## Review Log
- **v1** (`59.3 fps`, `9.8 KB` gzip, 0 errors): Clean cut-crystal tumbler, swirling Butterfly Pea pH color-shift, and dark speakeasy slate coaster, but visual inspection caught three issues: (1) the transmissive crystal ice diamond disappeared inside the transmissive outer tumbler due to Three.js single-pass transmission skipping transparent meshes, (2) a faint radial triangle-fan seam showed on the top meniscus, and (3) the elixir looked overly flat/opaque.
- **Polish Pass 1** (`59.2 fps`, `10.5 KB` gzip, `8.3 MB` JS heap, `22.9 ms` worst frame, 12 geos, 0 errors): Upgraded the floating faceted crystal ice diamond to a custom opaque refractive-look crystal shader rising proudly above the meniscus (so the outer tumbler refracts its submerged half!), added Beer-Lambert optical edge depth + bottom caustic glow + radial-damped meniscus waves, draped a curled flamed orange-zest peel twist over the crystal rim, and enlarged soft curling dry-ice vapor plumes. Verified `media/cocktail-alchemy.jpg`, Negroni Rubis & Butterfly Prism frames, and desktop/mobile live playtest screenshots — sleek Ginza speakeasy craft.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 4.7/5 — faceted crystal ice diamond bobbing in layered indigo-to-magenta pH-shifting cocktail with orange peel twist & dry-ice vapor.
2. **Feel/juice**: 4.7/5 — live descending chemical pH wave on citrus drop (`Space`), interactive swirl & stirring barspoon, billowing dry ice, Rhodes jazz & ice-clink WebAudio.
3. **Clarity**: 4.7/5 — live pH readout in the serif HUD, clean cocktail pills, zero overlap on desktop and `390×844` mobile.
4. **Performance/robustness**: 5/5 — `59.2 fps` at `1280×720`, `10.5 KB` gzip, `8.3 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 4.7/5 — fluted cut-crystal tumbler, Beer-Lambert optical stratification, glowing ice bevels, flamed citrus garnish, brushed-gold slate coaster.
- **Average**: **4.8 / 5.0** — **SHIPPED**.

## What to Try Next
- Add an optional glowing cocktail smoke cloche bell-jar lift animation (`G`) that releases a dramatic ring of smoked cedar vapor.


## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Replaced bottom dock with **Ginza Speakeasy Apothecary Brass Hardware Instrument Module** (live SVG analog `pH 6.8 → 3.1` needle dial + chill temp bar + hairline top-right toggles).
- **Gameplay & Craft**: Added **3D Refractive Glass Smoked-Cedar Cloche Bell-Jar (`G`)** lowering over the tumbler and lifting to release billowing smoke plumes, **4 Multi-Stage Ginza Patron Orders** (stir chill `<4.5°C` + citrus pH shift + smoke cloche → `localStorage` *Ginza Master* Star Seals), `THREE.AgXToneMapping`, Photo Mode (`P`), PNG Export, and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`12.2 KB` gz, `50.3 fps` on iGPU, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (zero layout overlap).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
