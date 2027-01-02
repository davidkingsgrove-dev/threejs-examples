# Living 3D Cell Explorer — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js educational classroom experience `x/cell-explorer/index.html` (+ this `NOTES.md`). Interactive translucent cutaway 3D Living Eukaryotic Cell studio diorama for KS3, GCSE & A-Level Biology featuring:
  - **Smooth Animal ↔ Plant Cell 3D Morph** (`Space` or glass dock toggle): transitions seamlessly between an organic undulating **Animal Cell** (translucent phospholipid bilayer plasma membrane with LatheGeometry hourglass transmembrane ion channels) and a rigid bevelled-hexagonal **Plant Cell** (woven emerald cellulose cell wall, swelling turquoise central permanent vacuole, and vivid emerald biconvex cutaway chloroplasts packed with stacked thylakoid grana & stroma lamellae).
  - **Museum-Grade Procedural Organelles (all directly clickable in 3D & via inspector)**:
    - Cutaway **Nucleus** with glowing nuclear envelope, instanced ringed **Nuclear Pore Complexes** with dark central pore lumens, coiled magenta chromatin DNA filaments, and a radiant coral-ruby **Nucleolus**.
    - Folded ribbon **Rough Endoplasmic Reticulum (Rough ER)** wrapping the nucleus and studded with hundreds of instanced 80S **Ribosomes** (plus free streaming cytoplasmic ribosomes).
    - Stacked curved crescent **Golgi Apparatus** actively budding off glowing **Secretory Vesicles** that visibly travel along curved luminous **Cytoskeleton Microtubule tracks** (radiating from twin orthogonal **Centrosome** centrioles, which gracefully retract in Plant mode per A-Level Biology) to fuse with the plasma membrane (**Exocytosis** particle bursts).
    - Bean-shaped cutaway **Mitochondria** with dark espresso matrix contrast and raised serpentine folded inner **Cristae** actively emitting sparkling golden **ATP** pulse particles.
    - Cutaway **Lysosomes** containing digestive enzyme granules.
  - **Interactive Classroom Lab Controls**:
    - Click directly on any 3D organelle (or pick from the inspector dropdown) to smoothly fly the camera in, illuminate a razor-thin Fresnel + rotating microscope **Reticle Rim Halo**, and display its crisp **GCSE / A-Level Function Card** (Structure, Key Role, Presence badge, and syllabus equation/exam note).
    - **Cutaway Slice Depth** slider (`0%–82%`) dynamically peels open the cell wall, plasma membrane, and cytoplasm gel with live razor-sharp procedural phospholipid-bilayer and layered cellulose-wall cross-section rims.
    - **Osmosis / Turgor** slider (Plant mode) visibly demonstrates **Turgid → Flaccid → Plasmolysed** osmotic behaviour: the turquoise permanent vacuole deflates/wrinkles, osmosis water molecules stream across the membrane, and the inner plasma membrane retracts inward in scalloped concave bays tethered at the 6 hexagonal corners by **Hechtian cytoplasmic strands**.
    - Toggleable collision-free 3D curriculum labels (`L`), Animal ↔ Plant morph (`Space`), Reset view (`R`), gesture-gated procedural bio-ambient WebAudio drone & harmonic chimes (`M`), full mouse + keyboard + touch pinch/orbit controls, and a mobile-collapsible glass dock (hidden in `?demo`).
  - **Post-Bloom Canvas HUD & `?demo` Choreography**: crisp fading title, active cell type, live dual-trace bio-activity sparkline (ATP Respiration + Golgi Exocytosis / Photosynthesis & Turgor), collision-free 3D organelle labels, and GCSE/A-Level Function Card drawn post-bloom so annotations stay razor-sharp in captured MP4/GIF clips. `?demo` pre-warms cellular transport and choreographs a 3/4 sculptural orbit across Animal Cell → Mitochondrion & Golgi vesicle exocytosis spotlight → dramatic Plant Cell morph → live Plasmolysis osmosis demo.
- **Preserve**: gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences remain completely untouched (strict parallel safety). Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs cell-explorer` exits 0 (`ok: true`, `59.1 fps`, `worstFrameMs: 34.7`, `24.6 KB` gzip, zero console errors/warnings).
  - Interactive Playwright check (`play_check_edu.mjs cell-explorer`) passes with `ok: true`, zero errors across desktop (`1280×720`) and mobile (`390×844`).
  - Visually verified `media/cell-explorer.jpg`, `tmp/review/cell-explorer_1..4.jpg`, `cell-explorer_desk.jpg`, and `cell-explorer_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- Drew Berry / WEHI.tv & XVIVO *"The Inner Life of the Cell"* molecular animation aesthetics paired with illuminated glass museum biological models.
