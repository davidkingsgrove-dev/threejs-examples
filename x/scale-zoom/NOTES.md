# Ocean Floor → Black Hole — notes

☄ Celestial series grand finale (`scale-zoom`, Backlog #33). Sibling of `x/black-hole`, `x/wormhole`, `x/gas-giant`, and `x/nebula-flight`. Run: 2026-12-30.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/scale-zoom/index.html` (+ this `NOTES.md`).
  A continuous logarithmic Powers-of-Ten optical ascent (`e = log10(meters)` from `0` = `1 m` to `15` = `10¹⁵ m`) seamlessly crossfading and zooming across **6 handcrafted procedural 3D regimes** inside one WebGL2 GLSL3 shader (`EffectComposer` + `HalfFloatType` probe + zero-radius tight `UnrealBloomPass` + hue-preserving extended Reinhard + luminance-weighted grain + post-composer `CanvasTexture` HUD):
  1. **Abyssal Floor (`10⁰–10² m`)**: basalt ocean trench, glowing volcanic chimney vents with billowing teal/amber hydrothermal plumes, magma cracks, marine snow & bioluminescent sparks.
  2. **Sunlit Ocean Surface (`10²–10⁴ m`)**: underwater looking up through Snell's window & volumetric sun shafts, smooth meniscus breach into cresting backlit turquoise Gerstner waves, lacy foam & golden sun path rising into the stratosphere.
  3. **Orbital Planet (`10⁴–10⁷ m`)**: curved Blue Marble horizon receding into a full planet with fBm continents, ocean sun glint, swirling cloud bands, nightside amber city lights, and a golden-sunset Rayleigh atmospheric limb.
  4. **Solar System (`10⁷–10¹¹ m`)**: receding Earth + Moon entering the ecliptic diorama with a blazing Sun, golden orbital ellipses, ringed Saturnian planet (zonal bands, Cassini Division, planet shadow), and illuminated asteroid dust belt.
  5. **Emission Nebula (`10¹¹–10¹³ m`)**: volumetric raymarched gas pillars backed by a single shared mean-normalized `64³` RGBA `Data3DTexture` (teal O-III cavities, molten amber rims, obsidian dust cores, crimson wisps, twinkling 6-point newborn OB stars).
  6. **Supermassive Black Hole (`10¹³–10¹⁵ m`)**: Schwarzschild null-geodesic raymarched black hole homage to `x/black-hole` (Doppler-beamed log-spiral accretion disk, blackbody Planck colour, tight photon ring, flared corona, lensed Milky Way & spiral galaxies, gravitational arc distortion emerging organically from the nebula).
  - Shared `64³` seamless RGBA `Data3DTexture` drives hydrothermal plumes, cloud wisps, foam detail, planet clouds, and volumetric nebula pillars at high fps.
  - Controls: scroll wheel / pinch / drag-scrub vertical or interactive bottom logarithmic **Scale Ruler** (`10⁰` → `10¹⁵ m`); drag canvas to orbit/look around inside every realm; `Space` toggles smooth Auto-Zoom cruise; `1`–`6` jumps smoothly to any realm; `R` reset; `M` mute.
  - WebAudio continuous 6-layer evolving soundscape (after gesture only): hydrophone rumble + whale glide → ocean surf + spray → stratosphere wind → orbital shimmer → nebula choir → gravitational sub-bass drone.
  - Post-composer `CanvasTexture` HUD matching Celestial grammar: spaced-caps title, active realm accent label, crisp metric readout (`m`, `km`, `AU`, `ly`, `Rs`) + `10^x.x m`, fading hint, interactive bottom ruler dock (`>= 42 CSS px` touch targets on mobile + safe-area inset).
  - `?demo` mode: 14-second uninterrupted cinematic ascent from hydrothermal vents (`t=0s`) through sun shafts, waves, Blue Marble (`~5.6s` poster), Solar System (`~8–9s`), Emission Nebula (`~10.5s`), arriving right in front of the majestic raymarched Black Hole by `t=12–14s`.
  - Owned paths: `x/scale-zoom/index.html`, `x/scale-zoom/NOTES.md` (capture writes `media/scale-zoom.*` and `tmp/`).
- **Preserve**: strict parallel-run isolation — untouched: `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` folders. Zero git or `agentapi` commands.
  Experience contract: `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `setPixelRatio(min(devicePixelRatio, 2))`, `R` reset, `M` mute, 0 console errors, ≥ 55 fps at 1280×720, ideally ≤ 30 KB gzip, WebGL2 `HalfFloatType` fallback check, 0 WebGL warnings.
- **Proof**:
  1. `node tools/capture.mjs scale-zoom --seconds 14` exits 0; inspect `tmp/scale-zoom.capture.json`, `tmp/review/scale-zoom_*.jpg`, and `media/scale-zoom.jpg` via `read_file`.
  2. Throwaway Playwright playtest (without `?demo`) in `$env:TEMP` driving real scroll/scrub/drag/`Space`/`1`–`6`/`R`/`M` at both `1280×720` and `390×844`; inspect full-res screenshots via `read_file`, then clean up temp files.
  3. Candid r/threejs critique, 5-point rubric scoring, and ≤ 2 polish passes with re-capture after each pass.

## Inspiration
- Charles & Ray Eames' *Powers of Ten* (1977) and Cary Huang's *The Scale of the Universe*.
- Sibling Celestial series (`x/black-hole`, `x/gas-giant`, `x/nebula-flight`): velvet indigo-black space, restrained spaced-caps typography, `HalfFloatType` HDR + zero-radius tight `UnrealBloomPass` + hue-preserving extended Reinhard + luminance-weighted film grain.
- Deep-sea BBC *Blue Planet* hydrothermal vents, Snell's-window underwater shafts, NASA Apollo/DSCOVR Blue Marble, Cassini Saturn imagery, JWST *Pillars of Creation* / *Carina Cliffs*, and Kip Thorne / DNEG *Gargantua* + EHT *M87**.

## Review log
- **v1** (`ok: true`, `58.9 fps`, `worstFrameMs: 31.4`, `htmlGzip: 28,299 B`, `bytes: 84,029 B`, `0` errors, `0` warnings; live tested at `1280×720` & `390×844` with `0` errors/`0` warnings):
  First-try compile! Black Hole (`sz_r6_hole.png`), Solar System (`sz_r4_solar.png`), and post-composer Celestial HUD + interactive logarithmic bottom Scale Ruler looked awesome immediately.
  **Candid r/threejs critique (ranked by visible impact/effort)**:
  1. *(Critical 10/10)* **Emission Nebula (`sz_r5_nebula.png`) washed out to pastel peach/cream cotton candy**: high rim emit & fog drowned obsidian dust cores and hid bottom HUD text.
  2. *(Critical 10/10)* **Underwater god rays (`sz_r2_under.png`) showed a blatant radial `atan()` pinwheel/asterisk** right in the center, and **Ocean Surface (`sz_r2_ocean.png`)** looked like smooth grey mercury puddles with a dinner-plate blurry sun.
  3. *(Critical 9.5/10)* **Abyssal chimneys (`sz_r1_abyss.png`) looked like blobby terracotta bowling pins** with big blurry smoke puffs and giant bokeh circles; demo `t=1.75s` already flew past the chimneys into empty teal water.
  4. *(High 9/10)* **Blue Marble clouds (`sz_r3_planet.png`) clipped flat white**, ocean sun glint looked like a fried egg, Rayleigh halo was too thick, and sky purple haze was too muddy behind Earth & Solar System.
  5. *(High 8.5/10)* **Solar System (`sz_r4_solar.png`)**: Saturn read slightly muted brown-grey and Earth sat too close to Saturn's front ring tip.
  6. *(High 8/10)* **Black Hole (`sz_r6_hole.png`)**: right approaching disk bulge clipped slightly white and upper-left photon ring had tiny dotted step speckles.
  Scores v1: Hook 3 · Feel 4 · Clarity 4 · Perf 5 · Craft 2 → **avg 3.6**.
- **Polish 1** (`ok: true`, `58.8 fps`, `worstFrameMs: 25.7`, `htmlGzip: 28,447 B`, `0` errors, `0` warnings; live tested `1280×720` & `390×844` with `0` errors/`0` warnings):
  Sculpted craggy angular volcanic basalt sulfide spires with vertical buttress ribs, stepped ledges, matte obsidian rock albedo, molten throat glow, and 30-step dark-slate billowing plumes + pinpoint marine snow/cyan sparks; held demo `0..2.0s` right in front of the chimneys; eliminated the `atan()` underwater pinwheel with slanted parallel projected caustic sheets; tightened crisp clouds (~42% cover, non-clipping self-shading), thin jewel Rayleigh limb, and darker starry velvet sky; separated Earth cleanly from enriched amber ringed Saturn; tightened Black Hole photon ring grazing step (`r < 2.2`) & Doppler gain.
  Breakthrough jump across Abyssal Floor, Blue Marble, Solar System, Emission Nebula (velvet O-III cavity + crisp 6-point JWST protostars!), and Black Hole.
  Remaining flaws caught in live PNGs: sandy white-noise speckle in smoke & nebula edges; smooth low-frequency ocean surface still slightly chrome-like with wide sun halo; soft bottom edge overlap in Nebula; slightly soft Earth specular dot.
- **Polish 2** (`ok: true`, **`59.1 fps`**, **`worstFrameMs: 24.0`**, **`htmlGzip: 28,506 B` / `27.8 KB` gz**, `bytes: 84,783 B`, **`0` errors**, **`0` warnings**; live tested all 6 realms at `1280×720` & `390×844` with **`0` errors**, **`0` warnings**):
  Switched hydrothermal smoke & nebula volume dithering from harsh hash noise to **low-amplitude interleaved gradient noise (IGN)** and tightened the smoke march strictly to the plume bounding interval (`t ∈ [tMinP, 20]`, `34` steps) → silky zero-speckle BBC *Blue Planet* plumes! Tightened ocean wave frequencies (`×2.0`), crest sharpening (`pow(..., 2.6)`), dual-layer capillary normals, low golden sun azimuth ribbon, darker sapphire troughs, and stronger backlit emerald SSS; tightened nebula `stepD <= 0.22` (`64` steps) + subtle bottom HUD margin dim so bottom pills stay razor-sharp; tightened Earth glint (`pow(..., 420)`) and Black Hole Doppler gain (`0.94`) + grazing photon-ring step (`0.028`).

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **4** → **avg 4.8, shipped**.
*(All contract musts pass; final capture `ok: true`, `59.1 fps` vsync-locked on RTX 5080 ANGLE D3D11, `worstFrameMs: 24 ms`, `27.8 KB` gzip, `0` errors, `0` warnings; live desktop `1280×720` & mobile `390×844` verified with `0` errors/`0` warnings.)*

## Interesting things discovered / created
- **One shared mean-normalized `64³` RGBA `Data3DTexture` powers 6 distinct worlds**: baking periodic billow (`R`), ridged (`G`), fine turbulence (`B`), and inverted Worley (`A`) noise once on CPU (~35 ms, core WebGL2 `sampler3D`, zero extensions) drives volcanic basalt strata, billowing hydrothermal plumes, ocean ripples/foam/caustics, Earth continents/clouds/city-lights, Saturnian zonal bands, asteroid dust, and volumetric Pillars-of-Creation nebula cliffs with minimal code and rock-solid `59.1 fps`.
- **Smooth overlapping branch execution (`w > 0.002`)**: running at most 2 adjacent procedural regimes per pixel inside one unified GLSL3 shader achieves zero-cut optical ascent from `10⁰ m` to `10¹⁵ m` while staying vsync-bound at `59.1 fps`.
- **Bounding-interval IGN volumetric smoke**: shifting from full-ray white-noise jitter to tight plume-interval marching (`t ∈ [tMinP, maxT]`) with low-amplitude interleaved gradient noise (`0.28 * IGN`) eliminated sandy speckle completely in glowing hydrothermal plumes with only 4 extra steps.
- **Pinwheel-free underwater god rays**: projecting volumetric shafts onto a slanted overhead caustic plane `(rd.xz - SUN_D.xz * rd.y / SUN_D.y) / (rd.y + 0.34)` removes the classic `atan()` vanishing-point asterisk completely.
- **Astrophysically aligned `M87*` scale readout**: setting Schwarzschild radius `Rs = 1.92×10¹³ m` (`6.5B M☉`) places `10¹⁴.⁵² m` naturally at **`17 Rs`** — matching `x/black-hole`'s iconic framing while keeping the metric readout physically honest across `m → km → AU → ly → Rs`.

## What to try next
- Upgrade close-up Ocean Surface foam from crest height thresholding to domain-warped advected Lagrangian foam lace / sea-spray streaks so surface crests feel fully photographic alongside the other 5 regimes.
- Add subtle gravitational lensing arc warping directly around the Nebula center (`e = 12.6..13.6`) before the full geodesic march takes over.
- Optional click-to-drop star interaction recycled from `x/black-hole` when inside Realm 6 (`e > 13.5`).
