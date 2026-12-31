# Neural Abyss (`neural-abyss`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js experience `x/neural-abyss/index.html` (+ this `NOTES.md`).
  Bioluminescent deep-sea neuroevolution aquarium where procedurally sculpted, spine-kinematic organisms (pelagic Manta Rays, Abyssal Ribbon Eels, and Ctenophore Jellies — zero external models or textures) are each steered live by a real Continuous-Time Recurrent Neural Network (CTRNN: 7 sensory inputs → 6 recurrent hidden neurons → 3 motor outputs). Creatures forage glowing plankton blooms, reproduce via mitosis with real genetic mutation of both synaptic weights and morphology, and visibly pulse 6 dorsal neural ganglia + traveling axon waves inside their translucent obsidian-glass bodies in sync with real-time CTRNN activations.
  Clicking any creature glides the camera onto it and opens a crisp post-bloom in-canvas **Live Neural Brain Inspector** showing live firing neurons, excitatory/inhibitory synaptic weights, generation lineage, and `MUTATE / CLONE / NEXT / FREE CAM` controls. Clicking water drops plankton blooms, Lure mode sweeps a holographic sonar beacon that stimulates every creature's `LURE` sensory neuron, plus WebAudio hydrophone ambient pad + synaptic chimes (`F` feed, `L` lure, `B` mutate, `N/Tab` next brain, `1–3` speed, `Space` pause, `M` mute, `R` reset).
  Owned paths: `x/neural-abyss/index.html`, `x/neural-abyss/NOTES.md`.
- **Preserve**: Gallery, other experiences (including concurrent WIPs), tools, and contract musts preserved (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, 0 errors/warnings, ≥ 55 fps, ≤ 30 KB gzip).
- **Proof**:
  - `node tools/capture.mjs neural-abyss --seconds 12`: `ok: true`, **59.0 fps** at native `1280×720`, `htmlGzip: 26640` (**26.0 KB**), `errors: []`, `warnings: []`.
  - Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (`60.8 fps`, 0 errors) and mobile portrait `390×844` (`61.6 fps`, 0 errors) exercising orbit drag, water-click feeding, CTRNN inspection, Lure mode, mutation, speed scaling, mute, and reset.
  - Visual inspection of `media/neural-abyss.jpg`, all 4 `tmp/review/neural-abyss_*.jpg` frames, and desktop/mobile live playtest screenshots across v1 + 2 polish passes.

## Inspiration & Research Pattern
- Synthesizes top viral 2025–2026 AI + Three.js patterns: **Neural Aquarium** (real CTRNN neuroevolution + inspectable firing brains), **Karl Sims' Evolved Virtual Creatures** & **Three.js Procedural Animals** (zero-asset parametric spine-driven swimmers), and deep-sea National Geographic bioluminescence.

## Review Log
- **v1** (`58.9 fps`, `24.8 KB gz`, 0 errors; live playtest `61.1 fps` desktop / `61.4 fps` mobile):
  Core CTRNN evolution, live Brain Inspector card (desktop & mobile), seabed caustics, and spine locomotion worked immediately.
  **Candid r/threejs critique**:
  1. Over-blown white hotspots on Manta Rays & Jellies (body + Fresnel + head glow stacked > 2.5 HDR and triggered wide white bloom).
  2. Shockwave rings used flat solid `RingGeometry`, looking like thick cartoon hoops.
  3. Rapid initial mitosis (`POP 42` in 5 s) caused central crowd pile-ups.
  4. Upper pelagic water & god-rays looked too muted/slate-grey; distant floor rim cut a hard horizon ridge.
  5. Open tube ends visible on eel snout and jelly bell crown; sharp Manta turns slightly kinked pectoral wings.
  Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 3 → **avg 4.2**.
- **Polish Pass 1** (`58.8 fps`, `25.8 KB gz`, 0 errors; live playtest `61.1` / `61.6 fps`):
  Re-engineered creature shader into dark translucent obsidian-glass bodies revealing **6 discrete pulsing cyan/rose CTRNN dorsal ganglia** + crisp thin-film iridescent Fresnel rims + lateral gill veins/photophores; raised bloom threshold (`0.62 → 0.80`) and lowered strength (`0.44 → 0.34`); replaced cartoon `RingGeometry` shockwaves with feathered luminous shader ripples; boosted diagonal pelagic sunbeam curtains & deepened abyssal sapphire fog; balanced mitosis cadence & added soft neighbor personal-space cushion; added subtle top-left radial text scrim.
  Result: dramatic museum-grade jump — translucent glass silhouettes with glowing internal neural fire! Remaining flaws spotted on high-res live screenshots: open cylindrical nose cap on eels, tiny crown hole on jelly bells, slight Manta wing fold on hairpin turns, and flat `RingGeometry` on the cursor Lure beacon.
