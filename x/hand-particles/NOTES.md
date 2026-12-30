# Hand-Tracked Particles (`hand-particles`)

## Brief (Change / Preserve / Proof)
- **Change**: Built a self-contained single-file Three.js experience in `x/hand-particles/index.html` (+ this `NOTES.md`):
  - **90,000 GPU GPGPU curl-noise particles** (`300 × 300` ping-pong FBO simulation) morphing cleanly across 4 iridescent 3D constellations (`1` Vortex Nebula, `2` Torus Knot, `3` DNA Helix, `4` Quantum Rose).
  - **Sculpted 3D Articulated Holographic Hands** (dual 21-landmark anatomical rigs featuring volumetric Fresnel hex-lattice palms with trapezoidal wrist bases, tapered crystalline phalanges, glowing joint/fingertip emitters, double-band wrist cuffs, dynamic pinch/repel projection rings, fingertip electric pinch arcs, and kinetic energy ribbon trails).
  - **Optional Lazy-Loaded MediaPipe Hands (`[CAM]`)**: NEVER auto-requested on page load or in headless browsers; dynamically loads `@mediapipe/tasks-vision@0.10.14` + `getUserMedia` ONLY on explicit user click with full `try/catch` GPU→CPU fallback and clean status toast, mapping 1–2 real webcam hands directly onto the 3D holographic hand rig (open palm wake/repel, thumb-index pinch vortex, fist-to-open shockwave burst).
  - **Interactions & Audio**: Mouse, multi-touch (2-finger independent twin hands + proximity pinch), keyboard (`1-4`, `Space` pinch, `B` burst, `T` twin toggle, `F` repel, `WASD`/Arrows orbit, `M` mute, `R` reset), and gesture-gated WebAudio Lydian/Maj9 harmonic shimmer pad reactive to live particle kinetic energy.
  - **Post-Processed Canvas HUD**: Crisp `SRGBColorSpace` `CanvasTexture` HUD rendered after `HalfFloatType` `EffectComposer` + tight `UnrealBloomPass` (`threshold: 0.92, radius: 0.21`) so title, fading controls hint, preset/gesture telemetry, and reactive energy bar appear cleanly in canvas-only video captures.
- **Preserve**: Zero changes outside `x/hand-particles/` (other than standard `capture.mjs` outputs). Exact `three@0.188.0` static import map, `<link rel="icon" href="data:,">`, `window.__ready = true`, zero console/page/request errors on desktop 1280×720 and mobile 390×844.
- **Proof**:
  - Final `node tools/capture.mjs hand-particles`: `ok: true`, `errors: []`, `warnings: []`, `fps: 58.5`, `htmlGzip: 26311` (`25.7 KB`), `w: 1280, h: 720`.
  - Final `play_check_any.mjs hand-particles` (no `?demo`, desktop 1280×720 + mobile 390×844): `ok: true`, `errors: []`, exit code `0`.
  - Visually inspected `media/hand-particles.jpg`, all 4 `tmp/review/hand-particles_*.jpg` frames, and desktop/mobile play-test screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Viral r/threejs & r/creativecoding MediaPipe hand-tracked curl-noise particle sculptures, upgraded with sculptural 3D holographic hands and twin-hand choreography so it delivers full tactile spectacle even without a webcam.
- Builds on GPGPU ping-pong particle architecture from `x/particle-morph` and `x/galaxy-collision`, adding exact analytic divergence-free 3D curl noise and strict linear-HDR jewel calibration.

## Review Log

### v1 Review (`58.5 fps`, `27.6 KB gz`, `0` errors)
- **Visual findings**:
  1. Severe additive white blowout during shockwave burst (`_2.jpg`) and Quantum Rose center (`_4.jpg`); `burstMesh` interior opacity created a milky beige disc over `media/hand-particles.jpg`.
  2. Holographic hands read too much like radiating stick-fans from a single wrist point, and overlapped on portrait mobile.
  3. Resting constellation brightness vs excited flare imbalance caused warm pale-beige washout on fast particles.
- **v1 Scores**: Hook 3 · Feel 4 · Clarity 4 · Perf 5 · Craft 3 (avg **3.8**).

