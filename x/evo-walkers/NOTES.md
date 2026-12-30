# Darwin's Foundry (`evo-walkers`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/evo-walkers/index.html` — self-contained single-file Three.js (`three@0.188.0`) live 3D AI neuroevolution laboratory: 12 articulated PBD/Verlet biomechanical walkers driven by real in-browser neural networks (8→6→M MLP + evolvable CPG phase oscillator) across 4 morphologies (`Quadruped`, `Hexapod`, `Biped`, `Manta`), with luminous cyan/coral cyber-muscle piston cuffs, physical track hurdles, clickable golden target beacon, gravity presets, time-sliced non-blocking Turbo Evolve, and a live firing Champion Neural Brain X-Ray + fitness sparkline HUD.
  - `x/evo-walkers/NOTES.md` — design brief, inspiration, review log, rubric scores, and techniques.
  - Capture outputs: `media/evo-walkers.mp4`, `media/evo-walkers.jpg`, `media/evo-walkers.gif` (local), `tmp/evo-walkers.capture.json`, `tmp/review/evo-walkers_*.jpg`.
- **Preserve**:
  - Preserved all concurrent sibling WIP files, gallery `index.html`, `tools/`, and all previously shipped experiences.
  - Full experience contract: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, CanvasTexture HUD after post-processing, mouse + keyboard + touch, resize-safe, DPR ≤ 2, WebAudio unlocked after user gesture, `R` reset without reload, `M` mute, 0 errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzipped.
- **Proof**:
  - Node physics + neuroevolution sanity test confirmed genuine multi-generation learning (`BIPED 2.3m → 15.9m → 27.3m`, `QUAD 4.6m → 12.7m`, 0 NaNs).
  - Final `node tools/capture.mjs evo-walkers --seconds 14` exited 0: `ok: true`, **`59.1 fps`**, **`worstFrameMs: 26.8 ms`**, **`18.6 KB` gzip** (`19,066 B`), `0 errors`, `0 warnings`, RTX 5080 ANGLE D3D11.
  - Live interactive Playwright playtest (without `?demo`) at 1280×720 desktop (Space Turbo Evolve, clickable Target Beacon relocation, Biped + Moon Gravity `0.35g` bounding) and 390×844 mobile portrait: `0 errors`, `0 warnings`; all screenshots visually inspected.

## Inspiration
- Karl Sims' *Evolved Virtual Creatures* (SIGGRAPH 1994) & DeepMind MuJoCo locomotion benchmarks.
- 2025–2026 r/aigamedev & r/threejs wave of real browser-side AI / neuroevolution sandboxes with live firing neural-network inspection.
- Clean bright ceramic/porcelain robotics testing pavilion (*Portal* / *Teenage Engineering* studio daylight aesthetic) contrasting dark neon tech demos.

## Review log
- **v1** (capture ok, 52.5 fps, worstFrameMs 842.7 ms, 17.5 KB gz, 0 errors/warnings; desktop + mobile playtested):
  The studio track, live firing Champion Neural Brain X-Ray, fitness curve, clickable beacon, and 4 species worked immediately.
  **Candid r/threejs critique (ranked by impact/effort)**:
  1. *(Critical 10/10)* **20 tightly packed walkers + crisscrossed diagonal muscle tubes**: 0.86m lane spacing tangled creatures into a fence, and drawing diagonal constraint springs as thick pastel beams obscured the sculpted robot silhouettes.
  2. *(Critical 10/10)* **Synchronous `turboEvolve(10)` froze rendering for `842.7 ms`**: running 10 headless generations in a single animation frame caused a jarring freeze and dropped average FPS to 52.5.
  3. *(9/10)* **Hurdle at 6.5m & timid muscle power blocked strides**: creatures stalled near 4–6m and demo resets caught review frames back at the start line.
  4. *(7/10)* **Mobile header overlap & additive beacon blowout**: `CHAMPION NEURAL BRAIN` collided with `ω=4.8` on 390px mobile, and additive beacon beam blew out to white over bright porcelain.
  Scores v1: Hook 3.5 · Feel 3.5 · Clarity 4.0 · Perf 3.0 · Craft 3.2 → avg **3.44**.