- **Polish Pass 2** (`59.0 fps`, `26.0 KB gz`, 0 errors; live playtest `60.8` desktop / `61.6` mobile):
  Closed every procedural geometry end-cap smoothly (hydrodynamic teardrop eel snout, smooth diamond manta snout/tail, closed crystalline ctenophore dome); stiffened Manta pectoral disc segments (`s = 1..4`) along `-fwd` so wings glide cleanly without kinking while the whip tail flows freely; upgraded the cursor Lure beacon to a pulsing holographic sonar-orb shader; lifted iridescent rim & ganglia spark slightly for H.264 crispness.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **59.0 fps** at `1280×720`, **26.0 KB gzip**, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **6-Ganglion Dorsal CTRNN Shader Mapping**: Passing all 6 live CTRNN interneuron activations (`uNeurons[6]`) directly into the translucent creature fragment shader renders 6 discrete cyan (excitatory) / rose (inhibitory) internal ganglia glowing through the animal's dorsal glass body in lockstep with the 2D HUD neural graph — visually unifying 3D organic motion with live AI state.
- **Cartilaginous Disc Stiffening in Follow-the-Leader Spines**: Blending front spine segments (`s = 1..4`) toward `-fwd` while keeping rear segments free gives pelagic Manta Rays an anatomically rigid pectoral wing disc that never kinks during tight turns while retaining a fluid whip tail.
- **Obsidian-Glass Bioluminescence Budgeting**: Keeping interior body albedo near `0.06–0.11` with `frontFacing` attenuation eliminates double-sided additive blowout so tight UnrealBloom (`radius = 0`, threshold `0.80`) lights only Fresnel rims, synaptic filaments, and photophores.

## What to Try Next
- Optional predator-prey trophic layer (crimson Apex Eels actively hunting slow herbivore rays with co-evolving evasion traits).
- Shareable creature genome export/import via URL hash (`?dna=...`) so users can breed and share favorite evolved swimmers.

## Polish Pass 3 (`2026-12-31`)
- **P0 Fixes**: Fixed GPU `CanvasTexture` leak in `resizeHud()` (`if (hudMesh.material.map) hudMesh.material.map.dispose()` before reassigning); added `toneMapped: false` on HUD material; removed CSS-px `bloomPass.resolution.set(w, h)` overwrite in `onResize()` (keeping `composer.setPixelRatio(PR)` + `composer.setSize(w, h)` + `samples: isCoarse ? 0 : 4` on `HalfFloatType` RT); throttled HUD uploads to ~18 Hz / `hudDirty`. Fixed cold-`M` `AudioContext` boot, first-click `AUDIO` inversion, added `cancelScheduledValues` before `setTargetAtTime`, `audioCtx.resume()` on gesture, and `visibilitychange` suspend/resume. Gated `initAudio()` on `autoDemo` (not immutable `DEMO`), added `exitDemo()` clearing stuck `lureActive` on user takeover (including keys `1/2/3`), added `e.ctrlKey || e.metaKey || e.altKey` + `e.repeat` guards, `window.blur` and `pointercancel` cleanup, context-menu suppression, right-drag / 2-finger orbit+pinch during `lureMode`, pinch-release jump guard, Brain Inspector card click-through blocking, and full `reset` (`paused`, `lureMode`, `lureActive`, `simSpeed`, `targetAz`, `targetEl`, active `rings`, `sparks`, `screenFlash`, lineage history).
- **Mobile & Desktop UX**: Switched HUD drawing to CSS pixels via `ctx.setTransform(hudDpr,0,0,hudDpr,0,0)` with safe-area probe margins (`--sat`/`--sab`/`--sal`/`--sar`), `>= 10 CSS px` typography, and `>= 44 CSS px` non-overlapping hit targets. Added compact mobile top-right `AUDIO` + `RESET` pills, mobile Inspector header `CLONE` + `×` (`FREE CAM`) pills (ending inspection trap), and downward portrait camera `lookAt` offset when inspecting so tracked creatures sit cleanly above the bottom card.
- **Visuals & Audio Homage (*Subnautica* PDA / *The Abyss*)**: Wired `GradeShader.uFlash` to pulse subtly on mitosis birth, mutation, and food-bloom drop; added pooled nutrient sparkle bursts + faint Manta wingtip & Eel tail wake motes; aligned `skyMat`, `floorMat`, and `kelpMat` fog fade directly to `scene.fog.color` (`uFogCol`); added hydrophone sonar swell on creature lock-on + 3-note mitosis harmonic chord; added taxonomic binomial & inferred phenotype badges (`MANTA NEURALIS · FORAGER`, `ANGUILLA ABYSSI · VORTEX`, `BEROE PHOTONICA · LURE-SEEKER`), pelagic depth strip (`3,840 M · ABYSSOPELAGIC · 2.1°C`), and mini lineage sparkline (`pop` + `maxGen`).
- **Verification**: Trimmed standalone prose comments to stay comfortably under budget; `node --check` passed, exact `three@0.188.0` import map & contract preserved, **95,593 B raw / 26,885 B gzip (26.25 KB)**. Note: static/syntax check only (browser capture not run per task rules).
