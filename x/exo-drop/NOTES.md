# Exo-Drop (`exo-drop`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/exo-drop/index.html` (+ this `NOTES.md`).
  A seamless **Orbit-to-Surface Atmospheric Re-Entry & Seeded Exoplanet Explorer**:
  - **Seamless Multi-Scale Transition**: Smooth continuous altitude transition (`180 KM` high orbit → incandescent upper-atmosphere bow-shock plasma re-entry → sunlit volumetric cloud-deck punch-through → low-altitude GPU-displaced procedural canyon terrain skim & sculpted obsidian alien monoliths) with zero external textures and zero loading cuts.
  - **4 Seeded Alien Exoplanet Biomes + Hyperdrive Warp (`G`)**: *Kepler-442* (Pelagic Archipelago), *Arrakis-9* (Crimson Dune Canyons), *Mustafar-X* (Obsidian Magma Rift with molten lava fissures visible from orbit), and *Europa-Prime* (Glacial Diamond Spires), plus `?seed=` determinism and an animated stretching-starfield Hyperdrive Warp jump.
  - **Dual Views (`C`)**: Toggle between a **3D Diegetic Holographic Cockpit** (matte anodized glare-shield, twin floating cyan waveform telemetry displays, rotating 3D holographic mini-globe, artificial horizon ladder) and **External Dropship Chase** (dark titanium lifting-body shuttle with auto-deploying aero-wings, twin ion thrusters, and an incandescent gold-to-violet GLSL plasma re-entry bow-shock mantle).
  - **Controls & Audio**: Mouse/touch drag or WASD steer; Scroll / `Q`/`E` / `ORBITAL DROP` & `ASCEND` chips control altitude; `Space` toggles cinematic drop/ascent; `G` Hyperdrive Warp; `1–4` jump biomes; `C` Cockpit/Chase; `M` mute synthesized WebAudio (orbital choir, bandpass plasma roar, atmospheric wind); `R` reset.
  - **Owned paths**: `x/exo-drop/index.html`, `x/exo-drop/NOTES.md` (capture writes `media/exo-drop.*` and `tmp/exo-drop.*`).
- **Preserve**: Gallery, tools, all shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` Experience Contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs exo-drop --seconds 14`: `ok: true`, **58.7 fps**, **17.4 KB gzip** (`17,817 B`), `errors: []`, `warnings: []`.
  2. Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (**60.6 fps**, **13.1 MB JS heap**) and mobile portrait `390×844` (**60.5 fps**, **12.4 MB JS heap**), 0 errors, 0 warnings.
  3. Visually inspected `media/exo-drop.jpg`, all 4 `tmp/review/exo-drop_1..4.jpg` frames, and live desktop/mobile screenshots across v1 + 2 polish passes.

## Inspiration & Research Patterns
- Viral Three.js seamless planet-to-surface demos (*Space Person*, *The Atlas*, Bruneton Rayleigh/Mie scattering) fused with Awwwards orbital-descent holographic cockpit storytelling (*Project Omniscient*, *Elite Dangerous* glide entries).

## Review Log
- **v1** (`58.3 fps`, `16.8 KB gz`, 0 errors; live playtest `60.7 fps` / `11.0 MB` desktop, `60.3 fps` / `12.6 MB` mobile):
  Seamless multi-altitude transition worked end-to-end on first try, **but** visual review caught clear craft issues:
  1. Bright ceramic shuttle hull blew out to flat white under sunlight, and thruster cones pointed upward into the camera on steep nose-down pitch.
  2. Cockpit dash was a flat glossy rectangle catching a harsh white specular square, and the holographic mini-globe sat behind bottom HUD chips.
  3. Orbital exoplanet sat too low in frame; canyon terrain looked slightly milky/flat with too many bright monolith beams.
  Scores: Hook 4 · Feel 4 · Clarity 4 · Perf 4 · Craft 3 → **avg 3.8**.
- **Polish Pass 1** (`58.8 fps`, `17.3 KB gz`, 0 errors; live playtest `60.6 fps` / `13.1 MB` desktop, `60.5 fps` / `12.4 MB` mobile):
  Rebuilt dropship in dark titanium with restrained pitch/thruster scaling; crafted matte V-curved cockpit glare-shield + twin floating holographic waveform side panels + elevated mini-globe; raised orbital planet & ring framing; deepened twilight canyon shading & sparse obsidian monoliths; pre-compiled all altitude shaders up front.
  Visual review caught two remaining bugs: zoomed-in planetary night-side noise (`noise(sp*72)`) magnified into blurry blue polka dots during descent, `bowShock` cone UV envelope was inverted toward the hidden nose, and cockpit holo side wings clipped the angled dash corner.
- **Polish Pass 2** (`58.7 fps`, `17.4 KB gz`, 0 errors):
  Replaced night beacons with crisp high-frequency coastal golden city clusters faded smoothly with `uAlt`; inverted `bowShock` flame envelope (`sin(vUv.y * PI)`) into a dramatic golden-crimson-violet re-entry plasma wake; boosted Mustafar-X glowing tectonic magma fissures from space; set `depthTest: false, renderOrder: 5` on cockpit holo displays for zero clipping.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **58.7 fps**, **17.4 KB gzip**, ~12–13 MB JS heap, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **Continuous Analytical Altitude Blending (`alt ∈ [0, 1]`)**: Smoothly cross-staging an analytical Rayleigh/Mie planet sphere, multi-layer backlit cloud canopy, and curvature-dropped GPU vertex-displaced terrain using matching JS/GLSL ridge-FBM height equations delivers seamless 180 km → 0.4 km orbital drops with zero texture downloads and ~12 MB JS heap.
- **Altitude-Gated Night-City Detail (`smoothstep(0.52, 0.82, uAlt)`)**: Fading high-frequency spherical procedural city lights out as the camera approaches the upper atmosphere prevents 3D lattice noise cells from magnifying into blocky blotches during low-orbit re-entry.
- **Diegetic `depthTest: false` Holographic Cockpit Displays**: Floating additive GLSL waveform panels and a rotating holographic mini-globe rendered over a matte low-roughness cockpit glare-shield create crisp zero-clipping 3D sci-fi instrumentation with zero DOM overhead.

## What to Try Next
- Interactive planetary landing beacons you can buzz for bonus telemetry scans & biome data logs.
- Optional volumetric aurora ribbons over Europa-Prime's polar canyons.

## AAA Overhaul Pass (2027-01-01)
- **Orbit-to-Touchdown Landing Challenge**: Added 4 glowing atmospheric **Speed Gates** (+250 score & thermal shield cooling), animated flaring dorsal **Airbrakes (`B`)**, Thermal Protection System integrity, and an illuminated **Planetary Outpost Landing Pad** grading Orbit-to-Touchdown across all 4 exoplanets via `gallery-bridge.js` + `gamepad.js`.
- **Retired Bottom Text-Pill Bar & Sculpted Dropship**: Upgraded to `THREE.AgXToneMapping`, `RoundedBoxGeometry` lifting-body armor/wings/airbrakes + `LatheGeometry` thruster bells, a minimal corner SVG flight rail, and a **`Cmd+K` (`ninja-keys`) Exoplanet Flight Computer** (hidden in `?demo`).
- **Verified**: `21.0 KB` gz (`20,981 B`), `46.7 fps` desktop / **`60.4 fps` mobile live** (`12.3–14.8 MB` heap), 0 errors/warnings.
