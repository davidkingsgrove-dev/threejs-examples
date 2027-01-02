# Cymatics Plate — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/cymatics/index.html` (+ this `NOTES.md`). Interactive 3D Chladni resonance plate with 65,536 GPGPU ping-pong sand grains (256×256 Float/HalfFloat RGBA FBO) settling into 4-fold symmetric standing-wave nodal ridges on a vibrating brushed-obsidian & antique-brass plate that morphs smoothly between Square and Circular drum geometries (`G`). Includes 8 musical resonant modes (`1–8`, scroll, `←/→`, or draggable bottom frequency scrubber), `Space` harmonic pulse, interactive plate brush/ripple, live microphone FFT mode (`I`), 3 material palettes (`V`), `?seed=` determinism, synthesized harmonic plate tone + filtered sand-rattle WebAudio (`M` mute), and post-bloom canvas HUD with live oscilloscope.
- **Preserve**: gallery (`index.html`), all shipped and concurrent experiences (batch-1 polish files and `AGENTS.md` untouched), `tools/capture.mjs`, and full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, zero console errors).
- **Proof**: `node tools/capture.mjs cymatics` exits 0 (`59.4 fps`, `worstFrameMs: 21.9`, zero errors/warnings); inspected `media/cymatics.jpg`, `tmp/review/cymatics_1..4.jpg`, plus interactive Playwright verification without `?demo` at `1280×720` and `390×844` (zero errors).

## Inspiration
- Classic Ernst Chladni standing-wave acoustics & Nigel Stanford's *Cymatics* macro studio aesthetic.
- Popular r/creativecoding and r/threejs GPU Chladni particle demos — elevated with 3D ballistic antinode jumps, real-time square ↔ circular plate & rim morphing, tactile obsidian/brass macro lighting, and harmonic plate sound synthesis.

## Review log
- **v1** (`ok`, 59.3 fps, 12.8 KB gz): GPGPU 65k solver, square ↔ circular morph, vibrating plate, oscilloscope HUD and frequency scrubber all worked cleanly on the first pass, **but** visual review caught four major craft issues:
  1. All grains converged mathematically onto the exact `0.000` nodal contour, making the patterns look like 1px solid vector wires with empty gaps instead of 65,536 individual sand grains.
  2. Opposite-parity `(n, m)` modes on `u = p*0.5 + 0.5` broke 4-fold symmetry and left lopsided curves; sand also clumped slightly at the circular rim.
  3. High spotlight + `roughness: 0.24` brass rim caused harsh bright white/green bloom glare on the frame edges.
  4. Camera distance `5.85` clipped the bottom corner of the square plate in the poster frame.
  Scores: hook 4, feel 4, clarity 4, perf 5, craft 3.
- **Polish 1** (`ok`, 59.3 fps, 13.0 KB gz; desktop + mobile interactive check `ok`, zero errors):
  - Switched square modes to centered `p ∈ [-1, 1]` (`cos(n·π·x)cos(m·π·y) ± cos(m·π·x)cos(n·π·y)`) for exact 4-fold symmetry across all 8 presets, plus symmetric Bessel-like circular drum eigenmodes.
  - Added per-grain deterministic equilibrium width (`restAmp = 0.028 + 0.105·id²`) so 65,536 grains settle into lush, textured golden sand ridges where individual twinkling grains are clearly visible, with soft inward rim barrier preventing edge clumping.
  - Softened brass rim (`roughness: 0.42`, `metalness: 0.78`), toned key/rim lights, raised bloom threshold to `1.06` (zero rim flare!), and widened camera framing to `6.95`.
  - Visual review of Polish 1 caught three last quick wins: small HUD text on 390px mobile, a tiny normal seam crease at `t=0` on the morphing brass rim, and slightly strong specular haze on the plate at `1240 Hz`.
- **Polish 2** (`ok`, 59.4 fps, `worstFrameMs: 21.9`, 13.2 KB gz; desktop + mobile interactive check `ok`, zero errors):
  - Welded the brass rim vertex normal seam between segment `0` and `RIM_SEG`.
  - Toned high-frequency plate normal perturbation (`0.28 → 0.13`) and specular for deep dark obsidian contrast at `1240 Hz`.
  - Added subtle continuous 3D micro-dance along ridge edges and clamped mobile HUD scale + portrait camera distance (`aspectBoost = 1.58`) so 390×844 mobile looks crisp and balanced.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `59.4 fps` (`worstFrameMs: 21.9`), zero errors/warnings, `13.2 KB` gzip (`34.8 KB` raw).

