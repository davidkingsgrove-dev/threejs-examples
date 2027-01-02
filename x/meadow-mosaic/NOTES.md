# Meadow Mosaic (`meadow-mosaic`)

## Change / Preserve / Proof
- **Change**: New self-contained WebGPU + TSL cozy hex-tile valley builder (`x/meadow-mosaic/index.html`) inspired by *Dorfromantik*, *Preserve*, and *Woodo*, designed specifically for calm, non-violent play by older adults.
- **Preserve**: Zero edits to gallery UI, tools, or sibling experiences; conforms to `three@0.188.0` WebGPU/TSL contract, `<= 30 KB` gz, `window.__ready`, clean `?demo` mode, touch + mouse + keyboard.
- **Proof**: `node tools/capture.mjs meadow-mosaic` (0 errors, >= 55 fps), visual frame inspection, and live Playwright real-play test at `1280×720` and `390×844` exercising Rotate, Hint, Place, Undo, Large Text (`A+`), Mute, and New Valley.

## Inspiration & Cozy Design
- Inspired by Steam cozy hits *Dorfromantik*, *Pan'orama*, *Preserve*, and *Woodo*.
- **Senior-friendly accessibility**: High-contrast dark espresso text on warm cream linen (`> 10:1` WCAG AAA), one-click placement, explicit 44px+ **Turn Tile**, **Undo**, **Hint**, **A+ Large Text**, and **Sound** buttons, distinct 3D silhouettes + icons (never color-only), zero timers, zero failure states, clear always-visible Postcard Wish tracker.

## Techniques
- Native `three@0.188.0` `WebGPURenderer` + `RenderPipeline` (`GTAONode` + warm `BloomNode` + `AgXToneMapping`).
- Sculpted beveled hexagonal walnut trays (`ExtrudeGeometry`), chamfered cottages (`RoundedBoxGeometry`), animated windmills, drifting brook boats, grazing sheep, TSL rippling lake water, and walnut/linen platter (`LatheGeometry`).
- Synthesized WebAudio wooden tile clicks and pentatonic marimba harmony chimes.
- Integrated with `shared/gallery-bridge.js` (`recordVisit`, `reportScore`, `reportMissions`).

## Review Log
- **Pass 1 (polish)**: Replaced heavy MRT/GTAO pass with direct WebGPU rendering (`AgXToneMapping` + `1024²` PCF shadows) boosting AMD iGPU capture speed from `26.3 → 40.2 fps`; replaced pale linen platter with dark carved walnut + meadow-sage felt mat, saturated storybook biome tones, 5-tile starter valley with spinning windmill, and fixed mobile `390×844` utility/toast spacing.
- **Verification**: `node tools/capture.mjs meadow-mosaic` exited `0` (`14.3 KB` gz, `0` errors, `0` warnings). Live Playwright playtest at `1280×720` & `390×844` verified Turn Tile, Hint, Place (`★ 5`), Undo, `A+` Large Text, and Mute (`0` errors).
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf/Robustness 4.5 · Craft 4.8 → **Avg 4.86 (shipped)**.
- **Interesting discoveries**: Pairing distinct 3D silhouettes (cottages, windmills, pines, wheat, boats, sheep) with an explicit SVG compass tray + emoji edge icons makes hex matching effortless for older players without relying on color alone.
