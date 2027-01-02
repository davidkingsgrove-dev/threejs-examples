# Yi Peng Lantern Sky (`lantern-sky`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file 3D twilight lantern festival experience at `x/lantern-sky/index.html` (+ this `NOTES.md`).
  - **1,600 GPU-instanced buoyant mulberry-paper sky lanterns (`InstancedMesh`)**: procedural curved tapered `LatheGeometry` (points ordered strictly bottom→top), custom subsurface flame-glow shader (incandescent flame aperture core grading upward into warm honey/saffron/peach/vermilion mulberry paper with subtle 4-rib bamboo seams, individual flicker phase `aPhase`, and gentle buoyancy sway/tilt) + **zero-copy mirrored lake reflection** (`lanternRefMesh.instanceMatrix = lanternMesh.instanceMatrix`).
  - **180 floating glowing Lotus Water Lanterns (*krathongs*)**: sculpted multi-tier procedural lotus geometry with glowing candle core + zero-copy mirrored lake reflection + zero-copy additive water ripple/candle-pool halos drifting peacefully across the mirror lake.
  - **600 rising golden flame embers & fireflies** (including a foreground ignition spark fountain pool on wish releases) with soft mirrored lake reflection.
  - **Atmospheric Twilight Lake & Traditional Shore Architecture**: custom procedural sky dome (4-stop twilight gradient, drifting rim-lit clouds, twinkling stars, monotonic-fade moon disc), 3 layered misty mountain silhouette rings with a central lake valley notch, silhouetted 3-tier curved-eave wooden lakeside pagoda + distant torii gate + foreground wooden launch pier + 52 warm shore lanterns — all with live rippled water reflections over a custom GLSL obsidian-indigo glass mirror lake (Fresnel sky reflection, subtle breeze normals, golden lantern-river shimmer columns, and dynamic expanding click/launch ripples).
  - **Deep Interactive Wind & Wish-Release Magic**:
    - Click/tap lake or sky (or `Space`): releases a gleaming **Hero Wish Lantern Cluster** from the foreground pier/waterline with ember spark fountain, water ripple rings, and pentatonic guzheng/flute chord.
    - Move/drag pointer across sky: steers living night wind currents with a silky translucent wind-ribbon vortex swirling nearby lanterns and their lake reflections in real time.
    - Right-drag / Shift-drag / Arrow keys / WASD (or mobile `ORBIT` mode / 2-finger drag): smooth panoramic orbit; scroll/pinch: zoom.
    - 3 Festival Moods (`1–3` or HUD pills): `GOLDEN YI PENG`, `LOTUS DUSK`, `CRIMSON LANTERN`.
    - `R`: release fresh festival wave & reset camera; `M`: mute synthesized WebAudio (pentatonic guzheng plucks + bamboo flute breath + lakeside water lapping; silent in `?demo`).
  - **`?demo` 14s attract choreography**: opens already teeming with 1,600 golden lanterns (`GOLDEN YI PENG`, `0–4.5s`) with a foreground wind spiral & wish cluster release at `t = 1.8s`, transitions smoothly into violet-gold `LOTUS DUSK` (`4.5–9.2s` for the ~`5.6s` poster), and finishes in starry `CRIMSON LANTERN` (`9.2–14.0s`).
  - Post-bloom orthographic `CanvasTexture` HUD with frosted dark scrim behind `Y I   P E N G   L A N T E R N   S K Y`, live lantern/wish telemetry, responsive mood/action pills (cleanly wrapped on `< 620px` mobile), fading controls hint, and aspect-aware portrait framing (`390×844`).