- **Polish Pass 1** (capture ok, **59.1 fps**, **`worstFrameMs: 29.5 ms`**, **18.3 KB gz**, 0 errors/warnings):
  Dropped population to 12 cleanly spaced numbered lanes; replaced crisscrossed spring tubes with bone-hugging muscle sleeves + sculpted ceramic torsos + soft ground contact shadows; replaced blocking `turboEvolve` with a **frame-budgeted non-blocking evolution queue (`tickTurboBudget`)** (slashing worst frame time from 842.7 ms → 29.5 ms, locked 59.1 fps!); moved hurdles to `10m, 20m, 30m` with tuned cleated traction; shortened mobile card title to `NEURAL BRAIN`; switched beacon beam to translucent normal blending; drew crisp vector bolt icon.
  Remaining visual issues caught on frame inspection:
  1. Torso capsule centered on all-node mean (including knees/feet) rather than torso-truss mean, letting chassis drift slightly from hip joints; `0.036` muscle sleeves sat hidden inside `0.072` carbon limbs.
  2. Quadrupeds occasionally rolled sideways onto their backs without vestibular righting torque; near-side gantry pillar crossed the portrait mobile camera lens.
  3. Fitness sparkline peak touched the `FITNESS CURVE` label.
- **Polish Pass 2** (final capture ok, **59.1 fps**, **`worstFrameMs: 26.8 ms`**, **18.6 KB gz**, 0 errors/warnings; desktop + mobile re-verified):
  Anchored chassis strictly to `torsoIds` centroid so legs stay rigidly bolted to hip sockets at all poses; wrapped vivid luminous cyan/coral `0.082` cyber-muscle piston cuffs around the mid-femur & mid-tibia; added gentle IMU/vestibular upright righting torque on torso top nodes (zero forward cheat — unlocks athletic bounding & 10m hurdle vaults up to `29.5m`!); reserved a clean 15px header band above the fitness curve; replaced bilateral gantry pillars with far-wall (`-Z`) cantilevered titanium lighting booms so mobile portrait is 100% unobstructed.

## Final scores
Hook **4.9** · Feel/juice **4.8** · Clarity **4.9** · Perf/robustness **5.0** · Craft **4.7** → **avg 4.86, shipped**.
Final capture: `ok: true`, `59.1 fps`, `worstFrameMs: 26.8 ms`, `18.6 KB` gzip (`19,066 B`), `0 errors`, `0 warnings`, RTX 5080 ANGLE D3D11.

## Interesting things discovered / created
- **Frame-budgeted time-sliced neuroevolution (`tickTurboBudget`)**: evaluating 12–13 full physics generations across consecutive frames in `~8.5 ms` slices keeps WebGL locked at **59.1 fps (`worstFrameMs: 26.8 ms`)** while animating the generation counter and fitness sparkline climbing live — turning a 840 ms freeze into an exciting real-time telemetry montage.
- **Decoupled physics actuators vs anatomical muscle visuals**: keeping internal cross-body PBD muscle springs purely inside the physics solver while rendering vivid emissive cyan/coral hydraulic piston cuffs around the anatomical femur & tibia removes visual "stick tangle" while keeping 1-to-1 correlation between motor neuron firing and limb color/thickness.
- **Torso-truss centroid anchoring**: centering a procedural sculpted chassis on ONLY the rigid torso truss nodes (excluding knee/foot mass points) prevents visual detachment during wide bounding leaps.
- **Cantilevered far-wall architecture**: placing studio gantry booms exclusively on the far (`-Z`) border delivers perspective speed cues without ever slicing across narrow portrait (`390×844`) camera frustums.

## What to try next
- Click-any-creature inspector mode to switch the live Neural Brain X-Ray between the Champion and any underdog walker.
- Shareable `?genome=` URL export of evolved champion weights so users can race each other's evolved walkers.
- Optional procedural uneven ramp/staircase course alongside the hurdle sprint.
