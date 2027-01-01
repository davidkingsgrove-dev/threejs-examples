# ThreeJS Experiments — Quality, UI, Photorealistic Geometry & VFX Upgrade Guide (2026-12-31)

> **Live-Verified Technical Addendum:** Always pair this guide with **[VERIFIED_TECH_PLAYBOOK.md](./VERIFIED_TECH_PLAYBOOK.md)** — it contains headless-Chrome-tested `three@0.188.0` WebGPU/TSL `RenderPipeline` templates, critical runtime trap fixes (`SSRNode` options-object signature, `esm.sh?external=three` rule for `three-bvh-csg`/`ez-tree`, `dialkit` React-only note, `SSSNode` = Contact Shadows), and built-in r188 modules (`LoftGeometry`, `VXGINode`, `GodraysNode`, `ClusteredLighting`, `Sculptor`, `Impostor`, `GaussianSplat`).

**Purpose:** Durable shared standard for all ThreeJS Experiment chats and automation runs after reviewing 204 shipped experiences and researching the best recent work across `r/threejs`, `r/WebGames`, `r/aigamedev`, `r/proceduralgeneration`, `r/creativecoding`, `r/UI_Design`, Codrops, and GitHub.

**Core problems identified in the gallery:**
1. **Identical bottom-pill UI everywhere:** Nearly every experience draws the same dark translucent rounded-rect pill row at the bottom of a 2D canvas HUD + top-left serif box + top-right telemetry badge.
2. **Basic primitive-stacked geometry:** Too many hero objects are still un-beveled `BoxGeometry` / `CylinderGeometry` / `SphereGeometry` stacks (e.g., blocky mechs, lollipop sphere trees, sharp 90° anvils/buildings, flat untextured silos) with sharp CG seams and flat lighting.
3. **Under-used Three.js `0.188.0` WebGPU, TSL & modern VFX:** Almost all experiences still rely on legacy `WebGLRenderer` + basic `UnrealBloomPass` + 3-point lights, leaving native `WebGPURenderer`, `TSL`, `GTAONode`, `SSGINode`, `SSRNode`, `TRAANode`, `AgXToneMapping`, volumetric lighting, and compute shaders largely untapped.

---

## 1. Breaking the Bottom-Pill UI Monotony

### Rule: Retire the default bottom-pill bar
**Do NOT default to a row of dark rounded text pills along the bottom edge.** Every experience must choose a UI archetype that fits its world, keep the default viewport **>= 90% unobstructed 3D art**, and separate:
- **`?demo` video overlay (drawn in WebGL/WebGPU canvas or `@pmndrs/uikit`):** Only a crisp editorial title card and (when essential for a game) minimal score/telemetry. Never clutter demo captures with button rows.
- **Interactive controls (normal play):** Crisp HTML/CSS/SVG + safe zero-build ESM CDN UI libraries (external CDN libs do **not** count toward the `<= 30 KB` own-code gzip budget!). Collapse secondary tuning panels by default into a clean icon trigger.

### Vetted Safe ESM CDN UI Libraries (Zero Build Step)
Always verify zero console/network errors in Playwright after importing:

