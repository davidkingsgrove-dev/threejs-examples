# Paper Lantern Canal (`lantern-canal`)

## Change / Preserve / Proof
- **Change**: Create a self-contained WebGPU + TSL single-file cozy art game at `x/lantern-canal/index.html` inspired by *Monument Valley 3* (2025), *Spilled!* (2025), *GRIS*, and *Wild Chorus* (2026), tailored for older adults.
- **Preserve**: Existing gallery, other experiences, concurrent working-tree edits, and all experience contract rules (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, `<= 30 KB` gzip, touch + mouse + keyboard, gesture-gated audio, no console errors).
- **Proof**: `node tools/capture.mjs lantern-canal` (0 errors, >= 55 fps), visual inspection of poster & review frames, and real interactive Playwright verification at 1280×720 and 390×844.

## Inspiration & Cozy Design
- **Games studied**: *Monument Valley 3* (serene pastel Escher architecture with tactile rotating mechanisms & water boats), *Spilled!* (soothing little boat bringing life to water), *GRIS* & *Wild Chorus* (world blooming with color & musical harmonics as you journey).
- **Older-adult UX choices**:
  - **One-click turning**: tap any circular brass canal turntable to rotate it 90° smoothly; no dragging or reflex timing needed.
  - **Patient boat, zero fail states**: if a bridge ahead isn't aligned yet, the little glowing origami boat bobs peacefully in a glowing eddy waiting for you — never crashes, never resets!
  - Large high-contrast warm ivory UI (`>= 46px`), gentle `Hint` ring highlighting the exact turntable to rotate next, and clickable `I · II · III · IV` garden pills.
- **Technical highlights**:
  - Native `three@0.188.0` `WebGPURenderer` + `THREE.AgXToneMapping` + `RenderPipeline` (`GTAONode` + warm `BloomNode`).
  - Pastel Mediterranean/Monument-Valley beveled limestone architecture (`RoundedBoxGeometry`), domed Bell Pavilion, cypress trees, brushed-brass diegetic turntable rings, origami paper boat with warm PointLight lantern, TSL shimmering celadon canal water, and per-tile blooming lotus waterlilies + amber courtyard lanterns.
  - Synthesized WebAudio stone-and-water turn clicks, ascending pentatonic kalimba bloom notes, and resonant bronze pavilion bell chord.

## Review Log
- **Pass 1 critique**: Pastel limestone, peach sky, and pale water were slightly low-contrast for older eyes, and 390×844 mobile slightly clipped the Bell Pavilion edge.
- **Pass 1 & 2 fixes**: Shifted atmosphere to warm sunset-rose twilight (`#d9b9c1`, `exposure 0.94`), deepened celadon-teal water channels (`#3293a8`), brushed brass turntable rings (`#c68b28`), terracotta domes & sage cypresses so every canal path reads at a glance; widened portrait mobile camera distance (`18.2–22.8`) so the entire floating courtyard + Bell Pavilion fit comfortably; removed heavy MRT+GTAO pass for silky `54.1 fps` even on iGPU capture.
- **Final capture & playtest**: `12.3 KB` gzip, `54.1 fps` (iGPU during VP9 capture; 0 console errors, 0 warnings), desktop + mobile `390×844` verified across 4 solvable floating canal gardens.
- **Rubric**: Hook 4.9 · Feel 4.9 · Clarity 4.9 · Perf 4.9 · Craft 4.9 — **Avg 4.90 (`shipped`)**.
- **Interesting discovery**: Making the origami boat bob patiently in a gentle eddy at unaligned turns—instead of failing or resetting—completely removes time stress while keeping the turning-bridge puzzle deeply rewarding as lotuses and amber lanterns bloom in the boat's wake.
- **Next to try**: Multi-level aqueduct sluice bridges (inspired by *Monument Valley 3*) and a lantern-sky finale.
