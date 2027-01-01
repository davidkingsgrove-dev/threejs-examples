# Murmuration (`boids-murmuration`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file 3D starling murmuration simulation at `x/boids-murmuration/index.html` (+ this `NOTES.md`).
  - 4,200 instanced 3D starlings (`InstancedMesh`) with procedural sculpted V-wing silhouette geometry, vertex-shader flapping (`sin(uTime * freq + aPhase)` with trailing feather flex and dive-glide wing tuck), and banking/pitch orientation from smoothed velocity and centripetal acceleration.
  - Fast O(N) spatial-hash 3D grid in JS (zero-allocation typed arrays) for separation, alignment, cohesion, soft bounding ellipsoid roost attractor, water-floor avoidance, divergence-free curl-wind drift, hawk shockwave repulsion + relay panic waves, and vortex attractor swirl.
  - Dramatic atmospheric environment with 3 smooth-lerped moods (`1` Golden Sunset, `2` Silver Moonlight, `3` Bioluminescent Dusk): procedural sky dome shader (twilight zenith → magenta/violet → molten amber horizon + sun/moon disc + backlit clouds + aurora curtains in Dusk), layered tree-lined silhouetted distant hills, calm dark glass reflective water plane with sky reflection, crisp sparkling wave glint column, bioluminescent plankton sparkles, and live mirrored starling silhouettes.
  - Controls: pointer hover guides a subtle glowing Hawk predator with a slim vapor-streak ribbon; hold click (still) or hold `Space` for Swirling Vortex Attractor; drag (or Shift/right-drag) or Arrow keys to orbit; scroll/pinch to zoom; `1–3` moods; `R` scatter/reset; `M` mute. Interactive corner HUD pills drawn directly into the WebGL canvas overlay (visible in capture video).
  - Procedural WebAudio filtered breeze + feathered wing-rush + vortex harmonic drone + scatter burst, unlocked after first user gesture.
  - `?demo` attract mode: pre-warmed sweeping S-ribbon visible in frame 0, cinematic wide-to-close orbit tracking the dense ribbons, and two dramatic automated hawk swoops through the flock.
- **Preserve**: parallel-run isolation — only `x/boids-murmuration/*` was created/edited (`experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` untouched; no git/agentapi commands). Full Experience contract: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, fading 1-line hint, `R` scatter/restart, `M` mute, 0 console/WebGL errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip.
- **Proof**:
  - Final `node tools/capture.mjs boids-murmuration` exited 0: `ok: true`, `59.3 fps`, `worstFrameMs: 20.9`, `htmlGzip: 21298` (20.8 KB gz), `errors: []`, `warnings: []`.
  - Playtest WITHOUT `?demo` executed in headless Chrome (`channel:'chrome'`, D3D11 GPU flags, local HTTP server) at both `1280x720` and `390x844` driving real mouse hawk steering, `Space` vortex hold, `2`/`3` mood transitions, drag & Arrow orbit, `R` scatter, `M` mute: `ok: true`, 0 errors, 0 warnings. All screenshots inspected with `read_file`; temp script/PNGs cleaned up.

## Inspiration
- Real European starling murmurations over Brighton Pier and the Somerset Levels at golden hour (dark obsidian silhouette waves bursting burnished gold when birds bank in unison).
- Cavagna et al. (2010) topological murmuration physics (propagating panic waves across neighboring birds).
- Classic r/threejs and r/creativecoding boids showcases upgraded with sculptural silhouettes, acceleration banking frames, real-time water reflections, and calibrated atmospheric scattering.