| Library | Best For | Safe CDN Import (ESM) |
|---|---|---|
| **Tweakpane v4** | Collapsible studio parameter inspectors, sliders, color pickers, live monitors | `https://cdn.jsdelivr.net/npm/tweakpane@4/+esm` |
| **Tweakpane Plugins** | FPS/interval sparklines (`essentials`), lens focal rings (`camerakit`), wide-gamut OKLCH, cosine gradients | `https://cdn.jsdelivr.net/npm/@tweakpane/plugin-essentials/+esm` · `@tweakpane/plugin-camerakit` · `tweakpane-plugin-cosine-gradient` |
| **DialKit** | Josh Puckett's 2026 floating studio panel (auto-detected sliders, springs, spatial pads, presets, timelines) | `https://esm.sh/dialkit` (or minimal CSS/JS spring-panel clone) |
| **@pmndrs/uikit + @pmndrs/pointer-events** | **True 3D spatial flexbox UI rendered inside Three.js** (museum placards, cockpit glass panels, world-space buttons — automatically captured in MP4!) | `https://cdn.jsdelivr.net/npm/@pmndrs/uikit@1/+esm` + `https://cdn.jsdelivr.net/npm/@pmndrs/pointer-events@1/+esm` |
| **Shoelace (Web Awesome)** | Accessible native Web Component sliders, drawers, icon buttons, segmented toggles, tooltips | `https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.15.0/cdn/shoelace-autoloader.js` (+ dark/light theme CSS) |
| **Lucide Icons** | Crisp minimalist SVG icons so controls aren't walls of ALL-CAPS text | `https://cdn.jsdelivr.net/npm/lucide@latest/+esm` |
| **webaudio-controls / NexusUI** | Tactile knurled rotary knobs, faders, XY pads, step sequencers, oscilloscopes for instruments & audio-reactive toys | `https://cdn.jsdelivr.net/npm/nexusui/+esm` or `webaudio-controls` web components |
| **ninja-keys** | `Cmd/Ctrl+K` Spotlight command palette for presets, camera bookmarks, quality toggles without permanent UI chrome | `https://cdn.jsdelivr.net/npm/ninja-keys/+esm` |
| **lil-gui** | Ultra-tiny fallback parameter folder drawer | `https://cdn.jsdelivr.net/npm/lil-gui@0.21/+esm` |

### 6 Distinct UI Archetypes (Inspired by Top AI & Creative-Coding Reddit Showcases)
Pick the archetype that belongs to the experience — vary them across any batch/collection:

1. **Teenage Engineering / Dieter Rams Hardware Rack** *(horology, synths, mechanical, audio, labs)*
   - Matte warm-gray/graphite corner module (`border-radius: 6px`), crisp 1px grid dividers, knurled rotary knobs (`NexusUI`/SVG), tactile orange/amber LED toggle switches, monospace dot-matrix readout.
2. **Liquid Glass Floating Action Island + Collapsible Sheet** *(art, water, glass, botanical, luxury, AI shaders)*
   - Collapsed by default to a tiny 2–3 icon floating corner pill (e.g., Lucide `SlidersHorizontal`, `Camera`, `Volume2`) with layered specular rim highlight and subtle SVG/shader glass refraction; expands into a vertical studio sheet on click.
3. **Diegetic / World-Space 3D Controls** *(dioramas, workshops, machines, cozy sims)*
   - Click/drag physical 3D parts directly (cranks, levers, bellows, corks, switches) paired with `@pmndrs/uikit` floating 3D callout tags or physical engraved gauges — near-zero 2D HUD chrome!
4. **Editorial Museum / Gallery Placard** *(architectural, sculptures, fractals, celestial, natural wonders)*
   - Clean left-aligned serif/grotesque typography + hairline rule, subtle corner caption card (auto-dims or hides on interaction), `P` Photo-Mode shutter button, and `Cmd+K` (`ninja-keys`) for presets & lighting moods.
5. **Tactical Cockpit / Vector Telemetry + Radial Wheel** *(flight, mechs, space, racing, action games)*
   - Thin corner view-finder brackets, diegetic reticle/arc gauges, and a hold-`Tab` / right-click **radial wheel menu** instead of bottom text buttons.
6. **AI Creative Workbench Inspector** *(neural nets, diffusion, Lenia/NCA, fluid/physics labs)*
   - Collapsible right-side `Tweakpane v4` / `DialKit` inspector with live sparkline/FPS graphs, interactive 2D XY pad or mini-matrix, seed/preset chips, and a compact floating seed/prompt bar.

---

## 2. Solving Basic Procedural Geometry (Photorealism at Low Memory)

Unless an experience intentionally targets a specific stylized art direction (e.g., cel-shaded Ghibli, origami, low-poly arcade), **aim for photorealism**. Never ship raw un-beveled `BoxGeometry` / `CylinderGeometry` / `SphereGeometry` stacks on hero assets.

### 6 Low-Memory Photorealistic Procedural Modeling Techniques

