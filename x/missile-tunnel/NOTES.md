# Missile Tunnel (`missile-tunnel`)

Minimalist 3D first-person remake of the classic browser game **The Missile Game 3D** (Damien Clarke / DX Interactive, Albino Blacksheep, 2006) and Ben Mather's JavaScript/SVG Chrome Experiment remake (`bwhmather/missile-game`, 2011).

## Brief (Change / Preserve / Proof)
- **Change**: Build a self-contained single-file `three@0.188.0` WebGPU + TSL experience at `x/missile-tunnel/index.html`, plus this `NOTES.md`, media captures (`media/missile-tunnel.mp4|.jpg|.gif`), and gallery/doc registration (`experiences.json`, `docs/LOG.md`, `docs/HANDOFF.md`).
- **Preserve**: Do not touch or stage unrelated concurrent WIP files in the workspace, root `index.html`, `tools/capture.mjs`, `AGENTS.md`, or other `x/*` experiences. Satisfy every Experience Contract rule (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, mouse + keyboard + touch, resize-safe, DPR ≤ 2, `R` instant restart, `M` mute, gesture-gated audio, 0 console errors, ≥ 55 fps, ≤ 30 KB gzip, non-pill diverse UI).
- **Proof**:
  1. Non-`?demo` Playwright playtest at `1280×720` (desktop) and `390×844` (mobile touch) verifying mouse/keyboard/touch steering, exact swept barrier collision & safe passage, level completion speed acceleration, missile life decrement & instant `R` restart, mute `M`, pause `P`, level-jump popover (`1–9`), and 0 console errors, inspecting screenshots.
  2. `node tools/capture.mjs missile-tunnel --seconds 14` verifying `ok: true`, `errors: []`, `warnings: []`, `fps >= 55`, compact gzip size, plus visual inspection of `media/missile-tunnel.jpg` and all 4 `tmp/review/missile-tunnel_*.jpg` frames.

## Original Game Research & Invariants
- **Inspiration**: *The Missile Game 3D* (Damien Clarke / DX Interactive, 2006) & Ben Mather's JS/SVG Chrome Experiment (`bwhmather/missile-game`, 2011).
- **Core Invariants (all verified live via Playwright)**:
  - [x] **I1 — Invisible Missile POV & Pure White Tunnel**: Strictly first-person seeker camera (no visible missile mesh obstructing view) flying down a luminous architectural white cylindrical tunnel receding smoothly into white infinity.
  - [x] **I2 — Geometric Barriers with Holes & Shapes**: 12 chamfer-beveled extruded crimson barrier archetypes (`half`, `circleHole`, `slit`, `bar`, `wedge`, `squareHole`, `triangleHole`, `hexHole`, `centerCore`, `twinHoles`, `cross`, `plusHole`) with exact closed-form 2D analytical collision matching rendered cutouts.
  - [x] **I3 — Continuous Level Acceleration**: Classic 9-level progression (`22 → 81 u/s`, `1.0× → 3.7×`) plus Endless Overdrive (`LVL 10+`), accelerating speed, dynamic FOV, and barrier rotation complexity after every completed level.
  - [x] **I4 — Swept Collision, 5 Missiles & Clean Restart**: Continuous `z = 0` crossing interpolation (tunnel-proof at max speed), 5 missile lives with beveled shard shatter & clean level re-launch on crash, Game Over & instant `R` restart without reload.
  - [x] **I5 — Minimalist Controls & Diverse UI**: Direct 1:1 mouse crosshair steering, smooth mobile relative thumb-drag, `WASD`/Arrows support, hairline Swiss viewfinder HUD (≥ 95% unobstructed canvas, zero bottom pill bars), collapsed Lucide corner icon rail + Level `1–9` jump popover in play mode, clean canvas-only HUD in `?demo`.

## Review & Polish Log

### v1 Capture & Desktop/Mobile Playtest Critique (as an r/threejs viewer)
- v1 ran cleanly on first try (`59.3 fps`, `0` console errors, `18.5 KB` gz), and all desktop + mobile playtest invariants passed (`errors: []`).
- **Top visual issues found by inspecting screenshots**:
  1. **Dingy grey white tunnel**: `AgXToneMapping` compressed linear `0.95` whites & `0xffffff` fog into dull cloudy grey (`#cdcfd2`).
  2. **Faint cylindrical depth**: TSL rings alone read weakly at distance; tunnel lacked unmistakable 3D tubular perspective on still frames.
  3. **Desaturated brick-salmon red barriers**: Over-bright `HemisphereLight(1.35)` washed out the red barriers and muted their beveled cutout edges.
  4. **Barriers looked small in perspective**: `R = 3.0` with `23.5` unit spacing left too much empty void between approaching shapes.
  5. **Canvas HUD tone-mapped & crosshair camouflaged on red**: Default `toneMapped: true` dulled the crimson pips & ink, and dark crosshair ticks blended into red barriers.
  6. **WebGPU console warning**: `powerPreference: 'high-performance'` triggered a Chromium Windows adapter warning.

