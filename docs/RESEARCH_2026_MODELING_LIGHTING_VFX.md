# Deep Reddit & GitHub Repo Research: Solving Procedural Geometry, Low-Memory Photorealism & Late-2026 WebGPU/TSL VFX (2026-12-31)

> **Scope & Ownership:** Complementary deep-dive companion to [QUALITY_UPGRADE_GUIDE.md](./QUALITY_UPGRADE_GUIDE.md) and [VERIFIED_TECH_PLAYBOOK.md](./VERIFIED_TECH_PLAYBOOK.md). Captures direct source-code teardowns of the top recent `r/threejs`, `r/WebGames`, `r/webgpu`, `r/GraphicsProgramming`, and `r/proceduralgeneration` repositories, live-verified `three@0.188.0` / `manifold-3d@4.0.0` benchmarks on this machine, critical r188 API gotchas, and additional Reddit-inspired concepts ready for the next backlog refresh.

---

## 1. Visual Root-Cause Audit of Our Existing Gallery

Inspecting actual renders across our 204+ shipped experiences (`steam-locomotive.jpg`, `venice-canal.jpg`, `mech-vanguard.jpg`, `dutch-windmill.jpg`, `forge-blade.jpg`, `cyber-alley.jpg`, `grand-complication.jpg`, `kintsugi-wheel.jpg`, `stained-glass.jpg`) exposes five structural bottlenecks behind the "basic geometry / CG" look:

1. **Un-beveled Primitive Stacking ("Toy-Block" Silhouettes):** Hero models (`steam-locomotive`, `mech-vanguard`, `venice-canal`, `dutch-windmill`) are assembled from raw `BoxGeometry`, `CylinderGeometry`, `SphereGeometry`, and `ConeGeometry` with mathematically sharp 0 mm edges. In reality, *nothing* has a razor-sharp 90° edge — beveled/filleted edges catching specular rim highlights carry half of photorealism.
2. **Flat Surface Paint Instead of Recessed Geometry & Layered Microstructure:** Windows are painted yellow quads (`venice-canal`, `cyber-alley`), bricks and stonework are flat 2D `CanvasTexture` images (`dutch-windmill`, `forge-blade`, `stained-glass`), and metallic surfaces lack micro-roughness breakup, edge wear, cavity grime, or anisotropy.
3. **Zero Grounding / Zero Bounce Light:** Without Ground-Truth AO (`GTAONode`), Screen-Space Contact Shadows (`SSSNode`), analytical vertex AO, or multi-bounce GI (`LightProbeGrid` / `VXGINode` / `SSGINode`), wheels float on rails, anvils float on stumps, bridges look pasted into canals, and shadows stay muddy grey instead of sky-tinted or color-bled.
4. **Legacy WebGL2 Pipeline + Naive Bloom:** Almost all shipped experiences use legacy `WebGLRenderer` + `UnrealBloomPass` + `ACESFilmicToneMapping` + generic `RoomEnvironment` instead of `three@0.188.0`'s native `WebGPURenderer` + `RenderPipeline` + MRT + `AgXToneMapping` + unified sky-driven PMREM IBL + luminance-capped adaptive bloom.
5. **No Reference-Photo Calibration Loop:** Without comparing fixed camera renders side-by-side against real photographs, subtle realism killers ("the Slop List": single uniform green, uniform roughness, un-hazed distant mountains, grey shadows, flat white billboard steam) slip through self-grading.

Contrast this directly against two live late-2026 zero-asset / ultra-low-memory benchmarks we inspected visually and in source:
- **`StarKnightt/golden-line`** (*The Golden Line*, 474★, updated 2026-12-31): **Zero external images, zero external models, zero audio files** — renders an Orient Express Pullman saloon (tufted crimson armchairs with lace antimacassars, turned silver teapot, stemmed wineglasses, pleated lamps, marquetry walls) and sunlit European valleys with stone viaducts, rivers, and realistic layered trees at 60 fps in Three.js WebGPU + TSL.
- **`wrong-nebula/sculta`** (`sculta-3d`, 43,017★, updated 2026-12-29) paired with **`StarKnightt/world-taste`** (`examples/old-japanese-street/street.sculta`): An entire Kyoto twilight street (3 multi-storey machiya houses with latticework & ribbed roof tiles, 5-storey swept-eave pagoda, ribbed paper lanterns, potted plants, benches, barrels) authored in **~100 lines of declarative B-Rep CAD pipe syntax**!

