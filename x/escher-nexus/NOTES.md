# Escher Nexus (`escher-nexus`) — Notes

An interactive, zero-asset **M.C. Escher × Monument Valley 6-Gravity Puzzle Campaign & Architectural Sandbox** floating above an ethereal cloud sea in a single self-contained HTML file: chamfered `RoundedBoxGeometry` travertine & lapis monolith architecture under `AgXToneMapping`, interconnected 6-gravity staircases, sculpted Moorish horseshoe arches, vaulted sky-bridges, impossible orthogonal sky-water aqueducts & 6 archway waterfalls, a suspended central golden astrolabe heart, glowing Astral Lantern Shrines across 5 Par-scored Puzzle Chapters (plus Free Sandbox mode), a hold-to-open 6-Sector SVG Radial Gravity Wheel, and full Explorer Passport / Lab Missions / Studio Capture + `.GLB`/`.STL` 3D export integration.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Overhauled `x/escher-nexus/index.html` and `x/escher-nexus/NOTES.md`.
- **Preserve**: Strict parallel isolation — left `experiences.json`, `docs/*`, `shared/*`, `index.html`, `tools/*`, and all sibling `x/*` folders completely untouched. Satisfies every Experience Contract requirement (`three@0.188.0` pinned jsDelivr import map, `<link rel="icon" href="data:,">`, `THREE.AgXToneMapping`, `THREE.PCFShadowMap` with zero `PCFSoftShadowMap`, monotonic bottom→top `LatheGeometry` outward normals, unobstructed `?demo` 14s cinema with editorial placard only, `window.__ready = true`, mouse + keyboard + touch, aspect-aware mobile portrait framing, `M` mute, `R` retry/reset, `<= 29.5 KB` gzip).
- **Proof**:
  - Verified ES module syntax via `node --check` (exit 0), monotonic `LatheGeometry` audit across all 4 profiles (`cupolaGeo`, `brazierGeo`, `walkerCloakGeo`, `walkerHatGeo`), `AgXToneMapping` + `RoundedBoxGeometry` + zero `PCFSoftShadowMap`, shared platform module wiring, and exact gzip byte size.
  - Sequential GPU capture (`tools/capture.mjs`) and visual desktop (`1280×720`) / mobile (`390×844`) inspection handled by the coordinator.

## AAA End-to-End Overhaul Highlights (2027-01-01)
1. **Rendering & Chamfered Architecture (`AgXToneMapping` + `RoundedBoxGeometry` + Structured PMREM IBL)**:
   - Upgraded from `ACESFilmicToneMapping` to **`THREE.AgXToneMapping`** paired with a structured procedural studio/sky PMREM reflection environment (`scene.environment`) and tight `2048×2048` `THREE.PCFShadowMap` shadows for warm travertine highlight fidelity and rich lapis shadow depth.
   - Replaced all raw architectural `BoxGeometry` terrace slabs, stair treads, balustrades, belvedere landings, corner bastions, aqueduct troughs, sanctuary ribs, footbridge steps, cornices, and pedestals with **chamfered `RoundedBoxGeometry`** catching warm golden specular rim highlights across every Escher edge.
   - Added sculpted **Astral Lantern Shrines** (chamfered octagonal plinth, bottom→top `LatheGeometry` gold brazier, spinning gold halo ring, glowing cyan→molten-gold levitating crystal, vertical beacon light-pillar, and local `PointLight`) plus upgraded robed walkers with crisp warm amber lanterns and moving candlelight pools.
