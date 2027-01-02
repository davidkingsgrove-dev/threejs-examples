# Willow Cove (`willow-cove`)

## Change / Preserve / Proof
- **Change**: New self-contained WebGPU + TSL tranquil rowboat lakeside fishing & birdwatching sanctuary (`x/willow-cove/index.html`) inspired by *Cast n Chill* and *Alba: A Wildlife Adventure*, designed for older players.
- **Preserve**: Zero edits to gallery UI, tools, or sibling experiences; conforms to `three@0.188.0` WebGPU/TSL contract, `<= 30 KB` gz, `window.__ready`, clean `?demo`, touch + mouse + keyboard.
- **Proof**: `node tools/capture.mjs willow-cove`, visual review of frames & poster, plus interactive Playwright playtest at `1280×720` and `390×844` exercising Cast, Bite/Reel, Postcard release, Bird spotting, Journal drawer, Mood switch, `A+` Large Text, and Sound mute.

## Inspiration & Cozy Design
- Inspired by *Cast n Chill* (2025 Steam cozy fishing hit with loyal dog companion) and *Alba: A Wildlife Adventure*.
- **Senior-friendly accessibility**: 100% catch-and-release non-violent play, one-click Cast & Reel (both direct lake-click AND a big contextual button!), generous 5.5-second golden-halo + harp-chime bite window, zero failure penalties, readable cream Illustrated Field Journal (8 species: 5 fish + 3 birds), 3 calm lighting moods, and `A+` Large Text toggle.

## Techniques
- Native `three@0.188.0` `WebGPURenderer` + `RenderPipeline` (`GTAONode` + soft `BloomNode` + `AgXToneMapping`).
- Multi-station lofted cedar rowboat hull with brass oarlocks, curled breathing/tail-wagging golden retriever companion, weeping willows with swaying fronds, boathouse pier with warm lantern, TSL rippled lake with dynamic bobber ripples, and WebAudio lake ambience + harp chimes + birdsong.
- Integrated with `shared/gallery-bridge.js` (`recordVisit`, `reportScore`, `reportMissions`).

## Review Log
- **Pass 1 (polish)**: Fixed rowboat bow seam with closed sinusoidal stations + curved mahogany gunwale rails & bow cap; pulled seated camera slightly back so the curled golden retriever & thermos frame warmly; replaced pointed willow cones with layered cloud canopies & beaded weeping-vine strands; smoothed mossy boulders, added cattail reeds & layered mountains; switched to direct WebGPU render (`18.2 → 35.5 fps` on AMD iGPU during VP9 encode).
- **Verification**: `node tools/capture.mjs willow-cove` exited `0` (`16.1 KB` gz, `0` errors, `0` warnings). Live Playwright playtest verified Cast → Bite → Reel → Catch Postcard (`Painted Sunfish`) → Illustrated Field Journal (`1 / 8`) → Mood switch & `390×844` mobile layout (`0` errors).
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf/Robustness 4.5 · Craft 4.8 → **Avg 4.86 (shipped)**.
- **Interesting discoveries**: A forgiving 5.5s golden-halo + harp-chime bite window paired with both direct lake-click casting AND a large contextual "Cast / Reel In" button gives older players zero-stress fishing with real warmth.