1. **Watertight Boolean CAD & Recessed Detail (`three-bvh-csg` / `manifold-3d`)**
   - Use **`gkjohnson/three-bvh-csg`** (`https://cdn.jsdelivr.net/npm/three-bvh-csg/+esm` + `three-mesh-bvh`) or **`manifold-3d`** (WASM CAD kernel via jsDelivr/esm.sh) at startup to carve real recessed vents, bolt countersinks, arched stonework, gun barrels, watch bezels, anvil hardy holes, and armor seams instead of gluing boxes onto boxes.
   - Zero downloaded `.glb` files; runs once at boot in milliseconds!
2. **Mandatory Edge Bevels & Subdivision Surfaces (`RoundedBoxGeometry` + `three-subdivide`)**
   - Real-world objects never have razor-sharp 0 mm edges. Even a 2–4 mm chamfer catches specular rim highlights and instantly eliminates the "plastic primitive" look.
   - Use built-in `three/addons/geometries/RoundedBoxGeometry.js`, multi-step beveled `ExtrudeGeometry` / `LatheGeometry` with chamfered fillets, and **`three-subdivide`** (`LoopSubdivision`, `https://cdn.jsdelivr.net/npm/three-subdivide@1.1.5/build/index.module.js`) to convert coarse control cages into smooth organic or cast-metal forms.
3. **SDF-to-Mesh Extraction (Surface Nets / Dual Contouring / Marching Cubes) + Baked Vertex AO**
   - For organic or cast hero forms (rocks, tree trunks/roots, cliffs, coral, statues, skulls, cast-iron anvils, melted forms, creatures, sculpted terrain), define the shape as a compact Signed Distance Field using smooth-min (`smin`), boolean cavities, and 3D domain-warped FBM.
   - Extract a single seamless welded mesh via `three/addons/objects/MarchingCubes.js` or a compact (~80-line) Surface Nets extractor, compute exact analytical normals from `normalize(grad(SDF))`, and **bake analytical SDF ambient occlusion into vertex colors (`color` attribute)** right at boot! Every joint and crevice gets deep grounded shading for 0 runtime GPU cost.
4. **Variable-Section Spline Lofting + 1-Draw-Call Micro-Greeble Instancing**
   - Replace plain `TubeGeometry` with a custom spline loft along `CatmullRomCurve3` whose cross-section varies in radius, ellipticity, fluting, and twist (for gnarled branches, root flares, hydraulics, exhaust headers, cables, curved ship hulls).
   - Replace lollipop sphere trees and flat boxes with **`InstancedMesh` / `BatchedMesh`** micro-detail: 500–5,000 rivets, hex bolts, louvers, jittered masonry courses, roof tiles, weathered pebbles, or curved multi-segment leaf cards with subsurface translucency — all in **1 draw call**.
5. **Hybrid Macro-Mesh + Fragment Micro-Geometry (POM / Interior Mapping / Triplanar Normals)**
   - Pair clean silhouette meshes with **Parallax Occlusion Mapping (POM)** for brick, stone, bark, hammered steel, and wood grain; **Interior Mapping** parallax shaders for skyscraper/building windows (real 3D rooms behind glass at 2 triangles per facade!); and world-space triplanar detail normals so close-up shots hold millimeter-scale crispness.
6. **4-Channel Physically Grounded Procedural PBR Materials (Zero Image Assets)**
   - Never assign a single flat-color `MeshStandardMaterial` to a hero surface. Every visible material needs correlated **Albedo + Normal/Bump + Roughness variation + Cavity AO/Metalness** — either authored directly in **TSL (`MeshPhysicalNodeMaterial`)** for **0 VRAM texture cost & infinite resolution**, or baked once at boot into a 512²–1024² packed ORM + Sobel Normal FBO.
   - Add physical realism cues: **convex edge wear** (brighter, smoother bare metal on edges), **concave crevice grime/patina/rust** (via vertex AO or curvature), **ground-contact wetness/dust** near `y = 0`, and full `MeshPhysicalMaterial` / `MeshPhysicalNodeMaterial` features (`clearcoat`, `anisotropy`, `sheen`, `iridescence`, `transmission`, `ior`, `thickness`, `dispersion`).

