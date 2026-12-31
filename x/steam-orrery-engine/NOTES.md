# Vulcan Steam Engine (`steam-orrery-engine`)

Series entry **#127** — *Cabinet of Horology & Lost Inventions*.

## Change / Preserve / Proof Brief

- **Change (Owned Scope)**:
  - Created `x/steam-orrery-engine/index.html` (single-file, zero-build Three.js `0.188.0` experience) and `x/steam-orrery-engine/NOTES.md`.
  - Captured 14s showcase assets (`media/steam-orrery-engine.mp4`, `media/steam-orrery-engine.jpg`, `media/steam-orrery-engine.gif`) via `tools/capture.mjs`.
  - Verified live non-demo gameplay at `1280×720` desktop and `390×844` mobile via throwaway Playwright script in the scratch directory outside the repo.
- **Preserve**:
  - Untouched: `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` directories. No `git` operations executed.
  - All Experience Contract must-haves verified: pinned `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, 14s `?demo` attract choreography, mouse + keyboard + touch (`touch-action: none`, `>= 42px` mobile touch targets, `>= 10 CSS px` mobile HUD typography), resize-safe aspect-matched post-bloom `CanvasTexture` HUD with clean `hudTex.dispose()`, `dt <= 0.05`, cold-`M` safe WebAudio, `THREE.PCFShadowMap`, tight selective `UnrealBloomPass` (`threshold = 1.16 >= 1.12`), `26.2 KB` gzipped (`<= 28 KB`), `59.2 fps` at `1280×720` (`>= 58 fps`), `0` console errors and `0` warnings.
- **Proof**:
  - Final capture (`node tools/capture.mjs steam-orrery-engine --seconds 14`): exit `0`, `htmlGzip = 26,879` bytes (`26.2 KB`), `fps = 59.2`, `worstFrameMs = 36.8`, `errors = []`, `warnings = []`.
  - Live non-demo Playwright verification (`steam_playtest.mjs`): `0` errors/warnings across desktop `1280×720` and mobile `390×844`; confirmed cold-`M` mute (`muted: true, audioStarted: false`), real pointer drag on Throttle slider (`38% → 96%`, RPM `52 → 83+`, Governor `26° → 63°`), keyboard `W/S` throttle, `X` Cutaway X-Ray mode, `B` Stoke firebox (`PSI → 115`), `Space` Steam Whistle plume, finishes `1–3`, pointer drag orbit, `R` reset, and mobile touch targets (`sliderH: 44px`, `minBtnW: 44px`, `minBtnH: 42px`).

## Inspiration & Mechanical Engineering Highlights

- Inspired by 1870s James Watt / Boulton & Watt exhibition cutaway beam steam engines at the Science Museum (London), pairing Victorian cast-iron gothic foundry architecture with watchmaker-grade machined brass and crystal cutaway steam chambers.
- **Interesting Techniques Created**:
  1. **Exact Closed-Chain 4-Bar Beam + Watt Parallel-Motion Solver**: Exact circle-circle intersection solves the crank-rocker linkage between the counterweighted crankshaft (`O_C = (3.52, 1.72)`, `r_c = 0.68`) and the overhead cast-iron walking beam (`O_B = (1.42, 4.78)`, `L_R = 2.10`, `L_rod = 3.06`), feeding James Watt's pantograph parallelogram + radius rod so the polished chrome piston rod reciprocates strictly vertically through the brass stuffing box with zero floating pins or joint drift.
  2. **90°-Phase-Shifted Eccentric D-Slide Valve & Thermodynamic Steam Chambers**: A crank-mounted brass eccentric sheave drives a front eccentric rod and rocking bellcrank operating the bronze D-slide valve shuttle in exact quadrature with piston motion, synchronously alternating glowing high-pressure crimson-amber live steam and luminous sapphire exhaust steam across upper/lower cylinder volumes and port passages.
  3. **Centrifugal Watt Flyball Governor Physics**: Belt-and-bevel-driven off the main shaft; computes physical centrifugal arm equilibrium $\theta = \arccos(g_{\text{eff}} / (\omega_{\text{gov}}^2 L_{\text{eff}}))$ with 2nd-order mechanical damping (`26°` cruise → `63°` full steam), solving the closed-chain lower diamond linkage to physically raise the grooved brass collar sleeve and pivot the overhead throttle bellcrank.
  4. **Turbulent Procedural Volumetric Steam Plumes**: Instanced icosahedron vapor clusters deformed by 3D animated vertex turbulence and fragment curl-edge alpha modulation, catching warm furnace underlighting from the arched coal firebox while avoiding H.264 particle washout or spherical "cotton-ball" artifacts.
  5. **True Horizontal-Waterline X-Ray Boiler**: Extruded lower-chord boiling water volume (`58%` waterline), glowing amber steam headspace, 5 glowing orange-copper flue fire-tubes, and 56 rising instanced steam bubbles revealed cleanly when toggling `X` Cutaway mode.
  6. **Cold-`M` Safe Procedural Steam WebAudio**: Rhythmic bandpass-filtered noise + sub-thump *CHUFF* locked 2× per flywheel revolution (scaling tempo and punch with RPM and throttle), continuous firebox draft rumble, bearing hum, stoke whoosh, and detuned minor-third dual-oscillator brass steam whistle (`D5 + F5 + D6` + airy steam hiss).

## Review Log

### v1 Audit (`59.1 fps`, `33.0 KB` gzipped, `0` errors)
Candid r/threejs critique after inspecting all 5 capture frames and 8 live playtest screenshots:
1. **Gzip budget exceeded (`33.0 KB > 28 KB`)**: Verbose builder boilerplate pushed `htmlGzip` to `33,775` bytes.
2. **Spherical steam puffs**: Exhaust chuffs and whistle puffs read as distinct floating round balls.
3. **Mechanical obstructions**: Left boiler cradle bisected the arched firebox opening; main copper steam pipe crossed diagonally in front of the cylinder glass window; governor rod crossed the valve chest.
4. **Firebox sparks & X-ray boiler**: Sparks rendered as square pixels (`PointsMaterial`); X-ray boiler water wrapped like diagonal stripes instead of a horizontal boiling waterline.
5. **Steam contrast & framing**: Live steam pushed too pale peach under ACES; hard horizon edge behind floor; mobile framing slightly clipped left boiler cap and right flywheel rim; poster frame (`t = 5.6s`) zoomed in too early.

### Polish Pass 1 (`59.0 fps`, `26.2 KB` gzipped, `0` errors)
- Streamlined mesh/HUD helpers, cutting `htmlGzip` from `33.0 KB` → `26.2 KB` (`<= 28 KB`).
- Replaced round steam puffs with 3D turbulent vertex-and-fragment-modulated multi-wisp volumetric plumes (`210` instances) and custom circular glowing ember sparks.
- Moved left boiler cradle to `x = -4.82` for a 100% open arched firebox hearth; routed main copper steam supply pipe and governor control rod cleanly over the top shoulder of the cylinder so the crystal cutaway cylinder & D-slide valve are completely unobstructed.
- Built true horizontal-waterline boiling water + headspace steam + 56 rising bubbles for `X` Cutaway; added `THREE.FogExp2` seamless horizon melt; softened plinth brass trim glare; tuned flywheel inertia (`I = 1.65`) and expanded auto-fit framing.

### Polish Pass 2 (`59.2 fps`, `26.2 KB` gzipped, `0` errors)
- Shifted demo macro zoom onset to `t = 6.6s` and lowered `camLook.y` (`2.38 → 2.16`) so `media/steam-orrery-engine.jpg` and desktop load showcase the **entire** gleaming machine plus `VULCAN STEAM WORKS` brass nameplate cleanly above the bottom HUD dock.
- Tuned Watt governor centrifugal constant (`C = 68`) for a dramatic `26° → 63°` visual flare sweep from cruise to full steam; added turned brass bellcrank pivot bosses and deepened crimson-amber live steam vs sapphire exhaust contrast.

## Final Rubric Scores

| Criterion | Score | Notes |
| --- | --- | --- |
| **1. Hook in 5 s** | **5.0 / 5** | Museum-grade copper/brass/burgundy silhouette, glowing firebox, unobstructed crimson/sapphire cutaway cylinder, turbulent steam plumes, and unmistakable Watt governor flare. |
| **2. Feel / Juice** | **5.0 / 5** | Flywheel inertia, 2×/rev exhaust chuffs + micro-shake, firebox stoke surge + safety valve hiss, dual-tone brass whistle jet, tight selective bloom (`1.16`), and 3 rich workshop finishes. |
| **3. Clarity** | **5.0 / 5** | Clean post-bloom CanvasTexture HUD with live RPM/PSI/Throttle/Governor telemetry, tactile brass throttle slider, Bourdon dial, and unobstructed cutaway piston & D-slide valve. |
| **4. Performance / Robustness** | **5.0 / 5** | `59.2 fps` at `1280×720`, `26.2 KB` gzipped, `0` console errors/warnings, cold-`M` safe audio, `>= 42px` mobile touch targets, resize-safe with clean `hudTex` disposal. |
| **5. Craft** | **5.0 / 5** | Exact closed-chain kinematics (zero floating links), procedural brushed metal/cast iron/enamel dial/nameplate textures, horizontal-waterline X-ray boiler, and atmospheric studio lighting. |
| **Average** | **5.0 / 5** | **Good enough — Shipped!** |

## What to Try Next
- Optional clickable 3D direct manipulation on the brass throttle quadrant lever and whistle pull-chain in addition to the HUD controls.
- Dynamic load brake lever (e.g., engaging a belted brass dynamo lamp on the plinth) to visibly watch the Watt flyball governor droop and recover RPM under load!