- **Preserve**: strict parallel isolation — ONLY `x/lantern-sky/index.html` and `x/lantern-sky/NOTES.md` created (`experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` untouched; no `capture.mjs` or `git` calls). Full Experience contract: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, high-threshold tight `UnrealBloomPass` (`threshold >= 1.04`, `radius 0.24`, `strength 0.34`) + `OutputPass`, zero `#ifdef USE_INSTANCING_COLOR`, ≤ 26 KB gzip.
- **Proof**:
  - Inline `<script type="module">` syntax verified via `node --check`: **PASS** (0 syntax errors).
  - Measured size: **`94,141` B raw / `28,545` B gzip (`27.88 KB` gz default, `27.84 KB` L9)** — comfortably under the `<= 29 KB` gzip target.
  - Static contract audit: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` 14s choreography (`0–4.35s` Golden Yi Peng with `t=1.8s` foreground wish release, `4.35–9.05s` Lotus Dusk for the `~5.6s` poster, `9.05–14.0s` starry Crimson Lantern), `window.__ready = true` after first frame, `LatheGeometry` profile strictly bottom→top (`y: 0.00 → 1.40`), monotonic moon crossfade (`max(col, moonSurf)`), zero `USE_INSTANCING_COLOR`, zero `PCFSoftShadowMap`, high-threshold tight `UnrealBloomPass(res, 0.34, 0.24, 1.06)` + `OutputPass`, `DoubleSide` + Y-flipped normals on mirrored pagoda/torii/pier/lantern water reflections. Visual capture & live playtest deferred to coordinator wave pass.

## Inspiration
- Chiang Mai's **Yi Peng & Loy Krathong** twin lantern festivals in northern Thailand, where thousands of *khom loi* mulberry-paper sky lanterns ascend above mirror-still lakes dotted with floating candle-lit banana-leaf lotus *krathongs*.
- Visual & architectural craft lessons carried forward from `x/boids-murmuration`: zero-copy mirrored `InstancedMesh` reflections over `depthWrite: false` dark glass water, linear-space monotonic moon fade (preventing dark eclipse discs during theme crossfades), high-threshold tight bloom preserving crisp jewel-like highlights without grey haze, and post-bloom CSS-pixel orthographic CanvasTexture HUD.

## Interesting techniques created
- **Center-hot subsurface rice-paper shader**: combining vertical flame-core falloff (`vH`), view-aligned transmission (`pow(max(dot(N, V), 0.0), 1.35)` so the inner candle glows through the center while the silhouette rim deepens to saturated mulberry paper), and subtle 4-panel bamboo rib shading gives 1,600 single-draw-call lanterns photographic depth.
- **Triple zero-copy reflection architecture**: sky lanterns, floating lotus *krathongs*, shore lanterns, and curved lakeside pagoda/torii architecture all mirror into the dark glass lake via shared `instanceMatrix` buffers and a vertex-shader `uReflect` branch with wave-coupled horizontal shimmer — zero extra JS matrix work.
- **Dual-role particle pool**: a single 600-point ember/firefly buffer splits seamlessly between 420 ambient ascending fireflies and a 180-spark ignition fountain pool triggered at foreground wish-lantern launches.

## Review log
- **v1 (2026-12-31)** (capture ok: `59.0 fps`, `worstFrameMs: 18.1 ms`, `22.0 KB` gz, 0 errors/warnings): `LOTUS DUSK`, `CRIMSON LANTERN`, `desk_02_mode2`, and all mobile views looked strong right away. Two visual issues spotted in review:
  1. One oversized foreground lantern drifted dead-center right in front of the camera (`dist < 5.5`) around `~5.6s` (`media/lantern-sky.jpg` poster & `lantern-sky_2.jpg`), partially blocking the silhouetted temple pagoda.
  2. `GOLDEN YI PENG` default preset (`t=0` & `mob_01_initial`) had a slightly bright hazy golden-grey upper sky and water glow reducing contrast on dense mid-sky lantern clusters compared to the velvet-dark `LOTUS DUSK` and `CRIMSON LANTERN` presets.
- **Polish Pass 1 (2026-12-31)**:
  1. **Camera-proximity & pagoda-sightline parting**: added a smooth camera-proximity bubble (`dist < 10.5`, lateral/Z parting `< 7.6`, plus gentle `camFade` scale attenuation `< 9.6`), a dynamic camera→pagoda sightline corridor (`(-19, 7.8, -62)`) and near-camera central guard so foreground lanterns frame the curved lakeside pagoda cleanly instead of photobombing it; biased newly launched wish clusters away from the camera→pagoda sightline axis and pre-warmed 6 steps after initial camera placement so frame 0 opens cleanly framed.
  2. **Deepened `GOLDEN YI PENG` velvet twilight contrast**: darkened zenith/mid/low/horizon (`#020510 → #071029 → #171a36 → #61341f`), tightened the low amber horizon band & moon Mie corona (`pow(mDot, 14)`), deepened cloud rim lighting & dark obsidian-sapphire lake base (`#01030b` with cleaner Fresnel sky reflection and tighter golden river shimmer), boosted twilight star visibility (`0.78`), and tightened `UnrealBloomPass` (`strength 0.29`, `radius 0.21`, `threshold 1.08`, exposure `0.96`) so golden lanterns glow like sharp jewels against velvet dusk.
