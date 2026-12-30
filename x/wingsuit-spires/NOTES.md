# Skythread (`wingsuit-spires`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/wingsuit-spires/index.html` — self-contained single-file Three.js (`three@0.188.0`) seeded procedural wingsuit proximity flyer inspired by *Superflight* and *Exo One*, paired with a multi-horizon lookahead AI Daredevil autopilot. Uses zero external assets, a fixed ring-buffer of recycled faceted canyon spires & horseshoe stone arch bridges (< 3 MB GPU memory, zero runtime allocations), crackling wingtip-to-cliff proximity tethers, and aerodynamic WebAudio wind/harmonic synthesis.
  - `x/wingsuit-spires/NOTES.md` — research inspiration, Change/Preserve/Proof brief, candid review log, rubric scores, and technical discoveries.
  - Capture outputs: `media/wingsuit-spires.mp4`, `media/wingsuit-spires.jpg`, `media/wingsuit-spires.gif` (local), `tmp/wingsuit-spires.capture.json`, `tmp/review/wingsuit-spires_*.jpg`.
- **Preserve**:
  - Strict parallel-run isolation: did not touch `index.html`, `tools/capture.mjs`, or any other `x/*` folder.
  - Full `AGENTS.md` Experience Contract: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` self-playing attract mode, `window.__ready = true` after first rendered frame, `CanvasTexture` HUD rendered after post-processing, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `R` instant respawn, `M` mute (WebAudio unlocked only after user gesture), 0 console errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzipped.
- **Proof**:
  - Final `node tools/capture.mjs wingsuit-spires --seconds 14` exited 0 (`ok: true`, `59.3 fps`, `readyMs: 1514`, `13.8 KB` gzip, `0` errors, `0` warnings).
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` and `390×844` exercising WASD/pointer flight banking, Space dive tuck, AI autopilot toggle (`P`), biome switching (`1–3`), new world seed (`N`), respawn (`R`), and mute (`M`): `0` errors, `0` warnings.

## Inspiration & Trend Synthesis
- *Superflight* (GrizzlyGames) & *Slow Roads*: Pure flow-state procedural flight where high-risk proximity to sheer rock faces directly drives audiovisual intensity and score multipliers, with zero loading screens.
- **Analytical Horseshoe Arch & Tapered-Monolith SDFs**: Modeling monumental canyon arches via an upper semicircular vault SDF seamlessly joined to twin flaring bedrock pillar capsules gives exact fly-through arch clearance, closest-surface lightning tethers, and zero triangle-raycast overhead.
- **Multi-Horizon Daredevil AI**: Two-horizon (`0.34 s` & `0.68 s`) 15-probe trajectory evaluation lets the onboard AI autopilot thread narrow canyon bridges and thermal rings while guaranteeing ≥ 4.2 m wing and camera clearance.

## Review Log
- **v1** (`58.9 fps`, `14.0 KB` gzip, `0` errors/warnings; playtested at `1280×720` and `390×844`):
  - **Candid r/threejs critique (ranked by visible impact / effort)**:
    1. *(Critical 10/10)* **Visual ridge vs SDF envelope mismatch caused close camera graze**: Spire vertex ridges extended to `1.38× rad` while `evaluateProximitySDF` tested `1.06× rad`, and central needle spires occasionally spawned near arch entrances (causing frame 1 to graze a pillar at `-0.2m`).
    2. *(9/10)* **Full-torus arches looked like floating donuts**: Complete circular `TorusGeometry` rings floated mid-air instead of grounding into canyon bedrock.
    3. *(8/10)* **Front-lit silhouette flatness in Alpine Mist**: Head-on `-Z` sunlight put camera-facing cliff faces in uniform shadow.
  - v1 rubric: Hook 4.2 · Feel 4.5 · Clarity 4.6 · Perf 4.8 · Craft 3.6 → **avg 4.34**.
- **Polish Pass 1** (`59.3 fps`, `13.8 KB` gzip, `readyMs: 1514`, `0` errors/warnings):
  - Replaced floating torus rings with custom procedural **Horseshoe Natural Canyon Bridges** (semicircular stone vault transitioning into twin flaring vertical cliff buttresses plunging into the cloud sea) and updated the analytical SDF to match both the vault and twin pillars.
  - Matched spire SDF outer radius (`1.30 → 0.48` taper) to true visual ridge maxima, cleared central monoliths within `19 m` of arch Z-planes, and upgraded `computeAutopilot()` to a two-horizon 15-probe lookahead (`minClear >= 4.2 m`).
  - Moved `sunL` to a three-quarter golden cross-light (`(165, 150, 75)`) paired with cool sky bounce fill, dorsal gold aero trim on the wingsuit, and fine ember sparks.
  - **Final scores**: Hook **5.0** · Feel/juice **4.8** · Clarity **4.8** · Perf/robustness **5.0** · Craft **4.8** → **avg 4.88, shipped**.

## What to Try Next
- Replay ghost ribbon of your highest-scoring proximity run on the current `?seed=` so you can chase your own line through the arches.