---

## 3. Advanced Lighting & Industry VFX Innovations (Three.js `0.188.0` WebGPU + TSL)

We are pinned to **`three@0.188.0`**, which ships production-ready **`WebGPURenderer`** (with automatic WebGL2 fallback!) and **TSL (`three/tsl`)** node-based materials, compute shaders, and `RenderPipeline` post-processing.

### Modern `three@0.188.0` WebGPU + TSL Import Map (Preferred for New & Upgraded Showpieces)
```html
<script type="importmap">
{"imports":{
  "three":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.webgpu.js",
  "three/webgpu":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.webgpu.js",
  "three/tsl":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.tsl.js",
  "three/addons/":"https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/"
}}
</script>
```
*(Always `await renderer.init();` before the first render. Keep `WebGLRenderer` only when relying on WebGL-only GLSL extensions, and even then pair with `AgXToneMapping`, `n8ao`, and structured PMREM IBL.)*

### High-Impact Lighting & VFX Upgrades
- **Filmic Color Science:** Prefer **`THREE.AgXToneMapping`** over harsh ACES on fires, neon, gold, and bright skies (preserves highlight hue instead of desaturating to ugly yellow/pink).
- **Real Contact & Bounce Light (`three/addons/tsl/display/`):**
  - **`GTAONode` (`ao`)** (WebGPU/TSL) or **`n8ao`** (WebGL2) — Ground-Truth Ambient Occlusion that instantly grounds every seam, corner, and contact point.
  - **`SSGINode` (`ssgi`) + `TRAANode` (`traa`)** — real-time Screen-Space Global Illumination (colored bounce light from emissive/lit surfaces onto neighboring walls and floors, denoised temporally).
  - **`SSRNode` (`ssr`)** — real Screen-Space Reflections on wet asphalt, water, polished stone, and metal.
  - **TSL Volumetric Lighting & Shadowed Fog (`webgpu_volume_lighting` pattern)** — true raymarched light shafts from spotlights/sunlight interacting with shadow maps and 3D TSL noise density.
  - **`BloomNode` (`bloom`) + `DepthOfFieldNode` (`dof`) + `ChromaticAberrationNode`** via `THREE.RenderPipeline` + MRT (`pass(scene, camera)` + `mrt({ output, normal: normalView })`).
- **Physically Structured Studio & Sky Lighting:**
  - Build rich **PMREM IBL environments** (`PMREMGenerator` from a procedural sky/softbox studio scene with distinct bright key softboxes, dark negative-fill cards for crisp metallic contrast, horizon gradient, and warm/cool ground bounce — never a flat ambient dome!).
  - Use **`RectAreaLight` + `RectAreaLightUniformsLib`** for real studio softboxes / neon signs / window portals on glossy surfaces.
  - Frame directional shadow frustums tightly around the hero, tune `normalBias`, and use `PCFSoftShadowMap` / `VSMShadowMap` / `CSM` (Cascaded Shadow Maps) for outdoor scenes.
- **GPU Compute & VFX Libraries / Repos to Study & Reuse (from Reddit `r/threejs` & GitHub):**
  - **`Makio64/advanced-threejs-tsl-webgpu-rendering`** — TSL optimization patterns (`NodeCache`, `.isolate()`, compute pipelines).
  - **`pasquelin/Render-Tech-Lab`** — WebGPU + TSL real-time GI, virtual shadow maps, temporal upscaling, GPU-driven rendering.
  - **`mustache-dev/Three-VFX`** — GPU bitonic-sorted particle & VFX engine for Three.js WebGPU.
  - **`ektogamat/webgpu-mesh-transmission-material`** — Volumetric TSL glass refraction, Beer-Lambert attenuation & chromatic dispersion.
  - **`takram-design-engineering/three-geospatial`** (`@takram/three-atmosphere` + `@takram/three-clouds`) — Physically-based Rayleigh/Mie atmospheric scattering + volumetric clouds with Beer shadow maps & light shafts.
  - **`gkjohnson/three-gpu-pathtracer`** — Progressive WebGPU/BVH path tracing (e.g. a real-time "Path-Trace Photo Mode" toggle when camera rests!).
  - **`gkjohnson/three-bvh-csg` & `three-mesh-bvh`** — Fast runtime booleans, spatial queries, and raycasting.
  - **`N8python/n8ao`** & **`Ameobea/three-good-godrays`** — High-quality AO and screen-space crepuscular rays.
  - **`sparkjsdev/spark`** — 3D Gaussian Splatting with dynamic `Dyno` shader graphs in Three.js.
  - **`DDW-X/lusion.co`** — Zero-allocation render loops, GPGPU fluid passes, and agency-grade post-processing.
  - **`creategamecharacters/threejs-hair-shader`** — Realistic hair/fur shading across WebGL & WebGPU.

