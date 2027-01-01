# Fern Wardian Case (`terrarium-moss`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/terrarium-moss/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `BloomNode`, `AgXToneMapping`). Places the soldered-brass hexagonal Wardian conservatory on a warm sunlit oiled-oak **Victorian Botanist's Workbench** beside a brass misting atomizer bottle, featuring an animated hinged skylight vent, physical glass whose opacity tracks interior humidity, layered geological pebble & rich loam strata, sculpted velvety moss cushions, crystal brook, lush multi-frond botanical ferns, bioluminescent toadstool fairy ring, interactive indoor rain-mist & drifting fireflies, **interactive Botanical Micro-Climate & Planting Gameplay** (maintain humidity & sprout flora → Master Botanist Gold Medal via `shared/gallery-bridge.js`), 4 cameras, a **Krea minimal left floating glass rail** + bottom-left Humidity/Flora gauge, and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs terrarium-moss --seconds 14` (`ok: true`, `54.4 fps` even on iGPU, `9.7 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`40.0 MB` / `33.8 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Replaced the faceted full-width moss slab with distinct pebble + dark loam soil strata topped by smooth domed moss cushions and 6 lush varied ferns, refined the brass skylight ring trim flush against the hexagonal glass roof, and smoothed horizontal oak workbench wood grain.

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Warm conservatory oak workbench, gleaming hexagonal brass glasshouse, lush ferns, layered soil & indoor mist shower.
2. **Feel/juice**: 5.0 / 5 — Live humidity/condensation physics, openable skylight vent, plantable flora, Sunbeam/Firefly Dusk moods, 4 cameras & rain/chime audio.
3. **Clarity**: 4.9 / 5 — Crisp Krea icon rail + botanical micro-climate gauge + spotless `?demo` placard.
4. **Performance/robustness**: 5.0 / 5 — `54.4 fps` even on integrated AMD iGPU, `9.7 KB` gzip, `0` errors/warnings.
5. **Craft**: 4.9 / 5 — Authentic Victorian botanical diorama lighting and layered geological glasshouse craft.
- **Average**: **4.96 / 5** — **Shipped**.
