# Living Star — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Celestial series experience `x/sun-surface/index.html` (+ this `NOTES.md`). Dramatic close-up of a living main-sequence star featuring:
  - Multi-scale 3D convective granulation & supergranulation plasma shader (variance-preserving two-phase flow-map crossfade over 3D Voronoi/cellular convection + domain-warped fBm in sphere-direction space — zero polar seam), sunspot umbra/penumbra active regions with Joy's-Law bipole pairs and surrounding faculae/plage brightening, and wavelength-dependent physical limb darkening.
  - Simmering chromospheric spicule shell and analytical ray-distance volumetric corona with rotating helmet streamers and polar plumes.
  - Sculpted 3D magnetic prominence loops (twisted dipole arches of translucent additive plasma tubes with bidirectional flowing shader filaments) anchored directly between sunspot pairs; snap and lift open during magnetic reconnection eruptions.
  - Interactive **Solar Flare & Coronal Mass Ejection (CME)**: click/tap directly on the solar disk (or press `Space` / click `FLARE / CME`) to fire a white-blue two-ribbon flare, surface Moreton shockwave ripple, snapping prominence arch, expanding billowing volumetric plasma shell + 200 noise-eroded cloud puffs + 720 ejected streak particles.
  - Drag orbit, scroll/pinch zoom, spectral preset toggle (`1` Solar G2V / `2` Red Dwarf M / `3` Blue Giant O) with smooth morphing, `R` reset, `M` mute.
  - Procedural WebAudio deep convection rumble drone + distance-coupled magnetic hum + magnetic crackle / coronal shock swell / reverb roar after a user gesture (silent in `?demo`).
  - Post-composer `CanvasTexture` HUD matching `x/black-hole` (spaced-caps title, accent spectral readout, live K & CME velocity telemetry, pulsing active-region cue, fading hint, bottom frosted pill dock).
- **Preserve**: strict parallel-run isolation — only `x/sun-surface/` is written; gallery, `experiences.json`, `docs/*`, `tools/`, and all other experiences remain untouched. Experience contract: `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready`, mouse/keyboard/touch, resize-safe, `pixelRatio <= 2`, `R` restart, `M` mute, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip ideally.
- **Proof**: `node tools/capture.mjs sun-surface` exits 0; inspect `tmp/sun-surface.capture.json`, `tmp/review/sun-surface_*.jpg`, and `media/sun-surface.jpg`; playtest *without* `?demo` in Playwright (`channel:'chrome'`) at 1280×720 and 390×844 driving real controls; write candid r/threejs critique, score 5-point rubric, apply ≤ 2 polish passes, re-capture.

## Inspiration
- NASA Solar Dynamics Observatory (SDO) AIA 171 Å / 304 Å / HMI continuum imagery of X-class two-ribbon flares, coronal rain loops, and boiling granulation.
- Danny Boyle's *Sunshine* (2007) — dramatic curved solar limb filling the frame with blazing contrast against velvet black space.
- Celestial sibling `x/black-hole` — deep velvet space backdrop, Planck blackbody chroma, variance-preserving two-phase flow-map advection, HDR linear `HalfFloatType` + tight `UnrealBloomPass` + hue-preserving Reinhard soft-knee tone curve + luminance-weighted film grain, and post-composer `CanvasTexture` HUD language.

## Review log
- **v1** (capture exited 1, 58.7 fps, 22.9 KB gz):
  - **Defect**: `varying vec2 vUv, vN, vWorldPos;` declared `vN` and `vWorldPos` as `vec2` in the prominence loop fragment shader, preventing all 14 arches from compiling.
  - **Visual critique**: massively overexposed cream-white photosphere washed velvet space into peach/blue haze; `dir * 13.5` Voronoi cells looked like large flat stained-glass tiles; bright left limb made the white HUD unreadable; boxy open-mouth CME cylinder looked clipped on the left limb; `Blue Giant O` washed pale cyan.
