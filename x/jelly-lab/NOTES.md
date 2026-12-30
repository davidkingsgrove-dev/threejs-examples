# Jelly Lab (`jelly-lab`)

## Brief — Change / Preserve / Proof

- **Change (owned paths)**:
  - `x/jelly-lab/index.html` — self-contained single-file Three.js (`three@0.188.0` via jsDelivr import map) soft-body physics sandbox.
  - `x/jelly-lab/NOTES.md` — design brief, review critique, rubric scores, technical discoveries.
  - Capture outputs: `media/jelly-lab.mp4`, `media/jelly-lab.jpg`, `media/jelly-lab.gif` (local), `tmp/jelly-lab.capture.json`, `tmp/review/jelly-lab_*.jpg`.
- **Preserve**:
  - Strict parallel-run isolation: only files under `x/jelly-lab/` edited; no git/agentapi calls; `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` folders untouched.
  - Experience contract: single `index.html`, pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, CanvasTexture HUD rendered after post-processing, mouse + keyboard (`Space`, `R`, `M`) + touch, resize-safe, DPR ≤ 2, WebAudio unlocked only after user gesture, 0 console errors, ≥ 55 fps at 1280×720.
- **Proof**:
  - `node tools/capture.mjs jelly-lab` exited `0` (0 errors, 0 warnings, 59.2 fps, `worstFrameMs: 21.9 ms`, `htmlGzip: 31280` bytes / 30.5 KB).
  - Real interactive Playwright playtest (without `?demo`) at both `1280x720` and `390x844`: verified grab/stretch/fling, tabletop tap spawn (6 → 8 jellies), `Space` / Shake button bounce + `BOING!`, `R` reset, and `M` mute toggle (`Sound` → `Muted`).

## Inspiration & Visual Direction

- Bright pastel candy-lab tabletop inspired by r/threejs soft-body demos, Haribo/wagashi macro photography, and Japanese purin wobble shaders.
- 4 seamless single-skin procedural creatures built via SDF + Naive Surface Nets + Taubin smoothing + 2 Newton SDF projection steps (zero internal seams in translucency): **Gummy Cube**, **Star**, **Blob**, **Bear-ish Gummy**.
- Verlet/PBD soft-body cages (19–27 nodes) with structural + shear + bend + diagonal cross-corner springs, Müller 2016 polar-decomposition shape matching, axis-preserving volume conservation, low-CoM roly-poly upright bias, core-separation + node-vs-node inter-jelly collisions, and K=4 RBF skinning onto high-res meshes with exact dynamic normals.
- Custom glossy translucent shader: Beer-Lambert SDF thickness absorption, wrapped diffuse, backlit SSS, dual shaped studio softbox reflections, Fresnel rim, rest-space suspended micro-bubbles, and stress blush.
- Per-jelly dynamic coloured caustic-tinted soft shadow decals on the milk-porcelain terrazzo tabletop.
- Procedural SDF kawaii faces skinned onto the same RBF cage (`> <` chevrons & wavy mouth on squish/impact, wide `O` mouth with coral tongue on stretch/fling, periodic blink smile when idle).
- Procedural WebAudio SFX: velocity-pitched sine wobble-boing + band-passed wet squelch burst, suction grab chirp, bubble pop, and table shake thump + boing cascade.

## Review Log

### v1 → Fixes
- Initial run caught two real bugs immediately:
  1. `SDF.bear` passed 7 args instead of 10 to `sdCapsule`, generating `NaN` vertices for the bear mesh and contaminating colliding jellies with `NaN`. Fixed argument lists and verified all 4 archetypes via Node (0 NaNs).
  2. `bgMat` wrote raw sRGB values into linear HDR `EffectComposer`, blooming the whole frame milky white. Added `pow(col, vec3(2.2))`, switched `ACESFilmicToneMapping` → `NeutralToneMapping` to preserve candy pastel saturation, balanced studio lights, tightened bloom (`strength 0.07, threshold 0.99`), and replaced deprecated `PCFSoftShadowMap` with `PCFShadowMap`.
- v1 capture passed (`59.4 fps`, 0 errors, 0 warnings). Real playtest (desktop + mobile) critique:
  1. Star collapsed flat like a taco on impact (`halfZ` too thin, springs too soft).
  2. Flat `50×50` `studioFloor` blocked the peach-to-sky studio cyclorama gradient, leaving a dusty beige background.
  3. Grab/demo orb looked like a large opaque pink target over the bear's face.
  4. `Space` Shake launched jellies out of the top of the frame.
  5. Mobile `390x844` cropped outer jellies and side rails.
  6. Caustic pools faded too fast when airborne and needed brighter candy tint.
  7. Grab needed tighter node weighting (`k=3`) and softer grabbed `shapeK` for elastic stretch.
- **v1 Scores**: Hook 3.5 · Feel 4.0 · Clarity 3.5 · Perf 4.5 · Craft 3.2 (avg **3.74**).

