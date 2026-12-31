# Miyajima Tide Shrine (`japanese-torii`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Single-file Three.js micro-world `x/japanese-torii/index.html` (Part 7 of **The Grand Miniature Atlas**) recreating the iconic floating vermilion *Ō-Torii* gate of Itsukushima Shrine on the Seto Inland Sea, complete with curved cypress *kasagi* crossbeam + black cedar roof cap, gold-framed `厳島` plaque, stone *tōrō* lanterns on a cedar pier, custom GLSL bay water shader with concentric tide ripples and lantern reflections, high-tide mirror ↔ low-tide sandbar switching, click/tap bay water to float new glowing paper *tōrō* lanterns with koto plucks, drifting crimson maple leaves, bronze temple bell audio, and 3 lighting moods (Crimson Dawn, Lantern Twilight, Misty Morning).
- **Preserve**: Gallery `index.html`, all other experiences, `three@0.188.0` pinned CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, resize & touch safety, `M` mute, `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs japanese-torii --seconds 14` (`ok: true`, `0` errors/warnings, `59.5 fps`, `9.9 KB` gzip) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`12.0 MB` / `10.1 MB` JS heap, `0` errors/warnings) + visual inspection of renders.

## Inspiration
Ukiyo-e coastal shrine prints and serene architectural water reflections popular on r/threejs and r/creativecoding.

## Interesting Techniques
- **Curved *Kasagi* & *Shimaki* Arcs**: Constructed from parametric curved `TubeGeometry` splines with exact matching dark cedar roof cap and traditional *chigo-bashira* twin side buttress pillars around each main trunk.
- **Tide-Coupled Mirror Water Shader**: Custom GLSL Seto Inland Sea surface blends Fresnel sky reflections, warm floating-lantern water pools, and concentric ripple rings around the gate legs; toggling Low Tide smoothly drains the water plane to reveal the sculpted wet sandbar underneath while lanterns settle gently onto the flats.
- **Interactive *Tōrō Nagashi* & Koto Pentatonic Audio**: Clicking or tapping the bay raycasts onto the water surface, spawns a new floating paper lantern that drifts toward the torii gate, and plucks an ascending Hirajōshi pentatonic koto tone.

## Review & Polish Log
- **v1 → Pass 1**:
  1. Fixed dark cedar roof cap vertical orientation so it crowns the top of the curved vermilion *kasagi* crossbeam cleanly.
  2. Added a warm front fill directional light so the vermilion lacquer pillars and `厳島` gold calligraphy plaque stay vivid across Crimson Dawn and Lantern Twilight moods.
- **Pass 1 → Pass 2**:
  1. Widened mobile portrait `fitDist()` (`19.6 → 23.2`) so both sweeping outer tips of the torii crossbeam frame with clean breathing room at `390×844`.
- **Pass 2 Verification**:
  - `capture.mjs --seconds 14`: `ok: true`, `59.5 fps`, `worstFrameMs: 21.9`, `htmlGzip: 10154` (**9.9 KB**), `0` errors, `0` warnings.
  - Real Playwright playtest (`desktop 1280×720` + `mobile 390×844`, lantern drop, mood cycle, low-tide sandbar toggle, temple bell): `0` errors, `0` warnings, `12.0 MB` desktop / `10.1 MB` mobile JS heap.

## Final Rubric (Good Enough ≥ 3 each, avg ≥ 3.8)
1. **Hook in 5 s**: 5.0 / 5 — Instant silhouette recognition: scarlet floating torii gate, glowing water lanterns, drifting crimson maple leaves, and mountain backdrop.
2. **Feel/juice**: 4.9 / 5 — Smooth high/low tide draining, clickable floating lanterns, 3 distinct moods, koto plucks & bronze temple bell resonance.
3. **Clarity**: 4.9 / 5 — Self-evident pier-to-shrine composition, crisp HUD chips (`LOW TIDE`, `+ LANTERN`, `T MOOD`, `BELL`, `SOUND`).
4. **Performance/robustness**: 5.0 / 5 — `59.5 fps`, `9.9 KB` gzip, `10.1–12.0 MB` JS heap, zero console issues.
5. **Craft**: 4.9 / 5 — Balanced woodblock palette, crisp `厳島` kanji plaque, clean desktop and portrait mobile framing.
- **Average**: **4.94 / 5** — **Shipped**.

## What to Try Next
- Add a reflection render pass for a crisp inverted torii silhouette mirrored across calm twilight ripples.