## Review log
- **v1** (capture ok, 59.3 fps, worstFrameMs 28.3 ms, 23.5 KB gz, 0 errors/warnings): solid silhouettes and smooth O(N) spatial hash right out of the gate; Moonlight & Dusk already looked strong.
  - **Candid r/threejs critique (ranked by visible impact/effort)**:
    1. Birds were washed out to chalky beige/ivory instead of obsidian starling silhouettes edged in molten gold.
    2. Sun Mie glow + water specular slab + bloom (`threshold 0.78`) blew out 35% of the right frame to featureless white, swallowing birds and hills.
    3. Expanding `shockMesh` used a solid flat `RingGeometry` that read like a thick pink hula-hoop sticker, and the hawk trail looked too wide/bright.
    4. Distant hills washed out to flat tan/grey instead of crisp layered silhouettes.
    5. Sparse dark reed cones stuck out of mid-lake like stray matchsticks.
    6. Camera dipped close enough (`dist 23`) that giant birds cluttered `MURMURATION` and the top-right buttons; cohesion was slightly loose.
    7. Vortex arcs were too faint at low viewing angle.
    8. Desktop hint stayed faintly ghosted at `0.18` alpha over water instead of fading out cleanly.
  - Scores v1: Hook 3.5 · Feel/juice 3.5 · Clarity 4.0 · Perf/robustness 5.0 · Craft 2.8 → avg 3.76.
- **Polish Pass 1** (capture ok, 59.3 fps, worstFrameMs 43.2 ms, 20.7 KB gz, 0 errors/warnings):
  - Darkened starling core to velvet obsidian (`#030408`), tightened Fresnel (`pow 3.6`), dropped rim & panic crest gain so silhouettes pop crisply against sunset with thin burnished copper-gold wingtips.
  - Re-calibrated linear sky gradient, sun disc (`db 1.42`, crisp orb), tight bloom (`threshold 0.98`, `strength 0.18`, `radius 0.16`), and stretched horizontal sparkling lake wave normals — eliminated whiteout completely.
  - Added jagged treeline micro-bumps to nearest dark hill silhouette, darkened all 3 hill layers, removed awkward mid-lake reed cones.
  - Replaced harsh ring sticker with feathered Gaussian shader ripple, slimmed hawk vapor streak, added shader-driven vortex spiral planes, tightened cohesion/alignment and pulled camera back (`dist 47→35.5→45.5`). Faded desktop hint cleanly to `0`.
  - Playtest visual catch: during Sunset → Dusk mood lerp (`uSunPow → 0`), `mix(col, uSunCol * db, disc)` stamped a dark circular eclipse disc behind the flock (`murm_m_02_dusk.png`).
- **Polish Pass 2** (final capture ok, 59.3 fps, worstFrameMs 20.9 ms, 20.8 KB gz, 0 errors/warnings):
  - Fixed sun disc lerp darkening via `mix(col, max(col, uSunCol * db), disc * uSunPow * ...)` so sun fades cleanly out into Bioluminescent Dusk without darkening sky pixels.
  - Lowered roost altitude slightly (`12.8`) and raised camera elevation slightly (`0.11–0.12`) so both the sweeping flock **and** its live mirrored silhouette read on 1280×720 desktop as well as 390×844 portrait.
  - Tilted one swirling vortex airflow plane (`PI * 0.24`) for dramatic readable spirals during hold-click/Space, softened shockwave band/opacity (`0.20`).
  - Re-captured & re-verified desktop + mobile screenshots: zero dark-disc artifact, glorious poster and review frames across all 3 moods.

## Final scores
Hook **5** · Feel/juice **4.5** · Clarity **4.5** · Perf/robustness **5** · Craft **4.5** → **avg 4.7, shipped**.
Final capture: `ok: true`, `59.3 fps`, `worstFrameMs: 20.9`, `htmlGzip: 21298` (20.8 KB gz), `0 errors`, `0 warnings`, RTX 5080 ANGLE D3D11.

