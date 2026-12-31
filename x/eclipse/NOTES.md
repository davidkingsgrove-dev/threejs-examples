# Total Eclipse — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Celestial series experience `x/eclipse/index.html` (+ this `NOTES.md`).
  Real-time physically inspired **Total Solar Eclipse** viewed across three interactive locations (*Alpine Lake*, *Desert Mesa*, *High-Altitude Orbit*), matching the `x/black-hole` Celestial visual language (deep velvet space backdrop, `HalfFloatType` HDR `EffectComposer` + tight `UnrealBloomPass`, hue-preserving soft-knee extended Reinhard grade, luminance-weighted film grain, post-composer `CanvasTexture` HUD with restrained spaced-caps typography and fading controls hint).
  Features:
  - Lunar orbital glide (`t = 0.0 -> 1.0`, non-linear astrophysical time warp across `C1 -> C2 -> TOTALITY -> C3 -> C4`).
  - Harmonic-matched **lunar limb crater topography** shared between CPU (exact 192-sample limb visibility & top 6 Baily's bead uniforms) and GPU (crisp per-pixel occultation & subtle Earthshine maria).
  - Blinding **Diamond Ring** & sparkling **Baily's beads** starburst diffraction flares bursting cleanly out of lunar valleys at 2nd & 3rd contact.
  - Feathered **pearlescent polar-plume & helmet-streamer solar corona** shader + razor-thin crimson H-alpha **chromosphere** rim & sculpted pink **solar prominences** occluded accurately by the dark lunar limb.
  - Real-time logarithmic **sky darkening** from cobalt twilight to deep indigo-violet totality revealing multi-layer blackbody stars, Milky Way band, **Venus & Mercury** (+ Mars), and a **360° warm sunset horizon ring**.
  - 3 locations (`1` Alpine Lake with 3-layer parallax jagged snow peaks & mirror-rippled Fresnel lake reflection; `2` Desert Mesa with stratified sandstone buttes & salt-flat rain mirror; `3` High-Altitude Orbit with curved Earth cloud deck, glowing cyan Rayleigh limb & moving umbral eclipse shadow cone).
  - Interactive scrub bar (`C1 → C2 → TOTALITY → C3 → C4`), `Space` play/pause, `1`–`3` locations, subtle drag/touch camera pan, scroll/pinch telephoto zoom, `M` audio mute, `R` reset.
  - Gesture-gated procedural WebAudio soundscape: alpine wind softening into a hushed resonant D-sus2/add9 cathedral awe drone during totality + crystalline harmonic chime at Diamond Ring contact.
- **Preserve**: strict parallel-run isolation — ONLY `x/eclipse/*` was created/edited. `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` folders remain untouched. Contract: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip.
- **Proof**: `node tools/capture.mjs eclipse --seconds 14` exited 0 (`58.7 fps`, `worstFrameMs: 18.2`, `0` errors, `0` WebGL warnings, `20.0 KB` gzip); inspected `media/eclipse.jpg`, `tmp/review/eclipse_*.jpg`, and non-`?demo` Playwright playtests at `1280×720` and `390×844` (temp script & screenshots deleted after review).

## Inspiration
- `x/black-hole` (Celestial series sibling visual language: velvet backdrop, `radius = 0` tight HDR bloom, post-composer `CanvasTexture` HUD, luminance-weighted grain).
- Real HDR stacked total solar eclipse astrophotography (Miloslav Druckmüller, Fred Espenak): feathered equatorial helmet streamers, delicate icy polar plumes, fiery H-alpha crimson chromosphere & looped prominences, Baily's beads glowing inside Bailly/Dörfel lunar valleys, and subtle Earthshine maria.
- High-altitude eclipse flights & alpine totality landscapes (2017 Oregon / 2024 Texas / 2026 Greenland & Iceland): 360° amber-rose horizon glow under deep indigo zenith, Venus blazing bright beside the crown, and the eerie hush/chill drop as totality arrives.

## Review log
- **v1** (import map typo fixed `/build/` -> capture ok, `58.9 fps`, `22.8 KB` gz, 1 D3D11 X4000 warning in `orbitScene`):
  - **Critique** (from capture frames + non-`?demo` Playwright across Alpine, Mesa, Orbit, Zoom, Diamond C2 & Mobile `390×844`):
    1. Orbit mode had pole-pinch starburst streaks at screen center + an upper sky ceiling glow band (`tca = max(..., 0)` lit up `alt < 1.35` above the planet).
    2. Moon disk looked flat medium-grey (`~110/255`) and sky washed out pink-brown instead of deep velvet indigo-violet (caused by `bloom` `radius = 0.28` + wide upper corona blowout).
    3. Inner corona clipped into a fat white donut erasing the crimson chromosphere and looped pink prominences.
    4. Reflected eclipsed Sun sat half-hidden behind the bottom scrub dock.
    5. Alpine peaks looked rounded with a neon-orange contour edge; Diamond Ring spikes were fat/muddy; Venus/Mars overlapped the top-left hint text.
  - **v1 scores**: Hook 4 · Feel/juice 3.5 · Clarity 4.5 · Perf/robustness 4 · Craft 2.5 → **avg 3.7**.
- **Polish Pass 1** (capture ok, `59.1 fps`, `20.0 KB` gz, 1 X4000 warning):
  - Deepened totality sky to velvet indigo-violet with tight burnt-amber 360° horizon ring; switched to `UnrealBloomPass` `radius = 0` + higher threshold (`1.25`) + steep `bloomFactors [1, 0.48, 0.18, 0.04, 0.01]` for a pitch-black Moon; restrained inner corona radiance so fiery crimson chromosphere & ruby loop prominences POP; lowered `sunElev`/`basePitch` & tightened desktop dock so the mirror lake reflection sits 100% unobstructed; sharpened serrated crags/mesas; thinned Diamond Ring diffraction blades; moved planets cleanly clear of HUD; fixed Orbit pole-pinch & upper glow ceiling.
  - **Remaining issues found in Pass 1 playtest**:
    1. Vertical `atan(nr.x, nr.z)` wrap seam straight down center of Earth in `3 ORBIT`!
    2. 1D `crag(az, ...)` painted vertical snow stripes on Alpine peaks.
    3. Minor D3D11 X4000 shader warning from early `return`s inside `orbitScene` + hard 1px Earth limb step.
    4. Polar plumes read slightly too uniform like comb spokes; Baily's beads flares slightly wide.
- **Polish Pass 2** (final capture ok, **`58.7 fps`**, `worstFrameMs: 18.2 ms`, **`0` errors**, **`0` warnings**, **`20.0 KB` gzip**):
  - Switched Orbit Earth clouds to seamless planar-tangent normal coords `vec2(n.x, n.z)` (zero wrap seam!), moved umbral shadow cone forward over sunlit clouds, added smooth `hitW` limb anti-aliasing, and removed early `return`s (eliminating D3D11 X4000).
  - Replaced 1D Alpine snow mask with true 2D diagonal glacial gullies & facets (`fbm2` + `n2`).
  - Widened sweeping equatorial helmet streamers and tapered organic fbm-modulated polar plume brushes; tightened `diamondFlare` core for crisper Baily's bead pearls.
  - Final Playwright verification (`1280×720` and `390×844`) confirmed seamless Orbit, unobstructed Alpine/Mesa mirror lake reflections, clean Baily's beads & Diamond Ring transitions, and crisp mobile touch layout with `0` console errors.

## Final scores
Hook **5** · Feel/juice **4.5** · Clarity **5** · Perf/robustness **5** · Craft **4.5** → **avg 4.8, shipped**.
Capture: `ok: true`, **`58.7 fps`** (`worstFrameMs: 18.2 ms`), `0` errors, `0` WebGL warnings, **`20.0 KB` gzip** (`59,946` B raw), `1280×720`, RTX 5080.

## Interesting things discovered / created
- **Harmonic-matched CPU↔GPU lunar limb topography (`lunarH`)**: running the exact same deterministic Fourier + crater-valley formula across 192 angular samples on CPU once per frame lets us extract discrete contiguous sunlight gaps into `uBeads[6]` uniforms, computing exact area-based `visibleFrac` and positioning needle-sharp aperture starburst flares at the *exact* lunar valley notches where Baily's beads burst through — zero extra GPU loop cost and 100% sync between phase readout, audio hush, sky darkening, and visuals.
- **Non-linear astrophysical scrub warp (`C1 → C2 → TOTALITY → C3 → C4`)**: a C1-smooth quartic-power warp expands the ~4% geometric totality window cleanly into 43% of the timeline (`0.285 .. 0.715`) so users can savor Baily's beads, chromosphere shifts, and 04:28 totality while preserving authentic partial-eclipse approach/departure.
- **Exact planar mirror reflection in one shader pass**: reflecting the camera ray across multi-directional capillary ripples and routing it through the *same* `evalTerrain()` and `celestial()` functions reflects the inverted serrated mountains, crimson prominences, polar plumes, Diamond Ring starburst, Venus, stars, and 360° sunset ring with zero extra render target pass.
- **Eliminating `radius > 0` bloom haze & D3D11 wrap/warning pitfalls**: setting `UnrealBloomPass` `radius = 0` with steep factors `[1, 0.48, 0.18, 0.04, 0.01]` keeps the eclipsed Moon deep obsidian velvet black; replacing spherical `atan` cloud mapping with planar-tangent normal coords eliminated the central seam in Orbit mode; removing early `return`s silenced ANGLE D3D11 `warning X4000`.

## What to try next
- Subtle drifting shadow bands rippling across foreground snow/mesa dust in the 30 seconds right before C2 & after C3.
- Optional `?seed=` or historical eclipse presets (`2017 Oregon`, `2024 Texas`, `2026 Iceland`) varying coronal dipole tilt, solar-max vs solar-min streamer geometry, and prominence placement.
- Optional thin solar-max prominence animation (subtle rising/falling magnetic arch plasma).
