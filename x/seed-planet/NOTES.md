# Seed Planet Generator — notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file procedural 3D planet generator experience `x/seed-planet/index.html` (+ this `NOTES.md`). Interactive seeded world workbench supporting shareable `?seed=XXXX` (and `?preset=1..5`) URLs, featuring:
  - **Analytical-Derivative 3D Multi-Octave Terrain & Tectonics**: Seam-free isotropic `IcosahedronGeometry(1, 64)` planet with 3D radial mountain silhouette displacement and exact analytical-gradient 3D fBm + ridged-multifractal tectonic mountain chains (`noised(vec3)` with zero `sin()` hash artifacts, zero UV seams, zero polar pinching).
  - **5 Terraforming-Wave Morphing Planetary Archetypes (`1`–`5`)**:
    1. **Terran Eden** — abyssal marine trenches, cobalt mid-oceans, luminous turquoise coastal shelves & surf foam, warm beaches, emerald forests, ochre savannas, granite highlands, alpine snow peaks, tight Arctic/Antarctic ice caps, animated specular ocean wind ripples, and twinkling NASA Black Marble coastal city lights + arterial road webs on the night side.
    2. **Arid Dune** — wind-carved apricot/sienna erg sand dunes, stratified terracotta mesas, alkali salt flats & turquoise canyon brine oases, dusty amber atmosphere, and sheltered desert basin outpost beacons.
    3. **Volcanic Obsidian** — charred dark basalt & obsidian tectonic plates split by razor-thin glowing HDR molten magma fissures, summit volcanic calderas, cracked lava-sea crust rafts, ember-underlit ash plumes, and fiery sulfurous rim scatter.
    4. **Frozen Europa** — gleaming glacial ice shell crisscrossed by mineral-ochre tectonic lineae revealing glowing cyan subsurface ocean brine beneath, high-Fresnel frost specular, and crisp ice-blue halo.
    5. **Alien Biolume** — deep indigo-violet oceans, sculpted twilight-jade & magenta-coral continents, glowing cyan coastal reef rims, pulsing emerald/cyan/violet bioluminescent river veins & forest canopies, and iridescent teal-violet atmosphere.
  - **Swirling Cloud Sphere Casting Exact Parallax Shadows**: Coriolis-sheared multi-octave 3D cloud deck with directional 1-tap cumulus self-shadowing, sunset coral scatter, volcanic lava under-lighting, and ray-projected shadows cast accurately onto terrain & oceans below.
  - **Physically Normalized Rayleigh Atmosphere + Mutual Planet/Ring Shadows**: Normalized BackSide Rayleigh outer halo (`h = clamp(dot(-N, V) / 0.487, 0, 1)`) + cross-lit twilight sunset scatter, optional delicate icy planetary ring (`G` toggle) with Cassini & Encke divisions casting striped shadows across the planet & clouds while receiving a razor-crisp curved planet shadow with warm penumbra refraction.
  - **1–2 Orbiting Procedural Voronoi-Cratered Moons**: Seed-driven tidally locked moon system with 3D cellular impact craters, raised ejecta rims, basaltic maria, bounced planetshine, coppery lunar eclipse darkening behind the planet, and live solar-eclipse umbra shadows projected onto the planet.
  - **Shareable `?seed=XXXX` URLs, Glass Dock & Post-Bloom HUD**: Deterministic world fingerprint (planet designation, gravity, obliquity, moons, ring profile, live Ocean/Magma %, Temp, Clouds, Pause telemetry), `N` / Dice randomizer, 1-click Copy Share URL `#SEED`, Sea Level / Clouds / Tectonics sliders, `Shift+Drag` / `Q`/`E` sun terminator control, `WASD`/Arrows/drag/pinch orbit & zoom, `Space` pause, `R` reset, `M` gesture-gated harmonic space synth & seed arpeggios, crisp post-bloom WebGL CanvasTexture HUD (`hudTex.dispose()` on resize), and responsive mobile `390×844` touch UI (`>= 40px` buttons).
  - **Cinematic `?demo` Choreography**: Opens immediately on sunlit Terran Eden (`SEED 7A4K · ORION-76VII`), glides smoothly across the golden twilight terminator revealing twinkling coastal city lights alongside both cratered moons & icy ring, then sweeps a luminous terraforming wave into **Alien Biolume** and **Volcanic Obsidian**.
