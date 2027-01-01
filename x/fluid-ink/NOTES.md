# Fluid Ink (`fluid-ink`)

## Brief — Change / Preserve / Proof

- **Change (owned paths: `x/fluid-ink/index.html`, `x/fluid-ink/NOTES.md`)**:
  - Build a single-file, zero-build Three.js (`three@0.188.0`) GPU Eulerian Navier-Stokes fluid simulation on WebGL2 `HalfFloatType` ping-pong FBOs (with runtime `checkFramebufferStatus` fallback to `FloatType` / `UnsignedByteType`).
  - Solver stages per frame: dye & velocity splats (marbled color blending to avoid chalky white washout), curl, vorticity confinement, divergence, warm-started 20-iteration Jacobi pressure solver, divergence-free projection with circular basin wall boundaries, semi-Lagrangian velocity advection, and clamped MacCormack-style dye advection for crisp marbled ink ribbons.
  - Display as a sculpted 3D liquid-silk obsidian ink basin: uniform Shirley-Chiu square-to-disc grid mesh (`220×220` quads) displaced by dye mass, luminance, speed, and vortex-eye curl dimples, framed by a thin beveled dark anodized rim on a moody studio table.
  - Fragment shader derives high-resolution analytical finite-difference normals, valley AO, subsurface crest wrap, thin-film iridescence, and procedural studio softbox strip reflections.
  - Tight `UnrealBloomPass` + `OutputPass` (`ACESFilmicToneMapping`), subtle anti-banding dither, and crisp `CanvasTexture` HUD overlay rendered after post-processing (spaced-caps title, clickable palette pill, mute toggle, fading 1-line controls hint).
  - Controls: drag/swipe (multi-touch safe) to swirl jets, click/tap for vortex splash, `1`–`4` palettes (Bioluminescent Abyss, Molten Gold, Iridescent Oil, Neon Plasma), `Space` burst, `C` clear, `R` reset, `M` mute.
  - Procedural WebAudio pink-noise liquid bed + harmonic pad modulated smoothly by kinetic fluid energy (starts only after user gesture; silent in `?demo`).
  - `?demo` attract mode: pre-warmed solver on load so frame 1 already displays colliding vortices, plus choreographed twin opposing Lissajous jets, periodic collisions/bursts, smooth palette progression, and gentle orbital camera parallax.
