# Neural Manifold (`neural-manifold`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/neural-manifold/index.html` and `x/neural-manifold/NOTES.md` — a real-time in-browser 3D neural network (`3→12→12→1` tanh/sigmoid MLP trained live at 60 fps with analytical backpropagation + Adam optimizer) whose `0.5` decision isosurface is polygonized every frame via custom **3D Marching Tetrahedra** into a translucent iridescent cyan/coral Fresnel glass manifold. Includes 4 classic topologically hard 3D datasets (`Twin Helix`, `Hopf Rings`, `Core Shell`, `3D XOR`), interactive 3D point injection (click in space to add cyan or coral training points and watch Adam dynamically warp the surface around them!), a live weight-synapse & loss-curve HUD monitor, harmonic convergence audio, and mouse + keyboard + touch support.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs neural-manifold --seconds 14` exits 0 (`ok: true`, ≥ 55 fps @ `1280×720`, ≤ 30 KB gzip, 0 console errors/warnings); live Playwright playtest without `?demo` switching datasets, injecting 3D points, and orbiting at `1280×720` and `390×844`; visual inspection of poster, demo frames, and live desktop/mobile screenshots.

## Inspiration
- TensorFlow Playground & Chris Olah's *Neural Networks, Manifolds, and Topology* — elevated to a live interactive 3D topological glass sculpture running real Adam backpropagation in pure zero-dependency JavaScript.

## Interesting Techniques Discovered / Created
1. **Zero-Allocation 3D Marching Tetrahedra Isosurface (`16³` Grid, 6 Tets/Cell)**: Evaluates the MLP over 4,913 grid vertices every frame, extracts smooth interpolated triangle positions + analytical finite-difference normals directly into pre-allocated `Float32Array` buffers — keeping JS heap flat at `11.6–13.2 MB` and framerate locked at `59.3 fps`.
2. **Two-Sided Iridescent Fresnel Decision Glass Shader**: Colors `gl_FrontFacing` and back-facing sides distinctly in electric cyan vs. warm rose-coral with projected 3D coordinate grid lines and Fresnel rim specular, making twisted 3D corkscrews and topological handles (like threading linked Hopf Rings!) instantly legible from every angle.
3. **Live Network Topology & Full-History Loss Sparkline on CanvasTexture HUD**: Draws all `3→12→12→1` neurons and signed cyan/coral weight synapses in real time alongside a full-history decimated Epoch-0 loss decay curve, live accuracy, and epoch counter rendered cleanly post-bloom.

## Review Log & Polish Passes
- **v1 (`59.3 fps`, `11.6 KB` gz, 0 errors, `11.7 MB` desk / `12.3 MB` mob heap)**: Genuine MLP convergence to `ACC 100.0% · LOSS 0.003` sculpting dramatic corkscrews (Twin Helix) and clean 3D topological tunnels (Hopf Rings). Identified two HUD quick wins: sliding 90-sample `lossHist` scrolled flat after Epoch 300, and W2 hidden-to-hidden synapses were too faint under a high weight draw threshold (`0.52`).
- **Pass 1 (`59.3 fps`, `worstFrameMs: 28.4`, `12030 B` = `11.7 KB` gz, 0 errors, 0 warnings, `13.2 MB` desk / `11.6 MB` mob heap)**:
  - Switched `lossHist` to full-history decimation starting at Epoch 0 so the exponential drop curve stays visible throughout training.
  - Lowered hidden-layer W2 synapse threshold (`0.52 → 0.34`) and boosted opacity so all 3 weight layers glow cleanly in both desktop top-right and mobile centered HUD cards.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Watching real backpropagation bend a glowing glass plane into a 3D double-helix corkscrew and Hopf tunnel in seconds. |
| 2. Feel / juice | 4.9 | Smooth Fresnel glass shader, glowing misclassified sample pulses, bloom, harmonic audio chords, smooth orbit. |
| 3. Clarity | 4.9 | Instant visual storytelling — cyan vs. coral spheres separated by matching two-sided glass + live neural graph & loss curve. |
| 4. Performance / robustness | 5.0 | `59.3 fps` @ `1280×720`, `11.7 KB` gzip, `11.6–13.2 MB` JS heap, 0 errors/warnings, touch & resize verified. |
| 5. Craft | 5.0 | Museum-grade scientific visualization aesthetic; crisp desktop and `390×844` mobile layout. |
| **Average** | **4.96** | **Good enough — SHIPPED** |

## What to Try Next
- Optional activation function switcher (`tanh` vs. `ReLU` vs. `sin` SIREN) so users can compare faceted piecewise-linear polytopes against smooth harmonic manifolds.