### Polish Pass 1
- Thickened `star` SDF (`halfZ = 0.21 + 0.13*core`), added front/back foot brace nodes (`m = 2.6`), stiffer star springs (`1.45×`) and `shapeK = 0.095` — star now stands upright proudly!
- Replaced opaque `studioFloor` with a soft floating tabletop ambient drop shadow so the warm peach→strawberry-milk→baby-sky cyclorama gradient shines behind the lab.
- Brightened tabletop terrazzo texture (`#fcf6f0` → `#ead6cb`) and caustic shader (`uColor * 1.42`, richer alpha).
- Shrunk orb cursor, aimed demo grabs at the bear's ear & cube's top corner, tuned shake impulse (`0.056–0.086`) to stay joyfully in frame, raised `CEIL_Y` to `4.5`, and adapted FOV/distance cleanly for portrait `390x844`.
- Pass 1 capture (`59.4 fps`, 0 errors) looked dramatically better; spotted Melon Cube briefly folding inward on a hard slam, orb core still slightly opaque over faces, and caustics fading too quickly at height.

### Polish Pass 2 (Final)
- Added opposite-corner diagonal cross-brace springs on `cube` + anti-inversion displacement clamp (`0.26*scale` free / `0.44*scale` grabbed in physics, `0.28`/`0.42` in visual RBF sync) + gentle core-sphere separation push so cubes never collapse or invert.
- Slowed caustic height fade (`uHeight * 0.44`) so jumping jellies cast glowing coloured caustic pools across the tabletop in mid-air.
- Reduced orb core opacity (`0.56`, radius `0.052`) and removed unused `JELLY_VERT` string.
- Boosted volume-preserving squash-stretch mix (`0.42` → `0.54`) and lowered grabbed `shapeK` (`0.030`) for juicier taffy stretch.
- Final capture (`59.2 fps`, `worstFrameMs: 21.9 ms`, 0 errors, 0 warnings, `htmlGzip: 31280` B / 30.5 KB). Zero folded meshes, mobile `390x844` shows all 6 jellies cleanly, desktop shake keeps all 8 jellies in frame with shimmering coloured caustics.

### Final Rubric Scores
- **Hook in 5 s**: 4.6 / 5
- **Feel / juice**: 4.5 / 5
- **Clarity**: 4.5 / 5
- **Performance / robustness**: 4.8 / 5
- **Craft**: 4.6 / 5
- **Average**: **4.60 / 5** — **Status: `shipped`**

## Interesting Techniques Discovered / Created
1. **Single-skin SDF + Naive Surface Nets + Taubin smooth + Newton snap**: Eliminates internal intersecting-triangle artifacts that ruin translucent candy shaders, while yielding uniform triangle density perfect for dynamic soft-body vertex normal updates (~25 ms startup for all 4 archetypes).
2. **Shape-Matched RBF Skinning (`c + R*v + Σ w_ij * d_j`)**: Guarantees pristine rest silhouettes when rigid/rotating while letting localized node displacements (ears, star tips, flattened belly) deform both body and SDF face patch smoothly at ~60 fps.
3. **Anti-inversion displacement tether + diagonal cube cross-braces**: Prevents PBD/Verlet corner collapse under extreme slams while keeping jellies delightfully squishy and bouncy.
4. **Coloured caustic decal projection**: Pairs muted real `PCFShadowMap` shadows with per-jelly animated refractive caustic pools that attenuate smoothly with height, faking convincing translucent candy light transport cheaply in WebGL.
5. **NeutralToneMapping + linear-converted studio cyclorama**: Preserves juicy pastel candy hues without ACES cream-desaturation or bloom washout.

## What to Try Next
- Optional jelly flavor/shape picker chips or sugar-coating sparkle toggle.
- Minifying comments/whitespace if wanting `htmlGzip` well under 25 KB (currently 30.5 KB).
- Subtle procedural spring tether line curving from cursor orb to grabbed node.
- Multi-jelly stacking presets (e.g., gummy pyramid / rainbow tower).


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `85,405` B raw / **`26.4 KB` gz** (`27,028` B — **down −4.2 KB gz from 30.55 KB!**) · **`59.1 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Fixed washed-out cyclorama sky gradient ramp (`peach → milk → baby-blue`); brighter terrazzo tray contrast + luminous stained-glass caustic pools & contact AO; hidden idle `orbGroup` + **elastic taffy tether** while pulling; fixed caustic GLSL `pow()` NaN guard.
- **UI/UX & Mobile**: Unified HUD onto post-composer `CanvasTexture` (`hudTex.dispose()`, CSS-pixel scaling, non-overlapping `2×4` `42 CSS px` mobile dock, safe-area inset); tightened portrait camera framing; fixed `?demo` lockout; fixed multi-touch teleport via `pointerId` + `setPointerCapture` + `+0.35m` touch Y-offset; blended Z-depth drag plane; quick-tap squish poke (`> <` + squeak + sparkles); fixed mute inversion, `cancelScheduledValues`, and cancellable shake timers; coarse DPR cap `<= 1.5`.
- **Pop-Culture Homages**: **Japanese Caramel Purin** (*Pompompurin* / Ghibli pudding with dripping amber caramel glaze); **Sour Sugar-Crystal** glitter toggle (`S`); **Zero-G Candy Aquarium** (`G`); **Gummy Pyramid** (`P`).
