# Docking Protocol (`orbital-dock`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/orbital-dock/index.html` (+ this `NOTES.md`).
  Hard-sci-fi **6-DOF Zero-Gravity Orbital Docking Simulator** inspired by *Interstellar* and SpaceX Dragon ISS rendezvous:
  - **Spinning Centrifuge Orbital Station**: Sculpted aerospace ceramic & dark metallic 12-module habitat ring with gold structural trim, 4 transfer spokes, sapphire solar arrays, illuminated central COAS docking airlock target (amber → emerald on alignment), and a sleek translucent **3D Holographic Docking Corridor** over a Rayleigh-lit curved Earth limb.
  - **True 6-DOF Zero-G Physics + Cold-Gas RCS Puffs**: Newtonian translation & roll (`WASD` thrust/strafe, `Q`/`E` vertical, `Z`/`X` roll), `SAS` velocity damper, `INTERSTELLAR SPIN` high-RPM match-roll challenge, PID `AUTO-DOCK` autopilot (`Space`), and `CHASE / COAS DOCK-CAM` (`C`).
  - **Live SpaceX/ISS Alignment Telemetry & WebAudio**: Real-time Range (m), ΔV (m/s), ΔX/ΔY, Roll Δθ, RCS Fuel %, cold-gas RCS thruster hiss, cabin hum, and harmonic lock-in chime (`M` mute, `R` reset).
  - **Owned paths**: `x/orbital-dock/index.html`, `x/orbital-dock/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs orbital-dock --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `11.3 KB` gz, `57.4 fps`, 0 errors/warnings; live desktop `60.4 fps / 12.1 MB`, mobile `60.7 fps / 12.2 MB`.
- **Issues identified from visual inspection**:
  1. High directional sunlight (`3.2`) on bright `matWhite` (`0xccd4de`) with `0.90` bloom threshold blew sunlit station modules and spokes into glowing white rectangles.
  2. Player capsule aft silhouette read dark matte charcoal in chase cam.
  3. Close-up `CAM DOCK` at `0.7m` filled the frame with a plain gray airlock bulkhead.
  4. `DOCKING PROTOCOL` title brushed the top-right telemetry box on `390×844` mobile.

### Polish Pass 1 (Verified)
- Calibrated orbital lighting (`sunLight 2.05`, blue `earthBounce 1.15`, `HemisphereLight 0.42`), matte aerospace ceramic (`0x8e99a8`, `roughness 0.52`), and raised `bloomPass` threshold to `1.04` (`strength 0.30`) so only true emissive beacons/thrusters bloom and every habitat pod shows crisp 3D shading.
- Upgraded player shuttle aft silhouette with twin glowing cyan orbital maneuvering bells, beveled metal rim, gold MLI thermal collar, and side RCS thruster pods; refined holographic approach rings (`0.022` tube radius).
- Added illuminated concentric emerald/cyan COAS alignment rings + crosshair bars inside the airlock port and smoothly pulled out to an exterior hard-capture hero shot upon docking.
- Tightened mobile `390×844` title font (`14.5px`) and telemetry box spacing for generous headroom.
- Re-capture & live playtest verified: **`11.9 KB` gz (`12,156 B`)**, **`59.1 fps`** capture (`worstFrameMs: 17.9`), live **`60.5 fps / 9.8 MB`** desktop & **`60.4 fps / 10.4 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Iconic *Interstellar* spinning centrifuge over curved sunlit Earth with glowing emerald docking collar and cold-gas RCS plumes.
2. **Feel/juice**: 5/5 — True 6-DOF momentum + PID auto-dock, RCS mist puffs, COAS Dock-Cam toggle, hard-capture pull-back & lock-in chime.
3. **Clarity**: 5/5 — Instant color-coded amber→emerald alignment feedback on both 3D collar/corridor and ΔX/ΔY/Roll telemetry card.
4. **Performance/robustness**: 5/5 — 59.1 fps capture (`17.9 ms` worst frame), 60.5 fps live, ultra-low 9.8–10.4 MB JS heap, spotless mobile layout.
5. **Craft**: 5/5 — Physically calibrated sunlight + Earthshine fill with zero clipped highlights and sharp hard-sci-fi detailing.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Setting `UnrealBloomPass` threshold slightly above `1.0` (`1.04`) with ACES tone mapping cleanly separates specular sunlit white spacecraft hulls from genuinely emissive beacons/thrusters without muddying contrast.
- Transitioning out of nose COAS Dock-Cam into an exterior orbital wide shot right before hard-capture turns a close-up bulkhead into an unmistakable cinematic docking payoff.

## AAA Overhaul Pass (2027-01-01)
- **4-Mission Orbital Rendezvous Campaign & Wings Grading**: Retired bottom canvas pills in favor of authentic SpaceX Dragon telemetry corners + minimal corner SVG flight deck + collapsible 4-Mission Campaign card (*01 ISS Nominal*, *02 Nightside Eclipse* with dynamic Nose Floodlights, *03 Interstellar 0.72 rad/s Spin*, *04 Off-Axis Drift Recovery*) graded 0–1000 → Bronze–Platinum Astronaut Wings persisted via `gallery-bridge.js` (`reportScore` + `reportMissions`) + full dual-stick `gamepad.js` 6-DOF RCS.
- **Sculpted Craft & AgX**: Upgraded to `THREE.AgXToneMapping`, `LatheGeometry` gumdrop-cone Crew Dragon capsule & thruster bells, and chamfered `RoundedBoxGeometry` Endurance habitat pods/petals/RCS quads.
- **Verified**: `14.8 KB` gz (`14,824 B`), **`60.5 fps` desktop / `60.0 fps` mobile live** (`10.0–12.8 MB` heap), 0 errors/warnings.
