# Orpheus Contraption (`marble-symphony`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/marble-symphony/index.html` — self-contained single-file Three.js (`three@0.188.0`) procedural 3D kinetic marble machine & algorithmic Euclidean/Markov polyrhythm sequencer. Uses exact analytical parabolic trajectories solved backwards from sixteenth-note beat arrival times so every marble strike lands with sub-millisecond musical precision and zero physics-engine memory overhead.
  - `x/marble-symphony/NOTES.md` — research inspiration, Change/Preserve/Proof brief, candid review log, rubric scores, and technical discoveries.
  - Capture outputs: `media/marble-symphony.mp4`, `media/marble-symphony.jpg`, `media/marble-symphony.gif` (local), `tmp/marble-symphony.capture.json`, `tmp/review/marble-symphony_*.jpg`.
- **Preserve**:
  - Strict parallel-run isolation: do not modify `index.html`, `tools/capture.mjs`, any existing shipped `x/*` folders, or any concurrent WIP folders (`x/koi-pond`, `x/neural-reef`, `x/ferrofluid-lab`, `x/glade-craft`, `x/stack-balance`, `x/flash-*`).
  - Full `AGENTS.md` Experience Contract: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` self-playing attract mode, `window.__ready = true` after first rendered frame, `CanvasTexture` HUD rendered after post-processing, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `R` reset, `M` mute (WebAudio unlocked only after user gesture), 0 console errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzipped.
- **Proof**:
  - `node tools/capture.mjs marble-symphony --seconds 14` exits 0 (`ok: true`, 0 errors/warnings, ≥ 55 fps).
  - Visual inspection of `media/marble-symphony.jpg` and all 4 frames in `tmp/review/marble-symphony_*.jpg`.
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` and `390×844` clicking 3D marimba/vibraphone bars, cycling scales (`1–4`), improvising new Euclidean/Markov patterns (`G`), adjusting BPM (`B`), orbiting/zooming, pausing, resetting (`R`), and muting (`M`).

## Inspiration & Trend Synthesis
- *Wintergatan Marble Machine* & *Animusic — Pipe Dream*: Kinetic brass-and-wood contraptions where visible flying projectiles make every polyphonic note tangible in 3D space.
- **Algorithmic Generative Music (Euclidean Rhythms + Consonant Markov Chains)**: Interlocking $E(k, 16)$ rhythm rings paired with modal Markov voice-leading guarantee rich, non-repeating polyrhythms.
- **Zero-Solver Exact Ballistics**: Solving $\mathbf{v}_0 = (\mathbf{B} - \mathbf{A})/\Delta T - \frac{1}{2}\mathbf{g}\Delta T$ eliminates rigid-body drift and WASM physics bloat, keeping gzipped code around ~13 KB and 60 fps rock-solid.

## Review Log
- **v1** (`59.3 fps`, `12.3 KB` gzip, `worstFrameMs: 18.8`, `0` errors/warnings; playtested at `1280×720` and `390×844` without `?demo`):
  - **Candid r/threejs critique (ranked by visible impact / effort)**:
    1. *(Critical 10/10)* **Grazing spotlight specular glare on soundboard & central brass gear**: When the orbit camera swung opposite `spotKey` (`intensity 55`), specular highlights on the low-roughness obsidian base (`0.22`) and brass gears exceeded bloom threshold `0.96`, causing white glare patches in review frames 1, 3, and 4.
    2. *(8/10)* **Piecewise-linear frame-history marble trails & pure black void sky**: Frame-sampled history buffers looked slightly polygonal on fast arcs, and the upper backdrop above the soundboard was pure flat black.
    3. *(8/10)* **Mobile portrait tight zoom & single-row pill clip**: On `390×844`, outer bars clipped near viewport edges and `MUTE` clipped on the right of the single-row chip bar.
  - v1 rubric: Hook 4.5 · Feel 4.5 · Clarity 4.5 · Perf 5.0 · Craft 3.6 → **avg 4.42**.
- **Polish Pass 1** (`59.2 fps`, `worstFrameMs: 22.7`, `12.0 KB` gzip, `0` errors/warnings):
  - Recalibrated studio lighting (`spotKey 55 → 23`, `environmentIntensity 0.34`), switched soundboard to velvet satin ebony (`roughness 0.58`) and satin brushed brass (`roughness 0.38`), and raised `bloom.threshold` to `1.16` while boosting HDR marble emissives (`2.35`) so **only** marbles, struck bars, and golden sparks bloom from all 360° angles.
  - Replaced frame-history trails with **exact analytical parabola sampling** (`24` points evaluated directly along $\mathbf{p}(\tau)$ over $[\tau - 0.28, \tau]$) for mathematically smooth curved light-ribbons at any speed.
  - Added a warm theatrical conservatory dome gradient, 85 floating golden spotlight dust motes, an outer brass gallery balustrade ring, wider `1.46×` mobile portrait framing, and auto-wrapping 2-row responsive HUD chips.
  - **Final scores**: Hook **5.0** · Feel/juice **5.0** · Clarity **4.8** · Perf/robustness **5.0** · Craft **4.9** → **avg 4.94, shipped**.

## Interesting Techniques Discovered / Created
- **Backwards-Solved Musical Ballistics**: Computing $\mathbf{v}_0 = (\mathbf{B} - \mathbf{A})/\Delta T - \frac{1}{2}\mathbf{g}\Delta T$ from sixteenth-note arrival timestamps locks 3D multi-hop marble cascades (`Nozzle → Inner Rosewood Marimba → Outer Brass Vibraphone → Return Funnel`) to WebAudio scheduling with zero drift and zero physics-engine memory.
- **Analytical Parabola Ribbon Sampling**: Because each marble's closed-form trajectory $\mathbf{p}(\tau)$ is known analytically, evaluating ribbon vertices directly along $\tau \in [\tau_{\text{now}} - 0.28, \tau_{\text{now}}]$ produces infinitely smooth curved arcs without ring-buffer aliasing.
- **Procedural Stereo Concert-Hall IR + Dual-Synthesis Voices**: A 12-line decaying noise impulse response paired with woody `1× + 3.98×` marimba transients and `1 : 2.756` FM vibraphone bells delivers rich acoustic depth with zero audio file downloads.

## What to Try Next
- Step-ring editor ring where clicking the top-right Euclidean radar directly toggles individual 16th-note pulses per voice.
- Exportable `?motif=` URL query parameter encoding active bars, scale, and Euclidean $(k, \text{rot})$ tuple.
