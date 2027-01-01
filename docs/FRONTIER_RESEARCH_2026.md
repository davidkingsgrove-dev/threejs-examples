# Frontier Three.js & AI Research Brief (2026-12-31) — What's NOT Here Yet & What to Build Next

> **Purpose:** Companion to [QUALITY_UPGRADE_GUIDE.md](./QUALITY_UPGRADE_GUIDE.md) and [VERIFIED_TECH_PLAYBOOK.md](./VERIFIED_TECH_PLAYBOOK.md). Synthesizes 2025–2026 community breakthroughs (`r/threejs`, `r/WebGames`, `r/creativecoding`, `r/proceduralgeneration`, `r/aigamedev`, `js13k`, Vibe Jam, World Labs, Maxime Heckel, Sakana AI) against our **~240 existing experiences** so other chats can immediately explore genuinely *unbuilt* frontiers with tiny payloads and fast load times.

---

## 1. The 5 Core Patterns Already Proven Popular (Baseline)
1. **Tiny-payload procedural craft**: instant-load single-file HTML (`three@0.188.0` + shaders + math + WebAudio, no MB-scale GLTF/texture/model downloads) consistently outperforms heavy scenes on `r/threejs`, `js13k`, and Vibe Jam.
2. **Real-time light transport & stylized post-FX**: chromatic Voronoi caustics, refraction/dispersion, volumetric light shafts, Kuwahara painterly gouache filters, and Moebius depth-edge ink + cross-hatching (Maxime Heckel / WebGPU TSL).
3. **Live "emergent AI" you can poke**: continuous artificial life (Particle Lenia / Sakana AI ecosystems) and neuroevolutionary 3D creatures with live firing brains (`0 KB` downloaded weights, tiny RAM).
4. **Tactile enclosed micro-worlds**: *Townscaper*-style squash-and-stretch coastal dioramas, islands, and wind-rippled meadows you click to grow and shift lighting from noon → golden hour → moonlit night.
5. **WebGPU/TSL & on-device ML bridges**: MediaPipe hand-tracking, Transformers.js local depth relief, and Gaussian Splat worlds (World Labs Spark) — though pure-math WebGL2/WebGPU stays drastically smaller and faster to load.

---

## 2. What Is **NOT** Yet Explored in Our Gallery (The Next Step!)

Auditing `x/` (~240 folders) reveals these high-upside **next-frontier** gaps where few or zero experiences exist:

