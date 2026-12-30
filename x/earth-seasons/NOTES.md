# Earth Seasons, Tides & Moon Phases — notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js educational experience `x/earth-seasons/index.html` (+ this `NOTES.md`). Interactive 3D Astronomical Earth–Sun–Moon classroom model for KS3 & GCSE Geography and Physics featuring:
  - **Blazing Procedural Sun & Corona**: 3D noise-granulated HDR photosphere with convection cells, sunspot regions, limb darkening, and a camera-aligned animated solar corona with swaying radial streamers.
  - **Procedurally Shaded 3D Earth**: Zero-seam 3D object-space landmasses (emerald forests, subtropical desert belts, snow-dusted mountain ridges, polar ice caps), coastal turquoise shelves & deep specular oceans, separate swirling 3D cloud layer, Rayleigh atmospheric scattering halo, razor-clean Day/Night Terminator with subtle sunset scatter, and glowing clustered night-side city lights.
  - **Dynamic Axial Tilt (`0°`–`90°`) & Latitude Rings**: Fixed inertial rotational axis with metallic pole rod, 0° ecliptic normal reference & live golden tilt angle arc, plus Equator, Tropics of Cancer/Capricorn, and Arctic/Antarctic Circles that dynamically shift latitude as the Axial Tilt slider moves from `0°` (No Seasons) → `23.4°` (Earth) → `45°` (Extreme) → `90°` (Uranus).
  - **Parallel Golden Sunbeam Rays, Flowing Photons & Exact Surface Flux Footprints**: Parallel solar beams with animated photon sparks streaming from the Sun onto Earth's sunlit hemisphere, with two highlighted equal-diameter beams (`45°N` & `45°S`) projecting physically exact illuminated footprint ellipses directly onto Earth's curved surface so students immediately see why Summer sunlight concentrates (high `W/m²`) and Winter sunlight spreads thin (low `W/m²`).
  - **Translucent Dual Ocean Tidal Bulge Shell (Spring vs Neap Tides)**: Physically superposed lunar (`1.0×`) + solar (`0.5×`) equilibrium tidal ellipsoid (`P₂(cos θ)`) with analytical displaced normals wrapping Earth in crystal-clear Fresnel aqua water — stretching into dramatic aligned **Spring Tides** at Full & New Moon and rounding into perpendicular **Neap Tides** at Quarter Moons.
  - **Cratered Orbiting Moon & Real Eclipse Shadow Cones**: 3D Voronoi-cratered tidally locked Moon with basaltic maria, real tapered Earth & Moon Umbra shadow cones, a live moving dark Solar Eclipse umbra shadow cast across both Earth's terrain AND clouds at New Moon, and coppery-red atmospheric Blood Moon shading inside Earth's umbra at Full Moon.
  - **Post-Bloom 2D CanvasTexture HUD**: Live Earth-view rendered Moon Phase disc (with crescent/gibbous phase math, Solar Eclipse diamond ring & Blood Moon states), Northern vs Southern hemisphere (`45°N / 45°S`) Daylight Hours & Peak Solar Flux (`W/m²`) telemetry, Spring/Neap Tide gauge, toggleable 3D-projected curriculum labels (`L`), and fading editorial title.
  - **Interactive Glass Dock (hidden in `?demo`)**: Focus Camera toggle (`1` Orbit / `2` Seasons / `3` Tides), 4 Season Presets (`Jun Sol`, `Sep Eq`, `Dec Sol`, `Mar Eq`), Axial Tilt slider (`0°–90°`), Orbit Season Scrubber (`0°–360°`), Time Speed slider (`0×–3×`, `P` pause), `Space` next Solstice/Equinox, `L` 3D labels, `R` reset, `M` gesture-gated serene orbital WebAudio pad & chimes, full mouse + keyboard + touch orbit/pinch zoom, responsive mobile portrait layout.
