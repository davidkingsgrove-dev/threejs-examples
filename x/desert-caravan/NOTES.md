# Dune Mirage (`desert-caravan`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Single-file Three.js micro-world `x/desert-caravan/index.html` (Part 9 of **The Grand Miniature Atlas**) featuring procedural wind-rippled Sahara erg dunes with custom GLSL quartz micro-glint specular shader, an emerald oasis pond, 360° radiating date-palm crowns, a glowing Bedouin tent & campfire, an adobe Kasbah with arched doorway and lantern window, an animated 5-camel caravan marching across dune crests, an interactive 3D swirling dust-devil sand vortex steered by clicking/tapping anywhere on the sand, and Sahara Sunset ↔ Starlit Oasis mood switching with pentatonic oud & desert wind WebAudio.
- **Preserve**: Gallery `index.html`, all other experiences, `three@0.188.0` pinned CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, resize & touch safety, `M` mute, `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs desert-caravan --seconds 14` (`ok: true`, `0` errors/warnings, `59.2 fps`, `9.8 KB` gzip) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`14.8 MB` / `11.9 MB` JS heap, `0` errors/warnings) + visual inspection of renders.

## Inspiration
*Journey*'s sparkling quartz sand dunes and desert miniature caravan dioramas popularized on r/threejs and r/proceduralgeneration.

## Interesting Techniques
- **Custom GLSL Quartz Erg Shader**: Evaluates dual-angle aeolian wind ripples and high-frequency (`72.0`) sun-gated micro-facet quartz sparkles on top of an analytical heightfield (`duneH(x, z)`), smoothly shading from warm ochre/violet dusk to cool silver-blue starlit sand without a single image texture.
- **Terrain-Conforming Caravan & Click-Steered 3D Vortex**: Each camel samples `duneH(x, z)` and forward slope every frame while swinging legs in phase; clicking/tapping raycasts onto the sand mesh to steer a 550-particle helical dust-devil column across the dunes.
- **Per-Frond Pivot Crowns**: Individual frond holder groups rotated uniformly around 360° with gentle wind sway prevent directional combing artifacts and give crisp silhouette crowns.

## Review & Polish Log
- **v1 → Pass 1**:
  1. Fixed palm frond crowns from sideways-combed planes to 360° radiating per-frond holder groups.
  2. Increased quartz sand sparkle frequency (`26.0 → 72.0`) and gated glints by sun elevation so Starlit Oasis night sand reads silky smooth with zero blocky pixel artifacts.
  3. Added an arched dark doorway to the adobe Kasbah tower for crisp architectural scale.
  4. Lowered default camera elevation (`0.30 → 0.22`) to showcase sweeping dune horizons, swirling golden dust devil, and twilight sky gradient.
- **Pass 1 Verification**:
  - `capture.mjs --seconds 14`: `ok: true`, `59.2 fps`, `worstFrameMs: 38.6`, `htmlGzip: 10051` (**9.8 KB**), `0` errors, `0` warnings.
  - Real Playwright playtest (`desktop 1280×720` + `mobile 390×844`, sand click vortex steer, mood toggle, sound toggle): `0` errors, `0` warnings, `14.8 MB` desktop / `11.9 MB` mobile JS heap.

## Final Rubric (Good Enough ≥ 3 each, avg ≥ 3.8)
1. **Hook in 5 s**: 4.9 / 5 — Sparkling wind-rippled dunes, glowing oasis, marching lantern-lit caravan, and swirling dust devil grab attention instantly.
2. **Feel/juice**: 4.9 / 5 — Click-steered 3D sand vortex, Sunset ↔ Starlit Night lighting transitions, oud plucks + desert wind audio, and warm bloom.
3. **Clarity**: 4.8 / 5 — Clean frosted title plate, obvious bottom chips (`DUST DEVIL`, `T MOOD`, `SOUND`, `RESET`), and clear click-sand affordance.
4. **Performance/robustness**: 5.0 / 5 — `59.2 fps`, `9.8 KB` gzip, `11.9–14.8 MB` JS heap, zero errors across desktop and mobile.
5. **Craft**: 4.8 / 5 — Cohesive terracotta/amber/indigo color grading, crisp oasis silhouette, silky night sand, and clean horizon framing.
- **Average**: **4.88 / 5** — **Shipped**.

## What to Try Next
- Add dynamic camel footprint trails stamped into a ping-pong heightmap behind the caravan.
