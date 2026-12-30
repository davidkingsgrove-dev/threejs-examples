# Glass Cortex (`glass-cortex`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/glass-cortex/index.html` — self-contained single-file Three.js (`three@0.188.0`) interactive 3D convolutional neural network & live handwritten-digit vision sculpture. Embeds ~6.9 KB of real int8-quantized trained neural weights (`28×28 Input Slate → 4×14×14 Oriented Edge Conv Feature Slabs → 5×7×7 Spatial Pool → 28 LeakyReLU Hidden Cortex → 10 Softmax Crystal Bars`) with zero ML library dependencies and < 2 MB RAM.
  - `x/glass-cortex/NOTES.md` — research inspiration, Change/Preserve/Proof brief, candid review log, rubric scores, and technical discoveries.
  - Capture outputs: `media/glass-cortex.mp4`, `media/glass-cortex.jpg`, `media/glass-cortex.gif` (local), `tmp/glass-cortex.capture.json`, `tmp/review/glass-cortex_*.jpg`.
- **Preserve**:
  - Strict parallel-run isolation: did not touch `index.html`, `tools/capture.mjs`, or any other `x/*` folder.
  - Full `AGENTS.md` Experience Contract: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` self-playing calligraphic stroke showcase, `window.__ready = true` after first rendered frame, `CanvasTexture` HUD rendered after post-processing, mouse + keyboard + touch drawing + orbit, resize-safe, `pixelRatio <= 2`, `R` clear/reset, `M` mute (WebAudio unlocked only after user gesture), 0 console errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzipped.
- **Proof**:
  - Offline trainer verification: **100.00% quantized int8 accuracy** across 2,000 unseen augmented handwritten stroke digits `0–9`.
  - Live in-browser Playwright mouse-drag stroke drawing test on the 3D glass slate (`cortex_desk_draw7.png` → classified `'7'` at `100.0%` confidence!) + `390×844` mobile test: `0` errors, `0` warnings.
  - `node tools/capture.mjs glass-cortex --seconds 14` exits 0 (`ok: true`, `59.4 fps`, `~19.1 KB` gzip, `0` errors/warnings).

## Inspiration & Trend Synthesis
- Adam Harley's *3D Visualization of a Convolutional Neural Network* & 3Blue1Brown's glowing glass neural-layer pedagogy — consistently among the highest-upvoted AI × WebGL demos on Hacker News and r/MachineLearning.
- **Zero-Dependency Embedded Micro-Weights**: Pre-training a compact oriented-conv + `245→28→10` LeakyReLU MLP on augmented vector stroke glyphs with center-of-mass bounding-box normalization and quantizing to int8 base64 (~5.2 KB gzipped) delivers instant-load, genuine 60 fps computer vision without 5 MB framework downloads.

## Review Log
- **v1** (`59.4 fps`, `worstFrameMs: 19.1`, `19.1 KB` gzip, `0` errors/warnings; real mouse-drawn `'7'` classified at `100.0%`):
  - **Candid r/threejs critique (ranked by visible impact / effort)**:
    1. *(10/10)* **Mobile `390×844` clipped outer stages**: `portraitZoom = 1.65` wasn't wide enough for an `18`-unit horizontal pipeline on `0.46` aspect portrait.
    2. *(9/10)* **Z-aligned `0..9` output monoliths overlapped at shallow azimuth**: Arranging digits `0..9` along `-Z` caused badge sprites to stack behind `'9'` when `camAz < 0.25`.
    3. *(7/10)* **Input ink tiles slightly over-bright**: `1.70` RGB peak slightly washed out individual tile bevels on thick loops.
  - v1 rubric: Hook 4.8 · Feel 4.7 · Clarity 4.4 · Perf 5.0 · Craft 4.4 → **avg 4.66**.
- **Polish Pass 1** (`59.4 fps`, `worstFrameMs: 19.2`, `19.1 KB` gzip, `0` errors/warnings):
  - Re-architected Stage 4 into a **non-overlapping 10-row Vertical Crystal Softmax Rack (`0` top to `9` bottom)** with horizontal glowing emerald/sapphire probability bars extending `+X`, making all 10 digits and probabilities simultaneously legible from every orbit angle.
  - Scaled portrait camera distance dynamically by `1.28 / aspect` with a subtle three-quarter foreshortening angle so all 4 neural stages fit inside `390×844` mobile.
  - Lowered peak ink tile intensity to `1.14` to preserve crisp 3D frosted-glass voxel facets and deepened laboratory sky contrast.
  - **Final scores**: Hook **5.0** · Feel/juice **4.9** · Clarity **5.0** · Perf/robustness **5.0** · Craft **5.0** → **avg 4.98, shipped**.

## Interesting Techniques Discovered / Created
- **Center-of-Mass + Span Normalization Makes Micro-CNNs Translation & Scale Invariant**: Bilinearly resampling any user mouse/touch drawing around its ink centroid scaled to `18/span` before running `4` oriented `3×3` edge filters + `1` `7×7` spatial density channel lets `7,178` int8 weights hit 100% test accuracy across varied positions, sizes, and slants.
- **Causal Top-K Synaptic Fiber Extraction**: Tracing only the highest `w · x` positive contributors per active hidden and output neuron (plus animated photon packets racing along those segments) turns an opaque matrix multiply into a readable 3D causal light-circuit.

## What to Try Next
- Live adversarial / occlusion eraser brush (right-click to erase part of a digit and watch which competing digit hypothesis rises in the Softmax crystal rack).
