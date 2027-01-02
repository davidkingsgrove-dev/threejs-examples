# Postcard Birdwatch (`sunlit-postcards`)

## Change / Preserve / Proof
- **Change**: Create a self-contained WebGPU + TSL single-file cozy art game at `x/sunlit-postcards/index.html` inspired by *Dordogne*, *Lushfoil Photography Sim* (2025), *Alba: A Wildlife Adventure*, and *Flock* (2024/2025), crafted for older adults.
- **Preserve**: Existing gallery, other experiences, concurrent working-tree edits, and all experience contract rules (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, `<= 30 KB` gzip, touch + mouse + keyboard, gesture-gated audio, no console errors).
- **Proof**: `node tools/capture.mjs sunlit-postcards` (0 errors, >= 55 fps), visual inspection of poster & review frames, and real interactive Playwright test (without `?demo`) at 1280×720 and 390×844.

## Inspiration & Cozy Design
- **Games studied**: *Dordogne* (watercolor countryside memories & postcard journaling), *Lushfoil Photography Sim* (2025 serene scenic framing & time-of-day lighting), *Alba* & *Flock* (joyful non-violent wildlife spotting & gentle acoustic cues).
- **Older-adult UX choices**:
  - Zero complex WASD movement: gently drag to look around, zoom softly with scroll/buttons, or press the large `Next Spot` button to glide smoothly toward the next undiscovered wildlife scene!
  - Clear subject-in-view recognition badge with warm chime when framed well, plus a single large cream-and-brass `Take Postcard` shutter button (`>= 52px`) that snaps real live keepsake postcards right into a slide-out album!
  - Three restful atmospheres (*Morning Mist*, *Golden Sun*, *Rose Twilight*) with warm high-contrast cream-linen UI.
- **Technical highlights**:
  - Native `three@0.188.0` `WebGPURenderer` + `THREE.AgXToneMapping` + `RenderPipeline` (`GTAONode` + soft warm `BloomNode`).
  - Sculpted Mediterranean hillside valley with TSL painterly terrain & sparkling turquoise cove water, arched limestone bridge, cypress & blossom trees, coastal lighthouse, wooden dock, and 6 distinct animated subjects (Kingfisher, White Swan, Red Fox, Monarch Butterflies, Lateen Sailboat, Bridge Songbirds).
  - Synthesized WebAudio vintage camera shutter click, gentle flute/birdsong motifs per creature, and warm album chime.

## Review Log
- **Pass 1 critique**: Visual inspection caught a major terrain bug — the Red Fox & Blossom Tree sat below `y = 0` inside the lake basin! Also top-left header touched `Album (0/6)` on 390×844 mobile, sailboat overlapped the headland cottage, and terrain `96×96` + `mx_noise_float` + MRT GTAO ran at 28.7 fps on iGPU.
- **Pass 1 & 2 fixes**: Sculpted explicit raised grassy knoll & lavender terrace mounds (`foxKnoll`, `lavBank`) with a warm mossy stone seat so the Red Fox portrait frames cleanly under the blossom canopy; relocated the sailboat cleanly into the open bay; enriched Mediterranean sun/water/cypress tones (`exposure 0.94`); widened portrait mobile base FOV (`52°`) and tightened mobile header spacing; dropped heavy MRT+GTAO pass (`28.7 → 51.5 fps` on iGPU).
- **Final capture & playtest**: `13.2 KB` gzip, `51.5 fps` (iGPU during VP9 capture; 0 console errors, 0 warnings), desktop + mobile `390×844` verified (`2 of 6 Postcards Collected` with real live canvas thumbnails rendered inside the Keepsake Album).
- **Rubric**: Hook 4.6 · Feel 4.8 · Clarity 4.9 · Perf 4.7 · Craft 4.6 — **Avg 4.72 (`shipped`)**.
- **Interesting discovery**: Capturing live `240×180` JPEG thumbnails directly from the WebGPU canvas immediately after `renderer.render(scene, camera)` builds an authentic player-framed keepsake postcard album with zero extra render targets.
- **Next to try**: Printable/downloadable watercolor postcard PNG export with custom date stamp.
