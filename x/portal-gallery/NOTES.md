# Impossible Monoliths (`portal-gallery`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file non-Euclidean portal experience `x/portal-gallery/index.html` (+ this `NOTES.md`).
  - **Concept**: A serene sunlit travertine-and-water-mirror gallery pavilion housing an **impossibly thin 4-sided portal monolith**. Using true WebGL **stencil-buffered live doorways** (zero FBO render-target memory, razor-sharp native resolution!), each face of the thin marble slab reveals a completely different full-3D living world with real-time camera parallax — and you can glide **straight through any doorway** to step inside that world and look back out at the gallery!
  - **The 4 Live Portal Worlds**:
    1. **TORII (North)** — Golden autumn valley with vermilion *torii* gates, crimson maple trees, warm misty sunbeams, and drifting red leaves.
    2. **REEF (East)** — Bioluminescent deep-sea coral trench with swaying glowing anemones, volcanic spires, volumetric cyan light shafts, swimming golden fish, and rising bubbles.
    3. **DUNE (South)** — Amber twilight desert dunes beneath a giant **ringed gas planet**, glowing ancient obelisk, and drifting golden dust.
    4. **AURORA (West)** — Moonlit alpine glacier peaks, snow-dusted evergreens, shimmering green/violet ribbon **aurora borealis** rippling across stars, and falling snow.
  - **Controls**: Drag to orbit, Scroll / pinch to zoom (zooming straight into a doorway **enters it seamlessly!**), click `GALLERY` / `TORII` / `REEF` / `DUNE` / `AURORA` chips (or keys `0–4`) to smoothly glide through portals, `R` reset, `M` mute.
  - **Audio (WebAudio, after gesture)**: crossfaded generative ambient soundscape that **morphs smoothly as you look or step into each world** (warm glass gallery resonance ↔ wind chimes/breeze ↔ muffled underwater swell ↔ deep desert wind ↔ shimmering arctic drone!).
  - **HUD**: restrained spaced-caps post-bloom `CanvasTexture` overlay (`IMPOSSIBLE MONOLITHS`, active world label, compact pill nav, fading hint).
- **Preserve**: strict isolation from concurrent WIP folders (`x/flash-*`, `x/stack-balance`, `media/flash-*`) and untouched `index.html` / `tools/`. Experience contract: `three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, mouse + touch + keyboard, resize-safe, `pixelRatio <= 2`, `M` mute, `R` restart, ≥ 55 fps at 1280×720, ≤ 30 KB gzip, 0 console errors.
- **Proof**: `node tools/capture.mjs portal-gallery --seconds 14` exits 0; inspect `media/portal-gallery.jpg` & `tmp/review/portal-gallery_1..4.jpg`; live Playwright playtest at `1280×720` and `390×844` verifying every portal face + stepping inside a world + returning to gallery; up to 2 polish passes.

## Inspiration
- Classic Valve *Portal* / *Antichamber* / *Monument Valley* impossible geometry.
- Viral r/threejs & Hacker News stencil-portal gallery demos (`MeshPortalMaterial` concepts built cleanly from scratch in vanilla WebGL stencil buffers with zero FBO memory overhead!).

## Review Log
- **v1** (`ok`, `59.1 fps`, `worstFrameMs: 41.4`, `11.1 KB gz`, `0 errors`, `0 warnings`, `readyMs: 3546`): fixed one 2-line typo (`w.sky.uTime` → `w.sky.u.uTime`). Hardware MSAA + native stencil portals rendered **all 4 distinct worlds** razor sharp on the first try with zero FBO memory! Playtest caught: camera sweeping straight through a red maple sphere during demo transition into `TORII`, square particle points, dark `REEF` horizon, flat cone coral/snowcaps, and tight title spacing. Scores: Hook 4.0 · Feel 3.8 · Clarity 4.5 · Perf 5.0 · Craft 3.0 → avg 4.06.
- **Polish 1** (`ok`, `59.3 fps`, `worstFrameMs: 18.9`, `10.95 KB gz`, `0 errors`, `0 warnings`, MP4 `1.3 MB`): added procedural travertine tile texture & Jupiter/Saturn banded planet texture, shared soft radial particle sprite (killed all square points), pushed `TORII` maples cleanly outside the walkway (`|x| >= 4.9`) with multi-puff canopies, added animated caustic ocean floor + branching capsule corals + streamlined fish in `REEF`, multi-ribbon aurora sky, and offset interior camera (`az + 0.34`) so stepping inside any world frames BOTH the alien landscape and the doorway back to the gallery. Still caught `goWorld` lerping `300°` through a tree during demo.
- **Polish 2 — Final** (`ok`, `59.4 fps`, `worstFrameMs: 26.2`, `11.0 KB gz`, `0 errors`, `0 warnings`, MP4 `891 KB`, GIF `1.7 MB`): snapped `az` cleanly on `goWorld` portal entry (eliminated tree clipping completely!), brightened `REEF` ocean horizon gradient & shaded glowing fish silhouettes, pulled demo orbit slightly back (`9.5`) for crisp title clearance.

## Final Scores
Hook **4.7** · Feel/juice **4.3** · Clarity **4.8** · Perf/robustness **5.0** · Craft **4.3** → **avg 4.62, shipped**.

## Interesting things discovered / created
- **Zero-FBO Hardware Stencil Portals (`stencil: true` without `EffectComposer`)**: writing portal doorway masks (`ref 1..4`) with `colorWrite: false, depthWrite: false, depthTest: true` AFTER drawing the marble frame lets gallery pillars occlude portals automatically, then `clearDepth()` renders all 4 full-3D worlds with native MSAA and **zero extra render targets**.
- **Bidirectional Return Doorway**: swapping `stencilFunc` between `AlwaysStencilFunc` and `EqualStencilFunc` lets every interior world frame a live doorway straight back out into the travertine gallery courtyard!

## What to try next
- Smooth physical walk-through glide right across the portal plane when clicking a world chip (zero snap cut).
- Curved *kasagi* upturned roofs on the vermilion torii gates & layered misty ocean horizon dome inside `REEF`.
- Interactive click-on-portal-face raycasting right on the 3D monolith doorways.
