# Barista Rosette — Live Fluid Latte Art Studio (`latte-rosetta`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/latte-rosetta/index.html`, `x/latte-rosetta/NOTES.md`, `media/latte-rosetta.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs latte-rosetta --seconds 12`, visual inspection of `media/latte-rosetta.jpg`, `tmp/review/latte-rosetta_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 2 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. Pour glossy steamed microfoam from a tilted 3D brushed-steel milk pitcher into golden tiger-striped espresso crema inside a ceramic café tulip cup. Drag directly on the cup surface to pour silky white milk plumes or switch to the Barista Etching Stylus (`E`) to pull razor-sharp Rosetta leaves, Layered Tulips, and Swans, with curling hot steam wisps and authentic café WebAudio.

## Interesting Techniques
- **512×512 Incompressible Radial-Expansion & Drag Advection FBO**: Simulates real milk-pour displacement (injecting steamed foam pushes surrounding espresso crema outward conserving area!) combined with directional laminar drag streaks so Rosetta wiggles and pull-through cuts stay razor sharp with zero murky blurring (~2 MB VRAM).
- **Choreographed Live Barista Pour Automaton (`Space` / Pattern Buttons)**: Physically animates the 3D steel milk pitcher wiggling side-to-side while retreating and slicing straight through the cup to pour real-time Rosetta, Triple Tulip, and Swan latte art right before your eyes.
- **4 Specialty Café Crema Shaders**: Tiger-striped Espresso Crema, Ceremonial Matcha Latte, Dark Velvet Mocha, and Spiced Rose Chai with specular foam micro-bubble shading and rising translucent steam plumes.

## Review Log
- **v1** (`59.0 fps`, `11.5 KB` gzip, 0 errors): Smooth ceramic tulip cup, walnut café table, tilting steel milk pitcher, and curling steam wisps, but repeated automated milk pours fused into an overly uniform white oval and the desktop hint pill touched the top edge of the double-row drink/art controls.
- **Polish Pass 1** (`59.2 fps`, `11.8 KB` gzip, `8.2 MB` heap, 0 errors): Added analytical Rosetta / Triple Tulip / Swan crema pattern seeds + raised the desktop hint pill to `h - 126`. Visual inspection caught two craft flaws: (1) the Rosetta seed leaves angled downward like straight geometric chevrons instead of curving gracefully upward, and (2) per-frame `cremaRim` carving during live Matcha Triple Tulip pour produced concentric green rings.
- **Polish Pass 2** (`59.3 fps`, `12.2 KB` gzip, `9.4 MB` JS heap, 16 geos, 0 errors): Re-engineered Rosetta and Swan seeds with organic domain-warped U-sweeping fronds cradling a plump central heart crown, removed the ringing `cremaRim` term from `advectMat`, and upgraded automated Triple Tulip pouring with discrete flow/lift pauses and pull-through cuts. Verified desktop/mobile playtest & capture frames — rich, creamy, zero-overlap, razor-sharp 59.3 fps.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 4.2/5 — glossy curved espresso Rosetta, tilting steel milk pitcher pouring into emerald Matcha, and Rose Chai Swan.
2. **Feel/juice**: 4.5/5 — 512² live fluid advection FBO, interactive drag pour + etching stylus (`E`), animated 3D steel pitcher, steam wisps, and café WebAudio.
3. **Clarity**: 4.5/5 — clear controls hint and non-overlapping drink/pattern pills across desktop and `390×844` mobile.
4. **Performance/robustness**: 5/5 — `59.3 fps` at `1280×720`, `12.2 KB` gzip, `9.4 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 4.2/5 — ceramic cup & saucer, brass espresso spoon, tiger-striped crema specular relief, and organic curved microfoam fronds.
- **Average**: **4.5 / 5.0** — **SHIPPED**.

## What to Try Next
- Add a latte-art symmetry scorer that grades freehand pours and unlocks a golden stencil dusting.
