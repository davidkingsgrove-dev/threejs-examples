# Neon Infinite City Drive — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/neon-city-drive/index.html` (+ this `NOTES.md`). Endless instanced cyberpunk highway drive through a rain-slicked neon metropolis: 320 procedural multi-tier skyscrapers with world-scale shader-lit windows & vertical neon trims, 64 floating holographic billboards, 15 illuminated highway gantries, wet reflective midnight-asphalt shader with puddles, scattered raindrop ripples and live 12-vehicle anisotropic light reflections, 90 distant sky-spinners, 650 rain streaks, a primitive-built PMREM-lit hover-coupe with plasma exhaust rings & dual neon light-ribbons, oncoming/forward hover traffic with near-miss combos, holographic Nitro Gates, 3 camera views (`C`), 3 color palettes (`V`), `?seed=` determinism, procedural WebAudio synthwave bass/arp/engine/SFX, and post-bloom canvas HUD.
- **Preserve**: gallery (`index.html`), batch-1 shipped experiences, `tools/capture.mjs`, and full `AGENTS.md` contract (`three@0.188.0` import map, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, zero console errors).
- **Proof**: `node tools/capture.mjs neon-city-drive` exits 0 (`58.8 fps`, zero errors/warnings); inspected `media/neon-city-drive.jpg`, `tmp/review/neon-city-drive_1..4.jpg`, plus interactive Playwright verification without `?demo` at `1280×720` and `390×844` (zero errors).

## Inspiration
- Popular r/threejs synthwave & cyberpunk infinite highway demos (instanced night skylines, shader-lit windows, wet neon reflections).
- Blade Runner 2049 / Outrun / Distance hover-car framing and oncoming-lane risk/reward near-miss chains.

## Review log
- **v1** (`ok`, 57.6 fps, 18.7 KB gz): composition, curved highway, gantries, near-miss combos and Nitro Gates worked on the first try, **but** severe visual issues surfaced on frame review:
  1. Linear-space road tint `[0.05, 0.06, 0.12]` and building base `[0.025, 0.03, 0.065]` converted under ACES + sRGB into bright slate grey, and `UnrealBloomPass(0.68, 0.34, 0.68)` blew the whole skyline into milky mint-white fog.
  2. Sharp horizontal color seam across the road right under each gantry (`floor(wz/28.)` jumped at the bright peak instead of the dark midpoint).
  3. Default `PointsMaterial` rendered giant flat white square sparks.
  4. Oversized pale thruster cones overlapped the lower-center title card.
  Scores: hook 4, feel 4, clarity 3, perf 4, craft 2.
- **Polish 1** (`ok`, 58.6 fps, 17.7 KB gz): recalibrated all custom shaders for true linear HDR darkness (`road` `[0.004, 0.005, 0.011]`, buildings `[0.0025, 0.0032, 0.0078]`), tightened bloom (`0.44`, radius `0.22`, threshold `0.96`), fixed the gantry seam (`floor(wz/28. + 0.5)`), swapped sparks to a custom soft-core circular ember shader, sculpted compact plasma exhaust rings + jets, and moved the HUD/title onto crisp dark-glass pills. Huge contrast jump, **but** frame inspection caught two subtler bugs:
  1. Some close-up building window panes showed speckled rainbow static — `varying float vSeed` barycentric interpolation jitter (`±1e-6`) got amplified 43,758× inside `sin(...)*43758.5453`, flipping `step(0.52, rh)` per pixel!
  2. Demo autopilot clipped traffic twice (`SHIELD SCRAPE!`) because it evaluated target lane X without checking blocking cars along the lateral path between `carX` and `cx`.
  3. Puddle ripples formed a slightly uniform grid.
