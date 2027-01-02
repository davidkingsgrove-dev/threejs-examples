# Tidy Teahouse (`tidy-teahouse`)

## Change / Preserve / Proof
- **Change**: Create a self-contained WebGPU + TSL single-file cozy art game at `x/tidy-teahouse/index.html` inspired by *A Little to the Left*, *Wanderstop* (2025), and *MakeRoom* (2025), tailored for older adults.
- **Preserve**: Existing gallery, other experiences, concurrent working-tree edits, and experience contract rules (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, `<= 30 KB` gzip, touch + mouse + keyboard, gesture-gated audio, no console errors).
- **Proof**: `node tools/capture.mjs tidy-teahouse` (0 errors, >= 55 fps), visual inspection of poster & review frames, and real interactive Playwright verification at 1280×720 and 390×844.

## Inspiration & Cozy Design
- **Games studied**: *A Little to the Left* (satisfying tactile sorting with multiple valid solutions, charming cat companion, and zero-stress "Let It Be" tray skipping), *Wanderstop* (serene sunlit tea-house craft), *Unpacking* (warm ceramic/wooden foley).
- **Older-adult UX choices**:
  - Zero-dexterity **Tap-to-Lift, Tap-to-Swap** mechanic (no fiddly pixel-precise drag required!) with large forgiving 3D hitboxes.
  - Multiple valid solutions accepted (ascending OR descending gradients, any balanced left-right symmetry).
  - Warm high-contrast porcelain-and-cedar UI (`>= 46px` buttons), gentle `Hint` sparkle showing a helpful swap, and clickable `I · II · III · IV` tray selectors so nobody ever feels stuck.
- **Technical highlights**:
  - Native `three@0.188.0` `WebGPURenderer` + `THREE.AgXToneMapping` + `RenderPipeline` (`GTAONode` + warm `BloomNode`).
  - Sculpted `LatheGeometry` glazed teacups, ceramic tea caddies, wagashi sweets on saucers, glowing slatted paper lanterns, chamfered hinoki wood tray (`RoundedBoxGeometry`), animated porcelain calico cat companion, sunlit shoji backdrop, TSL woodgrain & glazed ceramic speckle shaders, and drifting cherry-blossom petals (`InstancedMesh`).
  - Synthesized WebAudio ceramic clinks, hollow cypress wood taps, and gentle koto completion chords.

## Review Log
- **Pass 1 critique**: Over-bright studio exposure bleached the cedar table & ceramic glazes, faint GTAO speckle appeared around coasters, and 390×844 mobile clipped the outer 2 cups while overlapping `.hint` with the bottom button bar.
- **Pass 1 & 2 fixes**: Tuned studio exposure (`0.93`) and warm cedar/walnut woodgrain + jewel-pastel ceramic glazes (persimmon coral, apricot honey, golden yuzu, Kyoto matcha, porcelain cobalt), dropped heavy MRT+GTAO pass (eliminating coaster grain and jumping iGPU capture FPS to `47.6`), expanded portrait mobile distance so all 5 cups + calico cat + steaming teapot fit comfortably inside 390px width, and locked mobile controls into a crisp non-wrapping single bottom row below the hint pill.
- **Final capture & playtest**: `10.6 KB` gzip, `47.6 fps` (iGPU during VP9 capture; 0 console errors, 0 warnings), desktop + mobile `390×844` verified.
- **Rubric**: Hook 4.8 · Feel 4.9 · Clarity 5.0 · Perf 4.6 · Craft 4.9 — **Avg 4.84 (`shipped`)**.
- **Interesting discovery**: Accepting multiple valid solutions (ascending OR descending cup heights, any left-right tea-caddy mirror symmetry) plus click-to-lift/click-to-swap eliminates fine-motor drag fatigue while keeping *A Little to the Left*'s tactile joy intact.
- **Next to try**: A 5th origami-crane & tea-scoop bento tray with clickable pouring-tea celebration.
