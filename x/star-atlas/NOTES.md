# Sector Chart 3D (`star-atlas`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/star-atlas/index.html` (+ this `NOTES.md`).
  Interactive **3D Holographic Galactic War-Table & Dijkstra Hyperlane Router** inspired by *Mass Effect* & *Stellaris*:
  - **Spiral-Arm Galactic Hologram**: 3,800 spectral stars across 4 logarithmic arms + golden galactic core, volumetric magenta/cyan nebula wisps, obsidian circular polar war-table range rings with rotating radar sweep, and 18 named clickable star systems with vertical elevation drop-stalks down to the galactic plane.
  - **Real Dijkstra Shortest-Route Pathfinder + Autonomous Fleets**: Click any star system to plot the optimal multi-hop jump-gate route from your active origin, lighting curved golden Bezier hyperlanes and launching pulsing starship fleets along the plotted corridor (`Space` launches an additional fleet).
  - **3 Tactical Overlays (`1 POLITICAL`, `2 HYPERLANES`, `3 THREAT`) + System Orrery Zoom (`F`)**: Toggle Fresnel-rim translucent faction territory bubbles, trade corridors, or crimson anomaly threat radar sweep, or swoop straight into any selected star system to inspect its live miniature 3D planetary orrery (`M` mute, `R` reset, `?seed=`).
  - **Owned paths**: `x/star-atlas/index.html`, `x/star-atlas/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs star-atlas --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `10.6 KB` gz, `59.1 fps`, 0 errors/warnings; live desktop `60.5 fps / 14.7 MB`, mobile `60.6 fps / 12.2 MB`.
- **Issues identified from visual inspection**:
  1. `tableMat` vertex shader passed `position.xz` on a rotated `PlaneGeometry` (whose local plane is XY), drawing parallel bars instead of circular polar war-table range rings and radar sweep.
  2. Political territory spheres rendered with flat uniform additive alpha instead of translucent Fresnel edges.

### Polish Pass 1 (Verified)
- Fixed `tableMat` vertex coordinate to `vP = position.xy`, immediately restoring crisp concentric circular range rings, radial bearings, and the rotating holographic radar sweep wedge.
- Upgraded all 18 faction territory spheres to a custom **Fresnel-rim translucent holo-shell shader** (`0.03 + pow(1 - |N·V|, 2.4) * 0.40`) so the 3,800 spiral-arm galaxy stars, drop-stalks, and golden Dijkstra routes shine crisply through every sector bubble.
- Re-capture & live playtest verified: **`10.8 KB` gz (`11,087 B`)**, **`59.2 fps`** capture (`worstFrameMs: 28.7`), live **`60.1 fps / 11.5 MB`** desktop & **`60.6 fps / 13.2 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Immediate AAA holographic war-table vibe with glowing Fresnel faction bubbles, spiral stars, radar sweep & golden multi-hop jump routes.
2. **Feel/juice**: 5/5 — Real Dijkstra pathfinding on click, curved Bezier fleet launches, smooth camera fly-to planetary orrery zoom, sonar ping WebAudio.
3. **Clarity**: 5/5 — Clean projected star nameplates, jump count & light-year telemetry, 3 unmistakable tactical overlays.
4. **Performance/robustness**: 5/5 — 59.2 fps capture (`28.7 ms` worst frame), 60+ fps live, 11.5–13.2 MB JS heap, 10.8 KB gzip, zero errors.
5. **Craft**: 5/5 — Balanced cyan/gold/emerald/crimson holographic palette, circular war-table grid, zero clutter.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Fresnel-rim translucent territory bubbles (`FrontSide` + `AdditiveBlending` + `pow(1 - |N·V|, 2.4)`) give instant 3D political map readability without ever washing out interior stars or hyperlanes.


## AAA War-Table Strategy Overhaul (2027-01-01)
- **Tactical Rail, `Cmd+K` Jump Search & Sector Defense Incursions**: Retired legacy bottom canvas pill bar → right vertical SVG Command Rail + **`Cmd+K` (`ninja-keys`) Instant Star-System Jump Search** across all 18 systems, preserving `daily-seed.js` (`mountReplayWidget`), `gallery-bridge.js`, and `studio-capture.js`. Added live pulsing **Rift Incursion Alerts** with countdown rings & Sector Stability (0–100%) defense scoring!
- **Architectural Craft & Performance**: Sculpted brushed-titanium & obsidian **War-Table Bezel Rim** with 12 `RoundedBoxGeometry` holo-projector emitters, sculpted **3-ship Armada Wedge formations**, `THREE.AgXToneMapping`, half-res bloom, and `d=1` HUD/3f.
- **Verified**: `14.7 KB` gzip, **`60.1 fps` desktop / `60.1 fps` mobile**, `11.6–12.9 MB` heap, **0 errors, 0 warnings**, visually verified desktop & `390×844` mobile.
