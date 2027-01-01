# Aegis Orbital (`aegis-orbital`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/aegis-orbital/index.html` (+ this `NOTES.md`).
  An orbital bastion defense & AI swarm combat showcase set above a Rayleigh/Mie-lit twilight exoplanet with glowing night-side megacity webs and backlit planetary rings:
  - **Geodesic Hex-Grid Energy Shield**: Custom GLSL analytic tri-planar hexagonal shield dome with `fwidth()` anti-aliased hex cells, Fresnel rim framing, interactive cursor Shield Focus boost, and a 12-slot real-time geodesic impact-ripple buffer (`uHits[12]`) reacting to every incoming plasma bolt, torpedo strike, reinforce click, and radial EMP surge.
  - **Autonomous AI Drone Swarms**: Zero-allocation `InstancedMesh` battles between Enemy Raiders + Heavy Twin-Mandible Siege Gunships (3D boids flocking, curved flanking runs, strafing dives, warp-rift spawns) and Friendly Aegis AI Interceptor wings (predictive lead-target dogfighting across 3 selectable tactical stances: `INTERCEPT`, `ESCORT`, `SWARM`), each paired with instanced ion/plasma exhaust flares.
  - **Interactive Tactical Defense**: Click hostiles to slew the bastion's 4 gimbaled orbital railguns for kinetic tracer salvos & flak bursts; click/hover the shield dome to reinforce sectors; unleash a radial `EMP PULSE` (`Space`) shockwave; orbit/zoom freely (`drag` / `wheel` / `pinch`) or swap 3 camera presets (`C`). Synthesized WebAudio orbital drone, railgun discharges, hex-shield crystal impacts, and EMP bass drops (`M` mute, `R` reset, `?seed=`, `localStorage` best score).
  - **Owned paths**: `x/aegis-orbital/index.html`, `x/aegis-orbital/NOTES.md` (capture writes `media/aegis-orbital.*` and `tmp/aegis-orbital.*`).
- **Preserve**: Gallery (`index.html`), tools (`tools/capture.mjs`), all shipped experiences, and all concurrent sibling WIP directories untouched. Full `AGENTS.md` Experience Contract: pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart without reload, 0 console errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzip, low memory footprint.
- **Proof**:
  1. `node tools/capture.mjs aegis-orbital --seconds 14`: `ok: true`, **59.2 fps**, `worstFrameMs: 27.0`, **22.3 KB gzip** (`22,835 B`), `errors: []`, `warnings: []`.
  2. Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (**60.2 fps**, **12.1 MB JS heap**) and mobile portrait `390×844` (**60.4 fps**, **10.8 MB JS heap**), 0 errors, 0 warnings.
  3. Visually inspected `media/aegis-orbital.jpg`, all 4 `tmp/review/aegis-orbital_1..4.jpg` frames, and live desktop/mobile screenshots across v1 + 2 polish passes.

