# Heirloom Woodcraft (`woodo-keepsake`)

## Change / Preserve / Proof
- **Change**: Create a self-contained WebGPU + TSL single-file cozy art game at `x/woodo-keepsake/index.html` inspired by *Woodo* (2025/2026) and *Book Nook* (2026), tailored for older adults.
- **Preserve**: Existing gallery (`index.html`), other experiences, concurrent working-tree edits, and all experience contract rules (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, `<= 30 KB` gzip, touch + mouse + keyboard, gesture-gated audio, no console errors).
- **Proof**: `node tools/capture.mjs woodo-keepsake` (0 errors, >= 55 fps), visual inspection of `media/woodo-keepsake.jpg` and `tmp/review/woodo-keepsake_*.jpg`, plus real interactive Playwright test (without `?demo`) at 1280×720 and 390×844.

## Inspiration & Cozy Design
- **Games studied**: *Woodo* (unpainted 3D wooden dioramas blooming with color as pieces snap into place, unlocking miniature animated delights), *Book Nook* (Wholesome Direct 2026 miniature diorama crafting), *Unpacking* (tactile wood/ceramic foley & zero-stress assembly).
- **Older-adult UX choices**:
  - Zero timers, zero fail states, zero simultaneous multi-key inputs.
  - Dual forgiving placement: tap a piece in the wooden tray and tap its glowing golden slot (or tap a glowing slot directly to glide its piece home).
  - Warm cream-linen surfaces (`#fbf6ec`) with dark walnut ink (`#3a2b20`, >10:1 contrast), large readable typography, double-coded SVG icons + clear text labels, >= 46px hit targets, and a gentle `Hint` button.
- **Technical highlights**:
  - Native `three@0.188.0` `WebGPURenderer` + `THREE.AgXToneMapping` + `RenderPipeline` (`GTAONode` AO + warm high-threshold `BloomNode`).
  - Procedural TSL birchwood-grain + expanding radial **color-bloom restoration shader** (`MeshPhysicalNodeMaterial`) transitioning painted surfaces smoothly from carved pale bisque wood to warm storybook pastels as each piece clicks home.
  - Hand-crafted beveled geometry (`RoundedBoxGeometry`, `LatheGeometry`, `ExtrudeGeometry`) with 3 complete diorama memories (*Tea in the Garden*, *Harbor Morning*, *Hillside Bakery*) and animated keepsake reveals (steaming teapot, hopping robin, bobbing boat, puffing chimney).
  - Procedural WebAudio rosewood marimba + hollow wood-block click + harp completion chord.

## Review Log
- **Pass 1 critique**: Initial capture had washed-out cream-on-cream lighting, faint ghost slot rings, overlapping header on 390×844 mobile, and 13.4 fps on integrated AMD Radeon due to 40+ per-part `mx_noise_float` TSL materials.
- **Pass 1 & 2 fixes**: Consolidated painted pieces onto shared vertex-colored fast trigonometric TSL woodgrain + radial color-bloom materials (cutting pipelines ~5×), darkened sage-linen workbench mat (`#c5d4cb`) for figure-ground pop, balanced AgX exposure (`0.94`) & warm golden slot rings, removed heavy MRT+GTAO overhead for laptop/tablet smoothness, fixed 390×844 top-bar spacing and mobile camera distance.
- **Final capture & playtest**: `17.1 KB` gzip, `27.5 fps` (integrated AMD Radeon during 10 Mbps VP9 capture; 0 console errors, 0 warnings), interactive desktop `1280×720` + mobile `390×844` verified (`trayCount` updates `2 / 7` cleanly).
- **Rubric**: Hook 4.5 · Feel 4.8 · Clarity 5.0 · Perf 3.8 · Craft 4.6 — **Avg 4.54 (`shipped`)**.
- **Interesting discovery**: Packing per-part paint hues into non-indexed vertex colors (`attribute('color', 'vec3')`) lets an entire multi-color wooden sculpture share a single WebGPU TSL woodgrain + radial color-bloom shader with one `uReveal` uniform per piece.
- **Next to try**: Optional tactile drag-from-tray ghost preview and a 4th winter snow-cabin wooden memory.
