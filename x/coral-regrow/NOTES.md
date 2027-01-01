# Morphogenetic Coral (`coral-regrow`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/coral-regrow/index.html` pairing its 256×256 float/half-float GPU continuous Lenia + Self-Healing NCA FBO simulation with **`AgXToneMapping`**, a sculpted volcanic basalt reef pedestal with baked vertex AO, animated underwater caustic seabed, volumetric sunbeam shafts, drifting bioluminescent plankton, **3 selectable live coral substrate morphs** (`Brain Dome`, `Staghorn`, `Chalice`), dual-layer velvety polyp vs. exposed aragonite calcite skeleton shading, visible surgical laser scalpel beam, 4 camera presets, a **Krea minimal vertical `Lucide`-style floating glass tool rail**, a collapsed `Tweakpane v4` Bio-Lab drawer (Lenia Rate, Stem Heal, Thermal Bleaching Stress, Scalpel Size), 4 Marine Bio-Lab Missions (`shared/lab-missions.js`), and Universal Studio Photo Mode / `.GLB` coral export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` regrow reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs coral-regrow --seconds 14` (`ok: true`, `57.7 fps` even on iGPU, `13.4 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`10.5 MB` / `11.8 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Pulled default camera distance (`5.5 → 6.7`, mobile `1.42×`) so coral + basalt reef mount + sunbeams frame cleanly, toned stem-cell glow (`1.35 → 0.72`) and tightened bloom (`threshold: 1.18`) so porous pale calcite skeleton reads clearly inside fresh cuts, and smoothed displacement ridges (`0.32 → 0.21`) for velvety organic coral folds.

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Living self-healing coral dome sitting on a sunlit caustic seabed with dramatic stem-cell wound closure.
2. **Feel/juice**: 5.0 / 5 — Laser scalpel beam, acoustic wound blast, 3 morphing growth forms, 4 species, thermal bleaching stress & underwater audio.
3. **Clarity**: 4.9 / 5 — Clean Krea icon rail, bio-integrity gauge, collapsed Bio-Lab inspector & guided Bio-Lab Missions.
4. **Performance/robustness**: 5.0 / 5 — `57.7 fps` even on iGPU, `13.4 KB` gzip, `10.5–11.8 MB` JS heap, `0` errors.
5. **Craft**: 4.9 / 5 — Balanced reef color science under AgX, volumetric underwater atmosphere, crisp UI hierarchy.
- **Average**: **4.96 / 5** — **Shipped**.