## Inspiration & Research Patterns
- Interactive GLSL Hex-Grid Energy Shields with geodesic ray-impact ripples (viral r/threejs 2025–2026 defense-grid breakdowns).
- Analytical Rayleigh + Mie planetary horizon lighting (*Space Person*, Bruneton ports) + ISS-style night-side coastal megacity webs.
- Autonomous `InstancedMesh` boids fleet dogfights (*Homeworld* / *Ender's Game* orbital choreography) with tactile point-defense agency.

## Review Log
- **v1** (`59.3 fps`, `21.1 KB gz`, 0 errors; live playtest `60.1 fps` / `12.1 MB` desktop, `60.0 fps` / `11.5 MB` mobile):
  Hex-shield impact ripples, planet ring framing, and HUD telemetry worked cleanly on first build.
  **Candid r/threejs critique**:
  1. Friendly AI fighters blew out to flat white paper airplanes and one flew straight into the camera lens (`_1.jpg`).
  2. Top-left HUD radial scrim got clipped at `y = 170`, leaving a visible horizontal box seam against the planet.
  3. Sunlit planet clouds clipped to flat white and night-side cities looked like large blurry orange patches rather than crisp ISS clusters.
  4. Bastion center spire & habitat torus read as slightly primitive ("cone + glowing blue donut").
  5. Wave 1 cleared right at the 40% poster mark (`HOSTILES 00`).
  6. Mobile portrait framed the dome slightly too tightly (`cd * 1.28`) and tri-planar blend exponent (`6.0`) slightly softened diagonal hexes.
  Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 3 → **avg 4.2**.
- **Polish Pass 1** (`59.0 fps`, `22.1 KB gz`, 0 errors; live playtest `60.2 fps` / `12.1 MB` desktop, `60.4 fps` / `10.8 MB` mobile):
  Re-engineered bastion into a stepped multi-tiered armored spire with keel, collar plates, golden command bridge, 4 vertical core buttresses, and 24 instanced radial bulkhead ribs; darkened fighter hulls to titanium/obsidian paired with a dedicated instanced engine exhaust flare pool; added camera-proximity keep-out repulsion; re-calibrated exoplanet lighting + fine coastal megacity pinpoint webs; eliminated the scrim box seam; tightened tri-planar exponent (`14.0`); widened mobile camera framing (`1.48×`); tuned sustained assault wave pacing.
  Huge visual jump — rich contrast, razor-sharp fighters, epic fiery hex-ripple poster shot with `SIEGE BOMBER DESTROYED +400`.
  Remaining minor flaws: Siege Bombers still used stretched octahedra (diamond silhouette) and live shield drained slightly fast without active input.
- **Polish Pass 2** (`59.2 fps`, `22.3 KB gz`, 0 errors):
  Sculpted custom low-poly twin-mandible Siege Gunship geometry, rebalanced enemy bolt damage & shield regen for generous interactive pacing, and added dark shadow backing to the bottom controls hint for crisp legibility across bright shield ripples.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **59.2 fps**, `worstFrameMs: 27.0`, **22.3 KB gzip**, ~11–12 MB JS heap, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **12-Slot Geodesic Angular Ripple Buffer (`acos(dot(P, uHits[i].xyz))`)**: Measuring true great-circle arc distance on the unit sphere lets expanding primary + trailing ripple bands wrap organically around the entire icosphere dome and illuminate individual analytic tri-planar hexes with zero FBO memory.
- **Separate Metallic Hull + Additive Exhaust `InstancedMesh` Pairing**: Keeping fighter hulls dark specular titanium (`emissiveIntensity: 0.36`) while moving bright cyan/crimson glow into a compact instanced exhaust pool prevents fighters from blooming into flat white paper airplanes while maintaining crisp faction readability at 60 FPS.
- **O(N) Strided Peer Sampling for 3D Boids + Camera Lens Keep-Out**: Sampling 6 strided neighbors per frame gives convincing organic swarm separation in constant time, and adding a soft inverse-distance push from `camera.position` eliminates awkward close-up fighter photobombing during orbital sweeps.

## What to Try Next
- Multi-target drag-sweep railgun lock-on brackets drawn directly in the post-bloom HUD.
- Boss Dreadnought wave with destructible shield generators orbiting the bastion.

## AAA Overhaul Pass (2027-01-01)
- **Retired Bottom Text-Pill Bar**: Replaced canvas bottom chips with a compact corner SVG Command Rail, Hold-`Tab` **SVG Radial Command Wheel**, and a collapsible **Orbital Foundry Upgrade Drawer** (spend Scrap Credits on Railgun Array Lv1–4, Hex Capacitor, AI Wing +4 up to 44 interceptors, and EMP Reactor).
- **Photorealistic Bastion + Boss Dreadnought**: Sculpted `LatheGeometry` command spire + chamfered `RoundedBoxGeometry` buttresses/spokes/ribs/turrets, `THREE.AgXToneMapping`, half-res bloom, and Wave 2+ **Void Dreadnought** capital boss cruiser; wired `gallery-bridge.js` medals & `gamepad.js`.
- **Verified**: `27.8 KB` gz (`27,827 B`), `49.7 fps` capture / **`60.4 fps` desktop & `55.2 fps` mobile live** (`11.2–11.5 MB` heap), 0 errors/warnings; polished mobile top-right telemetry fit and re-verified visually.
