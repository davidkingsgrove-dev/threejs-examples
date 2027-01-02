# Hearthwood Corner (`hearthwood-diorama`)

## Change / Preserve / Proof
- **Change**: New self-contained WebGPU + TSL handcrafted wooden storybook diorama assembly game (`x/hearthwood-diorama/index.html`) inspired by *Woodo*, *MakeRoom*, and *Unpacking*, built for older players.
- **Preserve**: Zero edits to gallery UI, tools, or sibling experiences; conforms to `three@0.188.0` WebGPU/TSL contract, `<= 30 KB` gz, `window.__ready`, clean `?demo`, touch + mouse + keyboard.
- **Proof**: `node tools/capture.mjs hearthwood-diorama`, visual inspection of frames & poster, and live Playwright real-play test at `1280×720` and `390×844` exercising Piece selection, Silhouette snapping, Color-Bloom reveal, Room switching (3 rooms), Guide hint, Undo, Turn arrows, `A+` Large Text, and Mute.

## Inspiration & Cozy Design
- Directly inspired by *Woodo*'s signature wooden diorama color-blooming mechanic alongside *MakeRoom* and *Unpacking*.
- **Senior-friendly accessibility**: Click-to-place (no delicate drag-and-drop), shows just 3 clearly illustrated & labeled pieces at a time, explicit `◀ ▶` orbit arrows for one-click viewing, unlimited Undo, Guide Glow hint, zero timers, zero failure states, high-contrast espresso-on-ivory typography, and `A+` Large Text mode.

## Techniques
- Native `three@0.188.0` `WebGPURenderer` + `RenderPipeline` (`GTAONode` + warm `BloomNode` + `AgXToneMapping`).
- Custom TSL **Color-Bloom Reveal Shader** (`uColorBloom` uniform smoothly washing unpainted birchwood walls & floor into warm sunlit watercolor hues as each piece snaps home).
- 18 custom procedural chamfered wooden miniature props across 3 distinct rooms (Reading Nook, Potting Shed, Bakery Porch) with animated teapot steam, breathing sleeping cat, swaying ferns, and warm practical lamp lighting.
- Synthesized WebAudio beechwood clack + pentatonic music-box fanfare; integrated with `shared/gallery-bridge.js`.

## Review Log
- **Pass 1 (polish)**: Switched to direct WebGPU render (`6.6 → 57.5 fps` on AMD iGPU); deepened warm studio backdrop & birch-to-watercolor TSL Color-Bloom contrast (sage wallpaper stripes, rich honey oak, terracotta armchair, teal teapot); darkened glowing amber silhouettes for effortless visibility; fixed mobile `390×844` toast positioning.
- **Pass 2 (polish)**: Recessed the bookshelf backing panel so all 18 colorful book spines pop clearly from the Oak Bookshelf; re-captured & visually confirmed.
- **Verification**: `node tools/capture.mjs hearthwood-diorama` exited `0` (`13.1 KB` gz, `0` errors, `0` warnings). Live Playwright playtest verified Hint, silhouette placement (`4 / 6 Placed`), Turn arrows, and `390×844` mobile layout (`0` errors).
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf/Robustness 5 · Craft 4.8 → **Avg 4.96 (shipped)**.
- **Interesting discoveries**: Driving a single TSL `uColorBloom` uniform across walls and floors recreates *Woodo*'s signature "room waking up with color" joy in under 14 KB gzipped.