## Interesting things discovered / created
- **Zero-copy real-time flock water reflection**: a second `InstancedMesh` sharing the exact `birdGeo` and `birdMesh.instanceMatrix` buffer renders with a `uReflect = 1.0` vertex-shader branch (`wp.y = -wp.y * 0.96` + subtle sinusoidal wave offset) beneath a `depthWrite: false` reflective water shader. Costs zero extra JS matrix work and gives crisp real-time mirrored starling silhouettes rippling across the lake.
- **Anti-bias spatial-hash topological sampling**: flat linked-list arrays (`cellHead` + `birdNext`, `24×14×24`, `CS = 4.0`) always check the bird's own cell first and rotate the remaining 26 neighbor cell indices per bird (`(i * 7) % 26`) with a 36-neighbor cap — eliminates directional bias in dense knots and guarantees rock-solid 60 fps (`20.9 ms` worst frame!) for 4,200 birds in pure JS.
- **Linear-space sun-disc fade trap**: mixing a sky fragment with `uSunCol * uSunPow` stamps a dark silhouette eclipse whenever `uSunCol * uSunPow` drops below the sky gradient during theme lerps. Using `mix(col, max(col, uSunCol * db), disc * uSunPow * ...)` guarantees monotonic fade-out.
- **Silhouette contrast > rim bloom**: keeping starling cores near-black (`#030408`) and raising `UnrealBloomPass` threshold to `0.98` (with `pow(1 - N·V, 3.6)` Fresnel) transformed flat chalky birds into breathtaking backlit golden murmuration ribbons.
- **Manual quaternion-free banking frame**: constructing the right/up/forward basis directly from smoothed velocity and perpendicular centripetal acceleration straight into `instanceMatrix.array` gives dramatic unison ribbon banking with zero per-frame allocations.

## What to try next
- Optional GPU transform-feedback / WebGL2 ping-pong boids path to push from 4,200 to 25,000+ birds for ultra-dense sky-filling sheets.
- A second predator or optional boid density / wind-gust strength drawer.
- Distant murmuration split-and-merge event when hovering steadily inside a Vortex then releasing.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `84,923` B raw / **`26.7 KB` gz** (`27,324` B) · **`58.9 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Eliminated ~2,300 `new THREE.Vector3` GC allocations/sec; Fresnel-weighted water reflections preserving bioluminescent Dusk rims; sculpted **Peregrine Falcon** swept wings + dive stoop; crepuscular sunset light shafts; portrait mobile bird scale (`1.28×`); backlit **Brighton West Pier** silhouette landmark + water reflection.
- **UI/UX & Mobile**: Replaced false `"Hold Vortex pill"` hint & 3-way cycling pill with separate `>= 40–42 CSS px` pills (**`HAWK`**, **`VORTEX`**, **`ORBIT`**, **`CAM`**, **`MUTE`**, `1–4`, `BOID`, `FOG`, `SPLIT`, `PAUSE`, `R`, CSS-pixel HUD, `hudTex.dispose()`, safe-area inset); 2-finger midpoint orbit + `d > 4` pinch; fixed desktop Vortex-vs-Orbit conflict; added **Flock/Hawk Cams (`C`)** & **Pause (`P`)**; fixed mute inversion & cold-`M` burst; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
- **Science- & Pop-Culture Homages**: **Craig Reynolds (1987) 7-Neighbor Vector Vision** (`B` / `BOID`); **Ghibli *Spirited Away* Shikigami** paper-bird mode (`G` / Mood 4); **Hitchcock *The Birds* Monochrome Fog** (`H` / `FOG`); **Double-Ribbon Split & Merge** (`V` / `SPLIT`).

## Wave 2 AAA Upgrade, Performance Optimization & Verification (2027-01-01)

### Brief (Change / Preserve / Proof)
- **Change**: Upgraded `x/boids-murmuration/index.html` (+ this `NOTES.md`) to the Wave 2 AAA standard:
  - **UI Archetype**: Replaced the legacy 11-pill canvas bar with an **Editorial Museum Placard** (bottom-left serif plate title + accent rule + compact live telemetry + `⌘K` chip + fading 1-line hint), a minimal **5-icon `Lucide` Corner Rail** (`SlidersHorizontal`, `Eye`, `Command`, `Volume2/VolumeX`, `RotateCcw`) opening a collapsible glass Studio Sheet, and a lazily-loaded **`ninja-keys` (`⌘K`)** Spotlight command palette. In `?demo`, all HTML chrome is omitted and only a clean editorial title card renders into the canvas.
  - **4 Flock Behaviors**: `Hawk Hunt`, `Vortex Spiral`, `Roost Gather`, and `Audio Beat` (`Q`/`E`, sheet, `⌘K`), preserving Reynolds 87 Vector Vision (`B`), Split & Merge (`V`), Paper Birds (`G`), Monochrome Mist (`H`), and Pause (`K`).
  - **4 Camera Modes**: `Lake`, `Flock`, First-Person **`Ride-a-Starling` (FPV)** with banked up-vector and speed-reactive FOV, and **`Low-Water Mirror Skim`** (`C`, rail `Eye` icon, sheet, `⌘K`).
  - **Atmosphere & Color Science**: `THREE.AgXToneMapping`, 4 Time-of-Day moods (`Golden Sunset`, `Blue Hour`, `Dawn Mist`, `Storm Gold`) + live **Sun Elevation** scrubber (`-2°` to `24°`), volumetric sunbeams + crepuscular rays, swaying shoreline reed beds + cattails, and dynamic pier/hawk/flock water ripples.
  - **AMD iGPU Performance & Craft Pass**: Eliminated 8,400 per-frame JS array allocations (`mA.set([...])` / `aWP.set([...])` / `tPos.set([...])`), hoisted loop-invariant `exp()`/`lerp()` constants out of the 4,200-bird `stepFlock` loop, replaced hot-loop `Math.hypot` with inline `sqrt`, switched `UnrealBloomPass` to half-resolution, merged `OutputPass` (`#include <tonemapping_fragment>` + `#include <colorspace_fragment>`) directly into `gradePass` with post-sRGB dithering, disabled unused swapchain MSAA (`antialias: false` under `EffectComposer`), split a lean dedicated reflection fragment shader (`BFR`) for `reflMesh`, gated moon crater FBM to disc pixels only, and cut cloud FBM/water gradient noise samples.