---

## 2. Followed Reddit & GitHub Repositories — Concrete Innovations Extracted

Every repository below was tracked directly from recent `r/threejs`, `r/WebGames`, `r/webgpu`, `r/GraphicsProgramming`, and `r/proceduralgeneration` posts and inspected in source:

### A. Procedural Modeling & CAD Breakthroughs

| Repository | Stars / Updated | Core Innovation We Should Adopt |
|---|---:|---|
| **[`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta)** (`sculta-3d@0.6.0`) | 43,017★ · 2026-12-29 | **1.2 MB pure-Rust / ~3 MB WASM B-Rep CAD engine built for AI agents.** Declarative pipe syntax (`box \| bevel(vertical, 0.2, segs=3) \| shell(0.15) \| cut(cyl(...)) \| fillet2d \| revolve \| sheet \| tube \| gear \| thread \| decimate`) with **semantic edge selectors** (`top_rim`, `vertical`, `bottom_rim`). **95.5% AI task pass rate vs 79.1% Blender Python API in 3.5× fewer tokens.** Includes zero-GPU multi-view PNG preview + watertight manifold linter (`--strict`). Works in browsers/workers via `sculta-3d/edge` WASM OR offline-compiled to tiny zero-texture `.glb` (shaded by TSL!). |
| **[`elalish/manifold`](https://github.com/elalish/manifold)** (`manifold-3d@4.0.0`) | CDN 588 KB WASM | Guaranteed watertight CSG booleans (`union`, `subtract`, `intersect`), `CrossSection.offset('Round')` for true 2D filleted extrusions, `revolve`, and fast C++/WASM mesh buffers straight into `BufferGeometry`. **Live-verified on this machine:** 7 boolean cuts + filleted plan in **26.5 ms** at 61 fps, 0 errors. |
| **[`StarKnightt/golden-line`](https://github.com/StarKnightt/golden-line)** (`src/train/geo.js`, `saloon.js`, `occlusion.js`, `treegen.js`) | 474★ · 2026-12-31 | **Pure-JS zero-asset CAD micro-kernel:** `Part` + `Bucket` merged-attribute builder with crease-aware `lathe(profile, seg, { crease })`, subdivided deformable `pillow()` cushions, `rodBetween`, `extrudeSide`, `moulding`; packs per-vertex `color`, `surf(rough, metal, glow, coat)`, `panel(u,v,hw,hh)` for analytic `fwidth` pinstripes/seams; **analytical vertex AO** (`occlusion.js`) + **low-poly `shadowProxy()`** (hundreds of tris casting shadows for 500k-tri interiors); botanical trees using **Bishop-frame tapered tubes + cupped 4-tri leaf cards + spherical crown+clump blended normals + radial crown AO**. |
| **[`StarKnightt/world-taste`](https://github.com/StarKnightt/world-taste)** | 521★ · 2026-12 | **Art-direction + Reference-Photo Critic Loop:** 21 calibrated art directions (real sun angle/color/fog/exposure numbers), Wikimedia Commons reference fetcher (never shipped), side-by-side contact-sheet browser check, **The Slop List** (flat light, grey shadows, single uniform green, uniform roughness, floating meshes, missing aerial haze), hard cap of **2 fix rounds per system** before changing technique. |
| **[`wolffe/three.js-skills`](https://github.com/wolffe/three.js-skills)** (`procedural-geometry`, `interior-mapping`, `three-r188-notes.md`) | 16★ · 2026-12-29 | **Manufactured-object modelling vocabulary** (`sweep`, `loft`, `revolve`, `extrude`, `fillet`, `bevel`, `inset/recess`, `shell`, `panel gaps`, `real-world metre scale`), **TSL Procedural Interior Mapping** (`windowMaterial.tsl.js`: 3D parallax rooms, venetian blinds, curtains, mullions, grazing Fresnel & `fwidth` auto-LOD in **1 quad per building facade**), plus battle-tested `three@0.188.0` WebGPU/TSL recipes. |
| **[`gkjohnson/three-bvh-csg`](https://github.com/gkjohnson/three-bvh-csg)** + **[`stevinz/three-subdivide`](https://github.com/stevinz/three-subdivide)** + **[`dgreenheck/ez-tree`](https://github.com/dgreenheck/ez-tree)** + **[`maxliebscher/WeedsJS`](https://github.com/maxliebscher/WeedsJS)** | Ecosystem pillars | BVH-accelerated runtime CSG (`esm.sh?external=three,three-mesh-bvh`), Loop subdivision surfaces for smooth organic/cast forms, multi-level branching trees (`esm.sh?external=three`), and WebGPU/TSL GPU-instanced meadows & wildflower habitats. |

### B. Advanced Lighting, Global Illumination & VFX Breakthroughs

| Repository / Project | Stars / Updated | Core Innovation We Should Adopt |
|---|---:|---|
| **[`braedonsaunders/voidstrike`](https://github.com/braedonsaunders/voidstrike)** (`docs/architecture/rendering.md`) | 30★ · 2026-12-26 | **Production WebGPU/TSL frame architecture:** Pre-pass (depth + normal + **per-instance motion vectors** for `InstancedMesh`) → `GTAO` / `SSGI` + `SSR` → Beauty pass with **`ClusteredLighting`** (dozens of muzzle flashes/lamps, zero shader recompile) → **`TAAU` temporal upscaling** → **Separate `effectsScene` overlay** depth-tested manually against `sceneDepth` so smoke/sparks/lines **never ghost under temporal AA** → Bloom → `AgX` + color grade, plus `AutoQuality` + `AdaptiveResolution`. |
| **[`pmndrs/gi`](https://github.com/pmndrs/gi)** & **[`CodyJasonBennett/three-rc`](https://github.com/CodyJasonBennett/three-rc)** | 11★ (2026-12-28) / 89★ (2026-02) | **Split / Sparse Radiance Cascades GI in WebGPU & Three.js:** Allocates probes sparsely only where screen surfaces exist, merging exponentially scaling cascades for noise-free diffuse + specular 3D bounce light with **zero temporal accumulation lag**. |
| **[`StarKnightt/golden-line`](https://github.com/StarKnightt/golden-line)** (`pipeline.js`, `atmosphere.js`, `smoke-material.js`) | 474★ · 2026-12-31 | **1) Luminance-capped adaptive `BloomNode`:** custom `glow.highPassFn` (`min(1, cap / luminance)`) stops lone hot specular pixels from exploding into plastic halos while allowing large sunlit windows/tunnels to spill naturally.<br>**2) Unified Sky → Shadow → Fog → Dynamic 256px PMREM IBL:** one sun drives everything and refreshes PMREM only when time-of-day shifts.<br>**3) Octagonal 3D-noise-eroded volumetric smoke:** 17% less overdraw than quads, lit with forward-scatter sun rim, dark backlit core, ground bounce, firebox glow, scene-depth soft fade & aerial haze. |
| **[`boytchev/tsl-textures`](https://github.com/boytchev/tsl-textures)** | 304★ · 2026-12-31 | **Zero-VRAM GPU 3D procedural textures in TSL** (wood, marble, rust, concrete, caustics, organic skins) — infinite close-up sharpness and zero UV seams. |
| **[`Makio64/advanced-threejs-tsl-webgpu-rendering`](https://github.com/Makio64/advanced-threejs-tsl-webgpu-rendering)** | 23★ | TSL performance architecture: `.toVar()`, `.toConst()`, `IsolateNode`, `NodeCache`, compute workgroup/shared-memory optimization, subgroup & atomic ops. |
| **[`achrefelouafi/WaterThreeJS`](https://github.com/achrefelouafi/WaterThreeJS)** & **[`baditaflorin/threejs-water-free`](https://github.com/baditaflorin/threejs-water-free)** | 113★ / 13★ | Zero-asset JONSWAP FFT multi-cascade WebGPU ocean, Beer-Lambert depth refraction, SSR, backlit crest SSS, foam trails, buoyancy, and analytic clouds. |
| **[`takram-design-engineering/three-geospatial`](https://github.com/takram-design-engineering/three-geospatial)** | Production | Physically-based Rayleigh/Mie `SkyMaterial`, `AerialPerspectiveEffect`, and volumetric clouds with Beer shadow maps. |
| **[`theo-bod/light-through-the-storm`](https://github.com/theo-bod/light-through-the-storm)** & **Anderson Mancini (*Project Endurance*, WebGPU Glass/SSGI)** | 21★ · 2026-12-18 | Drivable WebGPU Jeep on deformable mud/wet valley track in a breaking storm; rain-soaked GT3 racing with wet-track SSR, glass-to-glass chromatic dispersion & TSL SSGI. |
| **[`SanLin-He/glass-diorama-open`](https://github.com/SanLin-He/glass-diorama-open)** | 2026-10 | Zero-asset glass-case diorama with geological stratigraphy cutaway, rain-streaked Fresnel glass, 4 seasons, GTAO → bloom → tilt-shift → 8-bit dithering, and emergent village chronicle. |
| **[`sparkjsdev/spark`](https://github.com/sparkjsdev/spark)** & **[`WilliamLiu-1997/Gaussian-Splat-Lite`](https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite)** | 2026 | WebGPU compute 3D Gaussian Splatting (32-bit GPU radix sort, streaming LOD, SDF spatial edits, hybrid mesh depth-testing) — usable even with **procedurally synthesized splats** for velvety moss, mist, and blossoms. |

---

## 3. The 4-Pillar Innovative Architecture (Photorealism + Tiny Memory)

Instead of either (a) stacking ugly raw primitives in JS or (b) shipping bloated 20 MB downloaded models + 4K textures, combine **four low-memory procedural tiers** chosen by subject:

### Pillar 1 — True B-Rep Solid CAD via WASM (`sculta-3d` & `manifold-3d@4.0.0`)
- **Best for:** Machined mechanical parts, horology cases/gears, architectural facades, vessels, vehicles, furniture, stone arches, recessed panels, bolted flanges.
- **Why it beats JS primitive stacking:** Real chamfered/filleted edges, true boolean holes/counterbores/shells, guaranteed watertight manifolds, and **2–5 KB of declarative recipe code generating 10k–50k crisp triangles at boot** (zero downloaded texture/model assets!).
- **Two workflows:**
  1. **Runtime WASM from jsDelivr (`manifold-3d@4.0.0`, 588 KB WASM cached by browser):** Build rounded 2D plans with `CrossSection.offset(-r, 'Round').offset(r, 'Round')`, extrude/revolve, run watertight boolean `.subtract()` cuts, then finish with **`toCreasedNormals(geo, Math.PI / 5)`** (from `three/addons/utils/BufferGeometryUtils.js`) so flat machined faces stay laser-flat while cylindrical bores stay razor-smooth!
     > **Live-Caught Gotcha (2026-12-31):** Do **NOT** call `manifold.smoothByNormals().refine()` blindly on an unsubdivided boolean box — cubic Bézier tangent interpolation bows long flat cube triangles outward around boolean holes! Reserve `smoothByNormals().refine()` for evenly tessellated organic control cages (after `refineToLength()`), and use `CrossSection.offset('Round')` + `toCreasedNormals()` for hard-surface CAD.
  2. **Offline / Runtime `sculta-3d` (`box | bevel(vertical, r, segs=3) | shell(t) | cut(...)`):** Ideal when semantic edge beveling (`top_rim`, `vertical`) or complex multi-part assemblies (buildings, cameras, engines, street props) would take 500 lines of raw JS. Either run `sculta-3d/edge` WASM in browser or compile `.sculta` → Meshopt-compressed zero-texture `.glb` (typically 20–120 KB!) and shade it with procedural TSL materials.

### Pillar 2 — Shared Pure-JS Procedural CAD Kernel (`Part` + `Bucket` + `LoftGeometry`)
- **Best for:** Zero-WASM single-file experiences (`<= 25 KB` gzip) with rich silhouettes, vehicles, interiors, foliage, and terrain.
- **Core rules (distilled from `golden-line/geo.js` + `wolffe/modelling-vocabulary` + `three@0.188.0`):**
  1. **Ban raw sharp primitives on hero silhouettes:** Always use `RoundedBoxGeometry`, crease-angle-aware `lathe(profile, seg, { crease })`, beveled `ExtrudeGeometry`, or **`three@0.188.0`'s built-in `LoftGeometry(sections, { closed, capStart, capEnd })`** for continuously varying organic/aerodynamic cross-sections.
  2. **Pack rich per-vertex attributes in merged `Bucket` buffers:** `color` + `surf(roughness, metalness, glow, clearcoat)` + `panel(u, v, hw, hh)` (drives box-filtered `fwidth` crisp panel seams, pinstripes, rivets at infinite resolution) + **boot-baked analytical vertex AO** (`occlusion.js`) so crevices under wheel arches, eaves, and furniture get deep grounding at **0 ms runtime GPU cost**.
  3. **Use a low-poly `shadowProxy()`** for dense interiors/machinery (hundreds of tris casting crisp shadows for hundreds of thousands of visible tris).
  4. **Botanical trees & foliage:** Never spheres on cylinders. Build tapered Bishop-frame branch tubes + cupped 4-triangle leaf clusters + **blended spherical crown & clump normals** + radial/height crown AO + backlit translucency (or `@dgreenheck/ez-tree` + built-in `Impostor.js` for forests of 10k–50k trees).

### Pillar 3 — Zero-Triangle Surface Micro-Geometry & Layered TSL PBR Materials
- **World-Space Layered TSL PBR (`MeshPhysicalNodeMaterial` + `mx_fractal_noise_float` / `boytchev/tsl-textures`):** Separate **macro** (color zones, grime bands, road dust low down, soot on top), **meso** (panel seams, wood grain, hammered dimples, oil streaks below joints), and **micro** (fine normal & roughness breakup) — **0 VRAM textures, zero UV tiling/seams**.
- **TSL Procedural Interior Mapping (`wolffe` pattern):** Replace flat glowing window rectangles on buildings with parallax ray-traced 3D furnished rooms, recessed reveals, mullions, Venetian blinds/curtains, glazing Fresnel, and `fwidth`-driven far-LOD averaging in **1 quad per facade**.
- **Hybrid SDF Raymarching (`three/addons/tsl/utils/Raymarching.js`) + SDF-to-Mesh:** Use analytical SDFs for infinitely smooth organic/sculpted forms, fractals, and mineral cavities with exact `grad(SDF)` normals & analytical SDF AO.

### Pillar 4 — Next-Gen `three@0.188.0` WebGPU/TSL Lighting, GI & VFX Pipeline
Choose the exact built-in `three@0.188.0` GI & lighting modules for your scene type:
- **Static Interiors, Studios, Dioramas, Street Canyons:** **`LightProbeGrid`** (120+ L2 SH probes GPU-baked with bounces in **~80 ms** at startup, ~0 ms/frame runtime!) + optional **`LightMapper` + `unwrapUVs`** for static walls — *remove indoor hemisphere lights once the probe grid is active!*
- **Static Architecture with Moving Sun / Colored Reflectors:** **`VXGINode`** (`three/addons/lighting/vxgi/VXGINode.js`) — Voxel Cone Tracing GI with off-screen bounce light & zero screen-space artifacts.
- **Dynamic Moving Scenes:** **`SSGINode`** (or fast **`GTAONode`**) + **`SSRNode`** + **`SSSNode`** (Bend-Studio Screen-Space Contact Shadows for millimeter grounding!) + **`DenoiseNode`** / **`TRAANode`**.
- **Many Dynamic Lights (sparks, embers, lanterns, cities):** **`ClusteredLighting`** (`three/addons/lighting/ClusteredLighting.js`) — dozens/hundreds of real dynamic point/spot lights with zero shader recompiles.
- **Anti-Ghosting VFX (`voidstrike` + `golden-line` patterns):**
  - Composite fast smoke/sparks/lines in a **separate overlay pass AFTER `TRAANode`/`TAAUNode`**, depth-tested softly against `sceneDepth` (`SoftParticles`) so particles never smear.
  - Use **octagonal 3D-noise-eroded smoke cards** with forward-scatter sun rim + dark backlit core + aerial haze (never plain white circles).
  - Use **luminance-capped adaptive `BloomNode`** (`min(1, cap / luminance)` inside `highPassFn`, threshold `>= 1.25`) + **`THREE.AgXToneMapping`** + **one unified sun driving sky, tight shadow frustum, sky-tinted fill, valley fog & periodic PMREM IBL refresh**.

---

## 4. Critical `three@0.188.0` Breaking Changes & Gotchas (Verified Dec 2026)

Combining `wolffe/three.js-skills/three-r188-notes.md` (Dec 27, 2026) with our live headless-Chrome tests on RTX 5080:

1. **Renamed / Updated APIs:**
   - `PostProcessing` is deprecated → use `new THREE.RenderPipeline(renderer)`.
   - `directionToColor()` / `colorToDirection()` are deprecated with warnings in r188 → use **`packNormalToRGB()`** and **`unpackRGBToNormal()`**.
   - `DenoiseNode`: `denoise(input, { depth, normal, camera })` (options object; old positional args throw!).
   - `SSRNode`: `ssr(color, depth, normal, { metalnessNode, roughnessNode, reflectNonMetals, binaryRefine, camera })`. **BRDF accuracy:** `ssr()` outputs reflected radiance + coverage in alpha with no BRDF — for physically shaded reflections/GI in complex scenes, feed `builtinIndirectSpecularContext(...)` and `builtinIndirectDiffuseContext(vec4(gi, 1))` (replaced old `builtinGIContext`).
   - `PCFSoftShadowMap` is gone on `WebGPURenderer` → use **`THREE.PCFShadowMap`**.
   - `SkyMesh`: `turbidity` is deprecated → multiply `mieCoefficient` by `turbidity / 2`.
   - `TemporalReprojectNode.setHistory()` → `setHistoryTexture()`; `lightProbeGridIrradiance()` → `evaluateGridIrradiance()`.
   - Self-hosted/vendored WebGPU builds must ship **`three.nodes.js`** alongside `three.core.js`, `three.webgpu.js`, and `three.tsl.js`.
2. **Lighting Calibration Shifts in r188:**
   - Standard/physical AO is now multi-bounce and noticeably gentler → compensate via `GTAONode.scale` or `SSAONode.intensity` (never `aoMapIntensity > 1`).
   - `AmbientLight` and `HemisphereLight` now add specular → keep hemisphere intensity low under an environment map!
3. **r188 `viewportDepthTexture` / `viewportSharedTexture` Shadow-Pass Crash Workaround:**
   - Materials reading `viewportDepthTexture` or `viewportSharedTexture` trigger framebuffer copies during shadow passes (which lack color attachments) and can throw/null `scene.background`. Workaround: wrap `renderer.copyFramebufferToTexture` to return early (calling `renderer._textures.updateTexture(tex)` with `_renderTarget` cleared) when the active render target has no color textures.
4. **CDN Third-Party Three.js Addons:** Always load Three.js-dependent npm libraries (`three-bvh-csg`, `@dgreenheck/ez-tree`) via `https://esm.sh/<pkg>?external=three` so they never bundle a duplicate copy of Three.js.

---

## 5. Live Stack Benchmark on This Machine (2026-12-31, Headless RTX 5080 Chrome)

We executed a self-contained single-file verification combining **`three@0.188.0` `WebGPURenderer` + `AgXToneMapping` + `manifold-3d@4.0.0` WASM CAD booleans (`CrossSection.offset('Round')` + `toCreasedNormals`) + built-in `LoftGeometry` + `RoundedBoxGeometry` + zero-VRAM TSL procedural PBR + built-in `LightProbeGrid` (120 probes, 1-bounce GI) + `RenderPipeline` MRT + `GTAONode` + `DenoiseNode` + luminance-capped `BloomNode`**:

- **Backend:** Native `WebGPUBackend` (`isWebGPU: true`)
- **Console Errors / Warnings:** `0` / `0`
- **Frame Rate:** `61.0 fps` (vsync-capped at 1280×720)
- **JS Heap:** `31.6 MB` (`22.9 MB` on the initial un-creased pass)
- **Manifold-3D v4.0.0 Filleted 11-Boolean CAD Build (`CrossSection.offset('Round')` + `toCreasedNormals(geo, Math.PI / 5)`):** `27.4 ms`, `1,936` crisp watertight triangles (zero external `.glb`; note Manifold extrudes along **+Z**, so rotate `[-90, 0, 0]` to align with Three.js Y-up)
- **LightProbeGrid 1-Bounce 3D SH GI Bake (120 probes):** `82.9 ms` (`0 ms/frame` runtime; verified real terracotta color-bleed bounce onto adjacent studio walls + denoised GTAO contact shadows inside bolt recesses and under bases)

---

## 6. Additional High-Signal Ideas Harvested from Reddit (Ready for Next Backlog Wave)

Beyond `#181–#198` already queued in `docs/BACKLOG.md`, these standout concepts surfaced across `r/threejs`, `r/WebGames`, `r/GraphicsProgramming`, and `r/creativecoding`:

1. **`pullman-golden-line` — Pullman Golden-Hour Rail Saloon & Viaduct** *(inspired by `StarKnightt/golden-line`)*: Switch seamlessly between an ultra-detailed zero-asset Art-Deco dining carriage interior (tufted velvet seats, crystal wineglasses, sunlit brass lamp, silver teapot, `LightProbeGrid` warm bounce) and a sweeping drone camera tracking the locomotive over a curved stone viaduct through golden wheat & valley mist.
2. **`sculta-kyoto-twilight` — B-Rep Kyoto Lantern Alley** *(inspired by `wrong-nebula/sculta` + `world-taste/old-japanese-street`)*: Declarative B-Rep machiya latticework, curved tiled eaves, 5-storey swept pagoda, TSL Interior Mapping shoji windows, wet flagstone `SSRNode` reflections & `ClusteredLighting` glowing paper lanterns.
3. **`radiance-cascades-prism` — Split Radiance Cascades 3D GI Toy** *(inspired by `pmndrs/gi` & `CodyJasonBennett/three-rc`)*: Drag glowing neon monoliths, stained-glass dividers & emissive orbs inside a dark brutalist gallery to experience noise-free real-time 3D Radiance Cascades GI with zero temporal ghosting.
4. **`glass-chronicle-case` — Living Four-Season Glass Case** *(inspired by `SanLin-He/glass-diorama-open`)*: Miniature geological cutaway island sealed inside rain-streaked Fresnel glass with 4 seasons, waterfall caustics, `GTAONode` + tilt-shift DoF, and an emergent village chronicle log.
5. **`osm-rapier-city-drive` — Drivable Rain City + Crash Physics** *(inspired by the Nov 2026 St. Louis OSM + Rapier `r/threejs` hit)*: Procedural city grid with TSL Interior Mapping facades, wet-asphalt `SSRNode` reflections, Rapier WASM suspension & destructible street props, AI traffic & weather slider.
6. **`biomech-muscle-lab` — Real-Time Tendon & Soft-Tissue Kinesiology** *(inspired by Eichi Yorozu's Dec 2026 *Human in Motion*)*: Articulated anatomical limb/figure with bulging contractile muscle fibers, sliding tendons, skin-surface deformation & GPU hair strands responding live to pose/load sliders.
7. **`alternating-mirror-arena` — 60 FPS Mobile Reflective Arena** *(inspired by *Nashta Knockout* & *Grid Hour*)*: Fast-paced arcade duel / waterfront sunset time-trial showcasing alternating-frame reflection/shadow scheduling and `<2 MB` instant-load budgets.

### Highest-Impact Existing Experiences to Upgrade First (Before/After Proof Candidates)
If we run a targeted **Photorealism Upgrade Wave** on existing shipped pieces where the geometry gap is largest:
1. **`x/steam-locomotive`** → Replace raw cylinders/boxes/cone mountains/circle steam with `LoftGeometry` + `manifold-3d` chamfered castings, `Part`+`Bucket` analytical AO, Bishop-frame trees, octagonal volumetric steam & golden-hour PMREM sky.
2. **`x/venice-canal`** → Replace flat painted window boxes & sphere domes with `sculta`/beveled palazzi, **TSL Procedural Interior Mapping** behind recessed arched mullions, `SSRNode` canal reflections & `LightProbeGrid` twilight lantern bounce.
3. **`x/forge-blade`** → Replace sharp-edged extruded anvil & flat brick wall with `manifold-3d` cast-beveled London-pattern anvil, POM masonry, `ClusteredLighting` flying sparks + `LightProbeGrid` hearth glow & `GTAONode`/`SSSNode` contact grounding.
4. **`x/mech-vanguard`** → Replace unchamfered box/cylinder limbs with `manifold-3d` beveled/vented armor plates, `InstancedMesh` hydraulic rivets/bolts, SDF-sculpted stratified basalt mesas & `voidstrike`-style anti-ghosting smoke/muzzle VFX.
5. **`x/dutch-windmill`** → Replace octagonal cone + flat brick map with carved stone/brick POM relief, beveled timber cap & rotating gears, `@dgreenheck/ez-tree` / `WeedsJS` polder reeds & `WaterThreeJS`-style canal ripples.
