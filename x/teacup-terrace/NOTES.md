# Teacup Terrace (`teacup-terrace`)

## Change / Preserve / Proof
- **Change**: New self-contained WebGPU + TSL sunlit garden café seating-harmony logic puzzle (`x/teacup-terrace/index.html`) inspired by *Is This Seat Taken?* and *Tiny Bookshop*, tailored for older adults.
- **Preserve**: Zero edits to gallery UI, tools, or sibling experiences; conforms to `three@0.188.0` WebGPU/TSL contract, `<= 30 KB` gz, `window.__ready`, clean `?demo`, touch + mouse + keyboard.
- **Proof**: `node tools/capture.mjs teacup-terrace`, visual frame & poster review, plus live Playwright real-play test at `1280×720` and `390×844` exercising Guest card selection, Click-to-Seat, Swapping, Hint glow, Undo, Completing a gathering, `A+` Large Text, and Sound mute.

## Inspiration & Cozy Design
- Inspired by 2025 breakout cozy logic hit *Is This Seat Taken?* combined with *Tiny Bookshop* and *A Little to the Left*.
- **Senior-friendly accessibility**: Clear visual terrace zones (Front = Sunny, Back Pergola = Shade, Left = Acoustic Music Corner, Right = Rose Planter & Quiet Birdbath Fountain), one-click seating & gentle auto-swapping, large readable cream Guest Cards with both icon + plain-English wish + live `✓` / `💭` status, unlimited Undo, plain-English Hint, zero timers, and `A+` Large Text toggle.

## Techniques
- Native `three@0.188.0` `WebGPURenderer` + `RenderPipeline` (`GTAONode` + soft `BloomNode` + `AgXToneMapping`).
- Chamfered limestone garden terrace, wisteria-draped timber pergola, lathe-turned birdbath fountain with trickling droplets, acoustic guitar music corner, porcelain tea-set bistro tables, and 6 distinct lathe-turned wooden peg-doll village guests with hats, books, and barnaby's puppy.
- Synthesized WebAudio seating chimes & porcelain teacup clink fanfare; integrated with `shared/gallery-bridge.js`.

## Review Log
- **Pass 1 (polish)**: Switched to direct WebGPU render (`26.8 → 48.3 fps` on AMD iGPU); replaced flat pergola discs & spikes with billowing multi-puff vine clusters + 4-bead grape-like lavender wisteria racemes; deepened olive lawn, honey sandstone patio, rear garden hedge, rose planter & teal teapots; angled front-row chairs 3/4 inward so guests' faces & hats are visible; fixed mobile `390×844` toast position.
- **Verification**: `node tools/capture.mjs teacup-terrace` exited `0` (`13.2 KB` gz, `0` errors, `0` warnings). Live Playwright playtest verified Hint, seating all 4 Morning Tea guests (`4 / 4 Happy`), Gathering Complete celebration modal, and `390×844` mobile layout (`0` errors).
- **Rubric**: Hook 5 · Feel 4.8 · Clarity 5 · Perf/Robustness 4.8 · Craft 4.9 → **Avg 4.90 (shipped)**.
- **Interesting discoveries**: Mapping every seating rule to a physical 3D landmark (Front Sun / Back Wisteria Pergola Shade / Left Acoustic Guitar / Right Rose Planter & Birdbath Fountain) eliminates cognitive friction for older adults while preserving *Is This Seat Taken?*'s logic satisfaction.