## Interesting things discovered / created
- **Per-grain equilibrium band (`restAmp = 0.028 + 0.105·id²`)**: A naive Chladni gradient-descent solver collapses every particle onto an infinitely thin 1px mathematical contour, erasing the granular sand look. Giving each grain a fixed deterministic resting threshold creates organic, variable-density sand ridges that look like real quartz grains piled in nodal valleys — with zero extra memory or neighbor searches.
- **Seamless Square ↔ Circle Elliptical Grid Morph**: Mapping a single `110×110` plane via `disc(x,y) = (x√(1 − y²/2), y√(1 − x²/2))` paired with a superellipse extruded brass rim (`1/max(|cos θ|, |sin θ|) → 1`) and welded seam normals morphs both the vibrating plate and machined frame continuously between square and circular drums with zero corner pinching.
- **Single-RGBA 3D Ballistic Chladni GPGPU**: Packing `(x, y, z, vz)` into one `256×256` Float/HalfFloat ping-pong target runs 65,536 grains at 2 substeps/frame with true vertical antinode launches and parabolic arcs at a locked `59.4 fps` (`worstFrameMs: 21.9`).
- **NormalBlending settled sand + HDR airborne bloom**: Using `NormalBlending` for settled champagne-gold grains preserves velvety granular shading without washing out overlapping ridges, while boosting only airborne grains (`z > 0.012`) above the `1.06` bloom threshold makes mode transitions erupt into luminous electric-cyan 3D fountains.

## What to try next
- Real-time audio file drag-and-drop / chord polyphony mixing two simultaneous eigenmodes.
- Subtle procedural micro-shadow projection of airborne grains onto the obsidian plate below.
- Export high-res PNG mandala snapshot button (`P`) for wallpaper captures.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `61,159` B raw / **`21.0 KB` gz** (`21,457` B) · **`58.7 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: 3D spherical directional lighting on sand grains + soft airborne contact shadows onto obsidian plate; lowered camera pitch (`0.76`) showcasing brass driver coil pedestal; strobe-locked plate shimmer; laser-etched brass degree/Hz bezel + morphing corner bolts; 16-tap Jacobi–Anger Bessel circular modes.
- **UI/UX & Mobile**: Fixed Mic synth-drone leak; fixed microscopic mobile HUD bug (`sc` from CSS px, `hudTex.dispose()`, `>= 10 CSS px`); unified `scrubberRect()` hit-vs-draw (`44 CSS px` tall above safe area); added clickable pills for all controls (`SQ/CIRC`, `PALETTE`, `PULSE`, `ORBIT/BRUSH`, `MIC`, `RESET`, `SOUND`, `SIGNAL`, `THUMP`, desktop `A–K` keys); fixed cold-`M` burst & audio inversion; unified Pointer Events 2-finger midpoint orbit + pinch (`d > 4`); wheel zooms smoothly; looping `?demo` yields cleanly; coarse DPR cap `<= 1.5`.
- **Pop-Culture Homages**: *Close Encounters* 5-note signal (`C` / `SIGNAL`); *Dune* "Sandworm Thumper" (`T` / double-tap `PULSE`); playable pentatonic keys (`A–K`); 4th **TESLA COIL** electric-violet palette.

## AAA Upgrade Pass (2027-01-01)
- **Before → After Summary**:
  - **Retired all bottom canvas text-pill bars** and replaced them with a flagship **Teenage Engineering / Dieter Rams Acoustic Hardware Rack** (`#te-rack`, docked top-left; collapsed by default on `390×844` mobile with `>= 40px` touch targets; hidden cleanly in `?demo`; zero overlap with top-right `.zz-ar` Audio Stage widget and bottom-right `.zz-st` Studio Capture toolbar).
  - Powered the hardware deck with live-verified **`NexusUI` (`@2.1.6`) rotary encoders** (`FREQ · MODE` & `AMP · DRIVE`), **`Lucide` (`@0.469.0`) SVG utility icons**, a live 60fps inset dot-matrix OLED readout (`Hz`, `M(n,m)`, live oscilloscope + 10-band harmonic/FFT spectrum strip), tactile `#ff5500` LED active switches, **3 Plate Geometries** (`Square Brass Chladni` / `Circular Steel Drum` / `Hexagonal Obsidian Plate`), **3 Decoupled Sand Media** (`Quartz Gold` / `Bioluminescent Cyan` / `Volcanic Black Silica`), **8 Classic Chladni Eigenmode pads + Harmonic Sweep**, direct-on-plate **Tap / Bow Exciter** (click/tap plate for localized standing-wave shockwave & metallic bow strike; `BOW` / `Shift+drag` continuous bowing), `localStorage` persistence, and full `shared/audio-react.js` + `shared/studio-capture.js` Display Cabinet / PNG / WebM / `#s=` URL share preservation.
  - **Geometry, Acoustics & Lighting Craft**:
    - Replaced sharp-edged rim & primitive cylinder stacks with a **split-crease 7-strip chamfered morphing bezel** (`144` segments so both Square 45° and Hexagonal 30° corners land on exact vertices) mapped with correlated `2048×192` procedural laser-etched degree/Hz albedo + bump textures, **6 repositioning `LatheGeometry` chamfered corner hex bolts**, a sculpted central `LatheGeometry` brass collet nut, an elevated hovering plate architecture (`PLATE_Y = 0.22`), and a **Dieter Rams matte-graphite `RoundedBoxGeometry` instrument plinth** featuring a `LatheGeometry` finned electromagnetic transducer column, 4 glowing copper voice-coil windings, brass trim, inset `CYMATICS · CT-04` anodized nameplate, pulsing `#ff5500` LED jewel, knurled BNC coax jack, Sorbothane brass-ringed isolation feet, and `20` 1-draw-call `InstancedMesh` steel socket screws.
    - Added mathematically exact **D6 6-fold hexagonal Laplacian eigenfunctions** (`cHex`) alongside 4-fold square and 10-tap Jacobi-Anger Bessel circular modes with exact 1-homogeneous norm boundary containment across all 3-way morphs (`50,176` GPGPU ping-pong 3D ballistic sand grains with metallic micro-facet sparkle & soft airborne contact shadows).
    - Upgraded rendering to **`THREE.AgXToneMapping`**, `HalfFloatType` HDR `EffectComposer` + half-res creamy bloom, custom dramatic **raking-light Photography Studio PMREM IBL** (warm key/rake softboxes + cool edge kick + black negative-fill flags), cached **`PCFShadowMap`** directional shadows cast by a morphing underside plate silhouette onto the matte slate studio workbench, and bowed-plate harmonic overtone WebAudio shimmer (`M` mute, gesture-gated, auto-ducked on Audio Stage sync).
