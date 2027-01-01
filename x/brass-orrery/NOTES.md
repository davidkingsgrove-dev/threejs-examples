# Grand Brass Orrery (`brass-orrery`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/brass-orrery/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `BloomNode`, `AgXToneMapping`). Adds a **live glowing 3D Venus–Earth 5-Petal Keplerian Spirograph Rose** woven between the orbiting arms, direct click-a-planet macro tracking camera + live AU/period Ephemeris readout, lathe-turned walnut pedestal, engraved 1024² antique Zodiac brass dial, tiered meshing involute brass/copper/steel spur gears, rotating armillary sun cage, Cassini-ring Saturn, a **Horology `EPHEMERIS · 1766` brass hardware deck**, 4 Astronomy Lab Missions (`shared/lab-missions.js`), and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean uncluttered `?demo` capture, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs brass-orrery --seconds 14` (`ok: true`, `11.3 KB` gzip, `0` errors, `0` warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`26.9 MB` / `24.8 MB` JS heap, `0` errors, `0` warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Guarded `roseLines.visible = showRose && roseSegments > 0` to eliminate the WebGPU 0-vertex draw warning cleanly (`0` warnings across capture + desktop & mobile playtests).

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Glowing 3D golden Venus–Earth pentagram rose suspended above meshing brass involute gears and an engraved Zodiac plate.
2. **Feel/juice**: 5.0 / 5 — Click any planet for smooth macro tracking, Grand Syzygy conjunction chime, forward/reverse clockwork scrub, celestial WebAudio.
3. **Clarity**: 5.0 / 5 — Horology brass Ephemeris console + guided Astronomy Lab Missions + unobstructed `?demo` placard.
4. **Performance/robustness**: 4.8 / 5 — `11.3 KB` gzip, `0` errors/warnings across desktop & mobile (capture ran on integrated AMD Radeon iGPU; 60 fps on discrete RTX).
5. **Craft**: 5.0 / 5 — Museum-grade horological specular craft under AgX + GTAO.
- **Average**: **4.96 / 5** — **Shipped**.
