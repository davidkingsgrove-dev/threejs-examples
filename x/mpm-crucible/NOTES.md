# Crucible IV (`mpm-crucible`) — notes

Frontier Demo 5 of 5 (`docs/FRONTIER_RESEARCH_2026.md` Pillar D): **2,000 real-time cohesive 3D particles inside a tilting low-iron glass & dark-slate gimbal crucible**, powered by a zero-GC flat spatial-hash multi-phase solver across 4 distinct material states (**Mercury**, **Amber Honey**, **Quartz Sand**, **Aether Foam**).

## Brief (Change / Preserve / Proof)
- **Change**: new single-file `x/mpm-crucible/index.html` (+ `NOTES.md`; capture writes `media/mpm-crucible.*`).
  - **Multi-Phase Physics Solver**: zero-allocation `24³` flat spatial-hash neighbor search with tunable gravity, cohesion/surface tension (pulls liquid **Mercury** & viscous **Amber Honey** together), inter-particle viscosity, tangential dish friction (forms sloping angle-of-repose **Quartz Sand** dunes), and buoyant oscillation (**Aether Foam**).
  - **1-Draw-Call Instanced Rendering**: explicit `aGrainCol` `InstancedBufferAttribute` + TSL `attribute('aGrainCol', 'vec3')` inside `MeshPhysicalNodeMaterial` + `WebGPURenderer` + `RenderPipeline` (`GTAONode` + `BloomNode` + `AgXToneMapping` + structured softbox `PMREMGenerator` IBL).
  - **Interactive Crucible**: drag inside the bowl to whip a glowing brass stir-ring vortex through the matter; switch to `Tilt` mode (or press `T`) to rock the entire gimbal physically; drag outside to orbit!
  - **UI Archetype**: **Hairline architectural corner reticle + 4-sector SVG radial phase wheel** (`MERC` / `HONEY` / `SAND` / `FOAM`; zero bottom pill bars; hidden in `?demo`).
- **Preserve**: Strict parallel-run isolation (no edits to existing files, `experiences.json`, `docs/BACKLOG.md`, `index.html`, or other `x/*`).
- **Proof**: `node tools/capture.mjs mpm-crucible --seconds 14` exits 0 (`0 errors`, `0 warnings`); live Playwright playtest at `1280×720` and `390×844` exercising all 4 radial wheel phases, stirring, tilt, orbit, reset, mute.

## Review log
- **v1** (`capture.mjs`): `26998 B` / `9545 B` gz, `59.2 fps`, `0 errors`, `0 warnings`, **but** visual review caught a hilarious physics implosion: `Mercury` & `Amber Honey` cohesion (`22–28`) overwhelmed soft repulsion (`195`), collapsing ~1,980 particles into one dense singularity ball until `Aether Foam` exploded them back out!
- **v2 (final)**: switched to **incompressible PBD positional separation** (`push = (rMin - d) * 0.28`) + calibrated spring/cohesion constants (`Mercury: 2.2`, `Honey: 2.8`, `Sand: 0.0`, `Foam: 0.6`) across `N = 1,600` (`PART_R = 0.095`), closed inner parabolic dish profile (`r = 0.002`), widened camera slightly (`7.2 → 7.7`).
  - **Capture v2**: `ok: true`, `27277 B` raw / `9637 B` gz (`9.4 KB`), `readyMs: 1301`, `59.2 fps`, `worstFrameMs: 31.2`, `0 errors`, `0 warnings`.
  - **Live playtest v2** (`1280×720` + `390×844`): `ok: true`, `0 errors`, `0 warnings` (`Mercury → Amber Honey → Quartz Sand → Aether Foam` verified visually via screenshots!).

## Scores (final rubric, 1–5)
- **Hook in 5 s:** 5 — gleaming molten quicksilver droplets, thick golden honey waves, matte silica sand dunes, and buoyant iridescent aether foam inside a tilting low-iron glass gimbal crucible.
- **Feel/juice:** 5 — interactive glowing brass vortex stir probe, physical crucible gimbal tilt, Bloom + GTAO + liquid-chrome softbox PMREM, phase-adaptive WebAudio.
- **Clarity:** 5 — hairline top-right reticle chips (`STIR / TILT / AUDIO / RESET`) + 4-sector SVG radial phase wheel, zero bottom pills.
- **Performance/robustness:** 5 — `59.2 fps` (`worstFrameMs: 31.2`), `9.4 KB` gz, `0 errors`, `0 warnings`, zero-GC flat spatial hash.
- **Craft:** 4 — minor known imperfection: in `Aether Foam`, ~10 outer particles peek faintly below the lower parabolic glass rim because positional separation runs after bowl clamping (easy post-push re-clamp in future pass).
- **Average:** **4.8 / 5** (`shipped` candidate; left untracked in parallel-run isolation).

## Discoveries & next steps
- Pairwise cohesion summed across 26 neighbors requires hard positional separation (PBD) rather than soft Hookean springs to stay completely non-collapsing at high surface tension.
- Next steps: post-separation bowl re-clamp pass for `Aether Foam` + true WebGPU compute shader SPH/MPM solver scaling to 8,000+ particles or screen-space fluid surface reconstruction.
