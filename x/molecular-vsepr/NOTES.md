# 3D Molecules & VSEPR Lab — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js chemistry classroom experience `x/molecular-vsepr/index.html` (+ this `NOTES.md`). Museum-grade interactive 3D Molecular Geometry, VSEPR Bonding & Phase-Change studio for GCSE & A-Level Chemistry featuring:
  - Glossy PMREM-lit CPK-coloured `MeshPhysicalMaterial` atoms with clearcoat reflections, calibrated valence rim shaders, and sculpted flared-collar covalent bond shafts (`LatheGeometry`) with glowing inner electron-density core filaments (single, twin parallel double bonds for CO₂, aromatic 1.5 sigma/pi bonds for Benzene, weak van der Waals interlayer struts for Graphite, and dynamic cyan hydrogen-bond bridges for H₂O Phase Mode).
  - Translucent volumetric pear-shaped **Lone-Pair** electron cloud lobes (`LatheGeometry` orbital profile + custom GLSL Fresnel/quantum-shimmer shader) housing paired quantum electrons tracing delicate orbital ellipses plus electrostatic repulsion wave arcs (`LP–LP > LP–BP > BP–BP`).
  - Glowing live **3D arc protractors** rendered directly in the bond plane with degree ticks and projected real-time angle readouts (`104.5°`, `107.0°`, `109.5°`, `180.0°`, `120.0°`, `90.0°`) that stretch, colour-shift under VSEPR strain, and spring back dynamically.
  - All 8 iconic curriculum molecules selectable via keys `1–8` or glass dock buttons:
    1. **Water (H₂O)** — Bent `104.5°`, `sp³`, 2 Lone Pairs, Polar (`1.85 D`), 3D net dipole arrow (`δ⁺ → δ⁻`).
    2. **Ammonia (NH₃)** — Trigonal Pyramidal `107.0°`, `sp³`, 1 Lone Pair, Polar (`1.47 D`).
    3. **Methane (CH₄)** — Tetrahedral `109.5°`, `sp³`, Non-polar (`0.00 D`), subtle tetrahedral geometry cage.
    4. **Carbon Dioxide (CO₂)** — Linear `180.0°`, `sp`, twin parallel double bonds (`O=C=O`), Non-polar (dipoles cancel).
    5. **Boron Trifluoride (BF₃)** — Trigonal Planar `120.0°`, `sp²`, Non-polar (`0.00 D`).
    6. **Sulfur Hexafluoride (SF₆)** — Octahedral `90.0°`, `sp³d²`, Non-polar (`0.00 D`).
    7. **Benzene (C₆H₆)** — Planar hexagonal ring (`120.0°`, `sp²`) sandwiched between twin iridescent cyan-violet-gold translucent delocalised $\pi$-electron toroidal clouds with counter-flowing orbiting electron shimmer.
    8. **Giant Covalent Allotropes (Cₙ)** — Contextual toggle (`Diamond | Graphite` pill or `8`/`A`) switching between a 29-atom 3D tetrahedral **Diamond** adamantane crystal network (`109.5°`, `sp³`) and 3 stacked 24-atom **Graphite** hexagonal graphene sheets (`120.0°`, `sp²`) visibly gliding horizontally across glowing lavender dashed **weak van der Waals** gaps.
  - **Live VSEPR Electrostatic Pair-Repulsion Physics**: drag any outer bonded atom (or Graphite sheet) with mouse/touch, or press `Space` to perturb; true Coulombic spherical pair-repulsion physics (`w_LP/w_BP = 1.258–1.287`, `w_LL = 1.681`) naturally drives exact `107.0°` (NH₃) and `104.5°` (H₂O) equilibria and smoothly springs displaced bonds back into shape.
  - **Temperature (`0 K → 1200 K`) & H₂O Phase-Change Mode (`P`)**: drives live thermal bond stretching/bending vibration on every molecule, and in Phase Mode simulates 24 full 3D H₂O molecules inside a thermal glass chamber transitioning from an open hexagonal **Ice Lattice (`< 273 K`)** with locked cyan hydrogen bonds → tumbling denser **Liquid Water (`273–373 K`)** → fast **Water Vapour Gas (`> 373 K`)** with broken H-bonds and a live thermal state gauge.
  - Post-bloom 2D `CanvasTexture` HUD (Formula, Geometry, Exact Live Bond Angle, Hybridisation, Dipole Moment, VSEPR/Phase gauge, fading title, and toggleable non-overlapping 3D curriculum labels via `L`), mobile-collapsible translucent glass dock hidden in `?demo`, gesture-gated crystalline chime WebAudio (`M`), reset (`R`), and choreographed `?demo` showcasing CH₄ → H₂O lone-pair repulsion → Benzene $\pi$-ring → Diamond/Graphite lattice.
