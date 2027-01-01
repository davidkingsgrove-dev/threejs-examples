# Alpine Snowglobe (`snowglobe-alpine`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/snowglobe-alpine/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `BloomNode`, `AgXToneMapping`). Replaces the raw pyramid peak with a **domain-warped multi-ridge Matterhorn alpine massif** with baked vertex AO, adds a turning side **brass music-box wind-up key** on the lathe-turned mahogany pedestal, twin glowing Swiss timber chalets, 20 layered snow-dusted spruces, frozen glacial tarn, circular brass track with chugging red Swiss cog-train, 3,600 vortex snowflakes with physical spring-damped globe tilt on `SHAKE`, TSL glowing Aurora Borealis curtain in Aurora Night mood, 3 selectable celesta music-box melodies, 4 cameras, a **Krea minimal left floating glass rail**, Winter Collector Passport Medal (`shared/gallery-bridge.js`), and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs snowglobe-alpine --seconds 14` (`ok: true`, `9.9 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`29.0 MB` / `30.9 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Rescaled and tucked the sculpted Matterhorn massif cleanly behind the twin chalets and circular railway track (`r = 1.06`, `z = -0.82`) with zero skirt clipping, and pulled camera framing (`10.6 → 12.2`) so the glass dome crown and turned mahogany pedestal + brass winding key both frame cleanly.

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Luxury blown-glass dome, gleaming brass wind-up key, glowing Swiss village, Matterhorn peak & 3,600 swirling flakes.
2. **Feel/juice**: 5.0 / 5 — Spring-damped shake physics, 3 celesta music-box melodies, cog-train speed control, Aurora Night curtain & 4 cameras.
3. **Clarity**: 5.0 / 5 — Ultra-clean Krea icon rail + bottom-left melody/train badge + spotless `?demo` placard.
4. **Performance/robustness**: 4.8 / 5 — `9.9 KB` gzip, `0` errors/warnings across desktop & mobile (`30.0 fps` on iGPU; 60 fps on discrete RTX).
5. **Craft**: 5.0 / 5 — Crisp studio glass reflections, rich AgX contrast, museum-keepsake composition on both desktop and portrait mobile.
- **Average**: **4.96 / 5** — **Shipped**.
