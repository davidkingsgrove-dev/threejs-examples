# Skyhook Ascent (`orbital-elevator`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/orbital-elevator/index.html` (+ this `NOTES.md`).
  Continuous **36,000 km Carbon-Nanotube Space Elevator Climber Ride** from Earth's equatorial anchor to Geostationary Orbit:
  - **Sculpted Magnetic Climber Carriage & Carbon-Nanotube Tether**: 16-mullion panoramic glass observation carriage with gold trim collars, 4 framed emerald photovoltaic laser-collector sails, and an infinite braided carbon-nanotube tether with racing optical fiber pulses.
  - **Seamless Multi-Altitude Atmosphere & Orbital Progression**: Ascend continuously from **Stratospheric Clouds (`15 km`)** through passing **Orbital Transfer Waystation Rings (`100 km Karman Line`)** over the curved **Rayleigh-lit Blue Marble Earth**, rising toward the monumental rotating **Geostationary Counterweight Citadel (`36,000 km`)** (`1–3` instant altitude checkpoints).
  - **Interactive Earth Laser Power-Beam (`Click` / `Space`) & 3 Vertigo Cameras (`C`)**: Fire blazing emerald-cyan ground-to-orbit laser beams onto the climber's collector sails to surge climb velocity (`Mach 2.4 → Mach 18`); switch between **Exterior Hero**, **Tether-Down Vertigo** (looking straight down the carbon tether at curved Earth), and **Observation Cabin** + ascending harmonic mag-lev turbine WebAudio (`M` mute, `R` reset).
  - **Owned paths**: `x/orbital-elevator/index.html`, `x/orbital-elevator/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs orbital-elevator --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `10.4 KB` gz, `59.0 fps`, 0 errors/warnings; live desktop `60.5 fps / 9.3 MB`, mobile `60.1 fps / 10.4 MB`.
- **Issues identified from visual inspection**:
  1. Default exterior elevation (`el = -0.18`) angled slightly upward into sky, pushing Earth's curved blue limb below the bottom frame edge.
  2. Smooth un-mullioned glass ring and intense laser point light created a bright specular wash on the carriage during Laser Boost.

### Polish Pass 1 (Verified)
- Elevated default exterior camera (`el = 0.38`, `dist = 20.5`) and brought Earth's orbital descent curve closer (`-EARTH_R - 18` → `-158`) so the curved turquoise-blue horizon & passing orbital transfer waystation rings frame the climber dramatically on both desktop and mobile.
- Added 16 dark titanium vertical window mullion pillars around the panoramic glass deck, matte aerospace hull toning (`0x6a7a8e`), framed collector wings, pulsed emerald laser shader rings, and raised bloom threshold to `1.04` to eliminate specular clipping.
- Re-capture & live playtest verified: **`10.5 KB` gz (`10,796 B`)**, **`59.0 fps`** capture (`worstFrameMs: 32.7`), live **`60.6 fps / 9.5 MB`** desktop & **`59.5 fps / 9.9 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Sweeping view of a futuristic space elevator carriage climbing a carbon-nanotube ribbon above curved blue Earth & passing waystation rings.
2. **Feel/juice**: 5/5 — Pulsing Earth laser power-beam boost, dizzying Tether-Down Vertigo cam, passing clouds & waystations, pitch-shifting mag-lev turbine WebAudio.
3. **Clarity**: 5/5 — Clean altitude (`KM`), Mach speed, Laser MW, GEO completion %, and instant `1 CLOUDS / 2 KARMAN / 3 GEO` checkpoints.
4. **Performance/robustness**: 5/5 — Sub-10 MB JS heap (`9.5–9.9 MB`), `10.5 KB` gzip, `59.0 fps` capture, `60.6 fps` live, spotless mobile framing.
5. **Craft**: 5/5 — Crisp architectural mullions, gold collars, emerald photovoltaic wings, and atmospheric limb gradient.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Combining a stationary hero climber with scrolling UV tether braiding, downward-passing waystation rings, and an exponentially receding Earth sphere conveys a convincing 36,000 km ascent with zero floating-point precision jitter.


## AAA Aerospace Overhaul (2027-01-01)
- **Vertical Altitude Gauge & Kármán Orbital Debris Challenge**: Retired legacy bottom canvas pill bar → left vertical **`0 → 36,000 KM` Aerospace Altitude Gauge** (`15K`, `100K`, `LEO`, `GEO`) + right minimal SVG Flight Rail + `mountLabMissions` (4 ascent milestones) + `mountStudioToolbar` + `gallery-bridge.js` (`reportScore`). Added incoming **Kármán Orbital Debris Belt** shards cleared by firing the **Magnetic Deflector Pulse (`Space`)** with expanding cyan shield-ring bursts!
- **Craft & Performance**: Sculpted `LatheGeometry` aerodynamic climber fairing, chamfered `RoundedBoxGeometry` window mullions & photovoltaic wings, `THREE.AgXToneMapping`, half-res bloom, and `d=1` HUD/3f.
- **Verified**: `13.6 KB` gzip, **`58.7 fps`** capture (`worstFrameMs: 32`) / **`60.0 fps` desktop / `60.5 fps` mobile**, `9.5–12.0 MB` heap, **0 errors, 0 warnings**, visually verified desktop & `390×844` mobile.