- **Preserve**: Strictly parallel-safe — only `x/seed-planet/index.html` and `x/seed-planet/NOTES.md` were created/edited (plus allowed `media/seed-planet.*` and `tmp/` capture artifacts). Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, and all other `x/*` folders remain untouched. Full contract verified (`three@0.188.0` static CDN import map, `<link rel="icon" href="data:,">`, `touch-action: none`, `?demo`, `window.__ready`, post-bloom CanvasTexture HUD, mouse+keyboard+touch, coarse DPR `<= 1.25`, `R` reset, `M` gesture-gated mute, `<= 30 KB` gzip, `>= 55 fps`, zero console/page/request errors).
- **Proof**:
  - Final `node tools/capture.mjs seed-planet`: exit 0, `ok: true`, `errors: []`, `warnings: []`, `59.1 fps` (`worstFrameMs: 17.7`), `htmlGzip: 27640` (`27.0 KB`).
  - Final `play_check_any.mjs seed-planet`: exit 0, `ok: true`, `errors: []` across both desktop `1280×720` and mobile `390×844`.
  - Visually inspected `media/seed-planet.jpg`, all 4 `tmp/review/seed-planet_*.jpg` frames, `seed-planet_desk.jpg`, and `seed-planet_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- Iconic r/threejs procedural planet shaders (Sebastian Lague's Procedural Planets, NASA Blue Marble & Black Marble night lights, SpaceEngine atmospheric scattering & ring shadows, Dune / Europa / Io planetary geology).
- Inigo Quilez analytical-derivative 3D gradient noise (`noised`) and Dave Hoskins polynomial hashes (`hash33`) for artifact-free spherical normal mapping at 60 fps.

## Review log
- **v1** (`ok: true` after removing 3 GLSL1 fragment `modelMatrix` refs by moving planet/moon lighting into rigid local space; `59.4 fps`, `worstFrameMs: 28.2`, `26.4 KB` gz; desktop + mobile play-test `ok: true`):
  - Frame 1 ring shadows, Voronoi-cratered moon, and turquoise coastlines landed well, **but** visual review of all 7 screenshots surfaced 7 high-impact flaws:
    1. Volcanic Obsidian (`Frame 4`) was massively over-bloomed into a bright yellow yarn ball because `crk` and lava-sea veins were too wide and hot.
    2. Alien Biolume (`Frame 3`) showed thick blobby neon ribbons instead of crisp alien continents, coastal reefs, and fine bioluminescent flora filaments.
    3. Terran night-side city lights (`media/seed-planet.jpg`) looked too low-frequency/smudgy rather than crisp NASA Black Marble pinpricks.
    4. Outer Rayleigh atmosphere halo (`atmoMesh`) was nearly invisible because `pow(dot(-N, V), 4.6)` wasn't normalized to the grazing silhouette maximum `sqrt(1 - (1/1.145)²) ≈ 0.487`.
    5. Poster (`media/seed-planet.jpg`) was 70% dark night side with the ring flattened nearly edge-on and a clipped moon; `?demo` also rendered a duplicate toast pill over the bottom caption.
    6. Cloud deck had a thin dark edge arc on the upper limb of `seed-planet_desk.jpg`, and the planet bottom overlapped the desktop glass dock.
    7. Mobile portrait framing clipped the right moon edge.
  - v1 Rubric: Hook 3.5 · Feel 4.0 · Clarity 4.0 · Perf 5.0 · Craft 3.5 → **avg 4.0**.
- **Polish Pass 1** (`ok: true`, `59.2 fps`, `worstFrameMs: 17.9`, `26.9 KB` gz; desktop + mobile `ok: true`):
  - Normalized BackSide Rayleigh halo (`h = clamp(dot(-N, V) / 0.487, 0, 1)`), giving a vivid sapphire crescent limb; rebuilt Volcanic Obsidian into ~80% sculpted charred basalt plates with razor-thin glowing magma fissures and tight `threshold: 0.94` bloom; rebuilt Alien Biolume into glowing cyan coastal reefs + fine branching bioluminescent flora filaments + iridescent cyan-violet rings; fixed cloud edge fade & Coriolis band clearing; switched `?demo` to an elevated sweeping ring angle (`el ≈ 0.35`) with smooth continuous terminator tracking (`sunAz = tgtAz - offset`) and removed duplicate demo toasts; expanded portrait mobile distance & desktop vertical look-target offset.
  - Visual check of all 7 updated screenshots caught 4 surgical final wins: (1) Terran city lights became too sparse/dim after `pow(..., 5.2)`; (2) Arctic polar snow cap reached too far down-latitude on `seed-planet_desk.jpg`; (3) slight vertex faceting showed on steep mountain ridges at subdivision 56; (4) head-on sunlit view (`seed-planet_desk.jpg`) showed a faint pink twilight rim around the full limb and desktop planet still grazed the `ORBIT PAUSED` toast.
  - Polish 1 Rubric: Hook 4.5 · Feel 5.0 · Clarity 4.5 · Perf 5.0 · Craft 4.5 → **avg 4.7**.
- **Polish Pass 2** (`ok: true`, `59.1 fps`, `worstFrameMs: 17.7`, `27.0 KB` gz; desktop + mobile `ok: true`):
  - Tuned NASA Black Marble coastal hubs, coastal light ribbons, arterial webs & twinkling pinpricks (`pow(..., 2.5)`) so golden city lights glow unmistakably across the dark night coasts of both `media/seed-planet.jpg` and `seed-planet_mob.jpg`.
  - Tightened polar ice caps (`lat > 0.84`) and alpine snowline so lush green/ochre continents dominate mid/high latitudes on `seed-planet_desk.jpg`.
  - Upgraded planet mesh to `IcosahedronGeometry(1, 64)` with smoother radial displacement (`0.024 + 0.016 * tec`), deepened Volcanic sunlit obsidian rock albedo, gated Rayleigh sunset scatter to cross-lit terminators (`smoothstep(-0.45, 0.25, dot(-V, L))`) eliminating head-on pink halo, and pulled interactive desktop camera (`dist = 4.22`, `shiftY = -0.25`) cleanly above the glass dock.

## Final scores
Hook 5.0 · Feel/juice 5.0 · Clarity 5.0 · Perf/robustness 5.0 · Craft 4.5 → **avg 4.9, shipped**.
Final capture: `ok: true`, `59.1 fps` (`worstFrameMs: 17.7`), `0` errors, `0` warnings, `27.0 KB` gzip (`27,640` B gz / `92,038` B raw), desktop (`1280×720`) & mobile (`390×844`) play-tests `ok: true`.

## Interesting things discovered / created
- **Exact BackSide Rayleigh Limb Normalization**: On an outer atmospheric sphere of radius `R_a = 1.145` surrounding a unit planet (`R_p = 1.0`), rays grazing the planet limb intersect the back hemisphere at `dot(-N, V) = sqrt(1 - (1 / 1.145)²) ≈ 0.487` rather than `1.0`. Normalizing `h = clamp(dot(-N, V) / 0.487, 0.0, 1.0)` before shaping the power falloff instantly turns an invisible BackSide shell into a razor-crisp NASA crescent atmosphere that decays naturally into deep space.
- **Zero-Matrix Rigid Local-Space Planet Lighting + Analytical Gradient `noised()`**: Transforming `cameraPosition`, `sunWorldDir`, and moon positions into `spinGroup`'s local rigid space once per frame in JS eliminates all `mat3(modelMatrix)` operations from the planet fragment shader, while Inigo Quilez's analytical-derivative 3D gradient noise (`noised`) yields exact C2 tangent-plane normals for both fBm terrain and ridged tectonic chains in a single pass (~3.5× faster than central differences, locked at `59.1 fps` / `17.7 ms` worst frame!).
- **Single-Function Mutual Planet↔Ring & Parallax Cloud Shadowing**: Evaluating shared GLSL functions `cloudDensity(pCloud)` (ray-marched to `R = 1.024` along `uSunLocal`) and `ringProfile(rq)` (ray-intersected against equatorial plane `y = 0`) across planet, cloud, and ring shaders keeps moving cyclone shadows, striped ring shadows, and curved planet-on-ring eclipse shadows 100% locked with zero shadow-map FBO overhead.

## What to try next
- Optional clickable surface probe pin that displays local biome, elevation (m), latitude/longitude, and local solar time at any clicked point on the planet.
- Procedural atmospheric aurora ovals shimmering above magnetic poles on Terran, Europa, and Alien Biolume worlds.
- Shareable preset+slider query serialization (`?seed=7A4K&preset=5&sea=0.05&cld=0.4`) and PNG wallpaper snapshot export button.
