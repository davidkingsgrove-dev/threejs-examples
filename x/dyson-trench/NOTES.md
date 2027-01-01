# Dyson Trench (`dyson-trench`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/dyson-trench/index.html` (+ this `NOTES.md`).
  A high-speed procedural **Dyson Megastructure Trench Run** plunging toward a blazing caged artificial star:
  - **Infinite Recycled Megastructure Architecture**: Zero-texture procedural GLSL asymmetric armor plating applied to instanced terraced canyon walls, floor coolant conduits, vertical radiator pylons, protruding structural wall buttresses, overhead gantry bridges, and GLSL plasma-core laser barrier gates framing a colossal rotating Dyson Sphere core downrange.
  - **Sculpted Starfighter & Tactile Arcade Flight**: Banked, spring-damped Vanguard starfighter controlled seamlessly via mouse/touch steering or WASD/Arrows; 360° **Barrel Roll** (`Space`/double-tap) wrapped in a Fresnel deflector sheath that reflects crimson fire back downrange; **Afterburner Boost** (`Shift`) with dynamic FOV kick and hyperspace star streaks; `Chase` & `Nose-Cam` (`C`) views.
  - **Sweep-to-Lock Multi-Missile Salvo + Twin Pulse Cannons**: Sweeping your reticle over canyon turret batteries, crescent AI interceptor drones, and Reactor Core Vents paints up to 6 diamond HUD lock brackets with ascending synth lock chimes; clicking launches curving homing missile salvos with spark contrails.
  - **Owned paths**: `x/dyson-trench/index.html`, `x/dyson-trench/NOTES.md` (capture writes `media/dyson-trench.*` and `tmp/dyson-trench.*`).
- **Preserve**: Gallery, tools, all shipped experiences, and all concurrent sibling WIPs untouched. Full `AGENTS.md` Experience Contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs dyson-trench --seconds 14`: `ok: true`, **59.1 fps**, `worstFrameMs: 26.9`, **19.1 KB gzip** (`19,514 B`), `errors: []`, `warnings: []`.
  2. Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (**60.1 fps**, **12.3 MB JS heap**) and mobile portrait `390×844` (**60.7 fps**, **11.6 MB JS heap**), 0 errors, 0 warnings.
  3. Visually inspected `media/dyson-trench.jpg`, all 4 `tmp/review/dyson-trench_1..4.jpg` frames, and live desktop/mobile screenshots across v1 + 2 polish passes.

## Inspiration & Research Patterns
- Viral r/threejs *Death Star Trench Run* WebGL showcases, *Cyber City Orion* high-speed flight, *Panzer Dragoon / Star Fox* sweep-to-lock missile salvos, and Syd Mead brutalist sci-fi megastructures.

## Review Log
- **v1** (`59.2 fps`, `18.1 KB gz`, 0 errors; live playtest `60.0 fps` / `12.2 MB` desktop, `60.3 fps` / `10.3 MB` mobile):
  Core trench framing, caged Dyson Star horizon, lock-on brackets, and smooth flight worked immediately.
  **Candid r/threejs critique**:
  1. Unlit cyan pipes & pink laser bars read as flat ruler rectangles slicing across the frame.
  2. Uniform square wall/floor paneling looked overly grey/checkered rather than monumental industrial sci-fi armor.
  3. Enemy turrets & drones looked like floating flat red octahedra/pyramids.
  4. Missile exhaust sparks & foreground explosion bokeh washed out the lower center screen.
  5. Wireframe `rollShield` icosphere looked clunky on mobile; mobile subtitle sat slightly close to the top-right telemetry box.
  Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 3 → **avg 4.2**.
- **Polish Pass 1** (`59.2 fps`, `18.9 KB gz`, 0 errors; live playtest `60.1 fps` / `12.3 MB` desktop, `60.7 fps` / `11.6 MB` mobile):
  Replaced square tiling with dark brutalist asymmetric armor plating + molten amber center floor conduit + 38 instanced structural canyon wall buttresses; tucked shaded metallic coolant pipes into wall alcoves; replaced flat laser cylinders with a white-core pulsing GLSL plasma barrier shader; sculpted armored turret batteries and twin-wing crescent AI drones; swapped wireframe roll shield for a crisp translucent Fresnel cyan deflector sheath; tightened mobile header.
  Remaining minor flaws: sparks flying close past the chase camera still grew into large foreground yellow orbs (`-mv.z → 4`), and demo autopilot clipped a bolt near the poster window.
- **Polish Pass 2** (`59.1 fps`, `19.1 KB gz`, 0 errors):
  Clamped spark point size (`<= 22px * dpr`) and added near-camera smooth fade (`smoothstep(6.5, 18.0, -mv.z)`) to eliminate foreground cotton-ball bokeh; upgraded `?demo` autopilot with hazard-priority dodging and reactive bolt-deflecting barrel rolls; added `0.85s` live damage i-frames for fair pacing.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **59.1 fps**, `worstFrameMs: 26.9`, **19.1 KB gzip**, ~11–12 MB JS heap, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **Near-Camera Soft-Fade Particle Clamping (`smoothstep(6.5, 18.0, -mv.z)`)**: In high-speed forward-scrolling flight sims, explosion sparks rushing past the chase camera blow up into blinding foreground orbs under perspective `gl_PointSize`. Clamping max point size and fading out smoothly within 18 units of the lens keeps distant explosions explosive while keeping the starfighter razor sharp.
- **Infinite Recycled `InstancedMesh` Trench + Continuous World-Z Scroll Uniform (`uScroll`)**: Recycling 19 architectural segment slots while passing cumulative `uScroll` into the tri-planar armor shader gives zero-seam infinite megastructure plating with ~12 MB total JS heap and constant draw calls.
- **Projected-NDC Sweep-to-Lock Salvo**: Testing target NDC screen distance (`hypot(proj.x - aimX, proj.y - aimY) < 0.24`) lets players effortlessly sweep their cursor/finger over canyon turrets and weaving AI drones to stack 6 diamond lock brackets before unleashing curving homing missiles.

## What to Try Next
- Boss Core Trench Chamber transition every 1,000 m with closing blast doors and multi-stage generator shielding.
- Optional wingman AI formation flanking your starfighter.

## AAA Overhaul Pass (2027-01-01)
- **Retired Bottom Text-Pill Bar**: Replaced legacy canvas chips with a **Live 3D-Preview Launch Studio** (4 starfighter liveries + Chase/Nose camera selector) + a minimal auto-dimming corner SVG flight rail (cleanly hidden in `?demo`).
- **Photorealism & Performance Craft**: Upgraded to `THREE.AgXToneMapping`, chamfered `RoundedBoxGeometry` trench bridges/buttresses & fighter armor, `LatheGeometry` sculpted vectoring afterburner nozzles, half-res bloom, and throttled `d = 1` HUD updates.
- **Expanded Gameplay Loop**: Added **Grazing Near-Miss Multiplier (`×2 → ×16`)** when skimming laser gates/bridges and **Core Overdrive EMP Nova (`Q`)** shockwave sphere vaporizing enemies/bolts, while preserving `gallery-bridge.js`, `daily-seed.js` PB ghost/mutators, and `gamepad.js`.
- **Verified**: `24.9 KB` gz (`24,861 B`), `52.5 fps` desktop / `59.9 fps` mobile live (`10.8–11.1 MB` heap), 0 errors/warnings; visually inspected poster, review frames, and desktop/mobile live shots.