---

## 4. Top New Ideas Spotted on Reddit (`r/threejs`, `r/WebGames`, `r/aigamedev`, `r/proceduralgeneration`)

Added to `docs/BACKLOG.md` (`#181–#190`) for upcoming waves:
1. **Race the Rain (`race-the-rain`)** — Inspired by *Project Endurance: Race the Rain*: golden-hour-to-midnight storm GT circuit with SSR wet-asphalt reflections, volumetric rain-lit headlights, windscreen droplets, spline-lofted GT car + cockpit telemetry HUD.
2. **Tessendorf FFT Open Ocean (`fft-ocean-buoy`)** — Inspired by r/threejs WebGPU compute JONSWAP FFT oceans: multi-cascade GPU FFT swells, Jacobian whitecap foam, submerged caustics, buoyant research buoy + Teenage Engineering oceanographic instrument rack.
3. **Path-Traced Miniature Studio (`pathtrace-atelier`)** — Powered by `three-gpu-pathtracer` + `manifold-3d` CAD brass/glass/marble forms: smooth orbit in raster preview, automatic progressive multi-bounce path-tracing convergence on pause + editorial museum placard UI.
4. **Stratosphere Glider (`cloud-deck-glider`)** — Inspired by Takram `three-atmosphere` + `three-clouds`: soar through sunlit volumetric cumulus towers with Beer-shadow light shafts, mountain thermals, and diegetic cockpit variometer gauges.
5. **Rain Courtyard GI (`ssgi-courtyard`)** — WebGPU `SSGINode` + `SSRNode` + `TRAANode` showcase: drag warm lanterns & colored light wands through CSG-carved brutalist/Kyoto wet stone arches watching real-time bounced color-bleed GI and puddle reflections.
6. **Ancient Wind Oak (`sdf-ancient-oak`)** — Surface-Nets SDF gnarled trunk & root flare with POM bark, recursive spline limbs, instanced backlit translucent foliage canopy, falling leaves, and a `DialKit` seasonal studio drawer.
7. **Destructible Marching-Cubes Cavern (`voxel-cavern-blast`)** — Inspired by `marching-cubes-v2` + Rapier physics: carve/blast real-time deformable SDF limestone & glowing crystal caverns with flashlight shadows, volumetric dust, and tumbling chunks.
8. **Midnight Drift Megacity (`neon-drift-ssr`)** — Inspired by *Threejs-Punk Drive*: wet-asphalt SSR drift city with CSG-beveled megastructures, Interior Mapping parallax glowing rooms, audio-reactive holographic billboards, and a radial/cockpit HUD.
9. **Liquid Glass Spatial Bench (`liquid-glass-uikit`)** — Inspired by Apple Liquid Glass + `@pmndrs/uikit` + TSL refractive dispersion: interactive optical crystal lenses casting live caustics with true 3D spatial flexbox UI rendered directly in the WebGPU scene.
10. **Living Tectonic World (`tectonic-world-sim`)** — Inspired by r/proceduralgeneration tectonic planets: real-time continental plate drift, mountain orogeny, volcanic arcs, Bruneton atmospheric rim, migrating flocks, and `ninja-keys` `Cmd+K` exploration HUD.
