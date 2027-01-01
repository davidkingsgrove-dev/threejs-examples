# Chaos Harmonograph (`harmonograph-pendulum`)

Experience #124 of *The Wunderkammer Collection* (*Cabinet of Horology & Lost Inventions*).

## Brief — Change / Preserve / Proof

- **Change**: Create `x/harmonograph-pendulum/index.html` and `x/harmonograph-pendulum/NOTES.md` implementing **Chaos Harmonograph**, a museum-grade Victorian mahogany & satin-brass triple-pendulum harmonograph (two orthogonal Cardan-gimbaled swinging lower brass pendulums driving exact 3D spherical-rod IK pantograph scissor arms to a jewel-tipped optical fountain stylus, plus a 3rd rotary gimbaled obsidian-glass turntable platen) weaving a 4,500-vertex **3D Time-Extruded Cathedral Light-Ribbon** above its crisp glowing 2D platen guilloché across 4 modes (`3:2` Fifth Rosette, `5:4` Major Third, `2:1` Octave Spiral, and `RK4` 3-Magnet Chaotic Pendulum).
- **Preserve**: Strict parallel workspace isolation — do not modify `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any sibling `x/*` folder, and run no `git` commands. Uphold all `AGENTS.md` contract invariants (`three@0.188.0` CDN import map, `data:,` icon, `?demo` attract choreography, `window.__ready = true`, `pixelRatio <= 2`, zero per-frame allocations, `<= 24 KB` gzip, `>= 55 fps`, 0 console errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs harmonograph-pendulum --seconds 14` (exit 0, 0 errors/warnings, `>= 55 fps`).
  2. Real non-`?demo` Playwright playtest at `1280×720` desktop and `390×844` mobile verifying physical drag-and-release of pendulums/platen, `T` Turbo (`4×`), `4` Magnetic Chaos (RK4), `V` 3D Tower ↔ 2D Guilloché morph, camera orbit/zoom, `R` reset, and `M` mute.
  3. Visual inspection of poster, 4 capture frames, and desktop/mobile screenshots, candid r/threejs critique, 1–2 polish passes, and final re-capture.

## Inspiration & Mathematical Architecture

- **19th-Century Rotary Harmonographs**: Inspired by Hugh Blackburn (1844), John Goold's twin-elliptic/rotary harmonographs at the London Science Museum, Karl Sims' harmonograph plates, and classical Breguet horological *guilloché* rose engines.
- **Exact Closed-Form 3D Spherical-Rod Inverse Kinematics**: Rather than approximating link lengths, each pendulum rod's tilt angle $\theta$ is solved analytically every frame from $(A + L_{\text{up}}\sin\theta)^2 + (B + L_{\text{up}}\cos\theta)^2 + z_{\perp}^2 = L_{\text{arm}}^2$, reducing via $\sin^2\theta+\cos^2\theta=1$ to $A\sin\theta + B\cos\theta = K$ so both slotted brass pantograph arms meet the jewel stylus collar with machine-precision rigid-body accuracy.
- **Zero-Allocation 4,500-Sample Dual-Pass GPU Ribbon Ring Buffer**: A single circular `BufferGeometry` (`9,000` vertices, degenerate-quad ring break) is shared simultaneously by the levitating **3D Time-Extruded Cathedral Ribbon** (`uIsTower = 1.0`, asymptotic exponential height lift) and the **2D Obsidian Guilloché Projection** (`uIsTower = 0.0`) anchored in the spinning turntable's local coordinate frame, colored by instantaneous velocity and phase interference (molten gold at caustic turning cusps → luminous turquoise → rose-violet at high-speed inner crossings).
- **RK4 3-Magnet Chaotic Pendulum (Mode 4)**: True 4th-order Runge-Kutta integration over three glowing flush-mounted neodymium dipole rings embedded in the obsidian platen ($\mathbf{F} = -\omega_g^2\mathbf{r} - \gamma\mathbf{v} - \sum_{i=1}^3 \mu_m \mathbf{r}_i / (|\mathbf{r}_i|^2 + h^2)^{3/2}$).

## Review Log & Rubric Scores

### v1 Capture & Interactive Playtest Critique (Demanding r/threejs Viewer)
v1 captured cleanly (`18.0 KB` gzipped, `58.9 fps`, `0` errors/warnings), and real non-`?demo` playtesting verified drag-and-release, Turbo, 3D/2D toggle, RK4 Chaos, orbit, and mobile layout. Visual inspection of `media/harmonograph-pendulum.jpg`, `tmp/review/harmonograph-pendulum_1..4.jpg`, and desktop/mobile screenshots identified 6 high-impact polish targets:

1. **Additive Core White-Out & Insufficient Vertical Tower Height**: Pure `THREE.AdditiveBlending` summed 15+ overlapping harmonic strands to pure white in the center, while `uLiftRate = 0.058` only raised the 3D tower ~1.45 units, leaving empty sky above.
   - *Fix (Pass 1)*: Switched to **Premultiplied Over-Blending** (`One`, `OneMinusSrcAlpha`) with deeper jewel chroma (`(1.38, 0.84, 0.10)` molten gold → `(0.07, 1.14, 1.16)` turquoise → `(1.24, 0.20, 0.96)` rose-violet) and raised `uLiftRate = 0.135` (`hMax = 3.45`) so all 4,500 vertices retain saturated jewel filaments and soar into a tall helical cathedral column.
2. **Cropped Lower Brass Pendulum Bobs**: `L_DOWN = 2.88` and `camDist = 11.3` clipped the two swinging stepped brass bobs at the bottom edge (and cropped outriggers on `390×844` mobile).
   - *Fix (Pass 1)*: Re-proportioned lower rods (`L_DOWN = 2.12`, plinth at `y = -3.12`), calibrated `camDist = 13.2`, `camEl = 0.33`, and added aspect-adaptive portrait framing (`mobAspect` up to `1.82`) so both swinging lower brass bobs, Cardan gimbals, and the full 3D light column sit cleanly inside both `1280×720` and `390×844`.
3. **Foreground Polka-Dot Dust Motes**: Large close-range dust spheres read as flat circular dots against dark space.
   - *Fix (Pass 1)*: Shrunk motes to `r = 0.013` micro-sparks confined strictly inside the central light-column aura (`R < 2.5`) and added subtle observatory brass meridian ribs in the far sky dome.
4. **Cool Slate Sheen on Mahogany Deck & Single-Beam Pantograph**: Cool hemisphere fill washed out the mahogany wood; pantograph arms lacked upper tension trusses.
   - *Fix (Pass 1)*: Added procedural radial mahogany woodgrain `CanvasTexture` + inlaid brass marquetry ring, procedural watchmaker polar reticle hairline dial on the matte-satin obsidian turntable (`roughness = 0.60`), warm museum fill, parallelogram tension struts on both pantograph arms, and a copper counterweight poise arm on the stylus carriage.
5. **Mode Switch Immediate Presence & Dynamic Neodymium Flux Halos**: Added instant ~520-vertex pre-weave on interactive `1–4` mode switches (keeping `0` on manual drag-release / `C` re-drop) and live distance-reactive glowing magnetic flux rings around the 3 neodymium coils in Mode 4 (`MAGNETIC CHAOS`).
6. **Guilloché Moiré Fineness**: Refined rotary precession (`wC = -0.018` on `3:2` Fifth, `+0.015` on `5:4` Third) and raised `W0 = 3.45` so consecutive harmonic knots lie `4°–5°` apart like genuine engine-turned horological silk.

*(Awaiting Polish Pass 1 capture & playtest frame verification)*

### Polish Pass 1 Inspection & Polish Pass 2 Refinements
Polish Pass 1 (`18.2 KB` gzipped, `59.3 fps`, `0` errors/warnings) completely eliminated white blowout on the 4,500-vertex light ribbon and framed both swinging lower brass bobs cleanly on `1280×720` desktop and `390×844` mobile. Inspecting the Pass 1 poster and 9 frames revealed 4 final refinements for **Polish Pass 2**:

1. **Restoring True 24k Molten Gold on Outer Caustic Turning Cusps**: In a `3:2` or `5:4` Lissajous curve, $|\mathbf{v}| = \sqrt{v_x^2 + v_z^2}$ rarely drops below $0.35\,v_{\max}$, which previously skipped the golden `0.0–0.28` lower range of the palette. Coupled radial caustic envelope (`1 - rNorm`) with normalized speed and phase interference so outer turning cusps gleam in 24k molten gold `(1.48, 0.94, 0.16)`, mid-vaults glow verdigris turquoise `(0.09, 1.18, 1.18)`, and fast inner crossings burn royal rose-violet `(1.30, 0.26, 1.02)`.
2. **Eliminating Cool Grazing Sky Reflection on Horizontal Mahogany**: Lowered `matMahogany.envMapIntensity` to `0.10` (`metalness: 0.02`) and replaced the high-angle cyan rim light with warm champagne backlighting + low-elevation cool rim so the horizontal mahogany deck reads as rich French-polished reddish-chestnut burl from every camera angle (including portrait mobile).
3. **Cinematic Watchmaker Lens Glide in `2D GUILLOCHÉ DIAL` (`V`)**: Smoothly elevates camera angle by `+0.38 rad` and zooms slightly inward whenever `2D DIAL` is active (while fading the redundant secondary projection pass), turning the flat guilloché toggle into an intimate overhead horological dial view.
4. **Seamless Background Candlelight Vignette**: Replaced the faint vertical meridian stripes in the sky dome with a smooth equatorial warm halo so H.264 compression exhibits zero vertical banding.

### Final Rubric Scores & Good-Enough Verdict

| Criterion | Score | Notes |
|---|---|---|
| **1. Hook in 5 s** | **5 / 5** | Frame 0 opens mid-weave on a 1,680-vertex levitating 3D molten-gold/turquoise/violet cathedral rosette spinning above a dual-pendulum Victorian harmonograph. |
| **2. Feel / Juice** | **5 / 5** | Tactile drag-and-release physics on stylus/platen/brass bobs with live velocity sling vector, smooth 3D↔2D morph + camera glide, `4×` Turbo weave, nib sparks, dynamic neodymium proximity halos, and live binaural harmonic WebAudio triad. |
| **3. Clarity** | **5 / 5** | Every mechanical joint moves via exact 3D spherical-rod IK; live top-right X·Y Lissajous mini-scope, mode ratio readout, and responsive 1-row/2-row pill chips make all controls obvious immediately. |
| **4. Performance / Robustness** | **5 / 5** | ~59 fps at `1280×720`, `~18.3 KB` gzipped (`< 24 KB`), zero per-frame allocations (ring-buffer degenerate-quad index break), 0 console errors/warnings, desktop + `390×844` mobile verified. |
| **5. Craft** | **5 / 5** | Procedural mahogany burl + watchmaker obsidian dial textures, satin brass (`roughness >= 0.37`), matte-satin obsidian (`roughness = 0.60`), high-threshold bloom (`1.18`), and Premultiplied Over-Blending preventing additive white-out. |

- **Average**: **5.0 / 5.0** — **Verdict**: `shipped` (exceeds all contract and rubric thresholds).

## Interesting Techniques Discovered / Created

- **Closed-Form 3D Spherical-Rod Harmonograph IK**: Expanding $(A + L_{\text{up}}\sin\theta)^2 + (B + L_{\text{up}}\cos\theta)^2 + s_{\perp}^2 = L_{\text{arm}}^2$ collapses via $\sin^2\theta + \cos^2\theta = 1$ to a single linear harmonic equation $A\sin\theta + B\cos\theta = K$, giving exact floating-point rigid linkage angles in 4 lines of code.
- **Premultiplied Over-Blending for Multi-Thousand-Loop Ribbons**: Standard `AdditiveBlending` bleaches dense harmonograph weaves to white where 15+ loops overlap; `CustomBlending` (`One`, `OneMinusSrcAlpha`) with HDR spine boost (`~1.25`) keeps 4,500 overlapping filaments saturated in gold, turquoise, and violet while still triggering selective high-threshold bloom.
- **Single-Buffer Dual-Pass 3D Tower + 2D Platen Guilloché**: One circular ring-buffer `BufferGeometry` renders both the rising asymptotic 3D cathedral tower (`uTowerMix = 1`) and the flat engraved 2D platen guilloché (`uTowerMix = 0`) inside the rotating turntable group with zero extra vertex memory.

## AAA Studio Upgrade (2027-01-01) — Victorian Guilloché Engraving, Vector `.SVG` Pen-Plotter & Audio-Reactive Chaos

### Upgrade Summary
1. **Photorealistic Victorian Instrument Craft (`AgXToneMapping` + Parlor PMREM IBL + `RoundedBoxGeometry`)**:
   - Upgraded renderer to `THREE.AgXToneMapping` (`exposure = 1.05`) paired with a structured procedural Victorian parlor PMREM environment (`buildParlorIBL`: overhead warm parchment softbox, tall conservatory casement key, cool twilight rim, warm mahogany floor bounce, and dark velvet negative-fill panels for crisp metallic edge definition) and deep AgX-calibrated obsidian background sky dome.
   - Eliminated all raw `BoxGeometry` primitives across the instrument in favor of chamfered `RoundedBoxGeometry` mahogany table apron rails, outrigger wings/cheeks, satin-brass Cardan gimbal cross-arms, turntable dial markers, and twin slotted pantograph truss beams.
2. **6 Mathematical & Guilloché Presets (`1–6`), 3 Ink Palettes & `8×` Fast-Etch Turbo Spool (`T`)**:
   - *1. Octave Cathedral Rose (`2:1` Rotary)*, *2. Perfect Fifth Torus (`3:2` Counter-Spin)*, *3. 3-Magnet RK4 Strange Attractor*, *4. Swiss Banknote Guilloché (`5:4` Fine Lace)*, *5. Golden Ratio Quasi-Crystal (`φ : 1`)*, and *6. Major Triad Lissajous Crown (`5:4:3` 3-oscillator coupling)*.
   - 3 instant-recoloring HDR ink & ribbon spectra (*24K Gold & Cyan Aether*, *Copper & Emerald Verdigris*, *Iridescent Violet & Rose Platinum*) backed by a `tArr` normalized caustic ring buffer (`recolorRibbon()` updates all 4,500 samples in `< 0.2 ms`).
   - Continuous *3-Magnet Chaos Strength* (`μ = 0..6`) slider seamlessly hands off state between quasi-periodic guilloché kinematics (`λ ≈ 0.00`) and 4th-order Runge-Kutta 3-magnet chaotic dynamics (`λ > 0`), while `8×` Turbo Etch (`T`) weaves 2,800–4,500 vertices in ~2 seconds.
3. **1-Click Crisp Vector `.SVG` Pen-Plotter Export (`harmonograph-plate.svg`)**:
   - Exports the live ring-buffer engraving chronologically as a `1000×1000` scalable vector artwork via `downloadBlob` (`../../shared/studio-capture.js`), separating `#obsidian-plate` (obsidian radial plate, brass reticle rings, Victorian plate inscription) from a clean single-path `#guilloche-plot` vector layer ready for AxiDraw pen plotters or Illustrator.
4. **Collapsible `Tweakpane v4` Studio, Dirty-Cached `hudStamp` Placard & Shared Ecosystem Bridges**:
   - Retired the 2D canvas bottom pill row and 60fps mini-scope; `drawHUD()` now renders only the engraved top-left Victorian brass title placard & live `RATIO · VERTICES · LYAPUNOV / MAGNETIC MODE` telemetry gated by a `5 Hz` dirty-checked `hudStamp` + batched once-per-frame GPU ribbon buffer flushes + half-res high-threshold bloom (`~59.2 fps` on AMD Radeon iGPU).
   - Mounted collapsible `Tweakpane v4` (`expanded: innerWidth > 760`), `connectAudioReact` (`pill: false`, bass/pulse pendulum energy + treble 3D ribbon lift modulation), `recordVisit('harmonograph-pendulum')`, `mountLabMissions` (4 auto-verified Harmonic Missions + CSV telemetry), and `mountStudioToolbar` (`bottom-left`, Photo Mode `P`, `#s=` shareable tuning URLs, and Display Cabinet).

### Verification & Final Rubric Scores (v2 Upgrade)
- **Automated `?demo` Capture (`14s`)**: `ok: true`, `23.3 KB` gzip (`23,864` bytes, `<= 26 KB` budget), `59.2 fps` (`worstFrameMs: 20.4` on AMD Radeon iGPU, `>= 57 fps`), `0` console errors, `0` warnings.
- **Interactive Non-`?demo` Playwright Playtest (`1280×720` & `390×844` `dpr: 2` Touch)**: Verified Tweakpane preset/palette switching, live X/Y/Platen/Phase/Magnet tuning, `8×` Turbo Etch (`T`), `4/4` Lab Missions completion, `harmonograph-plate.svg` vector download (`#guilloche-plot`), cold & active Mute (`M`), Reset (`R`), and collapsed-by-default mobile drawer layout with zero UI overlap.
- **Rubric**: Hook **5/5** · Feel/Juice **5/5** · Clarity **5/5** · Performance/Robustness **5/5** · Craft **5/5** (**Average: 5.0 / 5.0** — `shipped`).