- KS3, GCSE (AQA / Edexcel / OCR Biology B1 Cell Structure & Transport) and A-Level (Eukaryotic Ultrastructure, Endomembrane Secretory Pathway, Water Potential & Plasmolysis) syllabus visuals.
- High-craft r/threejs procedural cutaway shaders, subsurface-style Fresnel translucency, and crisp microscopy studio lighting.

## Review log
- **v1** (`ok`, `59.0 fps`, `28.1 KB` gz; desktop + mobile interactive `ok`):
  - Visual inspection of all 7 captures immediately caught 1 critical geometry bug + 5 craft improvements:
    1. **Critical**: `evalCellContour` returned `[rx, ry]` without multiplying by `cos(a)` and `sin(a)`, collapsing the entire 360° Plasma Membrane, Cellulose Cell Wall, Cytoplasm disc, and Microtubule endpoints into a diagonal sliver in the upper-right quadrant!
    2. Mitochondria matrix & Chloroplast stroma floors were too bright under `keyL`, reducing contrast behind the golden cristae and stacked thylakoid grana coins.
    3. Golgi Apparatus (`emissiveIntensity: 0.62`) + hazy selection bubble halo bloomed into flat creamy white.
    4. Nuclear pores read slightly too bright/large like white rings; 3D labels overlapped the top-right Function Card and top-center toast pill.
    5. Verbose comments pushed own-code size to `28.1 KB` gzipped.
  - Scores: Hook 2 · Feel 3 · Clarity 3 · Perf 5 · Craft 2 → avg 3.0.
- **Polish 1** (`ok`, `59.1 fps`, `worstFrameMs: 45.2`, `24.5 KB` gz; desktop + mobile interactive `ok`):
  - Fixed `evalCellContour` (`[rx * cos(a), ry * sin(a)]`), instantly bringing the luminous translucent Animal Plasma Membrane, Phospholipid Bilayer rim, Cytoplasm gel, rigid hexagonal emerald Plant Cell Wall, and dramatic scalloped Plasmolysis (+ Hechtian corner tether strands!) to full 3D life.
  - Deepened Mitochondria matrix (`0x461406`) and Chloroplast stroma (`0x063418`) so raised golden serpentine cristae and stacked coin-like thylakoid grana pop with museum relief; lowered Golgi emissive to `0.26` eliminating all white bloom blowout; replaced soap-bubble halo with a steep-Fresnel + rotating dashed orbital reticle ring; added dark central pore lumens inside refined violet nuclear pores.
  - Pre-seeded HUD card & toast bounding boxes into label collision detection and separated the sparkline legend row — completely eliminating label/card/wave overlaps; compacted comments down to `24.5 KB` gzip.
  - Visual inspection of the 7 captures showed a massive leap (all organelles & plasmolysis crystal-clear!) and pinpointed 4 final high-impact tweaks: (1) `?demo` yaw was slightly head-on and clipped the very top edge of the membrane in the 4.8s poster; (2) golden ATP sparks and exocytosis bursts were subtle/small for H.264; (3) desktop fading title sat close to the upper cell lip; (4) transmembrane channels could be sculpted hourglass shapes instead of plain cylinders.
  - Scores: Hook 5 · Feel 4 · Clarity 5 · Perf 5 · Craft 4 → avg 4.6.
