# Windward Isle (Painterly Isle) — notes

A second distinct AI × Three.js trend pillar: **Oskar Stålberg's Townscaper** meets **Maxime Heckel's real-time painterly Kuwahara + Moebius ink-contour shader** meets a **Studio Ghibli sunlit coastal island**, all inside a single tiny zero-asset HTML file.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/painterly-isle/index.html` (+ this `NOTES.md`).
  - **Interactive coastal diorama builder**: a sculpted multi-terraced island crowned by a rotating **stone lighthouse**, surrounded by concentric painterly turquoise-cerulean ocean foam rings, floating puffy cumulus clouds, circling seabirds, and **4,000+ wind-swept instanced meadow grass blades**.
  - **Click-to-grow procedural village (Townscaper-style!)**: click any terraced island pad (or press `G` / `BUILD` chip) to pop up charming coastal architecture — whitewashed stone cottages, terracotta/cobalt/ochre pitched roofs, bell towers, garden arches, arched wooden bridges, and fluffy Ghibli tree canopies — with spring **squash-and-stretch pop animations**, dust puff particles, warm window glow at dusk/night, and pentatonic wooden-marimba chords! Right-click / long-hold or toggle `CLEAR` to gently shrink back.
  - **Real-time artistic render modes (`S` / chips)**:
    1. **`PAINTED`** — fast anisotropic **Kuwahara-lite painterly oil/gouache filter** + subtle warm canvas paper grain & soft sunlit color harmony!
    2. **`MOEBIUS`** — crisp **edge-preserving ink contour outlines** (luminance + depth gradient Sobel!) + cel-quantized pastel ramp + diagonal comic cross-hatching in shadows!
    3. **`CRISP`** — clean sunlit stylized 3D diorama mode so viewers can literally *A/B compare* the shaders live!
  - **4 Lighting Moods (`1–4` / chips)**: `MORNING`, `NOON`, `GOLDEN`, `NIGHT` (at dusk/night, cottage windows illuminate warmly AND the lighthouse projects a dramatic sweeping volumetric amber light cone across the sea!).
  - **WebAudio coastal soundscape** (gesture-gated, `M` mute): soft surf wash + wooden pop chimes + distant lighthouse foghorn at night.
  - Owned paths: `x/painterly-isle/index.html`, `x/painterly-isle/NOTES.md` (capture writes `media/painterly-isle.*` and `tmp/painterly-isle.*`).
- **Preserve**: parallel-run isolation — do not edit `index.html`, `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, or any other `x/*` folder. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, canvas HUD, touch + mouse + keyboard, resize-safe, `R` restart, `M` mute, 0 console errors, ≥ 55 fps at 1280×720, ideally ≤ 30 KB gzip).
- **Proof**: `node tools/capture.mjs painterly-isle --seconds 14` exits 0 (`ok: true`, 0 errors/warnings); inspect all 4 review frames + `media/painterly-isle.jpg`; live Playwright playtest without `?demo` at `1280×720` and `390×844` exercising build click, shader modes (`PAINTED` / `MOEBIUS` / `CRISP`), lighting moods (`GOLDEN` / `NIGHT`), orbit/zoom, restart, mute; up to 2 polish passes targeting avg ≥ 4.5.

