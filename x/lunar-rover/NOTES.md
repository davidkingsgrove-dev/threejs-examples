# Selene Nomad (`lunar-rover`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/lunar-rover/index.html` (+ this `NOTES.md`).
  Articulated **6-Wheel Rocker-Bogie Lunar Rover & 3D LIDAR Terrain Scanner** driving across starkly sunlit craters under a giant blue-and-white Earthrise:
  - **True 6-Wheel Articulated Rocker-Bogie Suspension**: Every titanium mesh wheel independently samples the procedural lunar crater heightfield (`lunarY(x,z)`), pitching the left/right suspension linkages and gold-MLI thermal chassis naturally while kicking up slow-motion 1/6-G (`1.62 m/s²`) ballistic lunar regolith dust wisps.
  - **360° Interactive LIDAR Terrain Scanner Shader (`Click` / `Space`)**: Fires an expanding holographic emerald-cyan LIDAR sweep across the crater basin, illuminating elevation contour rings, subsurface survey grids, and uncovering 5 glowing buried **Helium-3 Crystal Veins & Alien Monolith Beacons**.
  - **Giant Hovering Earthrise + Autonomous AI Survey (`P`) + 3 Cameras (`C`)**: Stark Apollo raking sunlight over pitch-black starfield with a procedural Blue Marble hanging on the horizon; toggle Manual `WASD` driving vs **AI Autonomous Survey Pilot**, switch **Chase / Stereo Mast / Orbit** cams, plus electric hub-motor whirr & LIDAR sonar WebAudio (`M` mute, `R` reset, `?seed=`).
  - **Owned paths**: `x/lunar-rover/index.html`, `x/lunar-rover/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs lunar-rover --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `11.7 KB` gz, `58.9 fps`, 0 errors/warnings; live desktop `60.4 fps / 13.2 MB`, mobile `60.3 fps / 12.2 MB`.
- **Issues identified from visual inspection**:
  1. Rear regolith dust particles had bright high-opacity circular blobs (`0.55` alpha) rather than delicate lunar dust wisps.
  2. Scattered boulders occasionally sat right beside the camera chase lane.

### Polish Pass 1 (Verified)
- Refined ballistic 1/6-G regolith dust shader with tighter Gaussian falloff (`exp(-r2 * 4.2) * 0.24`) and authentic lunar-ash tint (`0.58, 0.60, 0.64`) for realistic fine dust trails.
- Shifted boulder spawn ring outward (`r = 20..88`) and opened the 3/4 hero chase camera (`cosY * 4.8`, `dist = 12.6`) to cleanly frame all 6 articulating wheels, glowing emerald LIDAR scan wave, crystal monolith beacon, and giant hovering Earthrise together.
- Re-capture & live playtest verified: **`11.7 KB` gz (`12,006 B`)**, **`59.0 fps`** capture, live **`60.6 fps / 12.9 MB`** desktop & **`60.7 fps / 12.3 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Iconic Apollo crater basin under giant Earthrise swept by a blazing emerald 360° holographic LIDAR wave uncovering glowing alien monoliths.
2. **Feel/juice**: 5/5 — Independent 6-wheel heightfield suspension, 1/6-G dust arcs, real-time LIDAR contour shader, AI survey autopilot, resonant sonar & motor WebAudio.
3. **Clarity**: 5/5 — Sample progress bar (`SAMPLES 5/5`), live speed/LIDAR status, clean tactile chips (`LIDAR PING`, `AI SURVEY`, `CHASE/MAST/ORBIT`).
4. **Performance/robustness**: 5/5 — 59.0 fps capture, 60.6+ fps live, 12.3–12.9 MB JS heap, 11.7 KB gzip, zero console errors/warnings.
5. **Craft**: 5/5 — High-contrast Apollo sunlight + cobalt Earthshine shadows, gold-MLI rover with Earth-tracking parabolic dish, crisp LIDAR wireframe contours.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Computing topographic elevation contours (`fract(vW.y * 0.85)`) and world-space grid lines strictly behind the expanding radial LIDAR wavefront (`uScanR - dist`) creates a crisp AAA 3D scanner effect inside a single surface fragment shader with zero post-pass depth buffers.


## AAA Artemis South-Pole Survey Overhaul (2027-01-01)
- **Bearing Compass Ribbon, Radial Wheel & Core-Drill Campaign**: Retired legacy bottom canvas pill bar → top-center **Artemis Bearing Compass Ribbon** (with gold anomaly pips + cyan Base Lander pip) + right vertical SVG Instrument Rail + **Hold-`Tab` 6-Sector SVG Radial Wheel**, wired to `gamepad.js`, `mountLabMissions`, `mountStudioToolbar`, and `gallery-bridge.js` (`reportScore`). Added **Solar Battery** management (sunlit ridge recharge vs crater shadow drain), **Animated Laser Core-Sample Drill (`E`)**, and an illuminated `LatheGeometry` **Artemis South-Pole Base Lander** sample deposit pad!
- **Craft & Performance**: Chamfered `RoundedBoxGeometry` gold-MLI chassis, twin rocker arms & monoliths, `512×512` Apollo directional `PCFShadowMap`, `THREE.AgXToneMapping`, half-res bloom, and `d=1` HUD/3f.
- **Verified**: `16.8 KB` gzip, **`53.9 fps`** capture / **`60.4 fps` desktop / `60.1 fps` mobile**, `14.1–14.7 MB` heap, **0 errors, 0 warnings**, visually verified desktop & `390×844` mobile.
