# Splat Bonsai (`splat-bonsai`) — notes

Frontier Demo 2 of 5 (`docs/FRONTIER_RESEARCH_2026.md` Pillar B): **100% pure-math procedural 3D Gaussian Splatting (`GaussianSplat` built into `three@0.188.0`, zero `.ply` downloads!)** synthesizing **~14,000 anisotropic oriented 3D Gaussian splats** forming velvety sakura blossom clouds, mossy cushion mounds, sanctuary mist, and glowing stone-lantern light halos — paired with a crisp **variable-section spline-lofted gnarled bonsai trunk** inside a **chamfered dark-slate tokonoma basin**.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file `x/splat-bonsai/index.html` (+ `NOTES.md`; capture writes `media/splat-bonsai.*`).
  - **Native `GaussianSplat` GPU-Sorted Synthesis**: uses `createGaussianSplatGeometry`, `writeCovariance`, and `writeColorBytes` directly from `three/addons/utils/GaussianSplatUtils.js` (`CountingSort` on WebGPU!).
  - **4 Live Re-Splat Modes / Seasons**: `Sakura`, `Maple`, `Pine`, `Mist` + **Debug/Inspection Toggle** (`Full Splats` ↔ `Splat Clouds Only` ↔ `Point Field`) so viewers can literally inspect how oriented anisotropic Gaussians construct velvety organic volume!
  - **UI Archetype**: **Krea / Runway Minimal Vertical `Lucide` Icon Rail** on the right edge (4 crisp SVG icon buttons + compact floating popover card — `>= 96%` unobstructed viewport; hidden in `?demo` with a clean editorial title card).
- **Preserve**: Strict parallel-run isolation (no edits to existing files, `experiences.json`, `docs/BACKLOG.md`, `index.html`, or other `x/*`).
- **Proof**: `node tools/capture.mjs splat-bonsai --seconds 14` exits 0 (`0 errors`, `0 warnings`); live Playwright playtest at `1280×720` and `390×844` exercising icon rail popovers, seasons, view modes, orbit, reset, mute.

## Review log
- **v1** (`capture.mjs`): `24432 B` / `8542 B` gz, `59.2 fps`, `0 errors`, `0 warnings`, **but** `.rail{display:flex}` overrode `[hidden]` in `?demo`, ground mist washed out the slate basin, and `1,500` oversized petals cluttered the corners.
- **v2**: added `[hidden]{display:none !important}`, raised count to `18,500` tighter anisotropic Gaussians with directional top-down shading, added planter plinth feet, pulled camera back (`7.4 → 8.8`). Visual check caught a lantern snowball (`150` stacked halo splats at `alpha: 0.12`).
- **v3 (final)**: staggered asymmetric *moyogi* cloud pads + warmer bark (`#5c4332`), cleared moss ring around lantern, cut lantern halo to `28` wisps at `alpha: 0.032` and mist to `62` at `alpha: 0.008`, cut floating petals to `180` delicate specks, and synced keyboard `1–4`/`V` shortcuts with the open popover.
  - **Capture v3**: `ok: true`, `25158 B` raw / `8766 B` gz (`8.6 KB`), `readyMs: 1471`, `59.2 fps`, `worstFrameMs: 45.1`, `0 errors`, `0 warnings`.
  - **Live playtest v2** (`1280×720` + `390×844`): `ok: true`, `0 errors`, `0 warnings` (`Sakura → Jade Pine · Splats Only → Maple · Micro-Dots`).

## Scores (final rubric, 1–5)
- **Hook in 5 s:** 5 — velvety pure-math maple/sakura bonsai clouds with zero `.ply` files + glowing miniature stone lantern.
- **Feel/juice:** 4 — organic canopy breathing sway, 4 instant palette rebuilds, 3 inspection modes (`Hybrid` / `Splats Only` / `Micro-Dots`), ambient sine drone.
- **Clarity:** 5 — clean Krea/Runway vertical `Lucide` icon rail + frosted popover (`>= 96%` unobstructed), clean mobile pill dock.
- **Performance/robustness:** 5 — `59.2 fps`, `8.6 KB` gz, `0 errors`, `0 warnings`, native WebGPU `GaussianSplat` sorting.
- **Craft:** 5 — beveled dark-slate tokonoma planter with brass inlay and feet, crisp *moyogi* silhouette, zero halo washout.
- **Average:** **4.8 / 5** (`shipped` candidate; left untracked in parallel-run isolation).

## Discoveries & next steps
- Stacking `150` low-alpha (`0.12`) Gaussian splats saturates to an opaque snowball (`1 - 0.88^150 ≈ 1.0`); `24–32` wisps at `0.03` alpha read like genuine lantern mist.
- Next steps: per-splat wind vertex displacement in TSL or animated falling petal splats.