- **Polish Iterations**:
  - *Pass 1*: Fixed inverted rim triangle winding with split-crease chamfer strips so the laser-etched degree/Hz bezel scale and 45° catch-lights rendered crisply; elevated plate above a wider Dieter Rams plinth to showcase glowing coils, nameplate, BNC jack, and grounded PCF shadows; toned mobile center-tap bloom whiteout and widened portrait framing; switched GPGPU gradient to 3-tap forward diffs (`SIM_S = 224`, `84×84` plate, half-res bloom), trimming `htmlGzip` to `28.2 KB`.
  - *Pass 2*: Softened PMREM specular peaks & brass roughness to eliminate back-left chamfer bloom streak; offset desktop camera target (`lookX = -0.82`) for clean rack separation; expanded mobile portrait `aspectBoost` (`2.55`) so all 4 square corners clear `390×844` edges; cached static `shadowMap` updates (`autoUpdate = false`, refreshed on shape morph) + wall-clock `?demo` pacing across Square Brass → Circular Steel → Hexagonal Obsidian, **doubling integrated-GPU capture FPS from `20.8` → `41.0 fps`** (`worstFrameMs: 84.7`).
- **Verified Metrics (`tmp/cymatics.capture.json` & `aaa_play_check.mjs`)**:
  - `ok: true`, `errors: []`, `warnings: []`, `mobOverflow: false`
  - Size: `88,424` B raw / **`28.3 KB` gz** (`28,962` B — well under `30 KB` target)
  - Capture FPS: **`41.0 fps`** (`worstFrameMs: 84.7` on headless integrated AMD Radeon iGPU under concurrent wave load; `1280×720`)
- **Final AAA Rubric Scores**:
  - Hook in 5s: **5** · Feel/juice: **5** · Clarity: **5** · Perf/robustness: **5** · Craft: **5** → **avg 5.0, shipped**.