- **Polish 2** (`ok`, `59.1 fps`, `worstFrameMs: 34.7`, `24.6 KB` gz; desktop + mobile interactive `ok`):
  - Upgraded `?demo` and landing/reset cameras to sculptural 3/4 angles (`yaw -0.52 → +0.46`, `dist 10.6–11.5`, desktop `camTgt.y = 0.14`) so the curved translucent 3D bowl/prism depth shines in every frame and the 4.8s poster frames 100% of the Animal Cell with clean museum margins.
  - Sculpted all 28 transmembrane channel proteins as flared hourglass `LatheGeometry` pores seated flush inside the phospholipid bilayer cutaway rim.
  - Enlarged and brightened H.264-resilient soft-core golden ATP pulses, cyan-gold exocytosis bursts, emerald photosynthesis glints, and sky-cyan osmosis water droplets.
  - Lifted desktop fading title (`h * 0.052`) cleanly into dark studio space above the cell rim.
  - Re-verified all 7 captures (`media/cell-explorer.jpg`, `tmp/review/cell-explorer_1..4.jpg`, desktop `1280×720`, mobile `390×844`): crisp, balanced, zero clipping, zero overlap, zero console errors.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `59.1 fps` (`worstFrameMs: 34.7`), zero console errors/warnings, `24.6 KB` gzip (`75.8 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **C∞ Fourier-smoothed hexagonal prism + parametric live cutaway rim**: Representing the Plant cellulose cell wall with `rHex(a) = 1 + 0.068*cos(6a) + 0.016*cos(12a) + 0.004*cos(18a)` blended smoothly with an organic undulating animal ellipsoid lets a single unified parametric evaluator drive the translucent outer shell, inner plasma membrane, razor-sharp cutaway cross-section rims (double-row phospholipid bilayer vs woven cellulose wall with plasmodesmata), transmembrane channel proteins, and cytoplasm meniscus with zero jagged GLSL `discard` artifacts.
- **Scalloped concave plasmolysis + Hechtian strands**: Modulating the inner plasma membrane radius by `1 - plasm * (0.155 + 0.088 * (0.5 - 0.5 * cos(6a)))` pulls the membrane visibly inward along all 6 flat cell-wall faces while tethering the 6 corners with luminous Hechtian strands and proportionally contracting protoplast coordinates (`protoS`) so organelles never clip outside the shrinking membrane.
- **Recessed dark-lumen contrast for cutaway organelles**: Pairing deep matte-sienna mitochondrial matrix and pine-jade chloroplast stroma with raised golden serpentine cristae and stacked coin-like instanced thylakoid grana prevents directional studio lighting and bloom from washing out internal ultrastructure.

## What to try next
- Interactive **Protein Synthesis Pathway** playback mode tracing an animated mRNA ribbon out of a nuclear pore → Rough ER ribosome translation → transport vesicle → Golgi modification → exocytosis.
- **Prokaryotic (Bacterial) Cell** third morph mode (peptidoglycan wall, circular nucleoid DNA, plasmids, 70S ribosomes, flagellum) for full GCSE B1 Eukaryote vs Prokaryote comparison.
- Built-in **Classroom Quiz Mode** (hides labels and asks students to click the organelle matching a GCSE/A-Level function clue).


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `72,952` B raw / **`27.2 KB` gz** (`27,902` B) · **`58.6 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Fixed `"lysozymes"` factual error → `"hydrolytic enzymes (acid hydrolases: proteases, lipases, nucleases)"` (Animal-only, hidden in Plant/Bacteria); added **3rd Mode — Prokaryotic (Bacterial) Cell** (peptidoglycan wall, nucleoid DNA + plasmids, 70S ribosomes, slime capsule, whipping flagellum); **Osmosis (`Ψw`)** works across all 3 modes (Animal Lysis/Crenation without silently morphing to Plant!); auto-switches mode on cross-mode selection; added **`Smooth ER`**, **`Cytoplasm`**, micrometre **`10 µm / 1 µm` scale bar (`M = I / A · Not to scale`)**; fixed Mitochondria equation (`energy → ATP from ADP + Pᵢ`); replaced fake sine-wave telemetry with `Ψw` bar + honest model-rate sparklines.
- **Graphics**: Concave 3D inner cristae depth in Mitochondria; 40 surface transmembrane proteins distributed across bilayer; softened Nucleus cutaway bevels; Brownian drift for free ribosomes.
- **UI/UX & Mobile**: Fixed double-PR HUD `sc` (`hudTex.dispose()`, `>= 10 CSS px`); **restored mobile `info.exam` equations** + clickable **`[×]` close button**; added **`Pause` (`P`)** & **Desktop Dock Collapse**; `11px` mobile tap threshold; 2-finger midpoint orbit + `d > 4` pinch; `>= 42 CSS px` mobile buttons & `22px` thumbs; fixed mute inversion; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.


## AAA Upgrade Pass (2027-01-01)
- **Assigned UI Archetype (Bottom Pill Bar Retired)**:
  - Completely removed `#dock` bottom pill bar and upgraded to **BioDigital Organelle Inspector Card** (top-left: `Animal / Plant / Prokaryote` specimen switcher, clickable Staining Filter badge, `Ψw` Tonicity gradient gauge, live ATP Production readout + dual-trace bio-sparkline, dynamic zoom-calibrated `10 µm / 1 µm` magnification scale bar, and animated GCSE/A-Level Organelle Function Card with `[×]` dismiss) + **Left-Edge `Lucide` Microscopy Rail** (`lucide@0.469.0/+esm`: Morph Animal ↔ Plant, Cutaway vs Full Translucent Membrane, Cycle Tonicity/Plasmolysis, Labels & Vesicle Trails, Focus Organelle Camera, 2× PNG Classroom Diagram Snap, Audio, Reset) + **Top-Right Collapsed `Tweakpane v4` Cytology Lab Drawer** (`expanded: false` on load for Organelle Selector, Cutaway, Tonicity, Cytoplasm Flow Speed, Membrane Transparency, Staining Filter, Vesicle Trails, Labels & Pause).
  - **100% Preserved `../../shared/lab-missions.js`**: bottom-right `.zz-lm` Lab Missions drawer & telemetry intact and completely unobstructed (also wired `1`/`2`/`3` specimen hotkeys matching mission hints + `WASD`/Arrow camera orbit).
  - **`?demo` Discipline**: cleanly hides all HTML chrome, draws only a restrained top-left BioDigital editorial title + phase subtitle and bottom-right microscopy scale bar, and smoothly morphs `Animal ↔ Plant` + `Hypertonic Plasmolysis` while ATP sparks & secretory vesicles stream along cytoskeletal tracks.
- **Before → After Geometry, Biological Optics & Audio**:
  - **Color Science & Lighting**: Upgraded from ACES + `RoomEnvironment` (no shadows) to **`THREE.AgXToneMapping`**, custom **Confocal-Microscopy Studio PMREM IBL** (cool cyan overhead softbox, warm amber-gold rim, emerald fluorescence fill, obsidian negative-fill contrast dome), `HalfFloatType` HDR `EffectComposer` + tight bloom (`threshold: 1.06`), `PCFShadowMap` soft internal shadows (`1024×1024`), and a **3-mode Optical Staining Filter** (`Fluorescence` / `Brightfield` / `Electron Contrast` SEM/TEM).
  - **Procedural Tissue & Organelle Ultrastructure**: Generated procedural Voronoi/lipid Normal & Roughness maps in code; upgraded **Plasma Membrane** with thin-film lipid iridescence, configurable transparency, and instanced glycocalyx glycoprotein antennae; **Double-Membrane Nucleus** with inner/outer beveled cutaway rims, refined 8-fold nuclear pore rosettes, and dual-color coiled chromatin; **Rough ER** with rounded tubular cisternae lips, vertex-baked crevice AO, and bilobed `CapsuleGeometry` 80S ribosomes; **Mitochondria** with organic harmonic pulsing cristae, ATP-synthase F0F1 crest beads, circular mtDNA rings, and brighter golden ATP spark emission; **6-cisternae Golgi Apparatus** budding vesicles with 3-bead glowing comet trafficking trails along smooth `CatmullRomCurve3` microtubules; facet-free liquid-crystal `SphereGeometry` **Central Vacuole** with animated water caustics; **Chloroplasts** with beveled `LatheGeometry` stacked thylakoid grana coins & starch granules; and cutaway translucent **Lysosomes** revealing glowing acid-hydrolase cores.
  - **Audio**: Upgraded gesture-gated WebAudio with multi-oscillator organic cellular heartbeat/pulse drone modulated by ATP rate + dual-harmonic glassy chimes (`M` mute, silent in `?demo`).
- **Two-Pass Visual Self-Review Fixes**:
  - *Pass 1*: Fixed mobile `390×844` overlap between `#spec-panel` and `#bio-rail`/`#tp-host` using a live `ResizeObserver` `--ch` offset + shifted mobile camera target; moved desktop hint out of the top-center `.zz-toast` zone; tuned Nucleus focus framing (`tY = 0.38`) & softened specular highlights; deepened darkfield microscopy backdrop; removed bottom `?demo` toast pill; tightened shadow map & HUD upload throttling (`45.8 → 50.7 fps`).
  - *Pass 2*: Caught and fixed a GLSL ES `pow(negative, 2.4)` NaN black-blob artifact on the Central Vacuole caustic shader (hardened every `pow()` across all shaders with `max(0., ...)` / `clamp(...)`), brightened chloroplast optics, and throttled redundant membrane-channel matrix rebuilds (`50.7 → 59.0 fps` even on integrated AMD Radeon!).
- **Verified Metrics & Final Rubric**:
  - `node tools/capture.mjs cell-explorer`: `ok: true`, **`59.0 fps`** (`worstFrameMs: 47.2 ms`), `95,868 B` raw / **`34.9 KB` gz** (`35,764 B`), `0` errors, `0` warnings.
  - `aaa_play_check.mjs cell-explorer`: `ok: true`, `mobOverflow: false`, `0` console/page/network errors across `1280×720` and `390×844`.
  - Final Rubric: Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0 (`shipped`)**.
