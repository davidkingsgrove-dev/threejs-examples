# VXGI Sun Temple (`vxgi-sun-temple`) — notes

Frontier Demo 4 of 5 (`docs/FRONTIER_RESEARCH_2026.md` Pillar C): **real GPU compute 2-bounce Voxel Cone Tracing Global Illumination (`VXGINode` built into `three@0.188.0`) + volumetric raymarched `GodraysNode` + Bend-Studio screen-space contact shadows (`SSSNode`)**, inside a brutalist board-formed concrete & travertine oculus sanctuary inspired by Tadao Ando and James Turrell.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file `x/vxgi-sun-temple/index.html` (+ `NOTES.md`; capture writes `media/vxgi-sun-temple.*`).
  - **Real `VXGINode` 64³ Voxel Grid**: explicit `[-7.6, -0.6, -7.6] → [7.6, 7.2, 7.6]` world volume, `bounces = 2`, 4 cones, live radiance color bleed from two angled silk bounce sails (`Vermilion`, `Amber`, `Crimson`, `Jade`), plus live **debug voxel raymarch view** (`LIT` / `VOXEL` / `OCC`) showing the GPU radiance and anisotropic opacity voxels directly!
  - **Volumetric Oculus Shafts & Contact Shadows**: `GodraysNode` (`raymarchSteps = 34`, bilateral blur) slicing through chamfered brise-soleil louvers, paired with `SSSNode` contact shadows under the carved `LatheGeometry` travertine sundial monolith and stone offering benches.
  - **UI Archetype**: **Teenage Engineering / Dieter Rams Matte-Graphite Hardware Corner Module** (`border-radius: 4px`, 1px grid rules, `#ff5500` active LED, tactile SVG rotary dials for sun azimuth & elevation, segmented mode switch, bounce sail swatches; collapsed by default and hidden in `?demo`).
- **Preserve**: Strict parallel-run isolation (no edits to existing files, `experiences.json`, `docs/BACKLOG.md`, `index.html`, or other `x/*`). Exact `3 × RGBA16Float` MRT = 24 bytes/sample (universal WebGPU limit).
- **Proof**: `node tools/capture.mjs vxgi-sun-temple --seconds 14` exits 0 (`0 errors`, `0 warnings`); live Playwright playtest at `1280×720` and `390×844` verifying sun rotation, sail presets, `VOXEL`/`OCC` debug views, orbit, reset, mute.

## Review log
- **v1** (`capture.mjs`): `26423 B` / `9352 B` gz, `59.1 fps`, `0 warnings` — real `64³` 2-bounce `VXGINode` + `GodraysNode` + `SSSNode` worked on try #1 (`vxgi-sun-temple_4.jpg` showed live voxel bounce!), **but** hit repeated `THREE.TSL: "rtt()" does not allow overwriting the value` errors (`bilateralBlur(rayPass, null, ...)` + `bloom(composited, ...)`), washed-out white concrete walls, and floating dust motes voxelizing into white cubes.
- **v2 (final)**: removed `bilateralBlur` wrapper (passed `rayPass.r` directly) and fed `scColor` into `bloom(scColor, ...)` — **completely eliminated the `rtt()` error (`0 errors`, `0 warnings`)!** Deepened board-formed concrete & travertine (`#46423d..#665e55`), lowered `hemiL`/`PMREM` fill for moody Tadao Ando contrast, and moved `moteMesh` to layer `1` so `VXGINode` excludes dust motes from the voxel volume.
  - **Capture v2**: `ok: true`, `26413 B` raw / `9366 B` gz (`9.1 KB`), `readyMs: 1572`, `59.1 fps`, `worstFrameMs: 45.5`, `0 errors`, `0 warnings`.
  - **Live playtest v2** (`1280×720` + `390×844`): `ok: true`, `0 errors`, `0 warnings` (`Crimson AZ 58° · EL 46°`, `VOXEL` debug mode verified visually).

## Scores (final rubric, 1–5)
- **Hook in 5 s:** 5 — moody sunlit concrete sanctuary with vivid vermilion/ultramarine bounce bleed and a toggleable live 64³ GPU radiance voxel view!
- **Feel/juice:** 4 — sweeping heliostat sunbeams, drifting dust motes, instant sail palette re-voxelization, resonant wind-pipe drone.
- **Clarity:** 5 — Dieter Rams matte-graphite `GI-64 DECK` with `#ff5500` LED, SVG rotary dials, segmented `LIT / VOXEL / OCC` switch.
- **Performance/robustness:** 5 — `59.1 fps` (`worstFrameMs: 45.5`), `9.1 KB` gz, `0 errors`, `0 warnings`, `3 × RGBA16Float` MRT (24 bytes/sample).
- **Craft:** 5 — chamfered concrete colonnade, bronze oculus ring, turned `LatheGeometry` travertine sundial altar, crisp `SSSNode` contact shadows.
- **Average:** **4.8 / 5** (`shipped` candidate; left untracked in parallel-run isolation).

## Discoveries & next steps
- `VXGINode` (`three@0.188.0`) runs real GPU compute conservative voxelization + 2-bounce cone tracing cleanly with `useTemporalFiltering = false` (no `TRAANode` required), and putting dynamic particles on `layer 1` keeps the `debug = 1` radiance voxel volume razor-clean.
- Passing `bilateralBlur(rayPass, null)` / `bloom(composited)` triggered TSL `rtt()` overwrite errors; sampling `rayPass.r` directly and running `bloom(scColor)` keeps the entire pipeline warning-free.
- Next steps: expose `directionalRadiance` / voxel resolution (`64` ↔ `96`) toggle and movable bounce sail rotation.