- **Preserve**: strict parallel safety — only `x/molecular-vsepr/index.html` and `x/molecular-vsepr/NOTES.md` created/edited (plus capture outputs in `media/` & `tmp/`); gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` folders untouched. Full `AGENTS.md` contract respected (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, adaptive DPR, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs molecular-vsepr` exits 0 (`ok: true`, `58.6 fps`, `26.4 KB` gzip [`26986` bytes], zero console errors/warnings).
  - Interactive Playwright verification (`play_check_edu.mjs molecular-vsepr`) exits 0 (`ok: true`, zero errors across `1280×720` desktop and `390×844` mobile), plus verified CO₂, Diamond, and Phase Mode (150 K Ice ↔ 850 K Gas) with zero errors.
  - Visually inspected `media/molecular-vsepr.jpg`, `tmp/review/molecular-vsepr_1..4.jpg`, desktop/mobile captures, and spot-check renders across v1 + 2 polish passes.

## Inspiration
- PhET Molecule Shapes & classic museum ball-and-stick / quantum glass orbital models, elevated to PMREM-lit Three.js PBR + custom volumetric GLSL shaders.
- GCSE & A-Level Chemistry specifications (AQA / Edexcel / OCR VSEPR electron-pair repulsion hierarchy `LP–LP > LP–BP > BP–BP`, delocalised Benzene $\pi$-cloud, Diamond vs Graphite structure & bonding, open hexagonal ice $I_h$ hydrogen-bonded lattice & phase transitions).

## Review log
- **v1** (`ok`, `57.2 fps`, `worstFrameMs: 328.1`, `31.4 KB` gz; desktop + mobile interactive `ok`):
  - Full 8-molecule VSEPR physics engine, Benzene $\pi$-rings, Diamond/Graphite lattices, 24-molecule Phase Mode, 3D arc protractor, WebAudio, and glass dock all ran with zero errors on v1 — **but** visual review & telemetry revealed 6 high-impact issues:
    1. Low bloom threshold (`0.96`) + high white/silver albedos caused Hydrogen atoms, bond cylinders, Benzene $\pi$-rings, and Diamond lattice spheres to blow out into milky white glare, while washing Oxygen crimson toward pastel pink and Carbon obsidian toward silver.
    2. Oversized solid `RingGeometry` halos around paired lone-pair electrons read like cartoon googly eyes inside the pear clouds.
    3. Over-strong VSEPR perturb kick (`0.62 rad` × 2 bonds) momentarily opened H₂O to `153.2°` right at poster time (`4.8s`), inverting the dipole arrow and hiding the left Hydrogen behind a lone pair; Graphite started at `10.55s` so Frame 4 showed Diamond instead of Graphite.
    4. Event toast pill collided with top callouts on desktop, and callout pills sat over the molecule body rather than clean studio margins.
    5. Lazy GLSL compilation during mid-demo molecule transitions caused a `328 ms` frame hitch, and hot-loop `Object3D`/`Euler` allocations added GC overhead.
    6. Verbose formatting pushed `htmlGzip` to `32,132` bytes (`31.4 KB`), exceeding the `30 KB` cap.
  - Scores: Hook 4 · Feel 4 · Clarity 4 · Perf 3 · Craft 3 → avg 3.6.
- **Polish 1** (`ok`, `58.6 fps`, `worstFrameMs: 121.1`, `26.3 KB` gz; desktop + mobile interactive `ok`):
  - Raised bloom threshold to `1.20` (`strength 0.28`, `radius 0.20`) and calibrated rich deep museum PBR albedos (ruby crimson Oxygen, deep metallic obsidian Carbon, ceramic ivory Hydrogen, brushed sapphire-titanium bonds, jewel-like translucent cyan-violet-gold Benzene $\pi$-rings, crystalline sapphire-steel Diamond).
  - Sculpted sleeker pear-shaped Lone-Pair lobes and replaced the bulky bullseye electron rings with glowing pinpoint paired electrons orbiting delicate translucent elliptical paths.
  - Calibrated VSEPR perturb kick (`0.33 rad`) and choreographed `?demo` so Poster (`4.8s`) showcases H₂O at equilibrium with both pear lobes + `104.5°` protractor, and Frames 1–4 capture CH₄ → H₂O → Benzene → Graphite cleanly.
  - Moved 3D callouts to non-overlapping radial studio margins and shifted transient toast pills to lower-center above the dock.
  - Added startup `renderer.compile(scene, camera)` across all sub-scenes, eliminated hot-loop object allocations, and compacted boilerplate (`31.4 KB` → `26.3 KB` gzip).
  - Visual inspection caught 4 remaining surgical micro-wins: (1) CH₄ top Hydrogen grazed the fading subtitle in Frame 1; (2) Graphite's wide layers overlapped its margin callouts slightly and triggered orange `SPRINGING BACK` strain state on its `120.0°` protractor; (3) H₂O's golden dipole `+` cross sat just inside the Oxygen sphere; (4) `298 K` baseline thermal jitter nudged resting equilibrium angles by `±0.5°`.
  - Scores: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → avg 4.8.
