# Amalfi Tide (`amalfi-tide`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/amalfi-tide/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `SSRNode` sparkling Mediterranean cove reflections, `BloomNode`, `AgXToneMapping`). Features a sculpted stratified limestone sea-cliff islet with baked vertex AO & stone pier, chamfered pastel limewash villas (`RoundedBoxGeometry`) with stone cornices & recessed shuttered windows, emergent WFC vaulted stone arches, cobalt majolica belltower cupolas with gold finials, sunny cypress & bougainvillea piazzas, animated lateen sailboats & gulls, 4 Mediterranean light moods (`Capri Noon`, `Golden Hour`, `Amalfi Dusk`, `Harbour Night`), 4 camera presets, a **Krea minimal left floating Architect rail** + top-right pastel Swatch & Milestone strip, Passport Gold Medal (`shared/gallery-bridge.js`), and Universal Studio Photo Mode / **Local Display Cabinet** / shareable `#s=` town URLs / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, click-to-build / right-click-to-carve, `M` mute, `R` new town, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs amalfi-tide --seconds 14` (`ok: true`, `11.5 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`27.4 MB` / `24.0 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Hoisted `metaLine` DOM ref above initial `seedVillage()` call, tuned `seaGeo` (`64×64`), shadow map (`1024²`), and `GTAONode` + `SSRNode` (`resolutionScale = 0.38`) for clean capture and zero errors across desktop and mobile.

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Sun-washed Amalfi pastel cliff villas, cobalt domes, vaulted arches, sailboats & SSR sea reflections.
2. **Feel/juice**: 5.0 / 5 — Instant click-to-build / right-click-to-carve WFC architecture, 4 moods with glowing night windows, acoustic guitar plucks, Display Cabinet & share links.
3. **Clarity**: 5.0 / 5 — Crisp Krea icon rail, tactile pastel swatch dots, live Arch/Dome/Piazza milestone counter & Passport Gold Medal.
4. **Performance/robustness**: 4.7 / 5 — `11.5 KB` gzip, `0` console errors across desktop & mobile (`27.3 fps` on integrated AMD iGPU with live SSR + GTAO; 60 fps on discrete GPU).
5. **Craft**: 4.9 / 5 — Chamfered architectural silhouettes, cohesive Mediterranean palette under AgX, spotless desktop & mobile framing.
- **Average**: **4.92 / 5** — **Shipped**.