### Polish Pass 1
- Calibrated luminous HDR linear white (`RGB(3.4, 3.45, 3.55)`) for sky, fog, and TSL tunnel ceiling so `AgXToneMapping` renders crisp bright gallery white (`#f6f7f9`) while preserving smooth highlight rolloff.
- Added 24 instanced 3D architectural tunnel rib rings (`TorusGeometry`) scrolling in sync with the TSL depth seams for instant cylindrical 3D depth.
- Upgraded barrier radius (`R = 3.6`), tightened perspective spacing (`18.5 → 24.8`), lowered ambient wash (`hemi 0.78`), added rich saturated signal crimson (`#e5141e`) + deep sculpted ruby inner bevels (`#8a0912`).
- Set `hudMat.toneMapped = false`, added a crisp pure-white halo behind the minimalist hairline crosshair, and dropped `powerPreference` (`warnings: []`).
- Curated `?demo` L1–L2 showcase sequence so poster and review frames show nested geometric cutouts (`LVL 01 → LVL 02 → LVL 03`).

### Polish Pass 2 (Final)
- Refined 3D tunnel rings into sleek thin titanium-white architectural seams (`tube = 0.028`, `0xf1f4f8` + subtle emissive lift).
- Replaced `strokeText` outline on the `LEVEL N` banner with a clean soft white glow so bold Swiss typography renders solid with zero double-edge artifact.
- Boosted top-left `M I S S I L E` and top-right `V E L O C I T Y` kickers to solid `#52525b` ink for crisp readability at thumbnail size.
- Final verification: `ok: true`, `errors: []`, `warnings: []`, **`59.4 fps`**, `worstFrameMs: 23.7 ms`, `htmlGzip: 18,375 B` (`17.9 KB`), desktop `1280×720` & mobile `390×844` touch playtests both `errors: []`.

## Rubric Scores (Final)
- **Hook in 5 s**: **5/5** — Instant iconic red-on-white architectural 3D tunnel slicing through giant chamfered crimson crosses, triangles, squares & rotating portals at escalating speed.
- **Feel / juice**: **5/5** — Crisp aerodynamic roll, dynamic speed FOV ramp, barrier contact AO & rose bounce on tunnel walls, impact hitstop + 42 beveled shatter shards, pentatonic pass chimes & velocity-mapped wind synth.
- **Clarity**: **5/5** — Zero visual clutter; pure white-halo crosshair, unmistakable red-on-white holes, segmented level progress hairline, velocity readout & 5 missile pips.
- **Performance / robustness**: **5/5** — Native WebGPU + TSL (`three@0.188.0`) at `59.4 fps` (`23.7 ms` worst frame), `0` errors / `0` warnings, swept continuous collision, responsive portrait mobile FOV & touch drag.
- **Craft**: **5/5** — Swiss minimalist museum aesthetic faithful to *The Missile Game 3D* & `bwhmather/missile-game`, zero raw box stacks, zero bottom pill bars, `17.9 KB` gzip single file.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered / Created
- **AgX-calibrated HDR white tunnel (`RGB(3.4, 3.45, 3.55)`)**: Driving linear white sky, linear fog, and TSL dome radiance above `1.0` keeps pure white truly bright under `AgXToneMapping` while keeping rich saturated crimson barriers and soft highlight rolloff (`toneMapped: false` on the HUD quad preserves exact `#111114` / `#dc2626` UI fidelity).
- **Analytical TSL wall contact-AO + crimson GI bounce**: Passing the 5 nearest barriers' Z coordinates into TSL uniforms paints tight ambient-occlusion contact bands and soft crimson wall bounce directly onto the white cylinder with zero SSAO noise or extra passes.
- **Dual-material chamfered `ExtrudeGeometry` cutouts + closed-form 2D SDF collision**: Using group 0 (signal red) for faces and group 1 (deep sculpted ruby) for extruded inner hole walls makes every cutout depth-readable at 80 u/s while swept Z-crossing interpolation guarantees zero tunneling.

## What to Try Next
- Optional `?seed=` daily challenge ghost line showing your personal-best flight trajectory down the tunnel.
- Optional "Classic Monochrome Vector" toggle (pure black hairline wireframe on white, nodding directly to Ben Mather's SVG port).
