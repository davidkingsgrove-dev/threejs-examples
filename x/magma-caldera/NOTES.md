# Basalt & Fire (`magma-caldera`) — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js **Earth Unbound** experience in `x/magma-caldera/index.html` (+ this `NOTES.md`). Nocturnal Icelandic shield volcano caldera featuring sculpted crater ridges, instanced stepped hexagonal basalt columns, a two-phase flow-advected lava lake shader with drifting Voronoi cooling crust plates and Planck blackbody fissures, a surging central lava fountain with 1,600 GPU-kinematic ballistic cooling molten tracers and impact ripples, an under-lit billowing volcanic ash/steam plume, sweeping northern aurora twilight sky, procedural WebAudio (rumble, obsidian crackle, eruption boom, cavern reverb), and a post-bloom `CanvasTexture` HUD.
- **Owned paths**: `x/magma-caldera/index.html`, `x/magma-caldera/NOTES.md`.
- **Preserve**: did not touch `experiences.json`, `docs/*`, root `index.html`, `tools/*`, any other `x/*` directory, or git history. Experience contract: pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `setPixelRatio(Math.min(devicePixelRatio, 2))`, `PCFShadowMap`, `M` mute, `R` reset, `0` console errors/warnings, `>= 55 fps` at `1280×720`, `<= 26 KB` gzip.
- **Proof**: `node tools/capture.mjs magma-caldera --seconds 14` exited 0 (`0` errors, `0` warnings); Playwright interactive playtest without `?demo` at `1280×720` (eruption click, `1` SIMMER, `2` ERUPT + orbit drag) and `390×844` (`dpr: 2`); all capture + playtest frames visually inspected via `read_file`.

## Inspiration
- Iceland's Fagradalsfjall, Litli-Hrútur, and Holuhraun fissure eruptions at arctic blue-hour twilight.
- Giant's Causeway / Reynisfjara stepped hexagonal basalt columns under-lit by incandescent lava glow.
- `x/black-hole` technical lineage: Planck blackbody color ramp, variance-preserving two-phase flow-map crossfade, `HalfFloatType` `EffectComposer` + tight high-threshold `UnrealBloomPass` (`bloomFactors` falloff + hue-preserving extended Reinhard grade), and crisp post-bloom `CanvasTexture` HUD.

## Review log
- **v1** (fixed missing `/build/` in import map; capture ok, `59.1 fps`, `34.2 ms` worst frame, `25,983` B gz, `0` errors / `0` warnings):
  - Issues found visually (capture + 6 playtest PNGs): (1) inverted winding in `makeHexGeo()` made basalt columns inside-out hollow prisms with pale lavender walls; (2) outer crater rim rose inside camera orbit and clipped across foreground (`desk_dusk_load.png`, `mob_dusk.png`); (3) giant orange ash billboards + overly wide Voronoi cracks blew out the entire scene into orange haze, hiding the arctic sky and aurora; (4) `ConeGeometry` bombs looked like flat paper triangles; (5) horizontal sine striping on basalt looked artificial; (6) file was tight against the 26 KB gzip ceiling.
  - Scores (v1): Hook 2 · Feel/juice 3 · Clarity 4 · Perf/robustness 4 · Craft 1.5 → **avg 2.9**.
- **Polish 1** (capture ok, `59.2 fps`, `28.5 ms` worst frame, `21,314` B gz, `0` errors / `0` warnings):
  - Fixed CCW winding on `makeHexGeo()`, verified crater terrain & lava lake `+Y` winding, pushed crater walls outside camera orbit (`r > 36 m`), lowered Voronoi crack widths (`~78%` dark obsidian crust), tightened `UnrealBloomPass` (`threshold 1.15`, `radius 0.22`, `bloomFactors [1, .48, .18, .05, .01]`), refined `magma()` Planck curve (`pow(h, 2.15)`), replaced cone bombs with elongated spheres, compactly cleaned code down to `20.8 KB` gz.
  - Remaining issues (capture + 6 playtest PNGs): (1) basalt rim formed detached boxy uniform-height clusters with bright grey tops; (2) back ridge was too tall, hiding most of the aurora & stars; (3) spheres at `0.068` radius still read thick like orange confetti/petals; (4) spatter cone had flat camo-like blotches; (5) concentric lava rings just around the cone looked slightly geometric.
  - Scores (Polish 1): Hook 4 · Feel/juice 4 · Clarity 5 · Perf/robustness 4 · Craft 3 → **avg 4.0**.