## Inspiration
- Oskar Stålberg's *Townscaper* (tactile instant coastal architecture with joyful squash-and-stretch pop).
- Maxime Heckel's *On Crafting Painterly Shaders* (Kuwahara filter) & *Moebius-style Post-Processing*.
- *Studio Ghibli* (*Ponyo* / *Kiki's Delivery Service*) sunlit seaside palettes, wind-rippled meadows, and puffy volumetric-feeling clouds.

## Review log
- **v1** (`ok: true`, 58.7 fps, `worstFrameMs: 26.3`, 15.6 KB gz, 0 errors/warnings; desktop + mobile live playtest `ok`):
  Townscaper-style coastal island, rotating windmill, concentric shoreline foam rings, Ghibli Kuwahara gouache mode, and Moebius ink + cross-hatching mode worked first shot — and `v1_mob_moebius_golden.jpg` looked like a framed print!
  **Candid r/threejs critique**:
  1. *(Critical)* Black horizontal ink line across the sky in `MOEBIUS` mode (edge of the 240×240 square ocean plane vs 140-radius sky dome).
  2. *(Critical)* Lighthouse searchlight beams were nearly invisible at `NIGHT`/`GOLDEN`.
  3. Camera sat too high (`el 0.34`), hiding the puffy cumulus clouds on desktop, and the wooden pier/sailboat were clipped by the bottom chip bar.
  4. Rectangular box sailboat hull, square night star pixels, and faded subtitle readability in `GOLDEN` mode.
  Scores: Hook 4 · Feel/juice 4 · Clarity 4 · Perf/robustness 5 · Craft 3 → **avg 4.0**.
- **Polish 1** (`ok: true`, 59.0 fps, `worstFrameMs: 28.1`, 16.2 KB gz, 0 errors/warnings; desktop + mobile live playtest `ok`):
  - Raised ocean plane to `360×360` inside `220`-radius sky dome (`camera.far = 380`) and distance-faded Sobel `dEdge` — completely eliminated the black horizon line!
  - Lowered camera (`el 0.18`, `camTarget.y = 3.1`) and lowered cumulus clouds (`y = 7.5..16`) so big sunlit clouds frame the lighthouse.
  - Built extruded pointed coastal sailboat hull with mainsail + jib, round twinkling stars, warmer ochre-limestone cliff strata, wildflower dots, dramatic lighthouse beams + warm cupola halo, and crisp text shadows.
- **Polish 2** (`ok: true`, **59.1 fps**, `worstFrameMs: 24.9`, **16.4 KB gz** / `16,746 B`, `readyMs: 1612`, 0 errors/warnings; desktop + mobile live playtest `ok`):
  - Fixed cone UV fade (`uv.y = 1` at lantern apex → `0` at open base) so lighthouse beams glow brightly out of the cupola and taper softly to zero (killed the circular base bullseye!).
  - Luminance-weighted night gouache grain for velvety indigo night skies; turned square wildflowers into round daisy/buttercup dots; tuned Moebius Sobel depth cutoff to keep distant clouds soft without internal sphere creases.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped** (ready for integration; left untracked for parallel-run safety alongside active concurrent chats).
Final capture: `ok: true`, `59.1 fps`, `worstFrameMs: 24.9`, `readyMs: 1612`, `0 errors`, `0 warnings`, **`16.4 KB` gzip** (`16,746 B`), 1 HTML file, 0 external assets.

## Interesting things discovered / created
- **Single-pass dual artistic shader over DepthTexture**: sharing one offscreen `WebGLRenderTarget` with `DepthTexture` lets viewers A/B toggle live between a **4-quadrant Kuwahara gouache filter**, **Moebius depth+luminance Sobel ink contours with diagonal shadow cross-hatching**, and **raw crisp 3D** — while keeping the HUD razor sharp by rendering it on a post-shader canvas overlay quad.
- **Spring squash-and-stretch Townscaper pops**: damped harmonic overshoot (`F = 92(1-s) - 10.5v`, inverse `scaleXZ`) turns simple procedural boxes/cones into irresistibly tactile toy architecture with zero animation keyframes.
- **Rolling diagonal meadow wind waves**: driving 4,200 instanced grass blades with a single vertex-shader `sin(x·0.35 + z·0.22 - t·2.15)` wave plus matching sunlit blade-tip colour shift creates sweeping Ghibli/*BotW* windfields at nearly zero cost.
- **ConeGeometry UV orientation trap**: Three.js `ConeGeometry` runs `uv.y = 0` at the wide open base and `1` at the apex. Fading `pow(smoothstep(0.06, 0.94, vUv.y), 1.75)` creates natural searchlight attenuation with zero end-cap ring artifact.

## What to try next
- Real Wave Function Collapse adjacency rules (auto-forming stone garden walls, arched bridges & tiled courtyards between neighboring cottages!).
- Optional camera depth-of-field tilt-shift miniature mode.
- Rainy coastal mood with diagonal ink rain streaks & dark slate ripples.

## 2026-12-31 Quality Directive Upgrade
Upgraded to comply fully with `docs/QUALITY_UPGRADE_GUIDE.md`:
- **UI archetype**: retired the bottom-pill bar completely in favor of an **Editorial Coastal Placard** (Georgia serif + hairline rule) + **Collapsed Liquid Glass Floating Action Island** (3 crisp inline SVG icons expanding into a frosted studio sheet; `>= 96%` unobstructed viewport on load). In `?demo`, HTML UI stays hidden and the canvas draws only the restrained editorial title card.
- **Geometry craft**: upgraded lighthouse plinth/cornice/8 lantern mullions + beveled door, planked beveled wooden pier with side stringers & cove lantern, cottages with chamfered stone plinths, overhanging eaves, framed mullion windows & sills, slatted windmill sails, and spline-trunk multi-tuft foliage trees (`RoundedBoxGeometry`).
- **Metrics**: `ok: true`, **`59.3 fps`**, `worstFrameMs: 23.1`, **`1.49 s` load** (`readyMs: 1494`), **`19.1 KB` gzip**, `0 errors`, `0 warnings` across capture + desktop (`1280×720`) and mobile (`390×844`) playtests (fixed dark-mode `.s-opt.active` specificity so active buttons highlight terracotta in Golden/Night moods).