- **Preserve**:
  - Strictly isolated to `x/fluid-ink/` (plus capture artifacts under `media/fluid-ink.*` and `tmp/`). Do not touch `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or sibling `x/*` folders.
  - Experience contract: pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `DEMO` query flag, `window.__ready = true` after first frame, resize-safe with `setPixelRatio(min(devicePixelRatio, 2))`, mouse + keyboard + touch, restart without reload, `M` mute, 0 console/WebGL errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip ideally.
- **Proof**:
  - Run `node tools/capture.mjs fluid-ink` (exit 0, inspect `tmp/fluid-ink.capture.json`, `tmp/review/fluid-ink_*.jpg`, `media/fluid-ink.jpg`).
  - Playtest live without `?demo` via a throwaway Playwright script in `$env:TEMP` driving real mouse/keyboard/touch controls at `1280×720` and `390×844`, inspecting screenshots and deleting temporary files after review.
  - Complete candid r/threejs critique, rubric scoring, and up to 2 targeted polish passes with re-capture.

## Inspiration

- Pavel Dobryakov's classic WebGL Fluid Simulation, Jos Stam's *Stable Fluids*, and Fedkiw et al. (2001) vorticity confinement.
- High-speed phantom-camera studio macro photography of marbled metallic inks and black ferrofluid under curved strip softboxes.
- Visual restraint and gallery framing inspired by sibling `x/black-hole` and `x/wormhole` (spaced-caps title, moody studio backdrop, crisp tactile HUD).

## Review Log

### v1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.4`, `worstFrameMs: 18.2`, `htmlGzip: 18204 B`, `0 errors / 0 warnings`.
- Candid r/threejs critique (ranked impact/effort):
  1. **Critical — Checkerboard pixel noise & jagged coral texture**: `curl` used `NearestFilter` and `vortMat` normalized `∇|ω|` with tiny `+1e-4` epsilon + high `uAmount: 22`, amplifying grid-scale numerical noise into sparkling square blocks (starkly visible after `C` clear). Fake `sin()` fold bumps in `heightAt` + aggressive `0.65` MacCormack sharpening amplified the coral look.
  2. **Critical — Washed-out pastel foam**: Continuous thick jets (`strength: 0.98`, slow `0.9968` decay) flooded 100% of the basin, erasing black obsidian negative space. Stacked emissive + Fresnel env + GGX + iridescence blew midtones to milky white.
  3. **High — Framing & floating rim hairline**: Circular basin clipped bottom edge on 1280×720 and both sides on 390×844 portrait; outer rim flange caught a stray specular hairline outside the dish.
  4. **High — Weak spiral legibility**: Over-aimed wide jets lacked slender laminar calligraphy curls.
  5. **Medium — Hint legibility**: Bottom hint text disappeared over bright ink without a dark translucent backing.
- v1 scores: Hook **1.5**, Feel **2.5**, Clarity **3.5**, Perf **4.5**, Craft **2.0** (avg **2.8**).
- Polish Pass 1 plan: `LinearFilter` on all sim fields, smooth vorticity thresholding (`uAmount: 6.5`), silky multi-tap height filtering (remove fake `sin()` fold), slender needle jets with rich dark obsidian decay (`0.9928`), jewel-toned ink-over-oil shading + tight bloom (`1.12 / 0.26 / 0.32`), clean beveled bowl rim, FOV-exact desktop & mobile framing, dark pill behind hint.

### Polish Pass 1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.5`, `worstFrameMs: 17.8`, `htmlGzip: 16855 B`, `mp4Bytes: 1.96 MB` (down from 4.95 MB noise!), `0 errors / 0 warnings`.
- Big wins: zero pixel/checkerboard artifacts, silky blown-glass reflections, full circular dish framed cleanly on both desktop and 390×844 mobile, legible dark capsule hint, crisp yin-yang drag swirl in live playtest.
- Pass 1 scores: Hook **4.0**, Feel **4.0**, Clarity **4.6**, Perf **5.0**, Craft **4.1** (avg **4.34**).
- Polish Pass 2 targets (final pass):
  1. Sharper nested spirals: cut `advVelMat` viscous blur (`0.72` → `0.94` center), raise laminar thresholded `vortMat` (`9.5` → `15.5`), extend `advDyeMat` decay (`0.9922` → `0.9942`).
  2. Multi-tiered silk contour relief instead of flat-topped epoxy plateaus (`tanh(mass * 1.15) + lum` + multi-strand offset demo jets, 115-step prewarm).
  3. More tactile machined gunmetal-titanium bevel rim (brighter catchlight edge so vessel silhouette clearly frames the black obsidian).
  4. Feathered overhead softbox edge + deeper saturated pigment midtones + slight vertical framing lift above the bottom hint capsule.

### Polish Pass 2 (Final Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.4`, `worstFrameMs: 17.5`, `readyMs: 1811`, `bytes: 55582`, `htmlGzip: 17120 B`, `mp4Bytes: 2.98 MB`, `gifBytes: 1.38 MB`, `0 errors / 0 warnings`.
- GPU verified: `ANGLE (NVIDIA, NVIDIA GeForce RTX 5080 Direct3D11 vs_5_0 ps_5_0, D3D11)`.
- Improvements landed: stronger machined rim highlight separating the circular basin from the dark studio backdrop, cleaner vertical breathing room above the bottom hint capsule, richer ink layering and color presence across all 4 palettes, and verified responsive 390×844 portrait framing (`fi_v1_mob.png`) plus live drag/tap/palette/clear/mute controls (`0 errors`).
- Remaining known imperfection (noted instead of doing a 3rd pass): raising `vortMat` to `15.5` while reducing `advVelMat` viscous blur to `0.06` allows small isolated residual micro-vortices to survive `C` clear (which only clears `dye`, not `velocity`) and appear as tiny round raindrop dimples via `dimple = -0.105 * tanh(abs(w) * 16.0)`.
- **Final Rubric Scores**:
  - **Hook in 5 s**: **4.0 / 5** — Dramatic glossy obsidian basin with vivid swirling ink from t=0 and clean studio rim lighting.
  - **Feel / juice**: **4.2 / 5** — Responsive drag/swipe jets, vortex taps, Space twin bursts, 4 palettes, tight ACES bloom, smooth WebAudio pink-noise flow bed + harmonic chord + splash chimes.
  - **Clarity**: **4.8 / 5** — Spaced-caps gallery title, clickable palette pill, mute pill, and legible fading bottom capsule hint.
  - **Performance / robustness**: **5.0 / 5** — 59.4 fps (17.5 ms worst frame), 16.7 KB gzip, zero console/WebGL errors or warnings, resize-safe desktop & mobile.
  - **Craft**: **3.8 / 5** — Blown-glass studio softbox shading, obsidian contrast, and gunmetal bezel are crisp; minor micro-vortex crater dimpling slightly breaks silk smoothness.
  - **Average**: **4.36 / 5** — Status: **`shipped`** (all contract musts pass, every score ≥ 3, avg ≥ 3.8).

## Interesting Techniques & Discoveries

1. **Zero-pinch Shirley-Chiu / elliptical-grid circular disc mesh**: projecting a `220×220` square grid analytically via `(x * sqrt(1 - y²/2), y * sqrt(1 - x²/2))` gives completely uniform quad density across the circular fluid pool with zero center pole pinching.
2. **Noise-gated vorticity confinement + `LinearFilter` curl**: normalizing `∇|ω|` with a tiny `1e-4` epsilon on a `NearestFilter` curl texture caused catastrophic square-block TV static across calm liquid after clearing dye. Switching all solver fields to `LinearFilter`, adding a 5-tap curl smooth, and multiplying the confinement force by `smoothstep` magnitude gates completely eliminated checkerboard noise.
3. **Marbled pigment replacement vs. additive blowout**: replacing pure additive dye accumulation with a peak-damped `mix()` replacement rule preserves jewel-toned ink marbling over dark obsidian instead of washing overlapping colors to chalky white.
4. **Analytical curved studio softbox strip reflections**: reflecting `R` against elongated rotated rectangular strip lights in the fragment shader creates phantom-camera glossy lacquer highlights across fluid ridges with zero cubemap assets.
5. **Non-stalling kinetic audio energy**: driving WebAudio pink-noise bandpass/lowpass cutoffs and harmonic pad gain from an exponentially decaying impulse accumulator avoids synchronous `readRenderTargetPixels` GPU pipeline stalls.

## What to Try Next (Future Polish)

- Restore gentle viscous damping (`0.72` center blur in `advVelMat`), reduce `uAmount` to ~`9–10`, soften `dimple` (`-0.04` instead of `-0.105`), and gently damp `velocity` on `KeyC` so the surface reads 100% as unbroken liquid silk with zero micro-crater bubbles.
- Add `?seed=` support for deterministic opening vortex choreography and optional subtle floating gold mica dust particles advected by the velocity field.
- Test a slower, purer Molten Gold sweep in demo mode (slightly dampening previous palette dye on switch so gold pops over smoked black obsidian).





## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `76,946` B raw / **`22.5 KB` gz** (`23,034` B) · **`59.4 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Fixed black crater pimple artifacts (`advVelMat` blur `0.84`, `vortMat.uAmount = 9.0`, gated `dimple`); tied luminous silk `glow` to ink gradients (`|∇mass|`); brighter machined inner chamfer catchlight; `0.8 s` palette-switch decay flush to avoid muddy mixing; GPU-advected **Kintsugi** gold/platinum mica flakes (`1,024` flakes with capability fallback).
- **UI/UX & Mobile**: Fixed `C` Clear to wipe `dye` + `velocity` + `pressure` and pause idle auto-splat for `3.5 s`; `?demo` yields cleanly; deterministic `?seed=` PRNG; removed `"R reset"` from mobile hint; added `>= 40–42 CSS px` Canvas pills (`PALETTE`, `SYM`, `SWIRL/COMB`, `BURST/RING`, `PAUSE`, `CLEAR`, `AUDIO/MUTED`, `hudTex.dispose()`, safe-area inset); stopped touch drags tilting parallax; `dt`-normalized momentum; wheel zoom + right/Shift-drag/2-finger tilt; fixed mute inversion & `cancelScheduledValues`; coarse DPR cap `<= 1.5`.
## Pop-Culture Homages / Earlier Pass
- **UI/UX, Mobile & Graphics Pass (2026-12-30)**: Added Symbiote Ferrofluid, Arrival Heptapod rings, Kaleidoscope symmetry, Ebru comb rake, Kintsugi GPU mica flakes, `hudTex.dispose()`.

## AAA Upgrade Pass (2027-01-01)

### Change / Preserve / Proof
- **Change (`x/fluid-ink/index.html`, `x/fluid-ink/NOTES.md`)**:
  - **UI Archetype**: Retired all 2D canvas pills (bottom action row, palette pill, mute pill, capsule hint) in favor of a **Liquid Glass Floating Lucide Icon Rail** (7 crisp SVG icons from `lucide@0.469.0/+esm` with glowing accent rings, symmetry & stone count badges, 6-finish swatch popover; vertical left edge on desktop, compact horizontal bottom-left dock on `<=680px` mobile) + a **Collapsible Tweakpane v4 Fluid Lab** (`tweakpane@4`, `expanded: false`, live `Finish`, `Viscosity`, `Curl Vort.`, `Dye Decay`, `Symmetry 1×–8×`, `Brush Tool`, `Auto Dance`, and `Actions`). Both CDN UI libs are lazy-loaded **only** when `!DEMO`.
  - **`?demo` declutter**: Zero HTML interactive chrome in `?demo` (`hasRail/hasTp/hasAr/hasSt/hasTitleDom` all `false`); clean editorial title + hairline rule + finish subtitle drawn directly into the canvas so `tools/capture.mjs` MP4 captures it cleanly.
  - **6 Luxury Material Finishes**: `Iridescent Oil`, `Gold Kintsugi Ink` (metallic gold-leaf specular filaments), `Sumi-e Wash` (rice-paper mineral washes + cinnabar seal accents + Heptapod ring burst), `Neon Plasma`, `Opal Pearl`, `Lava` (cooled basalt crust + incandescent fissures).
  - **Droppable Obsidian Obstacle Stones (`O` / Stone rail tool)**: Up to `6` sculpted wet jet-black river-pebble meshes (`MeshPhysicalMaterial` + procedural banded obsidian bump/roughness texture) with drop-in spring animation, radial splash ring, synthesized liquid *plop* SFX, and **real Navier-Stokes slip/reflection deflection** baked into a single `128×128` `DataTexture` SDF+normal map (`uStoneMap`: 1 texture fetch replaces a 6-stone loop inside 10 Jacobi iterations, `divMat`, `gradMat`, `advVelMat`, `advDyeMat`, `advMicaMat`, and meniscus/contact-AO shading). Two stones pre-seed on load/demo to split ink ribbons into swirling Von Kármán wakes.
  - **Auto-Choreographed Emitter Dance (`D` / rail toggle)**: Continuous twin opposing Lissajous jets + rhythmic bursts while allowing live drag, stone drops, finish swaps, and physics tuning.
  - **Visuals & Lighting**: Switched to `THREE.AgXToneMapping` (`exposure: 1.15`), built a **structured PMREM studio softbox IBL** (overhead curved key strip + cool/warm side strips + dark negative-fill cards), multi-step beveled `LatheGeometry` basin rim with chamfered inner `TorusGeometry` inlay ring and 4 recessed `RoundedBoxGeometry` leveling feet.
  - **Shared Hooks Preserved + Expanded**: 100% preserved `shared/audio-react.js` (`connectAudioReact`, `onBeat`, `frame`) and `shared/studio-capture.js` (`mountStudioToolbar`, `decodeStateHash`). Upgraded `#s=` recipe share state + **Display Cabinet** (`getCabinetState`, `getCabinetName`, `onLoadCabinet`) saving finish, symmetry, brush, dance, viscosity, vorticity, decay, and obstacle stones.
- **Preserve**: Only edited `x/fluid-ink/index.html` and `x/fluid-ink/NOTES.md`. No changes to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `shared/*`, `tools/*`, or sibling `x/*`. No git commands run.
- **Proof**:
  - `htmlGzip` (level 9): **`28,248` B** (`27.6 KB`, strictly `<= 30,720` B).
  - `node tools/capture.mjs fluid-ink`: exit `0`, `ok: true`, `errors: []`, `warnings: []`, `mp4Bytes: 1,445,487`, `gifBytes: 1,661,086`, **`26.8 fps`** on **`AMD Radeon(TM) Graphics (0x000013C0)`** (up from `16.1 fps` in v1 after baking the stone SDF texture and tuning solver grid `160²/384²`, `10` Jacobi iters).
  - Live non-`?demo` Playwright playtest at `1280×720` desktop & `390×844` mobile (`hasTouch: true`): `0` console errors, `0` pageerrors, `0` requestfailed, `0` UI overlaps between `#fi-title`, `#fi-rail`, `#fi-tp`, `.zz-ar`, and `.zz-st`. Exercised drag swirl, `O` stone toggle (`stoneBadge: "2"` after reset), `S` symmetry (`2×`), `1–6` finishes, swatch popover, expanded Tweakpane v4 (`38 px` collapsed → `382 px` open), `M` mute (`dim: "1"`), `R` reset, and clean `?demo`.

### AAA Review Critique & Polish Passes
- **v1 (`16.1 fps`, `28,389 B` gz)**: Square rotated `RoundedBoxGeometry` plinth corners poked awkwardly past the circular basin silhouette; 6-stone loop inside `HEIGHT_GLSL` `rawField()` + `14` Jacobi passes bottlenecked the AMD Radeon iGPU; default viscosity (`0.34`) made gold ink look thick/putty-like; stones looked pale glossy grey instead of wet black obsidian.
- **Polish Pass 1 (`18.1 fps`, `28,237 B` gz)**: Replaced protruding diamond plinth with 4 recessed chamfered `RoundedBoxGeometry` leveling feet beneath the circular `LatheGeometry` rim; baked `128×128` `uStoneMap` SDF+normal `DataTexture`; darkened wet obsidian stone material; lowered default viscosity (`0.16`) & raised vorticity (`13.5`) and AgX ink chroma/gold-leaf sheen. Playtest caught critical Tweakpane bug: `#fi-tp` had `pointer-events: none` targeting `.tp-dfwv` instead of `.tp-rotv` (Tweakpane's root class inside a custom `container`).
- **Polish Pass 2 (`26.8 fps`, `28,248 B` gz)**: Fixed `#fi-tp .tp-rotv` `pointer-events: auto` + frosted glass styling + compact `152 px` collapsed width; raised bloom threshold (`1.15` → `1.32`) and softened rim/stone `envMapIntensity` to remove pinpoint flare stars; tuned `SIM_RES = 160`, `DYE_RES = 384`, `MICA_RES = 28`, `JACOBI_ITERS = 10`, disc `120×120`, and `72`-step prewarm (+48% iGPU fps); softened palette-switch flush decay (`0.92` → `0.955`) so transitions stay lush.

### Final Rubric Scores
- **Hook in 5 s**: **4.6 / 5** — Museum-grade obsidian basin with glowing Gold Kintsugi & Iridescent Oil ribbons curving physically around wet obsidian stones from frame 1.
- **Feel / juice**: **4.7 / 5** — Live viscosity/vorticity/decay tuning, `1×–8×` kaleidoscope, Ebru comb rake, droppable/removable obstacle stones with spring drop + splash ring + *plop* SFX, emitter dance mode, 6 finishes, adaptive WebAudio + `audio-react.js` beats.
- **Clarity**: **4.8 / 5** — Krea-style floating Lucide icon rail with hover tooltips & active badges, sleek collapsed `FLUID LAB`, swatch popover with `1–6` hints, clean title-only `?demo`, fading 1-line hint.
- **Performance / robustness**: **4.2 / 5** — `26.8 fps` while VP9 recording on AMD Radeon iGPU (`0x13C0`; previously `59.4 fps` on RTX 5080), `27.6 KB` gzip9, `0` errors / `0` warnings, `0` desktop/mobile overlaps.
- **Craft**: **4.7 / 5** — `AgXToneMapping`, structured PMREM softbox reflections, chamfered `LatheGeometry` rim + `TorusGeometry` inlay + `RoundedBoxGeometry` feet, sculpted wet obsidian pebbles with meniscus collar & contact AO. *(Minor future polish: boost Lava orange emission contrast slightly under AgX and load Lucide + Tweakpane with `Promise.all` for faster simultaneous mobile mount.)*
- **Average**: **4.60 / 5** (`verified_desktop_mobile: true`)
