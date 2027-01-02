# Self-Healing Coral (`coral-nca`)

## Change / Preserve / Proof Brief
- **Change**: Create `x/coral-nca/index.html` and `x/coral-nca/NOTES.md` implementing **Self-Healing Coral**, a single-file, low-VRAM (<260 KB FBO) live 3D GPU Neural Cellular Automata / Lenia regenerating organism in Three.js (`three@0.188.0`).
  - Packs a `32×32×32` continuous 3D morphogenetic state into a single `256×128` (`8×4` Z-slice atlas) RGBA ping-pong FBO (`R`: living tissue density, `G`: diffusing morphogen hormone, `B`: active mitosis/healing-front energy, `A`: structural maturity age).
  - Genuine local 3D 18-neighbor CA/Lenia update shader paired with 4 sculpted 3D morphogen species (`1 CORAL`, `2 MEDUSA`, `3 GYROID`, `4 SYMBIOTE`): severed empty space never fades back uniformly — glowing golden-cyan stem cells physically crawl, bud, and branch outward from the surviving wound edge.
  - Fullscreen GLSL3 (`textureLod`) trilinear-interpolated iso-surface + volumetric halo raymarcher with 5-step binary refinement, procedural coral polyp micro-relief, translucent subsurface scattering, dark-field microscopy bokeh, machined anodized obsidian optical stage (live raymarched drop shadow + wet stage reflection + brass/cyan reticle rings), and visible angled 3D crimson surgical laser beam.
  - Synchronized zero-stall `16³` JS mirror driving real-time `CELL INTEGRITY %` telemetry and user-gesture-gated WebAudio harmonic mitosis synthesis (`M` mute, `R` reset, `N` 1-cell regrowth, `Space` morphogen pulse, `S` seed, `X` slice, `O` orbit, `?seed=`, `?demo`).
  - Post-bloom `CanvasTexture` HUD composited directly onto the WebGL canvas, layout-safe at both `1280×720` desktop and `390×844` mobile with full touch & pinch-zoom controls.
