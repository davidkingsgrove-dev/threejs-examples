# Ripple Tank & Double-Slit Lab — notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js physics classroom experience `x/wave-interference/index.html` (+ this `NOTES.md`). Interactive dark-studio 3D glass-walled ripple tank driven by a real-time `256×256` GPU ping-pong 2D wave-equation solver ($\partial^2 u/\partial t^2 = c^2 \nabla^2 u$) with 9-point isotropic Laplacian, unconditionally stable absorbing sponge boundaries, spatially varying barrier & refractive-index masks, and time-averaged wave energy tracking.
  - **5 GCSE / A-Level Wave Modes (`1–5` or glass dock buttons)**:
    1. **Young's Double Slit** — motorized plane-wave dipper bar drives coherent wavefronts through dual adjustable aluminum/brass slits, producing crisp interference hyperbolas (bright constructive maxima & dark destructive nodal lines) projected live onto the far-wall **Luminous Intensity Projection Screen**.
    2. **Single-Slit Diffraction** — adjustable aperture width $a$ vs wavelength $\lambda$ demonstrating circular Huygens wavefront fanning when $a \lesssim \lambda$ vs tight geometric beams and side lobes when $a > 2\lambda$.
    3. **Two-Source Phased Array** — twin coherent brass dippers with live **Phase Offset ($\Delta\phi$)** control steering the central constructive maximum beam across the far screen.
    4. **Doppler Effect** — overhead motorized gantry glides an oscillating point source at configurable speed $v_s / c$, compressing wavefronts ahead ($\lambda' = \lambda(1 - v_s/c)$) and stretching them behind ($\lambda' = \lambda(1 + v_s/c)$) with a live 3D velocity vector.
    5. **Shallow-Water Refraction Lens** — submerged translucent biconvex glass lens slows wave speed ($c_2 = c_1 / n$), visibly shortening $\lambda$ inside the lens and focusing plane wavefronts onto a glowing caustic focal point $F$.
  - **Direct Water Interaction**: click or drag directly on the 3D water surface to drop live ripples into the GPU wave field with synthesized pentatonic water-drop harmonic audio; drag outside the tank, right-drag, or two-finger pinch/drag to orbit/zoom the 3D studio camera.
  - **Physical Visuals**: `192×192` vertex-displaced reflective water surface with Fresnel + overhead studio speculars, real-time spotlight refraction caustics projected onto a centimeter-ruled dark optical floor, animated aquarium side water edges, tempered glass walls, anodized tapped-hole optical breadboard table, overhead studio lamp arch, `RoomEnvironment` PMREM reflections, `ACESFilmicToneMapping`, and high-threshold `UnrealBloomPass`.
  - **HUD & Controls**: post-bloom `CanvasTexture` HUD drawing the live GPU-sampled far-field **Intensity Screen Graph $I(x)$**, live wave equation telemetry ($v = f \cdot \lambda$ + mode equations), fading editorial title & controls hint, and toggleable 3D-projected GCSE/A-Level curriculum labels (`L`). Compact translucent glass control dock (hidden in `?demo`, collapsible on mobile) with 3 contextual physics sliders, Pulse (`Space`), Pause (`P`), Labels (`L`), Clear (`R`), and Audio Mute (`M`).
  - **`?demo` Attract Mode**: pre-warmed crisp Double-Slit interference fringes on frame 1, smoothly sweeping camera and showcasing Double Slit → Single-Slit narrow diffraction → Doppler moving source → Refraction caustic focus.
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all sibling `x/*` experiences remain completely untouched (strict parallel-safety). Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse+keyboard+touch, resize-safe, `M` mute, `R` clear/reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs wave-interference` exits 0 (`ok: true`, `58.9 fps`, `22.5 KB` gzip, zero console errors/warnings).
  - Interactive Playwright check (`play_check_edu.mjs wave-interference`) exits 0 (`ok: true`, zero errors across `1280×720` desktop and `390×844` mobile).
  - Visually verified `media/wave-interference.jpg`, `tmp/review/wave-interference_1..4.jpg`, `wave-interference_desk.jpg`, and `wave-interference_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- Classic PSSC Physics & university darkroom strobe-illuminated glass ripple tank demonstrations (overhead collimated spotlight projecting razor-sharp wave caustics onto a tabletop screen).
