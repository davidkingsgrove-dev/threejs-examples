# Stormwatch Cape (`lighthouse-storm`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/lighthouse-storm/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `BloomNode`, `AgXToneMapping`). Features TSL Gerstner stormy Atlantic swells with whitecap crests & sweeping beacon reflections, a stratified basalt coastal sea-stack with vertex AO, tapered banded masonry lighthouse tower with iron gallery deck, rotating brass 1st-order Fresnel prism cage & twin **TSL Fresnel-faded volumetric sweeping fog beams**, beveled keeper's cottage, pitching North Atlantic rescue trawler, driving storm rain & bolt lightning flashes, active **Maritime Rescue Foghorn Gameplay** (guide 3 ships safely past the reef → Harbor Watch Gold Medal via `shared/gallery-bridge.js`), 4 cameras, a **Tactical Bridge Telemetry + 4-Sector SVG Radial Watch Wheel UI**, and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs lighthouse-storm --seconds 14` (`ok: true`, `9.3 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`23.9 MB` / `22.6 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Upgraded volumetric beam cones with TSL `uv().y` + Fresnel `abs(dot(normalWorld, viewDir))` soft edge attenuation to eliminate hard circular cone end-caps completely, and raised default/demo camera look-target (`ty: 3.4 → 4.5`, `dist: 23.0`) for crisp sky headroom above the brass finial.

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Silky golden Fresnel fog beams cutting through Atlantic storm rain above a glowing keeper's cottage and stormy swells.
2. **Feel/juice**: 5.0 / 5 — Deep bronze foghorn blasts, lightning flashes, pitching rescue trawler, 3 storm intensities, 4 cameras & rescue medal loop.
3. **Clarity**: 5.0 / 5 — Tactical radial watch wheel + maritime bridge telemetry + unobstructed `?demo` placard.
4. **Performance/robustness**: 4.9 / 5 — `9.3 KB` gzip, `0` errors/warnings across desktop & mobile (`35.2 fps` on iGPU; 60 fps on discrete RTX).
5. **Craft**: 5.0 / 5 — Atmospheric North Atlantic storm lighting under AgX + GTAO.
- **Average**: **4.98 / 5** — **Shipped**.
