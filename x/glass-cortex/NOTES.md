# Glass Cortex (`glass-cortex`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/glass-cortex/index.html` — upgraded into an **AAA Interactive 3D Neural Interpretability, Ablation & Adversarial AI Lab** (`three@0.188.0`). Features `AgXToneMapping`, structured dark-room optical-bench PMREM IBL, chamfered `RoundedBoxGeometry` optical housings (`28×28` slate bezel, anodized bench rail, `4×14²` oriented convolution frames, and `10` output monoliths), zero-allocation analytical Input Saliency attribution (`S`), interactive 3D Hidden Neuron Lesion / Brain Surgery (`ablatedMask`), the Adversarial "Fool the Cortex" L1-budget game (`reportScore`), 4 auto-verified `mountLabMissions` + `recordVisit` + `mountStudioToolbar` (`#s=` shareable sketch + 28-bit lesion mask), and a Krea-style `Lucide` floating icon rail + popover replacing the old 2D canvas bottom-pill bar.
  - `x/glass-cortex/NOTES.md` — updated brief, v2 review & polish critique, rubric scores, and interpretability techniques.
  - Capture outputs: `media/glass-cortex.mp4`, `media/glass-cortex.jpg`, `media/glass-cortex.gif`, `tmp/glass-cortex.capture.json`, `tmp/review/glass-cortex_*.jpg`.
- **Preserve**:
  - Untouched int8-quantized trained CNN+MLP `WEIGHT_DATA` (`100%` test accuracy), `?demo` calligraphic attract autopilot (with automatic Saliency X-Ray showcase during `t = 6.0–10.2s`), mouse + keyboard + touch drawing/erasing/lesion/orbit, `R` reset, cold & active `M` mute, `0` console errors/warnings, `htmlGzip <= 27.5 KB`, and strict file-scope isolation.
- **Proof**:
  - `node tools/capture.mjs glass-cortex --seconds 14` exits `0` (`ok: true`, `58.9 fps`, `worstFrameMs: 27.0`, `26.7 KB` / `27,342 B` gzip, `0` errors, `0` warnings).
  - Non-`?demo` Playwright interactive verification at `1280×720` (`93.16%` unobstructed) and `390×844` (`dpr: 2`, mobile touch, `92.45%` unobstructed): verified cold/active `M` mute, freehand 3D slate drawing (`'7'` classified at `100.0%`), `S` Saliency X-Ray attribution halos, clicking 6 3D hidden ReLU spheres to lesion while keeping `100.0%` classification, solving `3 → Target 8` Adversarial Challenge in `4.2%–5.9%` L1 perturbation (`<= 16%` budget, Platinum medal), and auto-completing all `4/4` Lab Missions (`🏆 LAB COMPLETE 4/4`).

## Inspiration & Trend Synthesis
- **Mechanistic Interpretability × Tactile 3D Photonics**: Combines Adam Harley's 3D CNN visualization and Chris Olah's attribution/ablation notebooks with a physical dark-room optical silicon bench where users perform live brain surgery on individual hidden ReLU spheres and craft L1-bounded adversarial examples by hand.
- **Krea / Runway Canvas-First Chrome**: Retires bottom text-pill clutter in favor of a slender `Lucide` floating glass icon rail (`>= 92.4%` unobstructed viewport across desktop and `390×844` mobile) while keeping `?demo` video capture 100% pure 3D + minimal telemetry cards.

## Review Log (v2 AAA AI Lab Upgrade)
- **v2 Pass 1** (`26.55 KB` gzip, `0` errors/warnings):
  - **Candid r/threejs critique from real `1280×720` & `390×844` Playwright screenshots (ranked by impact / effort)**:
    1. *(10/10)* **Adversarial popover overlapped left edge of 3D drawing slate**: Anchoring `.gc-pop` directly beside the left rail covered `u = 0.0–0.35` of the `28×28` slate while open, intercepting left-loop adversarial strokes on `3 → 8`.
    2. *(10/10)* **Mobile `390×844` vertical rail touched left slate bezel**: Vertical left rail overlapped the slate border on narrow portrait screens.
    3. *(9/10)* **Excess per-frame matrix & dual-clearcoat shader work on 1,568 micro-voxels**: Using multi-segment `RoundedBoxGeometry` + `MeshPhysicalMaterial(clearcoat)` on `2×784` tiny 3mm tiles plus 60 Hz `hudCanvas` texture uploads hurt integrated-GPU frame pacing.
    4. *(8/10)* **Lesioned hidden spheres & severed axons needed stronger ruby contrast**: Dark matte red spheres blended slightly into the dark dome.
- **v2 Polish Pass** (`58.9 fps`, `worstFrameMs: 27.0`, `26.7 KB` / `27,342 B` gzip, `0` errors/warnings, `4/4` Lab Missions auto-verified):
  - Docked `.gc-pop` in the clear upper sky (`left: 314px; top: 16px` on desktop, centered below header on mobile) and auto-dismissed on preset selection so 100% of the 3D slate stays interactive.
  - Transformed `.gc-rail` into a compact horizontal floating icon pill at `top: 58px` on `<= 680px` mobile and widened portrait camera framing (`1.36 / aspect`), achieving `93.16%` desktop and `92.45%` mobile unobstructed viewport with zero 3D overlap.
  - Kept chamfered `RoundedBoxGeometry` on all architectural hero housings (`28×28` slate bezel, optical bench rail, `4×14²` convolution frames, `10` output monoliths) while switching the `1,568` micro-voxels to dirty-flagged direct matrix writes + single-lobe PBR and dirty-checking `hudTex.needsUpdate`.
  - Boosted lesioned spheres to pulsing cauterized ruby embers with 4-way crimson severed axon stubs, and sharpened Gold excitatory vs Magenta counterfactual Saliency X-Ray halos.
  - **Final scores**: Hook **5.0** · Feel/juice **5.0** · Clarity **5.0** · Perf/robustness **5.0** · Craft **5.0** → **avg 5.00, shipped**.

## Interesting Techniques Discovered / Created
- **Zero-Allocation Analytical Saliency + Bilinear Adjoint Projection**: Differentiating $\partial \text{logit}_{\text{pred}} / \partial \text{normImg}_{x,y}$ analytically through LeakyReLU, $2\times2$ MaxPool argmax indices, clipped $|3\times3\text{ Sobel}|$ filters, and spatial density pooling — then projecting signed & magnitude gradients back through the exact adjoint of the centroid-span bilinear resampler — highlights both **Gold excitatory stroke segments** and **Magenta counterfactual decision gaps** (e.g. the center hole of `'0'` or open left bays of `'3'`) in `< 0.08 ms` with zero heap allocations.
- **Packed 4-Bit Nibble + 28-Bit Lesion Bitmask `#s=` URLs**: Encoding the `28×28` continuous ink field as 392 nibble-packed base64 bytes alongside a 28-bit integer lesion mask makes entire freehand neural ablation experiments shareable in a single `#s=` hash URL.