2. **Playable 5-Chapter 6-Gravity Puzzle Campaign + Free Sandbox Toggle**:
   - **5 crafted Par-scored chapters**: Ch 1 *First Alignment* (Par 2), Ch 2 *Antipodal Steps* (Par 2), Ch 3 *Cardinal Compass* (Par 3), Ch 4 *Twin Solstices* (Par 3 — teaches clearing multi-shrine faces before flipping!), Ch 5 *Sixfold Nexus* (Par 5 — grand pilgrimage across all 6 faces!).
   - Walkers ignite Astral Shrines when their face is gravity-aligned; clicking any glowing cyan shrine either guides/sprint-boosts the active walker straight to it or smoothly quaternion-rolls gravity directly onto that shrine's face.
   - Tracks Gravity Flips vs Par, celebrates ignitions and clears with harmonic pentatonic chimes/fanfare, golden shockwaves, and floating confetti motes, awards **Bronze / Silver / Gold / Platinum** medals via `reportScore`, auto-advances Ch 1→5, and supports instant `R` retry and one-click `PUZZLE` ↔ `SANDBOX` switching.
3. **Retired Bottom-Pill Canvas HUD → Minimal Editorial Placard + Top-Right Compass & 6-Sector SVG Radial Gravity Wheel**:
   - Removed the old 2D canvas button/pill bars entirely.
   - **`?demo` mode**: 96% unobstructed 3D cinema with only a crisp serif/monospace editorial placard (`ESCHER NEXUS` + antique-gold hairline rule + live gravity & realm subtitle) drawn cleanly onto the canvas.
   - **Normal play**: Top-left auto-dimming editorial placard, top-right compact Gravity Compass & Chapter Widget (rotating vector needle, Shrine progress dots, Flips vs Par, Mood/Mute/Retry icons, Puzzle/Sandbox switch), and a spring-animated **6-Sector SVG Radial Gravity Wheel** (click Compass, hold `Tab`, or right-click) with live cyan shrine radar dots in each gravity wedge and a central `✦ PULSE` hub.
4. **Full Platform Integration (`shared/*`)**:
   - `../../shared/gallery-bridge.js` — Explorer Passport visits, Bronze/Silver/Gold/Platinum `reportScore` medals, and `showToast`.
   - `../../shared/lab-missions.js` — Positioned cleanly bottom-left (`.zz-lm{left:14px!important;right:auto!important}`) with 4 Escher Architect Milestones (*First Gravity Shift*, *Astral Lighter*, *Architect's Par*, *Master of Light*).
   - `../../shared/studio-capture.js` — Bottom-right collapsible Studio Capture FAB with Photo Mode (`P`), 2× PNG snapshot, 6s WebM clip, `#s=` shareable state (`decodeStateHash`), Display Cabinet, and clean **`.GLB` / `.STL` 3D export** of `monolithGroup` (`stoneMesh` + `goldMesh` + `heartGroup`).
5. **14s `?demo` Choreography**:
   - Smooth quaternion gravity flips (`+Y ZENITH → +X EAST → +Z SOUTH`) with live Astral Shrine ignitions and golden pulse/confetti waves across **`TWILIGHT ALHAMBRA` → `SUNLIT SANTORINI` → `MIDNIGHT OBSIDIAN`**, completely unobstructed by button rows.

## Review Log
- **v1 (2026-12-30)**: Captured at 59.2 fps (`worstFrameMs: 24.1 ms`, 23.2 KB gzip, 0 errors, 0 warnings).
- **Polish Pass 1 (2026-12-30)**: Desktop framing pulled out ~18% (`21.0`), faceted clouds replaced by 26-instance soft volumetric billboard mist wisps + 5-octave cloud sea, warmer Twilight Alhambra raking sun & local walker candlelight `PointLight`s (`24.0 KB` gzip).
- **AAA Overhaul (2027-01-01)**: Upgraded to `AgXToneMapping` + chamfered `RoundedBoxGeometry` + structured PMREM IBL + 5-Chapter Astral Shrine Puzzle Campaign + Sandbox toggle + Minimal Compass & 6-Sector SVG Radial Gravity Wheel + full `gallery-bridge` / `lab-missions` / `studio-capture` (`.GLB`/`.STL` export) integration. Verified cleanly via `node --check` (exit 0), zero reversed GLSL `smoothstep`s, all 4 `LatheGeometry` profiles strictly bottom→top, and **`27,674` bytes (`27.0 KB`) gzip** (comfortably under the `29.5 KB` cap).