- **Polish 2** (`ok`, 58.8 fps, 18.1 KB gz; desktop + mobile interactive play-test `ok`, zero errors):
  - Fixed all window/billboard static by passing integer IDs (`aSeed = i + 1`, `sid = floor(vSeed + 0.5)`) into a precision-safe dot-product hash (`fract(p*0.1031)`). Every window pane is now razor-sharp and static-free.
  - Added continuous lateral path-clearance checks to demo autopilot (zero scrapes across the entire clip, clean near-miss spark showers and Nitro Gate runs).
  - Added `RoomEnvironment` PMREM so the obsidian hover-coupe and canopy catch metallic city sheen; tucked plasma cones cleanly inside the exhaust rings; scattered puddle ripples organically; lowered post-process film grain for cleaner H.264 output.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 4 · Perf/robustness 5 · Craft 5 → **avg 4.8, shipped**.
Final capture: `ok: true`, `58.8 fps` (vsync-bound on RTX 5080), zero errors/warnings, `18.1 KB` gzip (`54.4 KB` raw).

## Interesting things discovered / created
- **Interpolated varying float + `sin()*43758` window static**: Passing a float instance seed as a `varying` into a `sin(dot)*43758.5453` hash amplifies sub-ULP barycentric rasterizer jitter across a quad into ~0.05 hash variance, causing speckled static inside individual procedural windows near a threshold. Snapping `sid = floor(vSeed + 0.5)` with integer instance IDs and a precision-safe hash eliminated 100% of the artifact.
- **Curved-world reflections without planar render passes**: Evaluating wet-road puddles, gantry bands, horizon sun shimmer, and 12 live anisotropic traffic-car reflection streaks in canonical flat track space `(x, z)` *before* applying the shared view-space curve (`mv.x += mv.z²·uCurve; mv.y -= mv.z²·uDrop`) lets the entire elevated highway and all its reflections bend dynamically with zero extra render passes and exact lane collision math.
- **Gantry reflection phase alignment**: Using `floor(wz/step + 0.5)` matched to `abs(fract(wz/step + 0.5) - 0.5)` shifts the color index transition to the dark midpoint between gantries instead of right across the specular peak.

## What to try next
- Dynamic weather transitions (light drizzle → cyberpunk thunderstorm with lightning flashes illuminating the skyline).
- Elevated cross-highway monorail train roaring overhead across the gantries.
- Ghost-car replay of your personal best run stored in `localStorage`.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `68,912` B raw / **`25.0 KB` gz** (`24,951` B) · **`57.9 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: `HalfFloatType` `EffectComposer` HDR bloom; extruded wedge hover-coupe with antigrav thruster discs, sequential turn signals & rear wet-mist spray; `CURVE_APPLY` on trails/sparks/rain/cones/monorail/blimp; oncoming headlight cones; sheet lightning; elevated glowing **Maglev Monorail**.
- **UI/UX & Mobile**: Fixed missing `hudTex.dispose()` on resize, `scheduleMusic()` tab-resume note storm, and `spawnTraffic` lane separation + swept hit checks; fixed microscopic portrait HUD (`>= 10 CSS px`) and widened portrait chase camera (3+ lanes visible); decoupled touch steering from boost with dedicated multi-touch `NITRO` button (`76 CSS px` mobile) & bottom-left `PAUSE` (`P`/`Esc` + `visibilitychange`); added clickable `CAM`/`THEME`/`RADIO`/`SND`/`RESET` pills (`>= 42 CSS px` mobile, safe-area aware); fixed first-click audio inversion & `cancelScheduledValues`; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
- **Pop-Culture Homages**: *Back to the Future* **88 MPH / 1.21 GIGAWATTS** twin blazing flame tracks + arc flash; **NEO-TOKYO RED (*Akira*)** & **THE GRID (*Tron: Legacy*)** bonus themes; *Blade Runner* off-world blimp with sweeping searchlights; **K.I.T.T.** red scanner sweep; 3-groove Synthwave Radio (`Nightcall 100`, `Outrun 118`, `Grid Pulse 128`).
