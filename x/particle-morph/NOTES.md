# Particle Morph — notes

## Brief
**Change** — new experience `particle-morph`: 131,072 GPU particles (GPGPU ping-pong sim via `GPUComputationRenderer`) morphing between procedural targets: user-typed text (sampled from a 2D canvas), ringed planet (sphere), torus knot, 3D implicit heart, spiral galaxy, DNA double helix. Curl-noise swirl transitions, mouse/touch repulsion vortex, click/space to cycle, typing replaces text, synth beat (kick drives particle bursts) with optional mic-reactive bass bursts. Additive blending + bloom + per-shape palettes.
Owned paths: `x/particle-morph/index.html`, `x/particle-morph/NOTES.md` (capture writes `media/particle-morph.*`, `tmp/`).

**Preserve** — gallery, `experiences.json`, docs, tools and other experiences untouched (parallel run; coordinator integrates). Experience contract: single file, three@0.188.0 import map, `?demo` attract mode, `window.__ready`, mouse+keyboard+touch, resize-safe, DPR ≤ 2, title + hint, restart w/o reload (Esc), M mutes, audio only after gesture, no console errors, ≥ 55 fps.

**Proof** — `node tools/capture.mjs particle-morph` exits 0; inspect `tmp/particle-morph.capture.json` (fps, errors, gzip size), review frames `tmp/review/particle-morph_*.jpg` and poster `media/particle-morph.jpg`; rubric scoring below.

## Inspiration
- r/threejs perennial favourite: "GPGPU particles morphing between models/text" (e.g. Bruno Simon's Three.js Journey GPGPU morph lesson, countless "100k particles text" posts).
- Curl-noise flow fields (Bridson 2007), Codrops particle text demos.

## Review log
- **v1 capture** — ok, 59 fps, but frames were a white-out: 131k additive particles with per-particle gain ~0.4 overdraw ~20× → blown-out blob. Shapes also looked "never formed" in review frames: dust shell too close to camera (giant sprites) and morph swirl (low-frequency curl ×10) dragged the whole cloud off-screen for ~2 s of every 3 s phase.
- **v1 fix** — gain ×0.12, bloom threshold 0.25, dust radius 3.6–6. Debugged with timed headless screenshots (non-demo text formed perfectly → sim fine, timing was the issue). Morph 1.7→1.25 s, staggered arrival window shortened, curl frequency ×1.7 and strength m·7 (local swirls instead of a global smear), start cloud r 3.5–6.5, camera closer (7.8), text 8 units wide.
- **Pass 1** — mobile HUD (buttons moved bottom-centre ≤640 px, smaller title), heart rocks ±0.6 rad instead of spinning (side-on heart read as an egg), galaxy bulge/gain reduced (core blew out under video compression), DNA shortened + tilted more (was cropping), mouse vortex 26→9 (was collecting a hot ball of particles on the ray). Interaction test via Playwright: click/next, hover repel, typing "Hi there", Backspace, Space, m, arrows, drag orbit, mic denied → "🎤 n/a", mute button, Esc, resize to 390×844 — no console errors.
- **Pass 2** — demo schedule offset (first text held 4.5 s, then 3 s per shape) so review frames/poster land on formed shapes instead of mid-morph.

### Final scores
| Hook | Feel | Clarity | Perf | Craft | Avg |
|---|---|---|---|---|---|
| 4 | 5 | 4 | 5 | 4 | **4.4** → good enough, `shipped` |

Capture: 59.1 fps @1280×720 (RTX 5080), worst frame 17 ms, 0 errors/warnings, htmlGzip 8559 B (8.4 KB), 19.2 KB raw.

## Interesting things discovered / created
- **Free divergence-free "curl" field**: `F = (f(y,z), g(z,x), h(x,y))` — each component independent of its own axis — is divergence-free by construction, so `sin(y)+cos(1.31z)` etc. gives curl-noise-like incompressible swirl for ~6 trig ops. A second octave as `Rᵀ·F(R·p)` (rotation preserves divergence) breaks the axis-aligned look. No simplex noise needed.
- **Colour param rides in `pos.w`**: each target texture stores a ramp parameter in `.w` (text x-position, galaxy radius, DNA strand A/B/rung, knot phase, planet band/ring). The position shader eases `pos.w → target.w`, so colour gradients flow per particle during morphs while palette uniforms lerp globally.
- **Staggered arrival**: spring stiffness `k·smoothstep(r·.5, r·.5+.35, 1-morph)` with per-particle hash `r` — particles detach from the curl flow at different times, so shapes "condense" rather than snap.
- **Critically damped spring** `a = k(t-p) - 2√k·v` gives crisp settling with no oscillation and lets the beat burst / mouse vortex deform the shape and heal smoothly.
- **Mouse field in world space**: point-to-ray distance (`pr = q - rd·dot(q,rd)`) repels a cylinder around the cursor ray, so the hole goes through the 3D shape from any orbit angle.
- **Implicit heart by ray-marching from origin**: random direction, march inward until `(x²+9/4z²+y²−1)³ − x²y³ − 9/80 z²y³ < 0` → 80 % surface shell + 20 % cubic-root interior fill.
- Text via 2D canvas `getImageData` → random filled pixel + sub-pixel jitter per particle; typing re-samples instantly (~5 ms) and does a soft re-morph.
- Single beat clock (audio clock when running, `T` otherwise) drives the kick-burst visuals so the demo "breathes" silently and stays in sync once the synth starts. Mic mode replaces it with bass-onset detection (bins 1–8 vs running envelope) and mutes the synth to avoid feedback.
- Capture caveat: CRF-24 H.264 + 640 px review frames smear fine particles into fog; full-res frames look crisp. Additive brightness had to be tuned with compression in mind.

## What to try next
- Model targets (GLB sampled with `MeshSurfaceSampler`) and an image-drop target.
- Multi-line text wrap for long input on portrait phones.
- Velocity-aligned streak sprites or a faint afterimage trail during morphs.
- Adaptive particle count (64k/131k/262k) from the fps probe instead of only DPR fallback.
