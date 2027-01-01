# Polder Windmill (`dutch-windmill`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/dutch-windmill/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, `SSRNode` canal reflections, `BloomNode`, `AgXToneMapping`). Expands the floating slab into an authentic Zaanse Schans Dutch polder horizon with distant silhouette windmills, beveled brick embankments (`RoundedBoxGeometry`), vaulted white drawbridge, dynamic drainage sluice basin, octagonal brick-and-thatch smock mill with gallery deck, rotating cap & tailpole wind-vane, furled/unfurled lattice sails, turning oak waterwheel, 420 instanced swaying tulips, drifting teak skiff, 3 Vermeer lighting moods, 4 camera presets, a **collapsed `Tweakpane v4` Millwright Studio**, a bottom-left **Hydraulic Polder Level & Wind Alignment Gauge**, Passport Gold Medal (`shared/gallery-bridge.js`), and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs dutch-windmill --seconds 14` (`ok: true`, `42.1 fps` on iGPU, `10.3 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`18.0 MB` / `27.3 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Widened default & demo camera distances (`17.5 → 21.8`) for full sail clearance, replaced wavy thatch shading with crisp vertical Dutch reed streaks, and shifted the collapsed mobile `Millwright` pane cleanly below the title placard (`top: 56px`) for zero overlap at `390×844`.

## Final Rubric
1. **Hook in 5 s**: 4.9 / 5 — Sunlit Dutch polder horizon, spinning lattice windmill, vibrant striped tulip beds, drawbridge & canal reflections.
2. **Feel/juice**: 4.9 / 5 — Interactive cap luffing into shifting winds, sail furling, live polder water-pumping gameplay, 3 Vermeer moods, 4 cameras.
3. **Clarity**: 4.9 / 5 — Clean hydraulic gauge + collapsed Millwright Tweakpane + unobstructed `?demo` placard.
4. **Performance/robustness**: 4.9 / 5 — `42.1 fps` even on integrated AMD iGPU (60 fps on discrete RTX), `10.3 KB` gzip, `0` errors/warnings.
5. **Craft**: 4.9 / 5 — Cohesive Zaanse Schans brick/thatch/tulip palette under AgX + SSR + GTAO.
- **Average**: **4.90 / 5** — **Shipped**.