- **Polish 2** (`ok`, `58.6 fps`, `26.4 KB` gz; desktop + mobile + multi-mode checks all `ok`):
  - Adjusted `?demo` CH₄ framing (`tDist = 8.3`, `camTgt.y = 0.24` before pre-warm) so the top Hydrogen clears the title cleanly with generous dark studio margin.
  - Extended H₂O/NH₃ 3D dipole arrow so BOTH the `+` tail (`δ⁺` between Hydrogens) and arrowhead (`δ⁻` above Oxygen) are unmistakably visible.
  - Refined Graphite callout margins (`w * 0.14` / `w * 0.86`), brightened lavender dashed weak van der Waals interlayer struts, kept Graphite's C–C protractor crisp cyan (`120.0°`), and labelled the top-right gauge `VAN DER WAALS LAYER SHEAR · SLIDING SHEETS`.
  - Calmed resting `298 K` angular jitter while preserving strong thermal vibration ramping from `310 K → 1200 K`, locking Poster H₂O right to exact **`104.5°`** and mobile H₂O to **`104.5°`**.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `58.6 fps`, zero console errors/warnings, `26.4 KB` gzip (`26986` bytes; `83.4 KB` raw), desktop (`1280×720`), mobile (`390×844`), and multi-mode (`CO₂`, `Diamond`, `Phase Ice/Gas`) checks all `ok: true`.

## Interesting things discovered / created
- **Analytically calibrated pure-Coulombic VSEPR repulsion**: Solving the spherical equilibrium gradient of $V = \sum w_{ij} / d_{ij}^2$ yields exact lone-pair steric weights ($w_{\text{LP-BP}} = 1.258$ for NH₃, $w_{\text{LP-BP}} = 1.287, w_{\text{LP-LP}} = 1.681$ for H₂O) so real-time interactive atom dragging and `Space` perturbations converge naturally to exact textbook bond angles (`109.5°`, `107.0°`, `104.5°`, `120.0°`, `180.0°`, `90.0°`) without hardcoded angle snapping.
- **High-threshold studio PBR + volumetric orbital layering**: Setting `UnrealBloomPass` threshold to `1.20` with deep clearcoat CPK albedos (`O = #b91c34`, `C = #222c3c`, `H = #becde0`) prevents metallic/white specular blowout while keeping translucent pear Lone Pairs, twin iridescent Benzene $\pi$-rings, and glowing 3D arc protractors luminous and crisp.
- **Zero-allocation instanced Diamond/Graphite & 24-molecule Phase Lab**: Generating a closed 29-atom adamantane Diamond crystal, 72-atom sliding 3-sheet Graphite with dynamic dashed weak van der Waals lines, and 24-molecule H₂O Ice ↔ Liquid ↔ Gas with live O···H hydrogen-bond detection via pre-allocated instanced buffers and startup shader pre-compilation keeps interaction locked near `59 fps`.

## What to try next
- Interactive electronegativity / bond-polarity inspector (Paulings $\Delta\chi$ live slider showing partial $\delta^+ / \delta^-$ charge colour gradients across bonds).
- Lone-pair count sandbox builder (click `+Bond` / `+Lone Pair` up to steric number 6 to discover seesaw `SF₄`, T-shaped `ClF₃`, and square planar `XeF₄` geometries).
- Infrared vibrational modes viewer (toggle symmetric stretch, asymmetric stretch, and scissoring bend animations on H₂O and CO₂).


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `90,730` B raw / **`29.4 KB` gz** (`30,102` B) · **`58.8 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Fixed nonsensical `DIPOLE` string bug (mode-branched `NET DIPOLE` / `BONDING & PROPERTIES` / `H-BOND NETWORK`); replaced `SF₆` `sp³d²` with **`Expanded Octet (6 BP)`**; clarified **`0 LP (central)`**; added Pauling **`Δχ`** + individual 3D **`δ⁺→δ⁻` bond polarity arrows**; rebuilt Phase Mode on a genuine **Bernal-Fowler Ice Ih hexagonal lattice** with continuous geometric `O···O` distance + `O–H···O` angle H-bonds (no step-function cutoffs!); enabled 3D dipole & LP repulsion arcs by default in interactive mode.
- **UI/UX & Mobile**: Added always-visible `#subRow` with **`Diamond | Graphite`** and **`Ice 150 K | Liquid 298 K | Steam 500 K`** presets (`0–600 K` slider doubling liquid window); draggable **Lone Pairs**; **`Pause` (`P`)** & **Desktop Dock Collapse**; fixed `390px` text overflow (`maxWidth`), clamped 3D callouts inside `[10, cw-10]`, **restored mobile Thermal / VSEPR gauge**; CSS-pixel `sc` (`hudTex.dispose()`, `>= 10 CSS px`, `>= 40 CSS px` mobile buttons, `22px` thumbs); fixed mute inversion; 2-finger midpoint orbit + `d > 4` pinch; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
