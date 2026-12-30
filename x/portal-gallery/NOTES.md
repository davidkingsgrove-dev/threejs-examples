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
- **v1 Final**: Hook **4.7** · Feel/juice **4.3** · Clarity **4.8** · Perf/robustness **5.0** · Craft **4.3** → **avg 4.62, shipped**.
- **v2 Final**: Hook **5.0** · Feel/juice **4.9** · Clarity **5.0** · Perf/robustness **4.9** · Craft **4.9** → **avg 4.94, shipped (museum-grade v2)**.

## v2 Museum-Grade Upgrade Log (2026-12-30)
- **v2 Build** (`ok`, `59.0 fps`, `worstFrameMs: 54.3`, `21477 B` / `21.0 KB gz`, `bytes: 73669`, `readyMs: 11176`, `0 errors`, `0 warnings`, MP4 `1.29 MB`, GIF `1.79 MB`):
  - **Walk-through portal glides**: replaced snap cuts in `goWorld(idx)` with a silky cubic-eased flight straight across the portal plane (`activeWorld` swaps seamlessly at `t = 0.52` while the doorway fills 100% of the viewport, paired with a subtle radial accent veil shimmer and return glide framing both the floating return doorway and the alien vista).
  - **Direct raycasting + hover feedback**: clicking/tapping (`< 10px` drag) any forward-facing 3D monolith portal face enters that world; hovering sets `cursor: pointer` and lights a soft additive edge aura & brass/accent lintel shimmer.
  - **Craft upgrades across all 5 environments**: sculpted Attic bases, Doric capitals, balustrade curb, contact AO decals, golden dust motes & concentric-ripple water shader in Gallery; curved upturned *kasagi*/*shimaki* torii roofs via `ExtrudeGeometry`, central *gakuzuka* plaques, stone *tōrō* lanterns with glowing amber fireboxes, mossy leaf-scattered ground, layered swaying maples & misty ridges in `TORII`; swaying vertex-wave translucent kelp ribbons, lacy alpha-cut coral fan plates on rock mounds, streamlined forked-tail fish with animated tail wag & seamless turquoise fog in `REEF`; analytic wind-rippled dune normal shading, grounded obsidian obelisk on a stepped stone plinth + AO shadow, Cassini-division ringed gas giant + soft limb halo & drifting sand motes in `DUNE`; organic fBM mountain ridges with height/slope snowline shader, mirror frozen alpine tarn pond reflecting emerald/violet aurora & stars, snow-dusted 4-tier pines & crisp multi-curtain aurora night sky in `AURORA`.
  - **Playtest (`1280×720` + `390×844` DPR 2)** caught: `vW` world-space coordinate bug in rotated `grp` shaders (`tarn` turned solid frost grey, `ridgeMat`/`reefFloor`/`duneMat` fog/sun rotated!), overexposed neon cyan `AURORA` sky dome erasing stars/title contrast, foreground `DUNE` ridge burying the obelisk plinth & return doorway, hard halo rim bubble on Saturn, subtle polka-dot glints in `poolWater`, and left-clipped mobile return doorway.
- **v2 Polish 1** (`ok`, `59.1 fps`, `worstFrameMs: 53.6`, `21613 B` / `21.1 KB gz`, `readyMs: 11372`, `0 errors`, `0 warnings`, MP4 `1.31 MB`, GIF `1.79 MB`):
  - Fixed all 4 custom shaders to **object/local space** (`vL`, `vNL`), eliminating the `grp`-rotation bug completely (`tarn` transformed into a deep midnight aurora-mirror lake, `duneMat` lit crisply from the true sun direction, `reefFloor` fog centered seamlessly).
  - Tightened `AURORA` curtains and darkened zenith `#020714` so crisp stars shine clearly above/between emerald-violet ribbons with sharp title contrast.
  - Flattened `duneHeight` staging basin across `z > -8.5` so the entire marble doorway and grounded obelisk plinth stand cleanly on rippled sand; inverted `planetHalo` falloff to fade softly outward.
  - Replaced `poolWater` polka-dot glints with smooth concentric sheen rings, toned down `galDust` orb size, and extended `?demo` 45° `TORII + REEF` opening (`0–5.7s`) so the poster frame lands squarely on the dual-world hero shot.
- **v2 Polish 2 — Final** (`ok`, `58.5 fps`, `worstFrameMs: 62.1`, `21668 B` / `21.2 KB gz`, `bytes: 73826`, `readyMs: 14828`, `0 errors`, `0 warnings`, MP4 `1.34 MB`, GIF `1.82 MB`):
  - Replaced blocky `floor()` cell star reflections in `tarn` with soft circular exponential pinpricks.
  - Tuned portrait mobile (`aspect < 1`) framing (`relAz = 0.10`, `hd = fitDist(9.5)`, `tanX = 0`) so both marble doorway pillars and neighboring vista stay cleanly uncropped on `390×844`.
  - Inset monolith corner brass collars (`0.37`) flush with pillars to eliminate dark bottom-corner slivers.
  - Verified with final Playwright playtest (`hoverCursor: "pointer"`, `0 errors`, `0 warnings`, desktop `1280×720` + mobile `390×844` DPR 2).

## Interesting things discovered / created
- **Zero-FBO Hardware Stencil Portals (`stencil: true` without `EffectComposer`)**: writing portal doorway masks (`ref 1..4`) with `colorWrite: false, depthWrite: false, depthTest: true` AFTER drawing the marble frame lets gallery pillars occlude portals automatically, then `clearDepth()` renders all 4 full-3D worlds with native MSAA and **zero extra render targets**.
- **Bidirectional Double-Sided Return Doorway**: setting `side: THREE.DoubleSide` on the return stencil quad and swapping `stencilFunc` between `AlwaysStencilFunc` and `EqualStencilFunc` lets every interior world frame a live doorway straight back out into the travertine gallery courtyard from any orbit angle!
- **Object-Space Shaders Under Rotated Portal Groups**: when each world's geometry lives inside a rotated/translated `THREE.Group` aligned to its monolith face, custom GLSL shaders must sample local `position`/`normal` (`vL`, `vNL`) rather than world-space `modelMatrix * position` — otherwise radial masks, snowline depths, and sun vectors silently rotate out of alignment!
- **Seamless Portal-Plane Crossing Illusion**: flying radially onto `d.pos + 0.22 * d.norm` fills >200% of the viewport vertically (and >900% horizontally on desktop/mobile) with the destination world while staying clear of the `0.12` near clip plane, letting `activeWorld` flip invisibly mid-glide at `t = 0.52` before easing sideways into a rule-of-thirds vista + return-doorway shot.

## What to try next
- Optional subtle procedural wind-chime / ocean-swell WebAudio texture layers using filtered noise bursts alongside the harmonic world drones.
- Interactive doorway stepping inside `DUNE` & `REEF` via touch-friendly swipe-forward gesture.
