# Nebula Fly-through — notes

☄ Celestial series sibling of `x/black-hole` and `x/wormhole`. Run: 2026-12-30.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/nebula-flight/index.html` (+ this `NOTES.md`).
  True volumetric raymarched emission and dark molecular dust nebula inspired by Hubble/JWST *Pillars of Creation* (M16), *Carina Cliffs* (NGC 3324), and *Helix Lagoon* (NGC 7293 / M8):
  - Precomputed seamless 64³ RGBA `Data3DTexture` (WebGL2 trilinear fetch = 4 noise channels in 1 sample) shaping sculpted towering swept-capsule pillars, overhanging cloud arches, billowing dust sea, and fine H-α / O-III wisps.
  - Spectral Beer-Lambert dust absorption (RGB extinction), Henyey-Greenstein forward scattering + multi-scatter powder approximation, directional UV shadow taps + PDR ionization rim derivative `(d - dL)`, and 4 embedded luminous cavity point lights.
  - Adaptive half/0.68× internal `HalfFloatType` raymarch target upsampled cleanly behind full-resolution crisp background starfield, 240+ embedded twinkling newborn protostars (18 hero OB stars with JWST 6-point diffraction spikes & dust halo glow), CPU Beer-Lambert RGB star reddening/occlusion, and drifting foreground cosmic dust motes for speed parallax.
  - Seamless `PZ = 64` periodic canyon tiling so flight runs infinitely down towering lit canyons.
  - Smooth free-fly + look hybrid controls (`WASD`/Arrows fly & strafe, `Q`/`E` vertical drift, drag steer/look with banking roll, scroll/pinch speed boost, `1`–`3` palettes, `Space` cruise/pause, `R` reset, `M` mute).
  - Post-composer `CanvasTexture` HUD matching the Celestial visual language (spaced-caps title, monospace region/palette label & light-year coordinate/velocity readout, fading hint, bottom frosted dock with mobile-friendly ≥ 42 CSS px pills & safe-area inset).
  - Procedural WebAudio lush celestial shimmer pad (4 s stereo reverb, palette-shifted open voicings, sub hum, solar-wind whisper, shimmering harmonic bloom opening near bright protostars/cavities; after gesture only, `M` mutes).
  - Demo mode (`?demo`): cinematic sweeping glide down the sunlit golden canyon, cycling smoothly across all 3 palettes while showcasing towering golden gas rims, teal O-III cavities, and 6-point newborn stars.
- **Preserve**: strict parallel-run isolation — only `x/nebula-flight/*` is created/edited (`experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` folders untouched; no git/agentapi commands). Experience contract: `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `devicePixelRatio` cap, `R` reset, `M` mute, 0 console errors, ≥ 55 fps at 1280×720.
- **Proof**: `node tools/capture.mjs nebula-flight` exits 0; inspect `tmp/nebula-flight.capture.json`, `tmp/review/nebula-flight_*.jpg`, `media/nebula-flight.jpg`; live Playwright playtest without `?demo` at `1280×720` and `390×844` (driving real keyboard/mouse/touch controls, inspecting full-res screenshots in `$env:TEMP`); candid r/threejs critique + ≤ 2 polish passes.

## Inspiration
- JWST NIRCam & Hubble WFPC2/WFC3 imagery of the *Pillars of Creation* (Eagle Nebula, M16) and *Cosmic Cliffs* (Carina Nebula, NGC 3324).
- Horizon Zero Dawn / Sébastien Hillaire & Andrew Schneider volumetric cloud lighting (Henyey-Greenstein phase + powder multi-scattering + spectral optical depth).
- Sibling Celestial series (`x/black-hole`, `x/wormhole`): restrained spaced-caps typography, deep velvet indigo-black space backdrop, `HalfFloatType` HDR + tight `UnrealBloomPass` + hue-preserving extended Reinhard + luminance-weighted film grain.

## Review log
- **v1** (capture ok, 58.8 fps, `22.1 KB` gz, 0 errors, 0 warnings, `readyMs: 11958`):
  - **Major bug caught on frame inspection**: completely blown out pastel-white/cream across ~85% of viewport.
  - Root causes: (1) unnormalized 3D noise `R` channel (Worley + fbm mean ~0.62 vs `-0.44` offset) bloated every pillar by +3 units and buried the camera inside cloud; (2) `halo` term + `ceilY`/`dWall` enclosure + unattenuated `uLights[4]` radiance emitted > 1.5–5.0 HDR across empty space, which bloomed into milk; (3) `demo` switched to `CARINA` at 5.4 s right before the 40% poster snapshot (5.6 s).
  - Underlying sculpted pillar silhouettes & Canvas HUD dock rendered cleanly.
  - Scores v1: Hook 1 · Feel 2 · Clarity 2 · Perf 4 · Craft 1 → avg 2.0.
- **Polish 1** (capture ok, **59.0 fps**, worst `17.9 ms`, `22.0 KB` gz, 0 errors, 0 warnings; live playtest `1280×720` & `390×844` `LIVE_ERRS: []`):
  - **Candid r/threejs critique (ranked by impact/effort)**:
    1. *Washed-out sky & butter-yellow pillars*: `bloom.radius = 0.24` bled wide-mip yellow haze across the whole dark rift, turning midnight space into muted taupe `#72685e`; `rimGrad` lit the entire pillar front face instead of just the thin UV-facing PDR crust; low `S-curve` and pale `coreCol` prevented velvety dark silhouettes.
    2. *Stipple/screen-door dithering on cloud edges*: temporal IGN crawling on coarse `dt` left visible halftone dots across cliff faces (`nf_desk_carina.png`).
    3. *Domain-warp wood-grain marbling*: `warp = 2.6` + sharp `n2.g` ridge cuts sliced stretched streaks across the right foreground column.
    4. *Monochrome yellow lacking O-III teal & H-α crimson separation* in `PILLARS`, and cotton-candy pink cast in `HELIX`.
    5. *HUD contrast over bright yellow edges* (top-left subtitle & top-right telemetry).
    6. *Hero stars slightly oversized near bottom corners* (`170px` max clamp overlapped dock edge).
    7. *Free-fly could clip right into pillar walls* (`|x| <= 11.5` vs pillar faces at `±4.8`), seen in live Carina/Helix screenshots.
  - Scores after Pass 1: Hook 3 · Feel 4 · Clarity 3 · Perf 5 · Craft 2 → avg **3.4**.
- **Polish 2**: set `UnrealBloomPass` `radius = 0.0` + `threshold = 1.12` + tight `bloomFactors [1, .42, .14, .03, 0]`; anchored dark obsidian/espresso `coreCol` (`~0.012`), saturated amber/copper/ruby `rimCol`, jewel teal `cavityCol`, rich crimson `wispCol`, and stronger `S-curve (0.42)`; restricted `rimPower` strictly to thin outer skin (`core < 0.56`) + height boost; static IGN + 64 tighter steps + stronger bilateral-aware 5-tap smoothing; halved domain warp to `1.35` & smoothed erosion with `n2.r`; unrolled cavity lights `uL0`/`uL1` for clean HLSL compile; added translucent top cinema scrim behind HUD text; capped hero star size to `108px` with sharper spikes; widened `P0–P6` corridor and buffered free-fly `|x| <= 4.6` so flying stays monumental and never buries the lens.
  - Capture ok (58.9 fps, `22.3 KB` gz, 0 errors). Breakthrough visuals — deep midnight-teal starfield, jewel O-III teal + molten gold pillars, sapphire Carina cliffs, aquamarine-ruby Helix eye — **but** revealed concentric raymarch zebra contour stripes on curved side walls (`t` entry jitter `0.28` was smaller than `dt` at far `t`, and `outerSkin` was too narrow).
- **Raymarch step-slicing bugfix** (targeted fix, not a third polish pass): capped `dt = min(dt, 0.34)` strictly once inside the cloud shell (keeping fast analytic skipping across empty sky), shifted entry-phase jitter proportional to local `dt` on first cloud contact (`hitCloud`), and widened `outerSkin` / `core` falloff smoothly (`smoothstep(0.22, 0.92, core)`). Eliminated 100% of zebra striping and dropped MP4 noise from `5.4 MB` → `1.9 MB` of silky volumetric gas.

## Final scores
Hook **5** · Feel/juice **4** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 4.8, shipped**.
- Final capture (`node tools/capture.mjs nebula-flight --seconds 14`): `ok: true`, **`59.1 fps`** (RTX 5080, vsync-bound), worst frame **`20.7 ms`**, **`22.3 KB` gzip** (`22,882` B gz / `67,872` B raw), **`0` errors**, **`0` warnings**, `readyMs: 11434`.
- Live interactive playtest (no `?demo`, desktop `1280×720` + mobile `390×844`): **`LIVE_ERRS: []`**, smooth drag/WASD/wheel/`1`–`3`/`Space`/`M`/`R` response, crisp portrait canyon framing and ≥ 42 CSS px 2-row mobile dock verified visually (`nf2_desk_pillars.png`, `nf2_desk_carina.png`, `nf2_desk_helix.png`, `nf2_mob_pillars.png`; deleted from `$env:TEMP` after inspection).

## Interesting things discovered / created
- **Hardware 3D noise + exact periodic Z-wrapping**: baking a mean-normalized `64³` RGBA `Data3DTexture` once on CPU (~40 ms) gives billow fbm + inverted Worley (`R`), ridges (`G`), fine filaments (`B`), and porous knots (`A`) in **one hardware trilinear fetch** in WebGL2 (`glslVersion: THREE.GLSL3` `sampler3D`). Making Z noise frequencies exact integer multiples of `1 / PZ` (`PZ = 64`) and wrapping pillar deltas `mod(a - b + 32, 64) - 32` yields mathematically seamless infinite canyon fly-throughs.
- **Channel mean-normalization prevents SDF bloat**: combining value fbm + inverted Worley pushed the `R` mean above `0.6`, which silently inflated every pillar by `+3` units and trapped the camera inside fog on v1. Normalizing each channel to mean `0.50` / fixed std guarantees zero-bias sculpting.
- **Entry-phase jitter + capped in-cloud `dt` cures volumetric zebra rings**: fixed small start jitter (`0.28`) gets erased by analytic empty-space skipping and is smaller than far `dt`. Triggering a single jitter proportional to local `dt` on first cloud entry and capping `dt <= 0.34` inside the cloud shell eliminates concentric step-contour bands at almost zero extra GPU cost (opaque early-exit fires after ~3 units anyway).
- **Zero-radius `UnrealBloomPass` for Celestial deep space**: keeping `bloom.radius = 0.0` with steep `bloomFactors [1, .42, .14, .03, 0]` and `threshold = 1.12` prevents wide-mip haze from lifting midnight indigo sky to grey taupe.
- **CPU Beer-Lambert star reddening/occlusion**: marching 7–10 quick taps through the matching JS pillar SDF + CPU `Uint8Array` copy of the `64³` noise gives physically reddened ember-orange star extinction behind pillars with zero vertex-texture driver risk — driving crisp full-res JWST 6-point diffraction spikes & WebAudio shimmer swells.

## What to try next
- Volumetric god-ray crepuscular shafts slicing between the hero spires from the OB cluster above.
- Subtle embedded ruby-orange evaporating gaseous globule (EGG) knots glowing right inside pillar fingertips.
- Optional pointer-drag banking & roll-trim toggle for cockpit-style VR/cinema cruising.