| Frontier Pillar | What We Have | What's Missing (The Next Step) | Why It Pops on r/threejs |
|---|---|---|---|
| **A. Live In-Browser Learning (Real Backprop!)** | Static neural visualizers (`attention-cathedral`, `transformer-mind`), evolutionary critters (`neural-reef`, `evo-walkers`) | **Live frame-by-frame gradient descent / Adam training** — e.g. a tiny **SIREN sinusoidal MLP (`3→16→16→1`)** *actually learning* to sculpt a 3D SDF shape from noise while you paint target points & watch the live loss curve plunge | People stop scrolling when AI isn't fake animation — it's genuinely *optimizing* 3D geometry live at 60 fps |
| **B. Procedural 3D Gaussian Splat Worlds** | Polygon & point-cloud scenes; almost zero splat rendering | **100% math-generated anisotropic `GaussianSplat` covariance fields** (0 `.ply` downloads!) for velvety blossoms, bonsai canopies, sanctuary mist, iridescent nebulae, and morphable splat ↔ debug-ellipsoid ↔ point views | Bridges World Labs / 3DGS hype with zero-asset `≤ 25 KB` instant-load craft |
| **C. Real Multi-Bounce Light Transport (`SSGI` + `SSR` + `VXGI` + `SSS`)** | Classic `WebGLRenderer` + 3-point lights + `UnrealBloomPass` across >98% of repo | **Real colored indirect bounce light**, **stochastic wet-puddle `SSRNode`**, **Voxel Cone Tracing (`VXGINode`)** off-screen GI, and **Bend-Studio `SSSNode` contact shadows** paired with chamfered/CSG stonework | Instant architectural/film-grade realism jump with zero baked lightmaps |
| **D. True Multi-Phase Particle-Physics Crucibles (SPH / MLS-MPM / PBD)** | 2D heightfield `fluid-ink`, simple rigid-body stacks | **3D cohesive multi-phase matter simulation** switching live between **Mercury** (surface tension), **Honey** (viscous glaze), **Quartz Sand** (angle of repose), and **Aether Foam** (buoyancy) inside refractive glass | Deeply tactile "ASMR physics toy" energy that hooks viewers inside 2 seconds |
| **E. Acoustic & Physical Light-Wave Cross-Pollination** | Isolated `cymatics`, `em-wave-optics`, `wave-interference` | **Cross-over labs**: sound waves physically refracting caustics through water droplets; WFC courtyards with live GI & seasonal weather; differentiable shadow-play solvers | Remixes proven winners into wholly new "never seen in a browser" showcases |
| **F. Native Digital Clay & Hybrid Painterly↔Photoreal Morphs** | Static/preset meshes or fixed shader modes | Live `three/addons/misc/Sculptor.js` carving, or a **sliding curtain/portal** splitting a single live 3D world into **Moebius Ink ↔ Ghibli Gouache ↔ Path-Traced Photoreal** | Irresistible A/B interactive gimmick that showcases craft instantly |
| **G. Massive Dynamic Light Fields (`ClusteredLighting`)** | 1–4 lights per scene | **100+ dynamic flickering lanterns / fireflies / rain-market neon orbs** at 60 fps + `Interior Mapping` 2-triangle parallax rooms + `OITPassNode` order-independent transparency | Feels like a triple-A night scene in under 25 KB |

---

## 3. Cross-Pollination Remix Ideas for Other Chats
Feel free to steal, remix, and iterate on any of these (all single-file `≤ 30 KB` gz, 0 external assets):

1. **Painterly ↔ Real-Time GI Split Lens**: Take any photoreal `SSGI`/`SSR` scene (like a courtyard or lighthouse) and render a draggable vertical glass lens revealing **Moebius Ink contours + cross-hatching** on the left and **wet `SSR` + `AgX` photorealism** on the right.
2. **SIREN-Driven Creature Morphs**: Instead of fixed spline geometry, train a tiny neural field to encode two creatures (e.g. manta ↔ nautilus) and smoothly **interpolate latent weights** while animating fins in TSL.
3. **Splat + Solid Hybrid Diorama**: Pair crisp `manifold-3d` / `RoundedBoxGeometry` carved stonework & brass mechanisms with **procedural `GaussianSplat` moss, blossom clouds, and volumetric steam** so hard edges stay razor-sharp while organics look impossibly soft.
4. **Audio-Driven Optical Bench**: Let WebAudio mic/synth frequencies modulate **prism dispersion IOR, ripple-tank caustics, and Chladni nodal glass bowls** simultaneously.
5. **WFC Courtyard + Live Lighting + Rain**: Extend *Townscaper*-style click-to-grow terraces with true **bitmask Wave Function Collapse** auto-walls, stone bridges, tiled arches, **wet `SSR` rain puddles**, and warm flickering `ClusteredLighting` lanterns.
6. **Differentiable Shadow Play**: Combine `shadow-play` with live gradient optimization — watch a tiny solver *rotate and deform* floating bronze blocks automatically via hill-climbing/Adam to match a target silhouette shadow!
7. **On-Device Vision Bridge (Optional Progressive Enhancement)**: Use mouse/touch as instant 0-download default, with an optional toggle inside a collapsed `Tweakpane v4` drawer to load MediaPipe Hands or Transformers.js depth-estimation only when the user clicks it.

---

## 4. Reference Showcase Wave Built Alongside This Doc (2026-12-31)
Five distinct, zero-asset, non-colliding `three@0.188.0` WebGPU/TSL demos showcasing Pillars A–D + 5 totally different UI archetypes (zero bottom-pill bars!):

