# Morphogenesis (`reaction-diffusion`)

## Brief — Change / Preserve / Proof
- **Change**: Build a self-contained single-file GPU Gray-Scott reaction-diffusion sculpture at `x/reaction-diffusion/index.html`.
  - Owned paths: `x/reaction-diffusion/index.html`, `x/reaction-diffusion/NOTES.md` (plus capture outputs `media/reaction-diffusion.*` and `tmp/reaction-diffusion.capture.json`).
  - Core features:
    - 512×512 ping-pong WebGL2 FBO Gray-Scott solver (`RGBA` `HalfFloatType` preferred with runtime framebuffer-completeness fallback to `FloatType`/`UnsignedByteType`, 10–12 substeps/frame).
    - 4-channel state packing: `R = 1.0 - U` (complement for full FP16 precision near `U = 1.0`), `G = V`, `B = decayed |dV/dt| growth front`, `A = seed eruption heat`.
    - Seam-free surface wrapping across 3 selectable high-res parametric sculptures (`S` or pill): **Sphere** (pole-crossing reflection `sphWrap` + spherical metric Laplacian weighting + tight polar vertex average), **Torus** (`R/r` physical aspect weighting, `uTile=1`), **Twisted TorusKnot** (`p=2, q=3` closed Bishop frame trefoil with 3-lobe helical twist, `uTile=3`).
    - Genuine 3D vertex displacement (9-tap Gaussian-smoothed `V` + pillowy power curve) + pixel-resolution analytic-TBN finite-difference bump normals, micro-curvature cavity AO, wet obsidian/teal valleys, backlit subsurface translucency, thin-film iridescence, dark studio vignette, drifting plankton motes, and tight `UnrealBloomPass`.
    - Direct 3D mesh raycast UV painting (interpolated continuous strokes + geodesic chord brush on Sphere so poles paint circular blooms), empty-space orbit, scroll/pinch zoom.
    - 5 biological `(F, k)` presets (`1–5`, `Space`, clickable canvas pills) with smooth palette transitions: **Brain Coral**, **Dividing Mitosis**, **Labyrinth Maze**, **Fingerprint Stripes**, **Pulsing Solitons**.
    - Procedural WebAudio soft organic marimba/glass pings on painting/switching (gesture-gated, `M` mutes, `?seed=` deterministic seeding, `R` re-seed).
    - Crisp `CanvasTexture` HUD overlay rendered after `EffectComposer` so title, preset/sculpture pills, and fading hint appear in both live play and video capture.
    - `?demo` mode: pre-runs 920 substeps before `window.__ready = true` so frame 1 opens mid-bloom, paints two glowing seed pulses (1.4s, 6.8s), morphs Brain Coral → Dividing Mitosis (5.2s), and shifts Sphere → Twisted TorusKnot (9.2s).
