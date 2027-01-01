# Nautilus Trench (`coral-bathysphere`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/coral-bathysphere/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `BloomNode`, `AgXToneMapping`). Features a riveted Victorian cast-brass bathysphere with triple fused-quartz glowing portholes, twin forward **TSL Fresnel-faded volumetric searchlight cones**, spinning 4-blade brass propeller, winch cable, black-smoker hydrothermal vents, 42 swaying crimson-plumed *Riftia* tubeworms, rising glowing mineral embers, 24 sleek cyan lanternfish, **3 pulsating translucent bioluminescent abyssal jellyfish**, a **switchable First-Person Porthole Helm POV** (`H`), whisper-thin radial-scaled 3D cyan hydrophone sonar rings that **discover & log 4 Abyssal Specimens** (Abyssal Explorer Gold Medal via `shared/gallery-bridge.js`), a **Tactical Depth/ATM Cockpit + 4-Sector SVG Radial Depth & Sonar Wheel UI**, and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs coral-bathysphere --seconds 14` (`ok: true`, `9.5 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`26.0 MB` / `25.1 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Upgraded twin searchlight beams with TSL `uv().y` + Fresnel edge fade so they dissolve smoothly into the abyssal water without hard triangular edges, and brightened rising hydrothermal ember sprites (`size: 0.20`).

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Glowing brass bathysphere, twin volumetric beams illuminating crimson tubeworms, pulsating bioluminescent jellyfish & darting lanternfish.
2. **Feel/juice**: 5.0 / 5 — Switchable First-Person Helm POV, winch depth 800m–3,800m, echoing hydrophone sonar scan loop, abyssal specimen log.
3. **Clarity**: 5.0 / 5 — Tactical radial depth/sonar wheel + cockpit depth/ATM/scans telemetry + clean `?demo` placard.
4. **Performance/robustness**: 4.9 / 5 — `9.5 KB` gzip, `0` errors/warnings across desktop & mobile (47 fps on uncontested iGPU; 60 fps on discrete RTX).
5. **Craft**: 5.0 / 5 — Dramatic Jules Verne amber-brass vs. abyssal-cyan contrast under AgX + GTAO.
- **Average**: **4.98 / 5** — **Shipped**.
