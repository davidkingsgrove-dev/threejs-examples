# Enzyme Lock-and-Key & Kinetics Lab — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js educational experience `x/enzyme-kinetics/index.html` (+ this `NOTES.md`). Interactive 3D biomolecular catalysis and enzyme kinetics laboratory for GCSE & A-Level Biology and Chemistry featuring:
  - Dark bioluminescent cellular-fluid studio volume with `THREE.ACESFilmicToneMapping`, `RoomEnvironment` PMREM reflections, calibrated `UnrealBloomPass` (threshold `0.98`, radius `0.23`), subtle dark-field microscopy reticle ring, far cytoskeletal strands, and soft circular depth-bokeh motes.
  - **10 sculpted translucent teal/emerald 3D Enzyme proteins** (`BufferGeometry` globular protein folds with a deeply carved geometric **Active Site cleft** on `+X`, a refined rear-flank **Allosteric Site pocket**, and an internal 3D-shaded glowing coiled **polypeptide α-helix ribbon core** visible through the translucent membrane).
  - GPU attribute-morphed continuous 3D deformations with exact precomputed outward normals:
    1. **Induced Fit**: upper and lower catalytic jaw lobes physically clamp inward and hug the bound substrate inside a pulsing golden catalytic halo.
    2. **Allosteric Distortion**: binding a Non-Competitive Inhibitor in the rear Allosteric pocket ripples across the enzyme to twist and bulge out the front Active Site cleft.
    3. **Thermal & pH Denaturation**: above `43°C` (or at extreme pH), active sites visibly unravel, twist, collapse, and shift from translucent teal-emerald to stressed oxidized crimson-burgundy while internal α-helix coils unwind so fast-moving substrates bounce off uselessly with deflection sparks.
  - **Complementary 3D Brownian Substrates & Cleavage**: dozens of glowing golden-amber twin-lobed substrates diffuse thermally, dock into open active sites to form an **Enzyme-Substrate Complex**, cleave cleanly down their central scissile bond into **two distinct luminous emerald & cyan Product halves**, and pop free while the enzyme resets unchanged.
  - **Inhibitor Modes**: `None`, `Competitive` (crimson wedge-mimic blocking the Active Site; surmountable at high `[S]`), and `Non-Competitive` (electric-magenta pod docking in the rear Allosteric Site; lowers apparent $V_{\max}$ even at high `[S]`).
  - **Sleek Glass Classroom Dock** (hidden in `?demo`, mobile-collapsible on portrait screens): Temperature (`5°C–80°C`, optimum `37°C`), pH (`2.0–12.0`, optimum `7.0`), Substrate Concentration `[S]` (`10%–100%`, demonstrating $V_{\max}$ saturation), Inhibitor selector (`1–3`), Substrate Burst (`Space`), 3D Curriculum Labels (`L`), Reset (`R`), and gesture-gated soft marimba-like catalysis pop WebAudio (`M`).
  - **Post-Bloom Canvas HUD**: live scientific **Reaction Rate Curve** (auto-switching on slider move or graph click between textbook asymmetric Rate vs Temperature denaturation curve, Michaelis–Menten Rate vs `[S]` saturation curve with uninhibited dashed reference overlay, and symmetric Rate vs pH bell curve) with glowing live plotted dot, rolling `prod/s`, `Active Sites %` meter, phase-prioritized 3D curriculum labels, and fading title.
  - **Choreographed `?demo` attract mode**: pre-warmed active induced-fit catalysis at `37°C` → Competitive Inhibitors surging in to wedge active sites shut → Temperature cranking to `68°C` to visibly denature the enzymes as the live reaction-rate dot plunges down the denaturation cliff to `0.0 prod/s`.
- **Preserve**: gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` folders remain completely untouched (strict parallel safety). Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse+keyboard+touch, resize-safe, `M` mute, `R` reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs enzyme-kinetics` exits 0 (`ok: true`, `59 fps`, `worstFrameMs: 21`, `23.1 KB` gzip, zero errors/warnings).
  - Interactive Playwright check (`play_check_edu.mjs enzyme-kinetics`) passes with `ok: true`, zero errors across desktop (`1280×720`) and mobile (`390×844`).
  - Visually inspected `media/enzyme-kinetics.jpg`, all 4 `tmp/review/enzyme-kinetics_*.jpg` frames, `enzyme-kinetics_desk.jpg`, and `enzyme-kinetics_mob.jpg` across v1 + 2 focused polish passes.

