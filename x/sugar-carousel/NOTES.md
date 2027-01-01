# Sucre Tiré — Croquembouche & Spun-Caramel Sculpture (`sugar-carousel`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/sugar-carousel/index.html`, `x/sugar-carousel/NOTES.md`, `media/sugar-carousel.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs sugar-carousel --seconds 12`, visual inspection of `media/sugar-carousel.jpg`, `tmp/review/sugar-carousel_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 9 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. A towering French wedding *Croquembouche* pyramid of 42 golden choux pastry puffs crowned with hard-crack amber caramel glass domes and veiled in gossamer glistening spun-sugar (*sucre tiré*) filaments! Press **`Spin Sugar`** (`Space`) or drag around the tower to continuously wind new translucent helical caramel ribbons & glittering spun-sugar webs around the pyramid across 4 patisserie sugar glazes (`Amber Caramel`, `Ruby Isomalt`, `Champagne Gold`, `Violet Sugar`).

## Interesting Techniques
- **42-Puff Caramel-Dipped Choux Tower + Translucent Amber Hard-Crack Glaze**: Combines organic baked choux pastry puffs with glistening curved caramel glaze caps and a dramatic crowning blown-sugar ribbon bow.
- **Interactive Helical Spun-Sugar (*Sucre Tiré*) Filament Loom**: Generates smooth curved `TubeGeometry` gossamer caramel threads that dynamically grow and wind live around the conical croquembouche silhouette with warm backlit translucent glass-sugar highlights.
- **Crystalline Harp & Sugar-Crackle WebAudio**: Delicate sparkling arpeggios synced to spun-sugar winding passes.

## Review Log
- **v1** (`58.9 fps`, `8.0 KB` gzip, 0 errors): Dramatic 42-puff caramel-glazed croquembouche wrapped in luminous spun-sugar helical filaments and crowned with a pulled-sugar infinity bow, all in just `8.0 KB` gzip! Visual inspection flagged only mobile `#sugarBar` wrapping behind the bottom hint pill on `390×844` portrait screens.
- **Polish Pass 1** (`58.7 fps`, `8.0 KB` gzip, `9.7 MB` JS heap, `21.6 ms` worst frame, 22 geos, 0 errors): Compacted the mobile sugar-glaze dock into a clean 2-row pill and raised the mobile hint clearance to `h - 148`, achieving zero overlap across desktop and mobile. Verified `media/sugar-carousel.jpg` and desktop/mobile live playtest screenshots — glowing patisserie centerpiece.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 5/5 — glowing spun-caramel & ruby-isomalt gossamer filaments wrapping live around a towering 42-puff French wedding croquembouche.
2. **Feel/juice**: 4.8/5 — progressive live spun-veil winding (`Space` or drag), bloom highlights, 4 sugar glazes, unwind/rewind (`C`), and crystalline harp WebAudio.
3. **Clarity**: 4.9/5 — live `% SPUN VEIL` counter, crisp serif HUD, zero overlap on desktop and `390×844` mobile.
4. **Performance/robustness**: 5/5 — `58.7 fps` at `1280×720`, ultra-lean `8.0 KB` gzip, `9.7 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 4.9/5 — glossy caramel-dipped choux pastry domes, pulled-sugar ribbon bow crown, glowing translucent spun filaments, gold-rimmed black platter.
- **Average**: **4.9 / 5.0** — **SHIPPED**.

## What to Try Next
- Add an optional sparkler firework topper (`F`) for wedding-banquet presentation mode.


## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Preserved 100% of live molten caramel fork weaving, copper pot reheat (`H`), `128–168°C` gossamer/bold arc physics & 56-cell pyramid coverage scoring; retired the bottom dock for a **Pâtissier Brass Hard-Crack Thermometer Hardware Module** (live SVG analog `128–168°C` needle dial + filament readout + hairline top-right switches).
- **Gameplay & Craft**: Added **Wedding Banquet Sparkler Topper (`F`)** firing golden sparks from the croquembouche crown ribbon, `THREE.AgXToneMapping`, half-res bloom, Photo Mode (`P`), PNG Export, and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`17.0 KB` gz, `55.1 fps` on iGPU, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (zero layout overlap).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