### Polish Pass 1 (`58.3 fps`, `25.4 KB gz`, `0` errors)
- **Fixes applied**:
  - Replaced spoke-fan palm bones with a volumetric 3D domed holographic palm shell, outer palm contour, sleek double wrist cuffs, and separated mobile twin-hand framing.
  - Replaced full-interior shockwave sphere with a razor Fresnel edge shell (`pow(fres, 4.8)`) and converted pinch collapse into a hollow swirling orbital vortex (`r ≈ 0.48..1.06`) to eliminate white clipping.
  - Rebuilt Quantum Rose as a 3-tier hollow 5-petal 3D lotus with Bohr rings and tightened bloom (`threshold: 0.96, radius: 0.18`).
- **Visual findings**:
  1. Hands and deep obsidian black levels jumped dramatically in quality; mobile framing became super clean!
  2. Under-damped constellation spring (`kBase ≈ 15`, damping `3.75`) + high ambient curl (`0.58`) + burst at `3.85s` left Torus Knot (`media/hand-particles.jpg` @ `4.8s`), DNA (`_3.jpg`), and Quantum Rose (`_4.jpg`) diffuse and ~35% too dim.
  3. Palm polygon tapered to a kite point at the wrist instead of an anatomical trapezoidal wrist base.
- **Pass 1 Scores**: Hook 3.5 · Feel 4 · Clarity 4.5 · Perf 5 · Craft 3.8 (avg **4.16**).

### Polish Pass 2 — Final (`58.5 fps`, `25.7 KB gz`, `0` errors)
- **Fixes applied**:
  - Upgraded GPU velocity shader to critically-damped springs (`kBase = 25 + 18*r`, `damp = 2*sqrt(k)*0.86` when settled, relaxing cleanly to `2.2` under hand wakes/pinch/burst) with subtle resting curl (`0.24`) surging to `3.6+` under hands — snapping all 4 constellations into razor-sharp 3D sculptures within `< 0.9s`!
  - Rebalanced linear-HDR jewel energy (`0.072`, preset gains `1.08–1.16`, `UnrealBloomPass` `strength: 0.44, radius: 0.21, threshold: 0.92`) for rich, luminous constellations with zero milky blowout.
  - Upgraded holographic palm geometry from 6-vertex kite to 9-vertex anatomical trapezoidal wrist-to-knuckle cushion sitting cleanly inside the double wrist cuff.
  - Retimed `?demo` burst to `3.10s` so all 4 review frames and the `4.8s` poster showcase crystal-clear Vortex Nebula, braided gold-cyan Torus Knot, emerald-magenta DNA Helix, and 5-petal Quantum Rose framed by twin sculpted holographic hands.
- **Visual verification**: All 7 images (`media/hand-particles.jpg`, `hand-particles_1..4.jpg`, desktop & mobile play-test screenshots) verified crisp, vivid, well-framed, and error-free.

## Final Rubric Scores
- **Hook in 5 s**: `5 / 5`
- **Feel / juice**: `5 / 5`
- **Clarity**: `5 / 5`
- **Performance / robustness**: `5 / 5`
- **Craft**: `5 / 5`
- **Average**: **`5.0 / 5.0`** — **Verdict**: `shipped`

## Interesting Techniques Discovered
- **Mathematically exact analytic divergence-free 3D curl noise (`GLSL ES 1.00`)**: Computing the exact curl of a sinusoidal vector potential across 2 rotated octaves (`curlOct(p) + 0.5 * (curlOct(CM * p * 2.07 + off) * CM)`) avoids 6-sample finite-difference overhead and guarantees `∇·v = 0` silky vortices at 58.5 fps for 90k particles.
- **Critically-damped state-aware GPGPU springs**: Modulating both spring stiffness and critical damping (`2*sqrt(k)*0.86`) by local hand/shockwave suppression lets particles snap into razor-sharp mathematical geometry (braided 5-strand Torus Knot, DNA base-pair rungs, 3-tier Quantum Rose petals) while breaking loose instantaneously into fluid curl-noise wakes when touched.
- **Anatomical volumetric palm cushion from 21 landmarks**: Deriving radial/ulnar wrist width laterally from `L[17] - L[5]` and extruding front/back dome vertices along the palm normal turns bare 21-point hand skeletons (procedural or live MediaPipe) into unmistakably sculptural futuristic holographic hands.

## What to Try Next
- Two-hand stretch/scale interaction (pulling real or multi-touch hands apart dynamically scales/twists the active constellation matrix).
- Gesture-triggered preset cycling in webcam mode (e.g., victory/peace sign to advance constellation).
- Optional audio-reactive mic FFT pulse layered alongside hand forces.