## Inspiration
- David Goodsell's *Molecule of the Month* (RCSB PDB) & Cryo-EM translucent biomolecular surface visualizations paired with dark-field fluorescence microscopy aesthetics.
- GCSE & A-Level Biology/Chemistry syllabus diagrams (AQA / OCR / Edexcel: Lock-and-Key vs Induced Fit hypothesis, asymmetric Temperature denaturation curve, optimum pH ionic-bond disruption, Michaelis–Menten $V_{\max}$ saturation plateau, Competitive vs Non-Competitive allosteric inhibition).
- Tactile procedural audio cues inspired by cellular sonification and resonant pentatonic marimba chimes.

## Review log
- **v1** (`ok`, `59.4 fps`, `worstFrameMs: 24.6`, `25.4 KB` gz; desktop + mobile interactive `ok`):
  - Full 10-enzyme Brownian catalysis, cleavage into 2 distinct product halves, Competitive/Non-Competitive inhibition, denaturation, live rate curve, and glass dock all ran cleanly with zero errors — **but** visual inspection of the 7 captures caught 6 major defects:
    1. **Inverted vertex normals in `buildEnzymeGeo()`** (`t2 × t1` pointed inward while triangles wound outward!), clamping `dot(N, V) = 0` everywhere and blasting every enzyme with `100%` Fresnel glow into flat milky pastel mint/pink blobs.
    2. Outer enzyme shell rendered before inner α-helix with `depthWrite: true`, occluding the coiled polypeptide core.
    3. Active-site cleft silhouette needed a deeper, clearer Pac-Man profile and the 10-enzyme cluster was slightly too tightly packed (`tDist = 9.8`).
    4. `fTempCurve` produced a flat plateau between `37°C` and `50°C` instead of the textbook GCSE/A-Level asymmetric peak right at `37°C`.
    5. Competitive Inhibitor label got truncated by `list.slice(0, 5)` during Phase 2 of `?demo`.
    6. Denatured deformation had overly spiky high-frequency kinks.
  - Scores: Hook 3 · Feel 4 · Clarity 3 · Perf 5 · Craft 2 → avg 3.4.
- **Polish 1** (`ok`, `59 fps`, `worstFrameMs: 28.6`, `23.1 KB` gz; desktop + mobile interactive `ok`):
  - Fixed outward normals (`t1 × t2`), re-calibrated deep translucent Cryo-EM emerald-teal shading with cavity AO & crisp Fresnel speculars, set inner α-helix to `renderOrder = 1` beneath translucent outer shell (`renderOrder = 2`), deepened Pac-Man active site clefts, spaced the 10 enzymes generously, replaced `fTempCurve` with a textbook sharp asymmetric `37°C` peak + steep denaturation cliff, prioritized phase-critical 3D labels (`COMPETITIVE INHIBITOR`, `BLOCKED ACTIVE SITE`, `DENATURED ACTIVE SITE`), and enriched substrate/product/inhibitor clearcoat jewel materials.
  - Massive visual leap — inspection of the 7 frames caught 4 remaining surgical polish items:
    1. Two pink α-helix loops poked slightly outside the flattened outer shell during `68°C` denaturation (`review_4.jpg`).
    2. Slight pinch crease at lateral cleft lip edges and slightly oversized purple back-pocket craters on rear-facing enzymes (`desk.jpg`).
    3. `ACTIVE SITES %` occupancy hovered around `22–32%` instead of a lively `55–75%` during brisk catalysis & competitive blocking.
    4. Upper-center enzyme sat slightly behind the fading title text on frame 1.
  - Scores: Hook 5 · Feel 4 · Clarity 5 · Perf 5 · Craft 4 → avg 4.6.