- **Preserve**: Strictly parallel-safe — only `x/earth-seasons/index.html` and `x/earth-seasons/NOTES.md` were created/edited (plus allowed `media/earth-seasons.*` and `tmp/` capture outputs). Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` folders remain completely untouched. Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse+keyboard+touch, resize-safe, `M` mute, `R` reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs earth-seasons` exits 0 (`ok: true`, `59.1 fps`, `worstFrameMs: 31`, `22.8 KB` gzip, zero console errors/warnings).
  - Interactive Playwright check (`play_check_edu.mjs earth-seasons`) exits 0 (`ok: true`, zero errors across desktop `1280×720` and mobile `390×844`).
  - Visually verified `media/earth-seasons.jpg`, all 4 `tmp/review/earth-seasons_*.jpg` frames, `earth-seasons_desk.jpg`, and `earth-seasons_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- Royal Observatory Greenwich planetarium orreries & NASA Eyes on the Solar System visualization aesthetics.
- KS3 & GCSE Geography / Physics syllabus diagrams (AQA / Edexcel / OCR Space Physics & Climate Zones: axial tilt & solar insolation flux per `m²`, Arctic midnight sun, synodic lunar phases, solar/lunar eclipse umbra geometry, lunar + solar spring/neap tidal superposition).
- Procedural astronomical shader craft from r/threejs (3D object-space planetary terrain, Rayleigh atmospheric rims, HDR-calibrated solar corona).

## Review log
- **v1** (`ok: true` after fixing a 1-line `vN` varying type typo in `beamMatMain`; `59.1 fps`, `21.3 KB` gz; desktop + mobile interactive `ok: true`):
  - Blazing granulated Sun, golden parallel sunbeams, night-side city lights, Blood Moon lunar eclipse, and glass dock all landed cleanly on v1 — **but** visual review of the 7 captures caught 6 high-impact flaws:
    1. Poster (`media/earth-seasons.jpg`, Act 2) looked from behind Earth's dark night side (`tYaw ≈ +1.1`) instead of broadside across the sunlit Day/Night Terminator, hiding the continents, Arctic Midnight Sun, and Northern vs Southern Golden Sunbeam flux footprints.
    2. `drawMoonDisc` HUD crescent curve was inverted when `cos(phase) > 0` (`3% LIT` drew ~97% white).
    3. Translucent Tidal Bulge shell had slightly too high interior opacity (`0.76`), hazing over Earth's continents in close-up.
    4. Terminator twilight band was slightly too wide/brownish, and the June Solstice orbital marker (`0.22` octahedron) floated conspicuously in the close-up foreground of Frame 4.
    5. Frame 4's `"NEW MOON · SOLAR ECLIPSE"` banner arrived before the Moon reached New Moon.
    6. Portrait mobile (`390×844`) had Earth close to the right edge and only a tiny gap between the top HUD cards; desktop Sep Equinox tucked Earth slightly behind the Sun.
  - Scores: Hook 4 · Feel 4 · Clarity 3 · Perf 5 · Craft 3.5 → avg 3.9.
- **Polish 1** (`ok: true`, `59.2 fps`, `worstFrameMs: 26.2`, `22.7 KB` gz; desktop + mobile interactive `ok: true`):
  - Derived exact broadside Terminator yaw (`orbitAng - 0.34`) so Sun & Golden Sunbeams always enter from the left with 62% sunlit continents + Arctic Midnight Sun on the left and glowing Night-Side City Lights on the right, and synced `jumpSeason` yaw so Earth never tucks behind the Sun.
  - Replaced `drawMoonDisc` with a 100% exact 2-step semicircle + carve/fill ellipse phase renderer (fixed crescents & gibbous phases across all 360°).
  - Re-tuned Tidal Bulge Fresnel (`pow(1 - |N·V|, 2.75)`) for crystal-clear center glass over continents + vivid aqua silhouette rim; softened visibility slightly in Seasons mode while keeping full showcase strength in Tides mode.
  - Narrowed terminator twilight scatter to a delicate sunset rim, enriched Blue Marble continent/ocean contrast, added 90 flowing additive Solar Photon sparks along the parallel beams, hid orbital station beacons in close-up camera modes, aligned Act 3/Act 4 `?demo` timing cleanly on Blood Moon Lunar Eclipse & New Moon Solar Eclipse, and widened portrait mobile framing + top HUD card gap.
  - Visual inspection caught 3 final surgical polish wins: (1) North Pole arrow tip in Poster sat right at the top screen edge, clipping the `23.4° AXIAL TILT` label; (2) white cloud layer didn't receive the Moon's Solar Eclipse shadow; (3) shifting mid-latitude reference beams from `51.5°` to `45° N / S` brings BOTH the concentrated Summer circle and stretched Winter grazing ellipse fully onto Earth's front sunlit face.
  - Scores: Hook 5 · Feel 5 · Clarity 4.5 · Perf 5 · Craft 4.5 → avg 4.8.
- **Polish 2** (`ok: true`, `59.1 fps`, `worstFrameMs: 31.0`, `22.8 KB` gz; desktop + mobile interactive `ok: true`):
  - Pulled Seasons Close-Up distance to `6.92` with `+0.14` target elevation and raised the top toast pill cleanly (`h * 0.055`), framing the entire North Pole cone, golden `23.4°` tilt protractor arc, and all 6 non-overlapping 3D labels (`23.4° AXIAL TILT`, `ARCTIC CIRCLE (24h SUN)`, `SUMMER FLUX BEAM`, `SUBSOLAR POINT`, `DAY / NIGHT TERMINATOR`, `SPRING TIDAL BULGE`) inside `media/earth-seasons.jpg`.
  - Added real-time Moon Solar Eclipse umbra/penumbra darkening to the swirling 3D cloud layer shader and angled Act 4 slightly sunward (`orbitAng - 0.68`) so the dark circular Solar Eclipse shadow reads unmistakably across Earth's sunlit hemisphere at the tip of the Moon's Umbra Cone.
  - Unified mid-latitude solar flux beams & HUD telemetry to `45° N / 45° S` (`15.4h · 1265 W/m²` vs `8.6h · 501 W/m²` at June Solstice; `12.0h · 964 W/m²` at Equinox) and hoisted per-frame cross-product helper `_bSide`.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `59.1 fps` (`worstFrameMs: 31.0`), zero console errors/warnings, `22.8 KB` gzip (`67.5 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **Exact 3D Cylindrical Flux Footprints on a Curved Globe**: Computing each fragment's perpendicular distance to the parallel Northern (`+45°N`) and Southern (`-45°S`) sunbeam axes directly in Earth's fragment shader automatically projects a tight, luminous circular disc onto the Summer hemisphere and a visibly stretched, dimmer grazing ellipse onto the Winter hemisphere — dynamically morphing with zero manual ellipse math as students scrub Seasons or push Axial Tilt from `0°` to `90°`!