- **Polish Pass 1** (capture ok, 0 errors, 0 warnings, 58.8 fps, 21.2 KB gz) + **Live Playtest** (desktop 1280×720 + mobile 390×844, 0 errors):
  - Fixed prominence varying declaration (`varying vec3 vN, vWorldPos;`); calibrated SDO multi-stop HDR linear color ramps + tight `UnrealBloomPass` (`radius: 0.12, threshold: 1.02, bloomFactors: [0.95, 0.44, 0.14, 0.035, 0.01]`); tightened convection frequency (`dir * 27–28` + domain warp + `fbm4` fibrils); reframed camera lower (`camUpV` offset) so `LIVING STAR` sits over dark space; switched CME to closed displaced icosahedra.
  - **Candid r/threejs critique (ranked by impact/effort)**:
    1. *CME shell silhouette*: `pow(1 - abs(dot(N, V)), 1.65)` accentuated polygon silhouettes, looking like a hard plastic/cellophane egg on front-disk clicks and trailing balloons.
    2. *Prominence loop height*: `archH = 1.65–1.92` × `1.38` pinched into tall "bunny ears" clipping the top viewport edge.
    3. *Starfield bloom puff*: bright background stars crossed bloom threshold `1.02`, so bumping `bloom.strength` during flares puffed background stars into soft bokeh.
    4. *Intergranular lane contrast*: slightly too dark/crisp (`laneCol = 0.065`), reading like cracked mud instead of glowing molten ember plasma.
    5. *HUD contrast over bright orbits*: dragging a blazing limb behind the top-left title weakened contrast slightly.
    6. *Moreton shockwave hue*: slight pastel pink cast under solar amber-white.
  - Scores after Pass 1: Hook 3.5 · Feel/juice 4 · Clarity 4 · Perf/robustness 5 · Craft 3.5 → **avg 4.0**.
- **Polish Pass 2** (capture ok, 0 errors, 0 warnings, **58.9 fps**, worst frame 87.5 ms, **21.9 KB gz**) + **Live Playtest** (desktop 1280×720 + mobile 390×844, 0 errors):
  - Feathered CME cloud shells to **zero** at grazing edges (`smoothstep(0.08, 0.78, ndv)`) and added **200 rotating fBm volumetric plasma cloud puffs** expanding along the snapping flux rope alongside 720 incandescent spark particles.
  - Reshaped prominence loops to rounded SDO horseshoe arches (`pow(sin(t*π), 0.56)`, `archH = 0.78–1.12`) with softer translucent filament walls (`pow(abs(dot(N, V)), 1.42)`).
  - Clamped background sky star luminance `<= 0.88` linear (below bloom threshold) so flares never puff background stars.
  - Softened/warmed intergranular convection lanes (`laneCol = [0.22, 0.042, 0.004]` for G2V) into glowing molten ember plasma.
  - Added subtle top-band dark gradient scrim in `drawHud` and refined close-up framing (`HERO_D = 9.25`, `camUpV * 1.25`).
  - Re-tinted Moreton shockwave warmer amber-white-blue.
  - Result: `sun-surface_3.jpg` (snapped prominence legs, X-class two-ribbon flare, molten convection, sunspot umbra/penumbra, velvet black space), `sun-surface_4.jpg` (electric cobalt-sapphire O5V Blue Giant), and `sun2_mob_idle.png` (unclipped rounded arches framing the portrait viewport cleanly) all read with crisp SDO drama.

## Final scores
Hook **4.5** · Feel/juice **4.5** · Clarity **4.5** · Perf/robustness **5.0** · Craft **4.5** → **avg 4.6, shipped**.
Final capture: `ok: true`, `58.9 fps` (vsync-bound on RTX 5080 D3D11), `0` errors, `0` warnings, `22,382 B` (**21.9 KB** gzip).

## Interesting things discovered / created
- **Soft-feathered volumetric shell + puff hybrid**: when rendering erupting CME plasma, highlighting mesh grazing edges (`1 - |N·V|`) exposes polygonal silhouettes like a plastic bag. Inverting the falloff to fade to zero at grazing angles (`smoothstep(0.08, 0.78, |N·V|)`) and layering 200 noise-rotated additive cloud puffs produces billowing organic plasma clouds with zero boxy seams.
- **Bloom-threshold decoupling for starfields**: keeping sky stars strictly `<= 0.88` linear while `UnrealBloomPass` threshold sits at `1.02` guarantees flare-triggered bloom spikes energize *only* the photosphere/corona/CME, never swelling distant stars.
- **Variance-preserving two-phase boiling convection**: crossfading two domain-warped 3D Voronoi cell phases normalized by `1 / √(w² + (1-w)²)` eliminates mid-crossfade mush while giving true continuous solar bubbling with zero polar seam.
- **Analytical BackSide K-corona**: evaluating closest-ray-approach distance `b = |pClose|` on a `BackSide` outer sphere (`depthTest: true, depthWrite: false`) renders smooth helmet streamers and equatorial plumes at any zoom level with zero raymarch loops and zero haze over the front disk.

## What to try next
- Velocity-aligned elongated spark streaks (`InstancedMesh` or line segments) instead of point sprites for ejecta sparks closest to the camera (`media/sun-surface.jpg` still shows a few larger soft round bokeh sprites near the left limb).
- Bake a lightweight dynamic magnetic-field potential texture or subtle **solar granulation radial displacement** near the grazing limb for close-up parallax.
- Optional EUV filter mode toggle (`4` AIA 171 Å gold / 304 Å crimson extreme-UV view).