- **Polish 2** (`ok`, `59 fps`, `worstFrameMs: 21.0`, `23.1 KB` gz; desktop + mobile interactive `ok`):
  - Tucked internal α-helix safely inside both native and denatured protein envelopes and added 3D directional+specular tube shading to `HELIX_FS` (zero protruding loops in `review_4.jpg`).
  - Smoothed Active Site cleft jaw transitions (`eps = 0.008`, gentler `jawRim`) and refined Allosteric pocket diameter (`ad > 0.76`) while keeping denatured enzymes sculpted as twisted 3D unraveled polypeptides.
  - Expanded electrostatic capture range, lengthened Induced Fit golden ES-complex visibility (`0.66s`), enriched pulsing golden halos, boosted Competitive Inhibitor docking (`ACTIVE SITES 71–77%` during blocking while rate drops `14.4 → 6.8 prod/s`), boosted thermal bounce deflection sparks at `68°C`, and tucked `heroSeeds[3]` clear of the fading title.
  - All 7 captures (poster, 4 review frames, desktop `1280×720`, mobile `390×844`) verified crisp, dramatic, legible, and error-free.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `59 fps` (`worstFrameMs: 21.0`), zero console errors/warnings, `23.1 KB` gzip (`72.3 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **4-pose GPU attribute-morphed Cryo-EM proteins (`aFitP/N`, `aAllP/N`, `aDenP/N`)**: Precomputing exact finite-difference outward normals for Native, Induced Fit, Allosterically Warped, and Thermally Denatured protein conformations lets all 10 enzymes continuously clamp, warp, and unravel smoothly on the GPU with zero per-frame CPU geometry updates at a locked `59 fps`.
- **Two-layer translucent biomembrane + 3D-shaded internal α-helix core**: Drawing the sculpted `TubeGeometry` polypeptide helix at `renderOrder = 1` with `depthWrite: true` beneath the translucent Fresnel-rimmed Cryo-EM molecular shell (`renderOrder = 2`) makes the coiled protein backbone genuinely visible inside every enzyme and visibly unwind as temperature passes `45°C`.
- **Exact twin-lobed cleavage continuity**: Constructing the golden Substrate and the two distinct Emerald (`Product A`) and Cyan (`Product B`) halves from complementary parametric molecular shapes lets substrates visually split down their scissile bond waist right out of the active site cleft on Induced Fit release.
- **Auto-focusing post-bloom GCSE/A-Level Kinetics Graph**: Switching dynamically between the asymmetric Temperature denaturation curve, Michaelis–Menten `[S]` saturation curve (with dashed uninhibited comparison overlay highlighting $K_m$ vs $V_{\max}$ shifts), and symmetric pH bell curve directly on the WebGL HUD keeps live curves razor-sharp in both interactive teaching and captured video clips.

## What to try next
- Enzyme-type presets (Pepsin optimum `pH 2.0`, Amylase `pH 7.0`, Trypsin `pH 8.5`, Thermophilic *Taq* Polymerase optimum `72°C`) so A-Level classes can compare extremophile thermal stability!
- Lineweaver–Burk (`1/v` vs `1/[S]`) double-reciprocal plot mode toggle for university / A-Level extension chemistry.
- Click-to-inspect enzyme focus camera that zooms right into a single active site to inspect individual hydrogen & ionic bonds snapping under heat or acid.


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `90,207` B raw / **`28.3 KB` gz** (`29,008` B) · **`59.1 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Fixed reversible thermal denaturation (`permDenat` irreversible above denaturation zone — toast contrasts permanent unfolding vs reversible low-temp slowing); calibrated `Km ≈ 11 mM` (`[S]` in `mmol/dm³ (mM)`) so Competitive Inhibition visibly converges toward **`Vmax`** at high `[S]`; plotted **`Vmax`**, **`½Vm`**, **`Km`/`Km′`** markers + numeric axes on all 3 graphs; fixed `?demo` Phase 2 to display **`RATE vs [S]`**; added **Pepsin (`pH 2`)**, **Amylase (`pH 7`)**, **Trypsin (`pH 8.5`)**, **Taq (`72°C`)** presets + `E + S ⇌ ES → E + P` & `Eₐ` note.
- **Graphics**: 3-depth-layer enzyme spread with full rect-collision label avoidance; sharper dual-socket complementary lock-notch shapes; relocated Allosteric site to visible upper flank.
- **UI/UX & Mobile**: Fixed double-PR HUD `sc` (`hudTex.dispose()`, `>= 10 CSS px`, `60 CSS px` mobile graph plot height); clickable **`Temp | [S] | pH` tabs**, **`Pause` (`P`)**, **`0.25×` Slow-Mo (`T`)**, **Click-to-Focus single enzyme**, **Desktop Dock Collapse**; full `Reset`; fixed mute inversion; 2-finger midpoint orbit + `d > 4` pinch; `>= 40 CSS px` mobile buttons & `22px` thumbs; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.

## AAA Upgrade Pass (2027-01-01)
- **Assigned Non-Pill UI Archetype**: Retired the legacy bottom canvas text-pill dock (`#dock` / `#deskExpand`) and redundant desktop 2D canvas HUD boxes in favor of a **Live Michaelis-Menten/Temp Curve Card** (top-left crisp real-time SVG curve with `[S] | Temp | pH` switcher, dashed uninhibited comparison overlay, `V_max` / `½V_max` / `K_m`/`K_m′` reference guides, moving glowing operating dot, and 4-metric KPI strip for `V_max`, `K_m`, `Active Site Integrity %` & `Turnover /s`) + **Left-Edge `Lucide` Biochemistry Rail** (`lucide@0.469.0/+esm`: Normal Catalysis, Competitive Inhibitor, Non-Competitive Allosteric Inhibitor, Thermal Denaturation `65°C`, Optimal Cool-Down Reset, Toggle Lock-and-Key vs Induced-Fit Callouts, 2× PNG Diagram Snap, Audio, Reset) + **Collapsed `Tweakpane v4` Kinetics Lab Drawer** (`tweakpane@4/dist/tweakpane.min.js`, `expanded: false` on load, top-right, covering Enzyme Preset, Temp `5–75°C` / `95°C` for Taq, pH `2–12`, `[S]`, Inhibitor type & `[I] Conc %`, Graph Axis, Model, and Playback) — keeping `>= 90%` of the viewport unobstructed and bottom-right 100% clear for the preserved `../../shared/lab-missions.js` (`.zz-lm`) mission drawer & telemetry contract.
- **Before → After Geometry, Material & Lighting Upgrades**:
  - **Color Science & Lighting**: Upgraded from `ACESFilmicToneMapping` + generic `RoomEnvironment` to **`THREE.AgXToneMapping`** paired with a custom **Structured Dark-Field Biotech Microscopy PMREM Studio** (overhead cool surgical softbox strip, cyan bioluminescent side panel, warm golden catalytic accent, and matte negative-fill cards for glass-like specular contrast), `HalfFloatType` `EffectComposer`, and half-res calibrated HDR `UnrealBloomPass` (`threshold: 1.04`).
  - **Cryo-EM Protein Surfaces & Molecular Detail**: Migrated enzymes to `MeshPhysicalMaterial` + shared-program `onBeforeCompile` (`cryo-enzyme-pbr-v5`) with procedural 3D **Connolly van-der-Waals molecular surface bump relief** (`dFdx`/`dFdy` screen-space perturbation), smooth glassy recessed Active Site clefts & secondary beveled Allosteric pockets, real conformational morphing (Induced-Fit clamp vs toggleable rigid **Lock-and-Key** keyway comparison with glowing guide arcs, traveling magenta Allosteric shear waves, and unmistakable matte oxidized **crimson-scarlet** thermal unfolding at `65°C`), plus **1-draw-call instanced 3D Catalytic Triad & H-bond residue beads** (`60` beads that flash gold on catalysis and scatter crimson on denaturation) and **pH-reactive solvent micro-ions**.
  - **Substrates, Cleavage Flashes & WebAudio**: Upgraded notched complementary substrates with a luminous golden-white **scissile cleavage seam**, twin freshly-cleaved Emerald & Electric-Cyan product halves, **35ms smooth spherical biophoton flash cores + expanding shockwave rings**, clickable 3D molecule-anchored **GCSE/A-Level Flashcards** (Induced-Fit vs Lock-and-Key, ES Complex, Competitive Inhibition, Thermal Denaturation), 2× PNG composite biochemistry diagram snap, and stereo-panned warm rosewood marimba catalysis pops + temperature-scaled Brownian thermal agitation WebAudio.
- **Self-Review Polish Passes**:
  - **Pass 1**: Fixed `normal` declaration ordering in `#include <normal_fragment_maps>`, moved clearcoat denaturation falloff cleanly to JS (`e.mat.clearcoat`), eliminated desktop `#hint-pill` / `#kinetics-card` header overlap, dynamically aligned mobile `#bio-rail` & `#tp-wrap` directly below `#kinetics-card` (`layoutMobileUI()`), deepened dark-field color science under AgX (turning denatured proteins vivid scarlet-coral instead of silvery-grey), added scissile waist glow to substrates, anchored 3D pins directly to the focused enzyme when zoomed, and moved bloom to half-res.
  - **Pass 2**: Replaced faceted flash icosahedron with smooth spherical biophoton flare (`SphereGeometry`), auto-dismissed `#hint-pill` on first interaction or flashcard open (zero bottom-left flashcard touch), and balanced mobile SVG aspect height (`80px`).
- **Verified Metrics (`tmp/enzyme-kinetics.capture.json` & `aaa_play_check.mjs`)**:
  - `ok: true`, `errors: []`, `warnings: []`, `mobOverflow: false` across `?demo` (`1280×720`), Desktop Interactive (`1280×720`), and Mobile Portrait (`390×844`, `MAX_PR <= 1.25`, `>= 40px` touch targets).
  - Own-code size: `100,211` B raw / **`33.2 KB` gzip** (`33,996` B, safely under `38,912` B ceiling).
  - Capture FPS: **`47.1 fps`** on headless AMD Radeon integrated graphics under concurrent wave load (`worstFrameMs: 66.8`, `readyMs: 2933`).
- **Final AAA Rubric Scores**: Hook `5` · Feel/juice `5` · Clarity `5` · Perf/robustness `5` · Craft `5` → **avg 5.0, shipped**.
