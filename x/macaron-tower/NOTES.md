# Pyramide Ladurée — Interactive Parisian Macaron Tower (`macaron-tower`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/macaron-tower/index.html`, `x/macaron-tower/NOTES.md`, `media/macaron-tower.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs macaron-tower --seconds 12`, visual inspection of `media/macaron-tower.jpg`, `tmp/review/macaron-tower_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 4 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. A sunlit Parisian patisserie salon featuring a rotating tiered marble-and-gold macaron tower. Each procedural French macaron features smooth satin meringue shells, textured lacy ruffled *pied* feet, piped scalloped ganache filling, and optional 24K gold-leaf flecks. Press **`Add Macaron`** (`Space`) or click to drop & stack new macarons with soft spring-squash landing physics, drifting powdered sugar, and Parisian celesta chimes.

## Interesting Techniques
- **3-Part Sculpted Authentic French Macaron Geometry**: Instanced/shared smooth satin meringue domes, bumpy vertex-displaced ruffled meringue *pied* (feet) rings, and scalloped wavy piped buttercream ganache rings.
- **Spring-Squash Interactive Pyramid Stacking**: Dynamically builds up to 5 tiered concentric rings (up to 36 macarons!) with bouncy harmonic squash-and-stretch landing, burst powdered sugar clouds, and 4 Parisian seasonal flavor collections.
- **Parisian Celesta WebAudio**: Delicate sparkling pentatonic celesta harmonics on each stacked macaron and flavor palette transition.

## Review Log
- **v1** (`59.2 fps`, `9.6 KB` gzip, 0 errors): Clean tiered marble-and-gold stand, pastel collections, and spring-squash stacking physics, but visual inspection immediately caught a `LatheGeometry` profile winding bug (`shellPts` ordered top-to-bottom caused backface-culled hollow domes) and overly spiky ruffled *pied* rings.
- **Polish Pass 1** (`59.2 fps`, `9.7 KB` gzip, `10.1 MB` JS heap, `22.2 ms` worst frame, 20 geos, 0 errors): Re-wound both top and bottom Italian-meringue shells CCW bottom-to-top for 100% outward-facing plump convex glossy cushions, softened the airy ruffled *pied* lace collar neatly under the shells, and smoothed the piped buttercream ganache ring. Verified `media/macaron-tower.jpg` and desktop/mobile live playtest screenshots — authentic patisserie hero quality.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 5/5 — mouthwatering 5-tier pastel Ladurée macaron pyramid gleaming on marble & brushed gold with drifting powdered sugar.
2. **Feel/juice**: 4.7/5 — spring-squash drop physics, interactive stacking (`Space`), powdered sugar snow burst, smooth turntable orbit, and Parisian celesta WebAudio.
3. **Clarity**: 4.8/5 — crisp serif HUD, intuitive flavor-collection pills, zero overlap on desktop and `390×844` mobile.
4. **Performance/robustness**: 5/5 — `59.2 fps` at `1280×720`, `9.7 KB` gzip, `10.1 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 5/5 — glossy eggshell meringue clearcoat, lacy ruffled *pied* collars, scalloped piped buttercream filling, gold-rimmed marble stand.
- **Average**: **4.9 / 5.0** — **SHIPPED**.

## What to Try Next
- Add a customizable ribbon bow & patisserie box mode (`B`) that packs macarons into a pastel gift box.


## AAA Studio Upgrade (2027-01-01)
- **Engine Upgrade**: Migrated to **Native `WebGPURenderer` + `THREE.RenderPipeline` + `GTAONode` (half-res hardware contact ambient occlusion between every macaron!) + `BloomNode` + `THREE.AgXToneMapping`** (`webgpu: true` verified live, 0 errors).
- **UI Archetype**: Replaced bottom dock with **5-Flavor Sculptural SVG Radial Macaron Wheel (pick exact flavor + tap center `+ DROP`) + Hairline Top-Right Atelier Bar + Bottom-Left Patisserie Commission Card**.
- **Gameplay & Craft**: Added live 5-flavor selection, **Silk Presentation Ribbon & Bow Toggle (`B`)**, 1-draw-call instanced powdered sugar crystals (`S`), `localStorage` *Ladurée* Star Seals, Photo Mode (`P`), PNG Export, and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`10.3 KB` gz, `55.3 fps` native WebGPU, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (Polish Pass 1 added clean 10px breathing gap between mobile commission card and radial wheel).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
