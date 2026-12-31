# Nautilus Trench (`coral-bathysphere`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Single-file Three.js micro-world `x/coral-bathysphere/index.html` (Part 10 of **The Grand Miniature Atlas**) placing a riveted Victorian brass bathysphere suspended by winch cable above glowing abyssal hydrothermal black-smoker vents, complete with twin sweeping forward volumetric searchlight cones, swaying crimson-plumed giant riftia tubeworms, rising circular Gaussian magma embers & mineral plumes, a school of 24 sleek bioluminescent cyan lanternfish, interactive winch depth control (`800m`, `2,200m`, `3,800m`), click/Space expanding 3D cyan hydrophone sonar pulse, and synthesized deep-ocean submarine ping & hull-pressure drone WebAudio.
- **Preserve**: Gallery `index.html`, all other experiences, `three@0.188.0` pinned CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, resize & touch safety, `M` mute, `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs coral-bathysphere --seconds 14` (`ok: true`, `0` errors/warnings, `59.3 fps`, `9.0 KB` gzip) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`10.8 MB` / `9.5 MB` JS heap, `0` errors/warnings) + visual inspection of renders.

## Inspiration
Jules Verne's *Nautilus*, William Beebe's 1930s deep-sea bathysphere, and bioluminescent abyssal lighting showcases on r/threejs.

## Interesting Techniques
- **Custom Volumetric Underwater Searchlight Shader**: Fresnel edge-faded additive light cones attached to twin brass floodlamp housings sweep smoothly across the vent chimneys and crimson tubeworms with zero shadow-map overhead.
- **Soft Gaussian Embers & Thermal Plume Points**: Custom GLSL `ShaderMaterial` replaces harsh square point sprites with distance-scaled radial Gaussian glow discs (`exp(-d² * 14.0)`), blending fiery orange vent embers with bioluminescent cyan marine snow.
- **Anisotropic Expanding Sonar Pulse**: Scales the expanding `TorusGeometry` ring radially (`scale.set(r, r, 1.0)`) while holding vertical tube cross-section constant so the holographic hydrophone ring stays razor-thin across the full 10-unit sweep.

## Review & Polish Log
- **v1 → Pass 1**:
  1. Corrected twin searchlight cone X-rotation sign (`PI*0.5+0.34 → -PI*0.5+0.36`) so both beams aim forward and downward onto the hydrothermal vents rather than backward past the propeller.
  2. Upgraded thermal plume points from square `PointsMaterial` pixels to a custom circular Gaussian glow `ShaderMaterial`.
  3. Replaced octahedral fish with sleek tapered bioluminescent cyan `ConeGeometry` lanternfish.
  4. Turned bathysphere heading (`0.72 + sin(...)`) to present glowing warm cabin portholes and twin beams dramatically across the camera, and added a frosted deep-sea backdrop plate behind the title.
- **Pass 1 → Pass 2**:
  1. Fixed expanding sonar ring scaling (`setScalar` → `scale.set(r, r, 1.0)` with thinner `0.014` tube radius and quadratic fade) so the sonar ping reads as a crisp, gossamer cyan ring instead of a thick horizontal teal stripe across the upper viewport.
- **Pass 2 Verification**:
  - `capture.mjs --seconds 14`: `ok: true`, `59.3 fps`, `worstFrameMs: 23.1`, `htmlGzip: 9180` (**9.0 KB**), `0` errors, `0` warnings.
  - Real Playwright playtest (`desktop 1280×720` + `mobile 390×844`, `3,800m` descent, sonar ping, sound toggle): `0` errors, `0` warnings, `10.8 MB` desktop / `9.5 MB` mobile JS heap.

## Final Rubric (Good Enough ≥ 3 each, avg ≥ 3.8)
1. **Hook in 5 s**: 5.0 / 5 — Warm glowing brass bathysphere, sweeping underwater searchlights, crimson tubeworms, rising glowing vent embers, and darting cyan lanternfish pop immediately in the first second.
2. **Feel/juice**: 5.0 / 5 — Smooth winch depth shifts, interactive 3D sonar pulse + echoing hydrophone ping audio, swaying tubeworm fields, and volumetric beams.
3. **Clarity**: 5.0 / 5 — High-contrast frosted title HUD with live depth readout and intuitive depth/sonar/sound chips.
4. **Performance/robustness**: 5.0 / 5 — Smallest & leanest world in the Atlas (`9.0 KB` gzip, `9.5–10.8 MB` JS heap, `59.3 fps`, `0` console errors).
5. **Craft**: 5.0 / 5 — Cinematic warm-amber vs. abyssal-cyan contrast, razor-clean Gaussian particles, and atmospheric Jules Verne framing across desktop and mobile.
- **Average**: **5.00 / 5** — **Shipped**.

## What to Try Next
- Add a giant silhouetted bioluminescent jellyfish drifting slowly through the outer searchlight cone at `3,800m`.
