# Comet — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Celestial series experience `x/comet/index.html` (+ this `NOTES.md`).
  A physically-inspired interactive 3D comet simulation matching the Celestial visual language (`x/black-hole`):
  deep velvet space skybox (Milky Way, dust lanes, blackbody stars, distant galaxies), `HalfFloatType` HDR
  `EffectComposer`, tight `UnrealBloomPass`, hue-preserving extended Reinhard tone curve, subtle film grain + vignette,
  and a post-composer `CanvasTexture` HUD (spaced-caps title, live telemetry, interactive presets, sliders, fading hint).
  - **Physics**: true Keplerian elliptical orbit solving `M = E - e·sin(E)` each frame (Halley-Newton solver with
    high-eccentricity starter so `e → 0.94` converges cleanly) around a glowing procedural Sun; exact vis-viva velocity
    `v = 29.7847 · √(2/r - 1/a)` km/s and visible Kepler's 2nd law acceleration & equal-area sweep wedge.
  - **Nucleus & Jets**: sculpted bilobed rocky-ice potato (67P-inspired contact binary) with ridges, fracture canyons,
    craters, dark carbonaceous crust, exposed icy glints, and sunlit thermal sublimation vents erupting volumetric
    anti-sunward outgassing jets rotated dynamically in and out of sunlight.
  - **Dual Tails & Coma (`1/r²` scaling)**:
    1. Straight cyan-blue **Ion (Plasma) Tail** aligned anti-sunward (`+r̂` + slight velocity aberration) with fast
       drifting solar-wind filament streamers and plasma knots.
    2. Broad curved golden-ivory **Dust Tail** constructed from multi-stratum analytical Keplerian lookback syndynes
       (radiation pressure `β` separating heavy vs fine grains along the comet's past orbital arc).
    3. Iridescent emerald-cyan **C2 Coma** bow-shock halo + dense inner sublimation glow.
  - **Interaction**: drag to orbit, scroll/pinch zoom (continuous Rosetta close-up → dual-tail hero view → full ellipse),
    interactive **Eccentricity** and **Orbit Scrub** canvas sliders, `1`–`3` presets (`1` Halley-class, `2` Hale-Bopp
    Great Comet, `3` Sungrazer Extreme), `V` follow/system view toggle, `Space` pause/play, `R` reset, `M` mute.
  - **Audio**: procedural WebAudio crystalline icy shimmer + rising solar-wind roar & sub-bass surging at perihelion
    passage through a stereo convolution reverb (starts only after user gesture; demo stays silent).
- **Preserve**: strict parallel-run isolation — only `x/comet/*` is edited; gallery, `experiences.json`, `docs/*`,
  `tools/*`, and all other experiences remain untouched. Contract: `three@0.188.0` import map, `<link rel="icon" href="data:,">`,
  `?demo` attract mode, `window.__ready`, mouse + keyboard + touch, resize-safe, DPR cap `<= 2`, `R` restart, `M` mute,
  0 console errors, `>= 55 fps` at 1280×720, `<= 30 KB` gzip ideal.
- **Proof**: `node tools/capture.mjs comet` exits 0; inspect `tmp/comet.capture.json`, `tmp/review/comet_*.jpg`, and
  `media/comet.jpg`; play without `?demo` via throwaway Playwright script at 1280×720 and 390×844 and inspect full-res
  screenshots; candid r/threejs critique + 5-point rubric + up to 2 polish passes.

## Inspiration
- Sibling Celestial visual language: `x/black-hole` (HDR soft-knee, tight bloom, velvet space, restrained HUD).
- ESA *Rosetta* imagery of Comet 67P/Churyumov–Gerasimenko (bilobed rocky-ice nucleus, fractured cliffs, sunlit jets).
- Photographs of Comet Hale-Bopp (1997), Comet NEOWISE (2020), and C/2022 E3 ZTF (emerald C2 coma, electric cyan plasma
  streaks, broad curved golden dust fan).
- Finson–Probstein syndyne/synchrone dust tail mechanics and classic Keplerian orbital visualizers.

## Review log
- **v1** (`capture ok: 59.2 fps`, `worstFrameMs: 19.8 ms`, `0` errors, `0` warnings, `88,492` B raw / `26.8 KB` gz; live playtest 1280×720 & 390×844 `0` errors):
  First hit a frame-1 negative `dt` bug (`now < last` made `% 1` negative into `st.spine[-1]`), fixed via `dt = clamp((now - last)/1000, 0, 0.05)` and modulo wrap guard.
  **Candid r/threejs critique (v1):**
  1. *(Critical)* Sun-Comet whiteout & blown-out green coma: fixed world camera azimuth let the comet swing straight across the Sun, stacking `sunFlare + corona + bowSprite + coma` into a flat mint-white fireball; `comaOuter` flooded Rosetta close-ups in green haze.
  2. *(Critical)* Dust tail curved across the Sun & folded back on itself: evaluating `P_past` with large `lookM` and non-monotonic `1/r_past^1.1` push caused the dust tail to bend sunward and form a sharp vertical hairpin caustic seam (`comet_4.jpg`, `desk_closeup.png`, `desk_system.png`).
  3. *(High)* Nucleus nightside bounce was too strong and crater fractures looked soft up close.
  4. *(Medium)* Space sky nebula haze felt slightly cloudy near bright glare (`bloom threshold 1.0` lifted background dust); Kepler ellipse & equal-area wedge could read cleaner.
  Scores: Hook 3 · Feel 4 · Clarity 3 · Perf 5 · Craft 3 → **avg 3.6**.

- **Polish 1** (`capture ok: 59.0 fps`, `worstFrameMs: 20.0 ms`, `0` errors, `0` warnings, `89,383` B raw / `27.1 KB` gz; live playtest `0` errors):
  - Replaced `P_past` hairpin dust solver with **monotonic Finson–Probstein anti-sunward syndynes** blending `+r̂` with orthogonal backward orbital lag `lagOrtho` across 3 dust strata — guaranteed V-fan with zero folds or sunward crossings at all orbital angles.
  - Switched `FOLLOW` camera to **Sun-relative azimuth** (`side = r̂ × orbN` so `camera.right = +r̂`: Sun stays cleanly on one side, comet center-left, dual tails sweeping diagonally across the frame throughout perihelion!).
  - Restrained coma radii/gains + added **close-up camera clarity fade** (`(cDist - 2.8)/5.2`), tightened `UnrealBloomPass` (`threshold 1.25`, `radius 0.22`, `strength 0.32–0.36`), darkened sky nebula for Interstellar velvet contrast, deepened nucleus crust/terminator contrast.
  - **Remaining issues spotted on live playtest (`desk_closeup.png`)**: `wedgeMesh` sliced diagonally across close-up rock and read like a sunward cone in Follow view; `CylinderGeometry` jets flared into hollow trumpet rings at `t = 1`; per-vertex `aIce` looked blobby up close; ion root clipped bright white; Sun disc looked flat white inside bloom.

- **Polish 2 (final)** (`capture ok: 59.2 fps`, `worstFrameMs: 20.4 ms`, `0` errors, `0` warnings, `89,995` B raw / `27.4 KB` gz; live playtest 1280×720 & 390×844 `0` errors):
  - Hid `wedgeMesh` cleanly in `FOLLOW`/close-up view (`wFade` active only in `SYSTEM` view or zoomed out `d > 34`); pulled System view camera back (`82` desktop / `104` mobile) to frame the full Halley ellipse cleanly.
  - Rebuilt outgassing jets as silky tapered vapor cones (`pow(1 - t, 2.55) * exp(-t * 1.9)`, softened Fresnel `pow(..., 1.85)`) with zero ring caps and gentler anti-sunward sweep.
  - Added high-frequency **fragment-shader ice fracture veins & rocky regolith micro-relief** (`fbm(vLP * 26)` + `54` + ridged vein mask) to `nucleusMat` so Rosetta close-ups stay razor-sharp.
  - Elevated hero camera (`el = 0.36`) to widen visual separation between the straight electric-cyan ion beam and broad curved golden-ivory dust fan; cooled ion core peak (`0.54 → 0.38`) and deepened Sun photosphere granulation + limb darkening (`limb = pow(mu, 0.64)`).
  - Pulled mobile portrait distance to `29.0` for balanced Sun-edge framing.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **4** → **avg 4.8, shipped**.
Final capture: `ok: true`, **`59.2 fps`** (`worstFrameMs: 20.4 ms`), `0` errors, `0` warnings, **`27.4 KB` gzip** (`27,365` B), `89,995` B raw, RTX 5080 (ANGLE D3D11).

## Interesting things discovered / created
- **High-eccentricity Halley–Kepler solver**: pairing a Danby/Prussing cube-root starter near `M ≈ 0` with 9 clamped Halley iterations converges `M = E - e·sin(E)` cleanly across `e = 0.25–0.92`, driving real vis-viva `v = 29.7847 · √(2/r - 1/a)` km/s and visible Kepler's 2nd law whip around perihelion.
- **Hairpin-free Finson–Probstein syndynes**: projecting backward velocity orthogonal to `r̂` (`lagOrtho = normalize(-v - r̂(-v·r̂))`) and bending `r̂·d + lagOrtho·d·(a·u + b·u²)` across 3 grain-size strata guarantees a lush, monotonic curved golden dust fan that never folds into a caustic seam or points across the Sun — even during blistering `0.26 AU` sungrazer passes.
- **Sun-relative Follow Camera (`side = r̂ × orbN`)**: keeping camera azimuth anchored to the comet–Sun basis lets users orbit freely 360° while ensuring the Sun never swings unexpectedly behind the comet nucleus into an additive whiteout.
- **Crossed-ribbon + hollow-sheath volumetric tails**: 3 rotated ribbon planes (`0°, 60°, 120°`) with grazing-angle fade (`smoothstep(.04, .58, |n·v|)`) plus a subtle cylindrical plasma sheath read as true 3D volume from broadside, 3/4, and end-on angles.
- **Rosetta close-up clarity fade**: gently fading outer/inner coma shells and bow-shock sprites as `camDist → 2.8` lets close-up zoom transition seamlessly from blazing deep-space spectacle to stark rocky fractured craters and sparkling ice veins.

## What to try next
- Subtle anti-tail illusion when Earth/camera crosses the orbital plane near perihelion.
- Dramatic plasma disconnection events (transient kink breaking away down the ion tail triggered by solar flare pulses).
- Interactive solar flare button (`F`) triggering a CME wave that accelerates down the ion tail with bright aurora-like ripples.
- Optional compact code golf pass (splitting verbose shader comments/formatting could trim raw size well under 45 KB).