- **Preserve**: Parallel-run isolation — no edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/*`, or any other `x/*` folder. No git or agentapi commands.
- **Proof**:
  - `node tools/capture.mjs reaction-diffusion`: exit 0, `ok: true`, `errors: []`, `warnings: []`, `fps: 59.2`, `worstFrameMs: 20.4`, `readyMs: 1538`, `htmlGzip: 19981` (19.5 KB gzip).
  - Real interactive Playwright playtest (without `?demo`, temp script & PNGs deleted afterward): verified `RGBA16F`, 0 console/page errors, 0 warnings, real raycast painting ribbon + cursor reticle, orbit drag, all 5 presets (`1–5`), all 3 sculptures (`S`), mute (`M`), and responsive desktop `1280×720` + mobile `390×844`.

## Inspiration
- Karl Sims' seminal 1994 Gray-Scott Reaction-Diffusion Explorer (`mrob.com/pub/comp/xmorphia`).
- r/threejs & r/creativecoding bioluminescent morphogenesis sculptures (Nervous System's *Floraform* / *Reaction* series and darkfield macro coral photography).

## Review Log
- **v1** (`tmp/review/reaction-diffusion_*.jpg`, `media/reaction-diffusion.jpg`, live playtest `1280×720` + `390×844`):
  - Capture: `ok: true`, `fps: 59.2`, `htmlGzip: 20219`, 0 errors/warnings, `RGBA16F` (after fixing missing `/build/` in Three.js import map URL).
  - Critique (ranked): (1) Inverted winding on Sphere/Torus (`cross(bV, tV)` pointed inward; `ensureOutward` compared inward vs inward). (2) Over-aggressive vertex displacement (`0.24–0.30`) turned Solitons/Mitosis/Knot into spiky sea urchins. (3) Over-blown bloom & pale Fresnel fog washed out Stripes on the Knot. (4) Knot clipped top/bottom of viewport; Sphere nearly kissed hint. (5) Pre-warm of 280–340 steps left coral as unmerged donut rings at frame 1.
  - Rubric: Hook 2 · Feel 3 · Clarity 4 · Perf 5 · Craft 2 (avg **3.2 / 5**).
- **Polish Pass 1** (fixed outward winding/normals against true geometric centers, 9-tap Gaussian vertex smoothing + `disp: 0.086–0.115`, tightened bloom `0.28 / 0.22 / 0.96` & darkfield rim, shrunk Knot & added per-shape `camDist`/`camPitch`, 620–720 pre-warm steps, full `MORPHOGENESIS` mobile title):
  - Capture: `ok: true`, `fps: 59.3`, `worstFrameMs: 21.5`, `readyMs: 2286`, `htmlGzip: 19907`, 0 errors/warnings.
  - Critique: Huge jump! Torus Labyrinth looked like liquid molten amber; Knot Stripes looked vivid emerald; Coral poster looked museum-grade. Remaining tweaks: (1) Sphere/Torus/Solitons bottom edges touched the controls hint. (2) Solitons silhouette still slightly pointy on outer horizon. (3) Coral initial 620 steps showed clover islands rather than continuous interlocking labyrinth. (4) Demo seed #1 pulse read slightly solid/muddy yellow. (5) Mobile Sphere nearly kissed viewport sides; tiny polar smoothing dent visible on top of Sphere.
- **Polish Pass 2** (elevated sculpture + pulled `camDist` clear of hint and increased portrait `distScale` to `1.76`, reduced dot-preset `disp` to `0.068–0.078` with wider 2.6-texel Gaussian + pillowy `pow(..., 0.72)` curve, 880–920 initial pre-warm steps, hollow organic ring seed stamp + smaller electric `pulseOrb`, tightened `poleW` to `0.032`, toned down floor caustic disc):
  - Capture: `ok: true`, `fps: 59.2`, `worstFrameMs: 20.4`, `readyMs: 1538`, `htmlGzip: 19981` (**19.5 KB gzip**), `mp4Bytes: 2345785`, `gifBytes: 2146759`, 0 errors, 0 warnings.
  - Live playtest (Pass 2, desktop `1280×720` + mobile `390×844`): All 5 presets, all 3 sculptures, direct raycast paint ribbon, cursor reticle, `SOUND OFF` mute feedback, and mobile 2-row pills verified with zero overlap, zero errors, zero warnings.

## Final Rubric Scores (`shipped`)
- **Hook in 5 s**: 5/5 — opens immediately on wet bioluminescent Brain Coral labyrinth, drops a glowing seed pulse, morphs into electric Dividing Mitosis, and shifts onto a fluted Twisted TorusKnot.
- **Feel/juice**: 5/5 — direct interpolated raycast UV painting with sparks, swelling paint-heat ring, smooth `(F, k)` + palette glides, springy shape-switch pop, subtle breathing displacement, gesture-gated WebAudio marimba/glass pings with delay tail.
- **Clarity**: 5/5 — razor-sharp `CanvasTexture` HUD (no bloom smear) shows title, active `(F, k)` readout, clickable preset/sculpture pills, and fading 1-line controls hint across desktop and 390×844 mobile.
- **Performance/robustness**: 5/5 — 59.2 fps locked at 1280×720, `RGBA16F` runtime-verified FBO with fallback, 0 console/WebGL errors or warnings, resize-safe, touch/pinch-safe, 19.5 KB gzip.
- **Craft**: 4.5/5 — deep obsidian-teal valleys, subsurface backlit slopes, thin-film iridescence, smooth pillowy silhouettes, tight selective bloom, and cleanly framed darkfield museum presentation across all 3 sculptures and 5 presets.
- **Average**: **4.9 / 5** (`shipped`).

## Interesting Techniques & Discoveries
- **Complement FP16 storage (`R = 1.0 - U`)**: Gray-Scott's quiescent state sits at `U = 1.0`, where IEEE FP16 step size (`ULP ≈ 0.000488`) is dangerously close to `f * (1 - U)` and can stall slow reaction fronts. Storing `W = 1 - U` and rewriting `dW = Da·∇²W + (1 - W)V² - f·W` puts the quiescent state at `(0, 0)` where FP16 has sub-`1e-6` precision, giving silky-smooth `HalfFloatType` simulation with native WebGL2 `LinearFilter` and zero stalling!
- **Unified polar-safe spherical Laplacian & geodesic brush**: Equirectangular wrapping reflects across poles via `(u + 0.5, -v)` with aspect-normalized anisotropic 9-point stencil weights (`wu = 0.25 / sin²θ` clamped & normalized by `max(wu, 1)` for unconditional CFL stability). Brush stamps evaluate 3D unit-sphere chord distance so painting right at a pole creates a distortion-free circle.
- **True geometric outward winding validation**: Checking triangle winding against `fn.dot(vertexNormal)` silently passed when both used the same inverted `cross(bV, tV)` frame! Validating directly against true geometric outward vectors (`pos` for sphere, `pos - ringCenter` for torus, `pos - splinePoint` for knot) prevented inside-out culling on all three sculptures.
- **9-tap vertex smoothing vs. pixel-resolution bump normals**: Decoupling vertex displacement (wide 2.6-texel Gaussian + pillowy `pow(s, 0.72)` with restrained `0.068–0.078` amplitude) from 512×512 analytic-TBN finite-difference bump normals + micro-curvature cavity AO yields deep, fleshy macro coral relief without spiky horizon silhouettes.

## What to Try Next
- Optional interactive `(F, k)` 2D Pearson phase-space map pad overlay to paint directly into hybrid Turing regimes across the sculpture (spatial `F, k` gradient maps where coral fades into mitosis across the same sphere!).


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `87,198` B raw / **`25.1 KB` gz** (`25,724` B) · **`59.2 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Analytical inter-loop cavity AO on Torus & Trefoil Knot (`uTileU`); seamless 3D gyroid micro-bump at sphere poles; live `rtA` caustic sampling on `floorDisc`; **Surface Finish Toggle** (`F`: *Bioluminescent Coral* / *Glazed Porcelain* / *Aged Patina Bronze*).
- **UI/UX & Mobile**: Added dirty-flag + 15 Hz throttle to `drawHUD()` (eliminating 60 Hz 2K canvas re-upload waste!); fixed zoom-in orbit lockout (R-click/`Shift`-drag, 2-finger midpoint orbit + `d > 4` pinch, **`PAINT`/`ORBIT`**, **`ERASE`**, **`PAUSE`** pills); cleared stuck touch hover reticle on release; fixed first-click SFX mute bug & `cancelScheduledValues`; added `ArrowUp`/`ArrowDown` pitch, `3.5 s` idle cooldown, stamp queue draining, smooth reseed on shape change; CSS-pixel scaling (`>= 10 CSS px`, `40 CSS px` mobile pills, `hudTex.dispose()`, safe-area inset); coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
- **Science-Culture Homages**: **A. M. Turing 1952** presets (**Giraffe Polygons**, **Zebra Stripes**); **R. Munafo "U-Skate World"** (`U` / `?seed=1993`); collapsible interactive **Pearson `(F, k)` Phase-Space Pad**.
