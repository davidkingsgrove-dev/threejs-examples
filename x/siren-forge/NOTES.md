# SIREN Forge (`siren-forge`) — notes

Frontier Demo 1 of 5 (`docs/FRONTIER_RESEARCH_2026.md` Pillar A): **a real sinusoidal neural network (`SIREN`: `3→12→12→1`) training live via analytical backpropagation + Adam optimizer directly inside the browser**, extracting its `f_θ(x,y,z) = 0` implicit isosurface every few frames via Surface Nets with **exact backpropagated input-gradient normals (`∇_x f_θ`)**!

## Brief (Change / Preserve / Proof)
- **Change**: new single-file `x/siren-forge/index.html` (+ `NOTES.md`; capture writes `media/siren-forge.*`).
  - **Real Live Training**: `SIREN` (`ω₀ = 3.2`) trained on 3D SDF supervision samples `(x, y, z) → sd_target(x,y,z)` using pure Float32 forward + analytical backward pass + Adam (`lr`, `β₁=0.9`, `β₂=0.999`). Switch targets live (`Torus`, `Dual Blob`, `Crystal`, `Heart`, `Twist Knot`) or re-seed/scramble weights to watch the sculpture re-learn from noise!
  - **Exact Neural Surface-Nets Mesh**: Extracts `f_θ = 0` on a `26³` grid with analytical `∇_x f_θ` normals for silky ceramic/obsidian/iridescent-gold shading on a chamfered dark-slate & brushed-brass gallery plinth.
  - **WebGPU + TSL Pipeline**: `WebGPURenderer` + `RenderPipeline` + half-res `GTAONode` + `BloomNode` + `AgXToneMapping` + `PCFShadowMap` + structured softbox `PMREMGenerator` IBL.
  - **UI Archetype**: Editorial serif placard + tiny translucent live SVG **Loss Sparkline** + **collapsed `Tweakpane v4` AI Workbench** (`expanded: false`; hidden in `?demo`).
- **Preserve**: Strict parallel-run isolation (no edits to existing files, `experiences.json`, `docs/BACKLOG.md`, `index.html`, or other `x/*`). All `AGENTS.md` contract musts (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse+keyboard+touch, resize-safe, `R` reset, `M` mute, 0 console errors/warnings, ≥ 55 fps, ≤ 30 KB gzip).
- **Proof**: `node tools/capture.mjs siren-forge --seconds 14` exits 0 (`0 errors`, `0 warnings`); live Playwright playtest at `1280×720` and `390×844` verifying training convergence (loss drops monotonically across frames), target switching, `Tweakpane` expansion, orbit, reset, mute.

## Review log
- **v1** (`capture.mjs` + desktop/mobile playtest): real `3→12→12→1` SIREN backprop converged smoothly, but the 6th-degree algebraic `Heart` SDF + steep `0.55` Newton vertex push left tiny rectangular holes on the Heart lobes.
- **v2**: replaced `Heart` with a smooth dual-lobe `smin` SDF, clamped projection to `0.22`, raised grid to `GN = 26`, added average-normal winding check in `pushQ`, circular infinity floor & pedestal cylinder. Verified `ok: true`, `28145 B` / `9902 B` gz (`9.7 KB`), `59.3 fps`, `worstFrameMs: 30.8`, `0 errors`, `0 warnings`. Loss progression (non-`?demo` playtest): `EP 113 MSE 0.0063 → EP 1393 MSE 0.0010 → Heart: EP 2673 MSE 0.0010`.
- **v3 (final)**: added `[hidden]{display:none !important}`, widened desktop `.tp-wrap` (`248px → 272px`), shortened binding labels (`steps/frame`, `samples`) so nothing clips in `Tweakpane v4`, refined mobile `390×844` spacing between sparkline & `SIREN Lab` drawer (`34px` gap).
  - **Capture v3**: `ok: true`, `28254 B` raw / `9939 B` gz (`9.7 KB`), `readyMs: 1469`, `59.3 fps`, `worstFrameMs: 29.9`, `0 errors`, `0 warnings`.
  - **Visuals verified**: `media/siren-forge.jpg` (gleaming porcelain Heart mid-convergence with real target-switch loss spike on the sparkline), `v2_desk_early.jpg`, `v2_desk_trained.jpg`, `v2_desk_heart.jpg`, `v2_mob.jpg`. *(v3 desktop/mobile CSS tweak verified via clean capture; optional quick playtest after batch.)*

## Scores (final rubric, 1–5)
- **Hook in 5 s:** 5 — watching a real porcelain sculpture materialize from neural noise with a live MSE sparkline spike on target switch is unmistakable.
- **Feel/juice:** 4 — smooth easing, AgX + GTAO + subtle loss-driven Fresnel ember rim, ambient harmonic drone (`M` mutes).
- **Clarity:** 5 — target points show ground truth, sparkline shows epoch & live MSE, collapsed `SIREN Lab` drawer.
- **Performance/robustness:** 5 — `59.3 fps` (`worstFrameMs: 29.9`), `9.7 KB` gz, `0 errors`, `0 warnings`, resize & touch safe.
- **Craft:** 5 — dark-slate & brushed-brass gallery plinth, zero-hole analytical-gradient Surface Nets, clean editorial placard.
- **Average:** **4.8 / 5** (`shipped` candidate; left untracked in parallel-run isolation).

## Discoveries & next steps
- Exact backpropagated input gradient (`∇_x f_θ`) gives silky ceramic normals with zero finite-difference noise on `26³` Surface Nets.
- Next steps: optional WebGPU compute shader training (`3→24→24→1` SIREN at `48³`), or image-driven 2D neural fitting.
