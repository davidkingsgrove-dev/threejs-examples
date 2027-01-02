# Sunroom Botanica (`sunroom-botanica`)

## Change / Preserve / Proof
- **Change**: New self-contained WebGPU + TSL sunlit Victorian conservatory botanical deduction & herbal tea game (`x/sunroom-botanica/index.html`) inspired by *Botany Manor*, *Strange Horticulture*, and *Wanderstop*, tailored for older players.
- **Preserve**: Zero edits to gallery UI, tools, or sibling experiences; conforms to `three@0.188.0` WebGPU/TSL contract, `<= 30 KB` gz, `window.__ready`, clean `?demo`, touch + mouse + keyboard.
- **Proof**: `node tools/capture.mjs sunroom-botanica`, visual review of frames & poster, plus live Playwright playtest at `1280×720` and `390×844` exercising Soil/Light/Water cycles (both UI buttons & 3D bench objects), Bloom Bell deduction & gentle hint feedback, Blooming all heirloom flowers, Herbarium Album drawer, `A+` Large Text, and Sound mute.

## Inspiration & Cozy Design
- Inspired by *Botany Manor*, *Strange Horticulture*, and *Wanderstop*'s serene tea-and-flora rhythm.
- **Senior-friendly accessibility**: Short large-print 2-line clues with bold key phrases, dual interaction (click either the clear labeled buttons OR the physical 3D Soil Bag, Sun Blind, and Brass Watering Can on the bench), gentle plain-English gardening feedback if something is off (plants never wilt or die!), Pressed-Flower Album drawer, zero timers, and `A+` Large Text toggle.

## Techniques
- Native `three@0.188.0` `WebGPURenderer` + `RenderPipeline` (`GTAONode` + soft `BloomNode` + `AgXToneMapping`).
- Lathe-turned glazed terracotta planter, oak potting bench with procedural TSL wood grain, leaded-glass conservatory mullions with animated linen sun-blind & volumetric golden light shafts, animated brass watering can pour arc with droplets, 6 distinct multi-petal sculpted 3D flowers, and steaming porcelain teacup.
- Synthesized WebAudio conservatory chimes & bloom chord; integrated with `shared/gallery-bridge.js`.

## Review Log
- **Pass 1 (polish)**: Switched to direct WebGPU render (`7.6 → 51.1 fps` on AMD iGPU, resolving MediaRecorder starvation); tilted sculpted flower blossom heads toward the player (`rotation.x = 0.62`) with double-layered petals & golden pollen domes; enriched dark-emerald Victorian mullions, hammered brass watering can, terracotta pot, layered garden silhouettes & windowsill mini-pots; tuned portrait `390×844` camera lookAt so the blooming flower sits cleanly above the Almanac card.
- **Verification**: `node tools/capture.mjs sunroom-botanica` exited `0` (`12.3 KB` gz, `0` errors, `0` warnings). Live Playwright playtest verified gentle wrong-setting whisper, blooming Honey Chamomile, Pressed-Flower Album (`1 / 6`), and crisp `390×844` mobile layout (`0` errors).
- **Rubric**: Hook 5 · Feel 4.8 · Clarity 5 · Perf/Robustness 4.8 · Craft 4.9 → **Avg 4.90 (shipped)**.
- **Interesting discoveries**: Offering dual interaction — big labeled Soil/Sunlight/Watering buttons synced 1-to-1 with clickable 3D bench props — combines tactile diegetic delight with effortless accessibility.