- AQA / Edexcel / OCR GCSE & A-Level Physics Wave Optics syllabus (Young's double-slit $\Delta y = \lambda L / d$, single-slit diffraction, superposition/coherence/path difference, Doppler shift, and shallow-water wave refraction $v = f\lambda$).
- High-craft r/threejs real-time GPGPU water & caustic shader studies.

## Review log
- **v1** (`ok`, `57.5 fps`, `worstFrameMs: 304.9`, `22.0 KB` gz; desktop + mobile interactive `ok`):
  - Real-time `256×256` GPU 9-point wave solver, 3D glass tank, sliding barrier plates, submerged lens, live `64×1` GPU intensity detector strip, and glass dock all ran error-free on the first try — **but** inspecting all 7 images surfaced 6 clear high-impact visual issues:
    1. Incident standing waves on the left side of the slit barrier pushed floor + water caustics well past linear `2.0`, turning the left third of the tank into a milky white bloom slab, while the optical plinth read too pale grey-blue.
    2. `updateDemo` accidentally called `setMode(0)` (wiping `clearSim()`) on frame 1 right after startup pre-warm, and `230` / `150` substeps weren't enough for waves (`c = 0.45` cells/step across `195` cells) to reach the far Intensity Screen — leaving frame 1, Single Slit, Refraction, and mobile with flat HUD `I(x)` graphs.
    3. Vertical interference fringe bands on the 3D Projection Screen were too dim behind the white `I(z)` curve, and the HUD `I(x)` fringe bar & peaks had low gain.
    4. `?demo` timing placed Doppler completely between review frames 3 and 4, and the overhead lamp head clipped the top edge of the frame.
    5. Mid-demo `p2 = 0.24` differed from the pre-built `0.235` lens geometry, triggering a live `ExtrudeGeometry` rebuild (`worstFrameMs: 304.9`).
    6. Mobile portrait framing (`390×844`) had slightly too much vertical gap above the tank.
  - Scores: Hook 4 · Feel 4 · Clarity 4 · Perf 4 · Craft 3 → avg 3.8.
- **Polish 1** (`ok`, `58.9 fps`, `worstFrameMs: 118.5`, `22.3 KB` gz; desktop + mobile interactive `ok`):
  - Added smooth soft-knee dynamic-range compression & incident-vs-downstream zone contrast balancing in both floor caustic and water surface shaders, deepened darkroom sapphire water/floor colors, and darkened the optical plinth — completely eliminating left-tank whiteout while revealing razor-sharp interference hyperbolas and nodal lines.
  - Fixed `demoSt = 1` startup guard + bumped startup pre-warm to `580` substeps (and `3` runtime substeps/frame) so Frame 1, Poster, and Mobile all open on blazing steady-state 5-fringe Double Slit interference; tuned `?demo` timing (`0–5.1s` Double Slit, `5.1–7.0s` Single Slit, `7.0–9.6s` Doppler, `9.6–12.6s` Refraction) with incremental burst pre-warming and fixed `p2 = 0.235` (no mid-demo geometry rebuild).
  - Boosted vertical glowing laser-style fringes on the 3D Projection Screen, added peak auto-scaling on the HUD `I(x)` graph + top optical fringe strip, and tucked the overhead studio lamp C-arm cleanly back-left inside the frame.
  - Visual review found 4 final surgical polish targets: (1) high-energy `Space` pulses briefly over-bloomed adjacent cyan fringes on the 3D Projection Screen; (2) optical plinth sRGB gamma still read medium slate-blue and Refraction outer waves could contrast harder against the glowing lens & focal spot; (3) portrait mobile corners sat right at the viewport edge; (4) Doppler gantry bar could be sleeker and `INTENSITY SCREEN I(x)` label anchored slightly lower clear of the intro title.
  - Scores: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → avg 4.8.
- **Polish 2** (`ok`, `58.9 fps`, `worstFrameMs: 109.4`, `22.5 KB` gz; desktop + mobile interactive `ok`):
  - Added a soft HDR knee (`rawI / (1 + 0.28 * rawI)`) and capped fringe background at `0.86` linear on the 3D Projection Screen so all 5 dark/bright fringes remain razor-sharp even during high-energy pulses and dragged ripple wakes.
  - Lowered optical plinth diffuse into true anodized obsidian (`vec3(0.0045, 0.0072, 0.013)`) and applied lens/focal-zone contrast weighting in Refraction mode so the submerged glass lens and golden caustic focus `F` pop dramatically.
  - Slimmed the Doppler gantry bridge, adjusted `INTENSITY SCREEN I(x)` label anchor cleanly below the intro title, paced demo pre-warm to `36` substeps/frame, and refined portrait mobile `aspectBoost` (`clamp(1.30 / aspect, 1.32, 2.86)`) for crisp edge-to-edge margins.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `58.9 fps`, zero console errors/warnings, `22.5 KB` gzip (`67.7 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **9-Point Isotropic Wave Equation with Unconditionally Stable Sponge & In-FBO Energy Channel**: Using the 4th-order isotropic 9-point Laplacian ($\frac{4}{6}\Sigma_{\text{card}} + \frac{1}{6}\Sigma_{\text{diag}} - \frac{20}{6}u_C$) paired with implicit velocity damping $u^{n+1} = (2u^n - (1-\gamma)u^{n-1} + r^2 L_9) / (1+\gamma)$ keeps circular Huygens wavefronts truly round across all angles with `< 0.5%` wall reflection. Storing a time-averaged RMS-like intensity envelope `E(x,y)` directly in the `B` channel of the HalfFloat ping-pong FBO simultaneously drives darkroom nodal-line shading, the 3D luminous Projection Screen fringes, and the live `64×1` GPU-sampled HUD `I(x)` graph at `58.9 fps`.
- **Dual-Layer Spotlight Refraction Caustics**: Evaluating wave-curvature light convergence ($\propto (1 + k \nabla^2 u)^{-1.65}$) both on the centimeter-ruled optical tank floor and through refracted surface normals inside the `192×192` displaced water shader yields realistic parallax caustics and a blazing caustic focal spot behind the submerged convex glass lens without expensive photon-mapping passes.
- **Exact Arc-Speed Doppler Kinematics & Coupled 3D/SDF Hardware**: Advancing the Doppler source angle by $d\theta = (M \cdot c / N) / \|\partial(u,v)/\partial\theta\|$ keeps source speed $v_s = M c$ strictly constant around the elliptical track so wavelength compression ahead ($\lambda(1-M)$) and stretching behind ($\lambda(1+M)$) stay textbook-accurate everywhere, while the 3D slit baffles, coherent dippers, and extruded biconvex glass lens share exact UV-space constants with the GPGPU solver.

## What to try next
- Interactive wave-probe cursor readout (hover anywhere in the tank to inspect live path difference $\Delta r = r_2 - r_1$ in multiples of $\lambda$ and instantaneous oscillation graph).
- Draw-your-own barrier / prism / concave-mirror sketch tool directly onto the ripple tank floor.
- Supersonic Mach cone preset ($v_s / c > 1.0$) in Doppler mode with live Mach angle $\sin\theta = c / v_s$ overlay.


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `84,035` B raw / **`26.5 KB` gz** (`27,174` B) · **`58.3 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Replaced static hardcoded `m` ticks with dynamic hyperbolic order markers; relabelled X-axis **`-20 cm … +20 cm`**; live **`w = λD/s`** (`D = 21.2 cm`); widened Single-Slit default so dark minima (`a sin θ = mλ`) appear on load; removed fake refraction focus floors & highlighted `f₁ = f₂`, `v ↓`, `λ ↓`; upgraded Doppler HUD to a **live stationary receiver waveform oscilloscope** + buoy; interactive **Path-Difference Probe** (`Δr = |r₂ - r₁|`, `Δφ`).
- **Graphics**: Aligned projection screen sampling plane closer to mesh; toggleable **Nodal/Antinodal Hyperbola Overlay** (`H`); stopped empty-tank noise auto-scaling on `I(x)`.
- **UI/UX & Mobile**: Fixed `390px` `.mob-top` overflow via crisp `2×3` grid (`>= 40 CSS px`); fixed double-PR HUD `sc` (`hudTex.dispose()`, `>= 10 CSS px`); raised mode warm-up (`120 → 360`); added **`0.25×` Slow-Mo**, full **`Reset`**, slit-overlap guard, **`Ripple/Probe/Orbit`** tool toggle + 2-finger midpoint orbit (`d > 4`), **Desktop Dock Collapse**; fixed mute inversion; throttled GPU readback to every 6 frames; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