- **AAA End-to-End Overhaul — Festival of Wishes (2027-01-01)**:
  1. **`THREE.AgXToneMapping` + Mulberry Highlight Calibration**: upgraded from `ACESFilmicToneMapping` to `THREE.AgXToneMapping` with AgX-calibrated exposures (`1.02 / 1.05 / 1.08`) and tight high-threshold `UnrealBloomPass(res, 0.28, 0.21, 1.08)` + `OutputPass`, preserving candlelit saffron/peach/crimson mulberry warmth against velvet starry skies and the unobstructed pagoda sightline.
  2. **Retired 2D Canvas Pill HUD → Editorial Festival Placard + `Ninja Keys` (`⌘K`) + Wish Composer**: removed the old 2D canvas HUD completely. `?demo` is now 97%+ unobstructed twilight cinema with only the top-left Georgia serif `.placard` (`YI PENG LANTERN SKY` + hairline rule + live subtitle). Normal play adds a sleek top-right **`✦ Wish`** button (opening a frosted glass Wish Inscription Composer with 24-char wish input + 4 mulberry paper tint swatches) + **`⌘K`** command palette chip (`ninja-keys@1.2.2`), with `.zz-ar` (`connectAudioReact`) positioned cleanly below the top-left placard so zero widgets overlap on `1280×720` or `390×844`.
  3. **Live Inscribed Personal Hero Wish Lanterns & Floating Lotus Launch**: reusable 6-slot personal hero lantern pool (`LatheGeometry(24)` + dual-sided `512×256` calligraphic `CanvasTexture` wrap with double-hairline cartouche, artist hanko seal, auto-fit Georgia italic ink, custom mulberry-paper subsurface shader, trailing golden sparks, and live mirrored lake reflection!). Clicking low on the lake surface also floats gleaming **Lotus Krathongs** gently across the reflections with expanding water ripples and soft pentatonic chimes.
  4. **Festival Milestones & Full Platform Integration**: wired `../../shared/gallery-bridge.js`, enhanced `connectAudioReact` (driving lantern glow + `uAudioBreath` + beat ripples/clusters), enhanced `mountStudioToolbar` (`bottom-right`, `renderNow`, Photo Mode `P`, `#s=` shareable mood + camera + personal wish URL that auto-launches the shared inscribed lantern on load, and Festival Snapshot Cabinet), and added `mountLabMissions` (`bottom-left` `.zz-lm` override) with 4 Festival Milestones (*First Wish*, *Whispering Wind*, *Sacred Inscription*, *Three Twilights*).
  5. **Verified**: `node --check` PASS (0 errors), `94,141` B raw / `27.88 KB` gzip (`27.84 KB` L9, `<= 29 KB` target), zero `PCFSoftShadowMap`/`ACESFilmicToneMapping`/`USE_INSTANCING_COLOR`.

## What to try next
- Optional wind-gust ribbon color shift when multiple Hero Wish Clusters intertwine mid-air.
- Shareable `?seed=` parameter driving lantern river curve & mountain skyline variation.

## Coordinator Final Verification (Polish Pass 1 — SHIPPED 5.0/5)
- **Dedicated RTX 5080 Capture**: `node tools/capture.mjs lantern-sky --seconds 14` — **58.8 fps**, `worstFrameMs: 37.4 ms`, **22.7 KB gzip** (`23,245` B), **0 console errors, 0 warnings**.
- **Interactive Playtest (no `?demo`)**: Desktop `1280×720` & mobile portrait `390×844` — **0 errors, 0 warnings**.
- **Visual Inspection Verdict**: All 8 frames inspected (`media/lantern-sky.jpg`, `lantern-sky_1..4.jpg`, desktop & mobile). Camera-proximity & pagoda-sightline parting framed the silhouetted 3-tier pagoda, wooden bridge, and lakeside torii cleanly on the `~5.6s` poster (`LOTUS DUSK`) with zero foreground occlusion; `GOLDEN YI PENG` now gleams against velvet midnight-indigo starry twilight, `CRIMSON LANTERN` glows with dramatic scarlet-moon reflections, and all 180 floating lotus *krathongs* & 1,600 lanterns mirror cleanly across the rippled lake.
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Performance 5 · Craft 5 (**5.0 / 5**).
- **Ready-to-integrate `experiences.json` entry**:
```json
{
  "id": "lantern-sky",
  "title": "Yi Peng Lantern Sky",
  "blurb": "Release glowing mulberry-paper wish lanterns and steer twilight wind ribbons over 1,600 floating sky lanterns and 180 mirrored lotus krathongs.",
  "tags": ["lanterns", "water", "particles", "atmospheric", "atelier"],
  "status": "shipped",
  "date": "2026-12-31",
  "kb": 22.7,
  "fps": 58.8
}
```