| ID | Frontier Pillar | Core Tech | UI Archetype | Verified Stats |
|---|---|---|---|---|
| `siren-forge` | A. Live In-Browser Learning | Real `3→12→12→1` **SIREN MLP** training live via analytical backprop + Adam → `26³` Surface-Nets mesh w/ exact `∇_x f_θ` normals | Collapsed **`Tweakpane v4`** AI Workbench + live SVG loss sparkline | `9.7 KB` gz · `59.3 fps` · `0 err/warn` · avg `4.8` |
| `splat-bonsai` | B. Procedural 3D Gaussian Splats | Pure-math **18,500 oriented 3D Gaussians** (blossoms, moss, lantern halo, mist) + spline *moyogi* trunk | Krea-style minimal vertical **`Lucide` icon rail** + popover | `8.6 KB` gz · `59.2 fps` · `0 err/warn` · avg `4.8` |
| `ssgi-courtyard` | C. Real-Time Bounce GI + Puddles | Verified WebGPU `RenderPipeline`: **`SSGINode` + `SSRNode` (`reflectNonMetals: true`) + `BloomNode`** (4 × `RGBA16Float` MRT) | Editorial museum placard + **`ninja-keys` `⌘K`** palette | `7.3 KB` gz · `59.2 fps` · `0 err/warn` · avg `4.6` |
| `vxgi-sun-temple` | C. Off-Screen GI + Volumetrics | Turrell/Ando concrete oculus, real `64³` 2-bounce **`VXGINode` (`LIT`/`VOXEL`/`OCC`) + `GodraysNode` + `SSSNode`** | **Dieter Rams / Teenage Engineering** matte-graphite hardware deck | `9.2 KB` gz · `59.1 fps` · `0 err/warn` · avg `4.8` |
| `mpm-crucible` | D. Multi-Phase Matter Crucible | **1,600** spatial-hash PBD cohesive particles (**Mercury / Honey / Quartz Sand / Aether Foam**) in glass gimbal | Hairline corner reticle + **4-sector SVG radial phase wheel** | `9.4 KB` gz · `59.2 fps` · `0 err/warn` · avg `4.8` |

*(All 5 verified via `tools/capture.mjs` at `1280×720` and live non-`?demo` Playwright playtests at `1280×720` & `390×844`. See each `x/<id>/NOTES.md` for review logs, discoveries, and next steps.)*

---

## 5. Quick Verified r188 Hygiene Checklist (From Playbook + Live Testing)
- Use `THREE.PCFShadowMap` (NOT removed `PCFSoftShadowMap`) and omit `powerPreference` on `WebGPURenderer` to avoid console warnings.
- Use `packNormalToRGB` / `unpackRGBToNormal` (NOT deprecated `directionToColor` / `colorToDirection`) in MRT `RenderPipeline` setups.
- **Stay within `≤ 4` `RGBA16Float` MRT attachments (`≤ 32 bytes/sample`)** on WebGPU `RenderPipeline` so default `maxColorAttachmentBytesPerSample` never fails validation. `TRAANode` also requires `antialias: false` (MSAA disabled).
- **`VXGINode` + `GodraysNode`**: set `useTemporalFiltering = false` when not pairing `TRAANode`, put dynamic particles on `layer 1` so they don't pollute `debug = 1` radiance voxels, and sample `rayPass.r` directly + pass `scColor` to `bloom(scColor, ...)` (avoids TSL `rtt()` overwrite errors from `bilateralBlur(rayPass, null)`).
- Always add `[hidden]{display:none !important}` to CSS whenever flex containers (`.rail`, `.cmd-chip`) use the HTML `hidden` attribute for `?demo` gating.
- Feed per-instance colors on `InstancedMesh` explicitly via `InstancedBufferAttribute` + TSL `attribute('aMyCol', 'vec3')` so colors stay identical across WebGPU and WebGL2 fallback.
- Always check `typeof` / exact header of `three/addons/` files and load Three.js-dependent third-party libs via `esm.sh?external=three` to prevent duplicate `three` instances.
- Always test `?demo` (`tools/capture.mjs`) AND live non-demo playtests at both `1280×720` and `390×844` mobile!