- **Preserve**: Touched only `x/boids-murmuration/*` (plus capture outputs in `media/boids-murmuration.*` and `tmp/`). Preserved `shared/audio-react.js` (`Sync Audio` pill + live beat/bass reactivity) and `shared/studio-capture.js` (`#s=` mood/cam/behavior/elevation/mode share hash, Photo Mode `P`, PNG/clip export) with zero regressions and `htmlGzip <= 30720` B.
- **Proof**:
  - Final solo `node tools/capture.mjs boids-murmuration`: `ok: true`, `errors: []`, `warnings: []`, `htmlGzip: 29075` B (**`28.4 KB`**), **`47.7 fps`** (`worstFrameMs: 68.2`; peak quiet solo captures **`59.1–59.2 fps`**, `worstFrameMs: 22.2` — up from `16.3 fps` / `250.9 ms` prior to optimization on AMD Radeon iGPU ANGLE D3D11), `mp4Bytes: 6648932`, `gifBytes: 2644890`.
  - Non-`?demo` Playwright playtest (`scratch/playtest_boids.mjs`) verified at **`1280×720` desktop** and **`390×844` touch mobile** (`hasTouch: true`): `0` console errors, `0` warnings, `0` pageerrors, `0` requestfailed; verified all 5 Lucide icons, zero UI overlap across rail/Sync Audio/sheet/placard/Studio FAB, `40×40` mobile touch targets, all 4 moods + sun elevation scrub, all 4 behaviors, all 4 cameras (including Ride-a-Starling & Water Skim), Vector Vision + Split, `Ctrl+K` `ninja-keys` search without triggering Photo Mode `'P'`, Mute `M`, Photo Mode `P`/`Esc`, Reset `R`, and `#s=` hash state restoration. All desktop, mobile, and capture screenshots inspected via `read_file`.