- **Preserve**: Do not touch `x/lenia-nca/*` (concurrent sibling WIP), `experiences.json`, `index.html`, `docs/*`, `tools/*`, or any other `x/*`; uphold all `AGENTS.md` Experience Contract musts (`three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, zero console/WebGL/HLSL warnings, < 20 KB gzip).
- **Proof**: Verify clean JS syntax, zero-collision file layout, and gzip size (< 20 KB) locally; hand off to coordinator for `node tools/capture.mjs coral-nca`, live Playwright desktop/mobile playtests, and visual review.

## Inspiration
- Mordvintsev et al., *Growing Neural Cellular Automata* (Distill, 2020) — local cellular self-healing morphogenesis.
- Bert Wang-Chak Chan, *Lenia* continuous 3D artificial life (*Orbium* & multi-lobe organisms).
- Dark-field fluorescence marine microscopy, bioluminescent staghorn reefs, and *Euplectella* glass-sponge gyroid lattices.

## Architecture & Notable Techniques
- **Ultra-Lean 3D GPU Volume (~260 KB VRAM)**: Packing `32³` voxels into an `8×4` Z-slice atlas (`256×128` `HalfFloatType` ping-pong FBO probed via `gl.checkFramebufferStatus` after silently requesting `EXT_color_buffer_half_float`/`EXT_color_buffer_float`) avoids 3D render-target overhead with zero ANGLE warnings.
- **Zero-Bleed Trilinear + GLSL3 `textureLod`**: Clamping local XY coordinates strictly inside `[0.5, 31.5]` per 32×32 tile eliminates Z-slice bleed; GLSL3 `textureLod(..., 0.0)` inside raymarching loops prevents D3D11/ANGLE `X4121` gradient-in-flow-control warnings while `#define ZERO (min(int(uTime * 0.0), 0))` prevents slow unrolling / `X4000`.
- **Zero-Stall Integrity Mirror**: A 4,096-cell (`16³`) JS `Float32Array` mirrors exact species DNA, 3D laser capsule ablation, and 6-neighbor local regrowth at ~0.05 ms/step, driving real-time `CELL INTEGRITY %` and mitosis audio shimmer without `gl.readPixels` stalls.
- **Angled 3D Optical Laser Scalpel**: Raycasting the cursor into the live `16³` mirror finds the exact 3D tissue incision point while firing the visible crimson plasma beam from an upper-right microscope optical emitter, giving crisp 3D depth perception during slicing.

## Review & Polish Log
### v1 Capture & Visual Review
- Verified `59.1 fps`, `17.3 KB` gzip, `0` console/WebGL warnings, clean desktop & mobile HUD, and visible 3D surgical laser carving + live regeneration (`71% EXCISING -> 86% REGENERATING`) with wet obsidian stage reflections.
- Visual issues identified: (1) smooth pale-peach clay look on `CORAL` and white bloom cloud on freshly spawned `MEDUSA`, (2) hot solid mitosis glow rather than crisp cellular detail, (3) slightly hazy slate-teal backdrop, (4) `?demo` pacing spent too long on `CORAL` before showcasing `MEDUSA` and `GYROID`.

### Polish Pass 1
- **Procedural 3D Corallite Polyp Micro-Detail & Deep Linear Jewel Palettes**: Added `coralMicro(wp, sp)` generating 3D cratered corallite calyx cups, dark micro-cavity AO, calcareous rims, radial Medusa bioluminescent ribs, and glass-sponge honeycomb pores with `0.26` normal perturbation. Recalibrated linear palettes (accounting for `OutputPass` sRGB gamma) to deep abyssal teal-turquoise → saturated vermilion-coral (`CORAL`), royal sapphire-violet with cyan radial canals (`MEDUSA`), emerald-jade → solar gold (`GYROID`), and orchid-magenta → arctic cyan (`SYMBIOTE`). Eliminated the white-out spawn pulse on species transitions (`initFull` runs 86 warmup steps with `pulseE = 0`).
- **Cellular Stem-Cell Beads & Tamed Bloom**: Replaced flat wound-edge emission with a 3D jittered cellular/Voronoi bead lattice alternating warm amber-gold and electric cyan dividing cell cores, clamped HDR mitosis emission (`<= 1.45`), raised bloom threshold (`1.06`) and softened strength (`0.22`), and lowered highlight desaturation (`0.18`).
- **Deep Velvety Dark-Field Backdrop**: Calibrated linear backdrop gradients to encode cleanly to `#030812` zenith → `#081624` dark-field center, with deeper obsidian stage contrast so translucent SSS, brass/cyan reticles, and wet mirror reflections pop.
- **Re-timed `?demo` Choreography**: `0..5.2s CORAL` (laser excision + crisp cellular regeneration), `5.2..8.6s MEDUSA` (sapphire-violet bell slice + cyan stitch), `8.6..12.0s GYROID` (emerald lattice slice + molten gold bridge repair), `12.0..15.4s SYMBIOTE`.


### Final Verification & Scores (2026-12-30)
- **Capture**: `node tools/capture.mjs coral-nca` → `ok: true`, **59.0 fps** (`worstFrameMs: 22.9 ms`), **18.3 KB gzip**, `0` errors, `0` warnings.
- **Playtest**: Non-`?demo` Playwright laser-slice + regrowth tests at `1280×720` and `390×844` passed with `0` errors/warnings, verified corallite polyp texture, microscopic cyan/gold stem-cell beads, wet stage reflection, and zero mobile HUD overlap.
- **Rubric Scores**: Hook **5.0** · Feel/juice **5.0** · Clarity **5.0** · Perf/robustness **5.0** · Craft **5.0** → **avg 5.0 / 5 (`shipped`)**.

### AAA Upgrade Pass (2027-01-01)
- **UI Overhaul (Retired Bottom Pills → Krea-Style Marine Bio-Lab Floating Icon Rail)**:
  - **`?demo` mode**: Hides all HTML chrome; draws ONLY a restrained top-left editorial title placard (`S E L F - H E A L I N G   C O R A L` + glowing cyan hairline rule + active species & live `%` mono caption) into the canvas so MP4 captures remain ~96% unobstructed 3D volumetric coral.
  - **Interactive mode (`!DEMO`)**: Clean top-left editorial placard with a live 44-point **SVG Regeneration Integrity `%` sparkline** + right-edge **Krea-style floating glass icon rail** (4 touch-safe `44px` inline-SVG icons with tooltips + dark abyssal frosted-glass contextual drawer; responsive bottom-sheet on `390×844` mobile) keeping `>= 94%` of the viewport unobstructed on load.
- **5 Living Coral Species & Volumetric X-Ray Cross-Section Slice**:
  - Added **Species 5: `ABYSSAL BRAIN CORAL`** (sculpted hemispherical dome with 3D domain-warped meandering Turing labyrinth sulci & bioluminescent gold-indigo septa ridges, mirrored in both GLSL and `16³` JS telemetry).
  - Added live **Volumetric X-Ray Cross-Section Slice (`C` / *Slice Plane* slider)** rendering confocal 4-channel internal NCA anatomy (`R` density contours, `G` diffusing morphogen vascular veins, `B` active mitosis healing conduits, `A` maturity core) with synchronized shadow & wet stage reflection clipping.
  - Added live *Growth Rate*, *Healing Aggression*, and *Mutation Pulse* (`Space`) harmonic perturbation controls.
- **Color Science (`THREE.AgXToneMapping`) & Zero-Allocation Render Loop**:
  - Switched renderer to `THREE.AgXToneMapping` (`exposure = 1.05`) and stripped custom tonemapping from `gradePass` (pure linear optical vignette + fade + dither before `OutputPass`) to eliminate double-tonemapping and preserve jewel saturation.
  - Eliminated all per-frame `Vector3` allocations in `animate()`, `setBeam()`, `ptrBrush()`, and `raycastMirror()`.
- **Discovery Loop & Studio Tools**:
  - Added **5 Marine Lab Trials** reporting Bronze→Platinum medals into inline `zz_passport_v1` (`Deep Laser Ablation`, `Autonomous 95% Regrowth`, `Stem-Cell Graft`, `Internal X-Ray Slice`, `5-Species Biologist`) with unlock toasts.
  - Added **Studio Photo Mode (`P`)**, synchronous **PNG Snapshot**, shareable **`#s=` URL encoding/restoration**, and a **6-slot local Specimen Archive** (`coral_nca_archive_v1`) with live thumbnails.