- **Polish 2** (final — capture ok, **`58.9 fps`**, **`22.4 ms`** worst frame, **`21,357` B gz / `20.9 KB`**, **`11,422` ms** ready, **`0` errors**, **`0` warnings**; RTX 5080 D3D11):
  - Replaced blocky clusters with a continuous organic stepped basalt amphitheater sunk deep (`ty + 5.5`), darkened wet-slate caps & switched grain to vertical fracture detail; lowered horizon mountain peaks (`10–20 m`) and boosted twin sweeping emerald-teal/violet aurora ribbons; narrowed ballistic bombs to razor-sleek `0.036` liquid-fire tracers with HDR tip boost (`mix(1.15, 4.85, pow(vTemp, 1.45))`); replaced spatter cone blotches with thin ridged molten cascade rivulets; warped radial lake heat profile with `fbm` to break bullseye rings; deepened `ERUPT` sky to preserve cold sapphire-indigo contrast; enriched under-lit plume glow.
  - Desktop + `390×844` mobile playtest (`dpr: 2`): `ok: true`, `0` errors, `0` warnings; click eruption shock ring + reticle, `1 SIMMER`, `2 ERUPT`, orbit drag, and responsive 2-row 42 CSS px mobile dock all verified cleanly.

## Final scores
- **Hook in 5 s**: 5
- **Feel/juice**: 5
- **Clarity**: 5
- **Performance/robustness**: 4 (vsync-bound `58.9 fps`, `22.4 ms` worst frame, `0` errors/warnings, `11.4 s` initial load/compile on RTX 5080)
- **Craft**: 4 (minor uniform chamfer-cap step silhouette on the outer basalt rim)
- **Average**: **4.6 / 5** — **shipped**

## Metrics
- **Raw / gzip**: `62,441` B raw / **`21,357` B gz (`20.9 KB`)** (under `26 KB` cap)
- **FPS / worst frame**: **`58.9 fps`** / **`22.4 ms`** (`1280×720`)
- **Ready time**: `11,422 ms`
- **Errors / warnings**: `0` / `0` (both capture and interactive desktop + mobile playtest)
- **Media**: `media/magma-caldera.mp4` (`5,234,538` B), `media/magma-caldera.gif` (`2,902,836` B), `media/magma-caldera.jpg`

## Interesting things discovered / created
- **Zero-CPU-rebuild ballistic tracers**: all 1,600 lava bombs run analytic parabolic kinematics (`aP0 + aV0*t + 0.5*g*t²`), instantaneous velocity alignment, dynamic velocity stretch (`1.6–7.5×`), and Planck blackbody cooling entirely in the vertex shader using instanced ring-buffer attributes, while queuing only occasional lake-surface splash ripples (`uRip[12]`) on impact.
- **Variance-preserving two-phase radial flow advection**: pairing outward radial flow + shoreline swirl with `1 / sqrt(w² + (1 - w)²)` contrast renormalization keeps dark obsidian Voronoi crust plate edges razor sharp through the crossfade period with zero smearing.
- **Winding-order catch on procedural right-handed Y-up polar rings**: `(a, b, c, b, d, c)` faces `+Y` for growing radius, whereas an inward-tapering cone requires `(a, c, b, b, c, d)` and vertical beveled hex prism faces require `[x1, y0, z1, x0, y0, z0, ...]`.
- **Cold-vs-hot HDR separation**: holding bloom threshold at `1.15` with custom `bloomFactors [1, .48, .18, .05, .01]`, hue-preserving extended Reinhard tone mapping, and deep sapphire-indigo twilight skies keeps dark cooled basalt obsidian crisp while making incandescent 1180°C fissures and flying sparks pop like long-exposure volcano photography.

## What to try next
- Irregular beveled top tilt/heights + vertex AO darkening at column seams on the outer basalt rim.
- Slight heat-shimmer refraction distortion just above the central vent throat.
- Shareable `?seed=` parameter for randomizing crater ridge silhouettes and islet placement.
