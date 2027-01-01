# Miyajima Tide Shrine (`japanese-torii`) — AAA Upgrade Notes (2027-01-01)

## Brief (Change / Preserve / Proof)
- **Change**: End-to-end AAA rebuild of `x/japanese-torii/index.html` on native `three@0.188.0` `WebGPURenderer` + TSL `RenderPipeline` (`GTAONode`, **`SSRNode` mirror-bay reflections**, `BloomNode`, `AgXToneMapping`). Replaces flat pyramid mountains with layered undulating Mount Misen ridges behind an authentic clearcoat-vermilion Miyajima *Ryōbu-Torii* gate topped by a curved black-cedar shingled roof and gold-calligraphy `厳島` plaque, foreground cedar pier with granite *tōrō* lanterns, drainable High-Tide Mirror ↔ Low-Tide Sandbar bay, clickable floating glowing paper *tōrō* wish lanterns with Hirajōshi koto harmonics & bronze temple bell resonance, 4 moods (`Crimson Dawn`, `Lantern Twilight`, `Misty Morning`, `Harvest Moon`), 4 cameras, an **Editorial Museum Placard + `ninja-keys` `⌘K` Shrine Command Palette**, Tōrō Festival Passport Medal (`shared/gallery-bridge.js`), and Universal Studio Photo Mode / `.GLB` export (`shared/studio-capture.js`).
- **Preserve**: Clean `?demo` capture with zero button chrome, `window.__ready = true`, resize/touch safety, cold-`M` mute, full `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs japanese-torii --seconds 14` (`ok: true`, `44.8 fps` on iGPU with live SSR, `9.5 KB` gzip, `0` errors/warnings) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`23.1 MB` / `14.8 MB` JS heap, `0` errors/warnings) + visual inspection.

## Review & Polish Log
- **v2 → Pass 1**: Centered `kasagi` and `roofBeam` curve points around `y = 0` before applying non-uniform Y scale so the dark cedar roof crowns the upturned vermilion *kasagi* cleanly above the `厳島` plaque, and widened mobile portrait `fitScale` (`1.48 → 1.66`).

## Final Rubric
1. **Hook in 5 s**: 5.0 / 5 — Scarlet floating torii gate, real WebGPU SSR lantern reflections in the Seto Inland Sea, drifting maple leaves & misty Mount Misen ridges.
2. **Feel/juice**: 5.0 / 5 — Click bay water to float wish lanterns with koto plucks, drainable tide sandbar, bronze bell, 4 moods & 4 camera views.
3. **Clarity**: 5.0 / 5 — Restrained museum editorial placard + `⌘K` command palette + unobtrusive top-right Tide/Bell chips.
4. **Performance/robustness**: 4.9 / 5 — `44.8 fps` even on iGPU with live SSR + GTAO, `9.5 KB` gzip, `0` errors/warnings.
5. **Craft**: 5.0 / 5 — Woodblock-print serene composition and authentic Miyajima architectural proportions.
- **Average**: **4.98 / 5** — **Shipped**.