- **Analytical Displaced Normals for Lunar + Solar Tidal Superposition**: Evaluating the exact equilibrium tidal potential `0.22 * P₂(d·M) + 0.11 * P₂(d·S)` and its tangential spherical gradient directly in the Tidal Bulge vertex shader gives crisp Fresnel aqua glass rims and specular wave highlights that transition smoothly between dramatic `1.46:1` aligned **Spring Tides** (Full/New Moon) and subdued `1.13:1` perpendicular **Neap Tides** (Quarter Moons) while keeping continents sharp inside.
- **Dual-Layer Real Eclipse Shadow Cones (Terrain + Clouds + Blood Moon)**: Projecting tapered ray-cylinder umbra/penumbra tests in Earth's terrain shader, Earth's cloud shader, AND the Voronoi-cratered Moon's shader produces synchronized real-time Solar Eclipses (dark umbra gliding across oceans & clouds) and Total Lunar Eclipses (Rayleigh coppery-red Blood Moon inside Earth's umbra cone) matched 1:1 with the post-bloom Earth-view Moon Phase HUD disc.

## What to try next
- Interactive latitude pin on Earth's surface (click any latitude from `90°N` Equator to `90°S` to plot its live 24-hour solar elevation curve & sunrise/sunset compass azimuth).
- Optional toggleable `5.1°` Lunar Orbital Inclination mode showing the Line of Nodes and explaining why eclipses happen during Eclipse Seasons rather than every single month.
- Planetary Tilt Comparison presets (`Mercury 0.03°`, `Earth 23.4°`, `Mars 25.2°`, `Saturn 26.7°`, `Uranus 97.8°`) alongside a surface-observer Horizon Dome view showing the Sun's daily arc across the sky.


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `82,044` B raw / **`26.5 KB` gz** (`27,135` B) · **`59.1 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Replaced hardcoded June labels with declination-driven `24h SUN / 24h NIGHT / 12h EQUINOX` & `SUMMER / WINTER / EQUINOX FLUX BEAM`; debunked **"Distance vs Tilt"** with real elliptical distance (`Jan 147.1M km Perihelion` vs `Jul 152.1M km Aphelion`); added **`5.1° Lunar Inclination`** toggle (exaggerated plane + lunar nodes + `Ecl Season` snap so eclipses don't occur every month); **Moon Phase Scrubber & Quick-Snaps** (`New / 1st Q / Full / Sol Ecl / Lun Ecl`); solar noon altitude **`α`** & footprint spread ratio (`1/sin α`) + `1361 W/m² TOA`; fixed Gregorian calendar math (no `Feb 30`); *"Tidal bulge exag. ~10⁶×"* disclaimer.
- **Graphics**: Decluttered Seasons close-up (tidal shell defaults OFF in Seasons with explicit **`Tides`** toggle); crisper coastlines & `45°N/S` flux footprints.
- **UI/UX & Mobile**: Fixed unreadable `5 CSS px` mobile cards with crisp stacked full-width layout (`>= 10 CSS px`, `hudTex.dispose()`); added **`Pause` (`P`)**, **Quick Tilt Snaps (`0° / 23.4° / 45° / 98°`)**, **Desktop Dock Collapse**; `>= 40 CSS px` mobile buttons & `22px` thumbs; fixed mute inversion; 2-finger midpoint orbit + `d > 4` pinch; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