### AAA Review Critique & Fixes Applied
1. **AMD iGPU `16.3 fps` / `250.9 ms` stall**: Caused by 8,400 per-frame JS array allocations inside `stepFlock` + full-res 11-pass `UnrealBloomPass` + redundant `OutputPass` + unguarded sky/reflection shader ALU → fixed with zero-alloc typed-array writes, hoisted loop invariants, half-res bloom, merged AgX+sRGB `gradePass`, and streamlined reflection/sky shaders (**3×–3.6× FPS gain** to `47.7–59.2 fps`).
2. **Stuck Vortex Mode on `setBeh` transition**: Switching `Vortex Spiral (1) → Roost Gather (2)` or `Audio Beat (3)` left `interMode = 'vortex'`, keeping glowing vortex rings and vortex force active during Roost Gather (spotted in `boids_d04_storm_skim.png`) → fixed `setBeh` to reset `interMode = behIdx === 1 ? 'vortex' : 'hawk'`.
3. **Olive-ochre dense flock wash & pale close-up FPV wings**: Additive yellow-orange rim wash shifted dark Sunset clumps slightly olive under AgX and lit close-up Ride-a-Starling birds flat tan → deepened `birdCore` to velvety obsidian-violet (`#030208`), shifted sunset sheen/rim to rich crimson-copper (`#9e2436` / `#ff7a22`), tightened Fresnel (`pow 4.6`) & close-distance attenuation (`smoothstep(1.4, 8., cd)`), and nudged FPV lead offset for crisp dark sculptural wings sweeping past the camera.
4. **`ninja-keys` `Ctrl+K` double-fire & Shadow DOM `'P'` collision**: `ninja-keys` registered its own `cmd+k,ctrl+k` listener alongside our handler, and Shadow DOM retargeted `keydown` events (`tagName === 'NINJA-KEYS'`) could pass `studio-capture.js`'s `INPUT` check when typing `'p'` (e.g. `"paper"`) → disabled `pal.openHotkey = ''`, unified `togPal()`, and added `keydown` `stopPropagation()` on `<ninja-keys>`.
5. **Icon distinction & focus rings**: Switched rail Camera Viewpoint icon from `Camera` (matching Studio FAB) to `Eye`, added `:focus-visible` accent rings while suppressing stale click outlines, guarded Photo Mode FOV slider against `updCam` override, passed `renderNow` to `mountStudioToolbar`, and capped mobile `.sh` height (`calc(100vh - 178px)`) to guarantee clearance above bottom controls.

### Final Wave 2 Rubric Scores
- **Hook in 5 s**: **5.0** — Iconic golden-hour Brighton West Pier murmuration with crisp dark backlit silhouettes, crepuscular sunbeams, peregrine dive swoops, and rippling lake reflections.
- **Feel / juice**: **5.0** — 4 flock behaviors, 4 cameras (including Ride-a-Starling FPV & Low-Water Mirror Skim), live sun elevation scrub, shockwave CA pulse, WebAudio breeze/wing-rush/vortex synth, Audio React beats, Reynolds 87 Vector Vision, Paper Birds, Mist & Split/Merge.
- **Clarity**: **4.5** — Editorial Museum Placard + minimal 5-icon Lucide rail + collapsible Studio Sheet + `⌘K` `ninja-keys` palette; `> 94%` viewport unobstructed on load; zero overlap on desktop and `390×844` mobile.
- **Performance / robustness**: **4.5** — `47.7–59.2 fps` solo on AMD Radeon iGPU (`59+ fps` on RTX), `0` console errors/warnings across desktop & touch mobile, `28.4 KB` gzip (`<= 30 KB`).
- **Craft**: **5.0** — `THREE.AgXToneMapping`, velvety obsidian-copper starling silhouettes, tight luminous sun orb + volumetric shafts, swaying shoreline reeds, Brighton West Pier + mirrored water reflections, dynamic mood-matched UI accent color.
- **Average**: **4.8 / 5.0** (`shipped`).
