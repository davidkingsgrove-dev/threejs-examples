# Meadow Atlas (`meadow-atlas`)

## Change / Preserve / Proof
- **Change**: Create a self-contained WebGPU + TSL single-file cozy art game at `x/meadow-atlas/index.html` inspired by *Dorfromantik*, *Preserve* (2025), and *Terra Nil*, crafted for older adults.
- **Preserve**: Existing gallery, other experiences, concurrent working-tree edits, and experience contract rules (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, `<= 30 KB` gzip, touch + mouse + keyboard, gesture-gated audio, no console errors).
- **Proof**: `node tools/capture.mjs meadow-atlas` (0 errors, >= 55 fps), visual inspection of poster & review frames, and real interactive Playwright verification at 1280×720 and 390×844.

## Inspiration & Cozy Design
- **Games studied**: *Dorfromantik* (calm hexagonal landscape tile matching), *Preserve* (2025 symbiotic biome harmony points & blooming nature clusters), *Terra Nil* (joyful living ecological flourishing).
- **Older-adult UX choices**:
  - Endless tile basket — zero Game Over, zero running out of tiles, zero timers.
  - Single-click tile placement on generous glowing frontier hexes, plus large `Turn`, `Swap`, and `Undo` buttons (`>= 48px`) in warm cream-and-sage high contrast.
  - Gentle visual Botanical Postcard Stamps (3 clear goals at a time) that award a golden wax seal and refresh serenely.
- **Technical highlights**:
  - Native `three@0.188.0` `WebGPURenderer` + `THREE.AgXToneMapping` + `RenderPipeline` (`GTAONode` AO + soft `BloomNode`).
  - Beveled hexagonal terrain tiles (`ExtrudeGeometry` with smooth chamfers), 6 handcrafted tile biomes (*Cottage*, *Winding Brook*, *Pine Grove*, *Lavender Field*, *Stone Windmill*, *Apple Orchard*), animated turning sails, drifting smoke, hovering butterflies, circling swallows, and TSL shimmering brook water.
  - Procedural WebAudio harp-and-kalimba harmony arpeggios scaled by adjacency matches.

## Review Log
- **Pass 1 critique**: First capture had a light milky haze (`exposure 1.05` + `HemisphereLight 0.92`), a `scene.add(...).position` light placement typo (fixed before first capture), mobile `.hint`/`.dock` overlap on 390×844, blocky circling swallows, and 29.3 fps on iGPU with `mx_noise_float` + MRT GTAO.
- **Pass 1 & 2 fixes**: Enriched meadow emerald, terracotta roofs, cobalt-turquoise brooks, lavender rows & sunlit cerulean mist (`exposure 0.94`, `HemisphereLight 0.50`), replaced `mx_noise_float` with fast TSL turf wave math, sculpted clean swept-wing swallows, removed heavy MRT+GTAO overhead (`29.3 → 46.0 fps` on iGPU), and gave mobile `.hint` clear separation above `.dock`.
- **Final capture & playtest**: `13.3 KB` gzip, `46.0 fps` (iGPU during VP9 capture; 0 console errors, 0 warnings), desktop + mobile `390×844` verified (`✦ 2 Harmony` & undo/turn/swap live).
- **Rubric**: Hook 4.6 · Feel 4.7 · Clarity 4.9 · Perf 4.5 · Craft 4.7 — **Avg 4.68 (`shipped`)**.
- **Interesting discovery**: Combining *Preserve*-style symbiotic adjacency flower blooms + endless zero-Game-Over tile swapping preserves the meditative joy of *Dorfromantik* without tile-depletion anxiety for older players.
- **Next to try**: Optional coastal lighthouse edge tiles and animated grazing sheep on meadow borders.
