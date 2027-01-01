# Verified UI, Photorealistic Procedural Geometry & Three.js `0.188.0` WebGPU/TSL Playbook (2026-12-31)

> **Companion to [QUALITY_UPGRADE_GUIDE.md](./QUALITY_UPGRADE_GUIDE.md).** Every API signature, CDN import URL, `importmap` rule, and WebGPU/TSL pipeline below was **verified live** in headless Chrome (`tools/capture.mjs` flags) against **`three@0.188.0`** with zero console errors.

---

## 1. Empirical Audit of Our Current Gallery (238 Experiences)

Scanning all `x/*/index.html` files in this repo reveals why experiences feel visually repetitive despite strong concepts:

| Metric | Current Count (of 238) | Impact |
|---|---:|---|
| Custom 2D canvas HUD (`hudCtx` / `roundRect`) | **236 / 238** | Identical dark translucent bottom-pill bar across almost every piece |
| Uses any safe external UI library | **0 / 238** | Zero UI diversity; walls of hand-drawn text pills |
| Uses raw `BoxGeometry` | **168 / 238** | Razor-sharp 90° edges & stacked-primitive silhouettes |
| Uses `RoundedBoxGeometry` / `LoftGeometry` / `LoopSubdivision` | **1 / 0 / 0** | Missing chamfered specular catch-lights & smooth organic transitions |
| Uses `WebGPURenderer` + TSL | **1 / 238** | Untapped `three@0.188.0` WebGPU backend, TSL nodes & compute |
| Uses `AgXToneMapping` | **0 / 238** (179 use ACES) | Harsh hue shift on fire, gold, neon, and bright skies |
| Uses `GTAO` / `SSGI` / `SSR` / `VXGI` / `SSS` | **0 / 238** | Objects float without contact shadows, crevice AO, or bounce light |

**Good news verified live:** `tools/capture.mjs` **already gets native NVIDIA hardware WebGPU (`WebGPUBackend`)** in headless Chrome (`hasNavigatorGpu: true`, `webgpuAdapter: "nvidia"`, `isWebGPUBackend: true`). No changes to `tools/capture.mjs` are needed to ship WebGPU + TSL experiences!

---

## 2. Four Critical Runtime Traps Caught Live (Avoid These!)

Before copying snippets from older tutorials or guides, watch out for these **four traps verified empirically on `three@0.188.0`**:

1. **TRAP — jsDelivr `+esm` duplicates `three` for Three.js plugins (`three-bvh-csg`, `@dgreenheck/ez-tree`)!**
   - Importing `https://cdn.jsdelivr.net/npm/three-bvh-csg@0.0.17/+esm` or `@dgreenheck/ez-tree/+esm` returns geometries where `geom instanceof THREE.BufferGeometry === false` because jsDelivr inlines a second copy of `three`.
   - **Verified Fix (`sameThree: true`):** Always load Three.js-dependent third-party libs via **`esm.sh` with `?external=three`** (and map peer deps in the import map):
     ```html
     <script type="importmap">
     {
       "imports": {
         "three": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.webgpu.js",
         "three/webgpu": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.webgpu.js",
         "three/tsl": "https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.tsl.js",
         "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/",
         "three-mesh-bvh": "https://esm.sh/three-mesh-bvh@0.8.3?external=three",
         "three-bvh-csg": "https://esm.sh/three-bvh-csg@0.0.17?external=three,three-mesh-bvh"
       }
     }
     </script>
     ```
     And for procedural trees: `import { Tree } from 'https://esm.sh/@dgreenheck/ez-tree?external=three';` (`sameThree: true`).
2. **TRAP — `SSRNode` (`ssr`) changed its signature in `three@0.188.0`!**
   - Calling the older r170 6-arg form `ssr(color, depth, normal, metalness, roughness, cam)` throws a TSL console error (`Cannot read properties of null (reading 'isNode')`), which fails `tools/capture.mjs`!
   - **Verified r188 Signature:** 4th argument is an **options object**:
     ```js
     const refl = ssr(sceneColor, sceneDepth, sceneNormal, {
       metalnessNode: sceneMR.r,
       roughnessNode: sceneMR.g,
       reflectNonMetals: true, // set true for wet asphalt, marble, glass, wood
       stochastic: false,      // true = 2nd-gen rough GGX reflections (pair with TRAA/denoise)
       binaryRefine: true,
       camera
     });
     ```
3. **TRAP — `dialkit` UI components (`DialRoot`, `useDialKit`) require React!**
   - `dialkit` exports React components (`DialRoot`, `ControlRenderer`) plus a headless `DialStore`; it does **not** render a drop-in vanilla DOM panel in zero-build HTML.
   - **Verified Vanilla Alternatives:** Use **Tweakpane v4** (`+ @tweakpane/plugin-essentials`), **Shoelace**, **Lucide + `@floating-ui/dom` + `motion`**, **Ninja Keys**, **NexusUI**, or **`@pmndrs/uikit`** (all verified live with 0 errors!).
4. **TRAP — `SSSNode` is Screen-Space *Shadows* (Contact Shadows), NOT Subsurface Scattering!**
   - `three/addons/tsl/display/SSSNode.js` (`sss(depthNode, camera, mainLight)`) implements Bend Studio **Screen-Space Contact Shadows** (`<= 1 m`) to ground fine details (gears, rivets, foliage, hands) where shadow maps peter out. Soften with `boxBlur(sssPass.r, { size: 2, separation: 1 })`.
   - Also note: **`three@0.188.0` removed legacy WebGL passes** (`GTAOPass`, `SSAOPass`, `SAOPass`, `SSRPass`, `TAAPass`) — use `THREE.RenderPipeline` + TSL display nodes instead.
5. **TRAP — `three@0.188.0` Deprecations & Renderer Warnings (Caught Live in `x/race-the-rain`):**
   - `THREE.PCFSoftShadowMap` was removed → use `THREE.PCFShadowMap` (`0` warnings).
   - `directionToColor()` / `colorToDirection()` are deprecated → use `packNormalToRGB()` / `unpackRGBToNormal()`.
   - Passing `{ powerPreference: 'high-performance' }` to `new THREE.WebGPURenderer()` logs a Windows Chrome warning → omit `powerPreference`.
   - Never rebuild `PMREMGenerator.fromScene()` mid-gameplay; bake one high-contrast structured studio/sky cubemap at boot and animate directional/hemisphere/fog uniforms dynamically.
6. **TRAP — Full-Res `SSRNode` Cost, Hard `step()` Cutoffs & UI/Input Gotchas (Caught Live in `x/race-the-rain`):**
   - Full-res `SSRNode` with `binaryRefine: true` halves FPS on integrated GPUs and reflects transparent spray/smoke billboards as rectangular artifacts. **Best practice:** default to 60fps analytical TSL wet reflections (puddle mask + Fresnel sky bounce + `smoothstep`-feathered light pools — never hard `step()` cutoffs!) and expose half-res `SSRNode` (`refl.resolutionScale = 0.5; binaryRefine: false`) as an optional `Ultra WebGPU SSR` toggle in Settings/Garage.
   - `shared/audio-react.js` option to hide its floating `SYNC AUDIO` pill is **`pill: false`** (not `mountPill: false`).
   - Always call `document.activeElement?.blur?.()` when launching gameplay from a menu button and `e.preventDefault()` on `Space` / `Arrow*` while playing — otherwise pressing `Space` to boost/jump re-clicks the hidden focused Launch button!
   - **Never set single-letter `hotkey` fields on `<ninja-keys>` items that you already handle in `window.addEventListener('keydown')`:** `ninja-keys` attaches global `tinykeys` listeners automatically, so `'P'` / `'M'` / `'C'` double-fires and immediately undoes toggles (put the hint in `title`, e.g. `'Photo Studio (P)'`, and omit `hotkey`).

---

## 3. Safe Verified Zero-Build UI Libraries & AI-Era UI Archetypes

Across `r/UI_Design`, `r/webdev`, `r/LocalLLaMA`, `r/threejs`, and leading AI creative studios (**Krea, Spline, Runway, Luma, Raycast, Teenage Engineering**), the strongest backlash is against the *"vibe-coded default"* — repetitive dark translucent rounded-rect pill rows glued to the bottom edge. The modern standard is **Canvas-First + Progressive Disclosure + Context-Aware Chrome** (`>= 90%` viewport unobstructed on load).

### Verified Zero-Build ESM CDN UI Libraries (All Tested Live, 0 Errors)

| Library | Verified Safe CDN Import | Best Archetype / Role |
|---|---|---|
| **Tweakpane v4** | `https://cdn.jsdelivr.net/npm/tweakpane@4/dist/tweakpane.min.js` | Collapsible studio parameter drawer (`expanded: false`), sliders, 2D pads, color pickers |
| **Tweakpane Essentials** | `https://cdn.jsdelivr.net/npm/@tweakpane/plugin-essentials@0.2.1/dist/tweakpane-plugin-essentials.min.js` | Live `fpsgraph` sparkline, `cubicbezier` curve editor, compact `buttongrid` |
| **Lucide Icons** | `https://cdn.jsdelivr.net/npm/lucide@0.469.0/+esm` (`createElement(SlidersHorizontal)`) | Crisp SVG icon-only floating islands (replaces walls of ALL-CAPS text pills!) |
| **Ninja Keys (`Cmd+K`)** | `https://cdn.jsdelivr.net/npm/ninja-keys@1.2.2/+esm` | Spotlight command palette for presets, camera bookmarks, lighting moods, photo mode |
| **Shoelace (Web Components)** | `https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/shoelace-autoloader.js` (+ `themes/dark.css`) | Accessible `<sl-drawer>`, `<sl-range>`, `<sl-radio-group>`, `<sl-tooltip>`, `<sl-icon-button>` |
| **@pmndrs/uikit** | `https://cdn.jsdelivr.net/npm/@pmndrs/uikit@1/+esm` | **True 3D spatial flexbox UI rendered inside `WebGPURenderer`!** Auto-captured in MP4 |
| **NexusUI** | `https://cdn.jsdelivr.net/npm/nexusui@2.1.6/+esm` | Tactile knurled rotary dials, vertical faders, 2D XY pads, oscilloscopes for hardware/audio decks |
| **Motion (One)** | `https://cdn.jsdelivr.net/npm/motion@12/+esm` | Micro-spring drawer/popover/radial transitions (Apple/Krea feel, zero React) |
| **Floating UI** | `https://cdn.jsdelivr.net/npm/@floating-ui/dom@1.6.13/+esm` | Collision-safe floating tooltips & contextual popovers anchored to 3D projected points |
| **lil-gui** | `https://cdn.jsdelivr.net/npm/lil-gui@0.21/+esm` | Ultra-lightweight fallback studio folder inspector |

### 6 Diverse UI Archetypes (Rotate Across Any Batch — Retire Bottom Text Pills!)

1. **Krea / Runway Minimal Floating Icon Rail + Popover** *(art, shaders, sculpting, generative AI)*
   - 3–4 crisp `Lucide` icon buttons tucked in a slender vertical rail on the left/top-right edge (`backdrop-filter: blur(16px)`, 1px hairline specular rim, subtle tooltip on hover). Clicking an icon pops open a compact contextual card via `@floating-ui/dom` + `motion`. Canvas stays 96% unobstructed.
2. **Editorial Museum Placard + `Cmd/Ctrl+K` Command Palette** *(architecture, natural wonders, path-tracing, sculptures)*
   - Clean editorial title + hairline rule in bottom-left (auto-fades on orbit), single subtle `⌘K` chip + Photo-Mode shutter button; all presets, moods, camera bookmarks, and quality toggles live inside `<ninja-keys>`.
3. **Teenage Engineering / Dieter Rams Hardware Module** *(horology, synths, mechanical automata, oceanographic/scientific instruments)*
   - Matte warm-graphite or anodized-aluminum corner module (`border-radius: 4px`, 1px technical grid, crisp safety-orange `#ff5500` active indicator), real `NexusUI` rotary knobs & monospace dot-matrix telemetry.
4. **Diegetic World-Space 3D UI (`@pmndrs/uikit` + Direct Object Drag)** *(dioramas, workshops, optical benches, cozy craft)*
   - Zero 2D button chrome: drag physical 3D levers/cranks/valves directly, with `@pmndrs/uikit` spatial glass callout cards floating in 3D space (automatically recorded in `tools/capture.mjs` MP4!).
5. **Tactical Cockpit / Vector Reticle + Hold-to-Open Radial Wheel** *(racing, flight, mechs, space, action games)*
   - Hairline corner brackets, diegetic pitch/speed arcs, and a clean right-click / hold-`Tab` / touch-hold **SVG radial pie wheel** instead of bottom text rows.
6. **Collapsible Studio Workbench (`Tweakpane v4` + `Essentials`)** *(physics sims, fluid/NCA labs, procedural generators)*
   - Starts **collapsed** (`new Pane({ title: 'Studio', expanded: false })`) in top-right with an optional live `fpsgraph` sparkline, interactive `cubicbezier` / 2D pad, and clean preset dropdown.

**`?demo` Rule:** Hide all HTML interactive panels/buttons cleanly in `DEMO` mode (`if (!DEMO) mountUI()`), leaving only a restrained title card (and essential game score if applicable) drawn cleanly into the canvas or 3D `@pmndrs/uikit`.

---

## 4. Solving Basic Geometry: Low-Memory Photorealism Stack (`<= 30 KB` gz)

Unless targeting an explicit stylized look (cel-shaded Ghibli, origami, low-poly arcade), **ban raw un-beveled `BoxGeometry` / `CylinderGeometry` / `SphereGeometry` stacks on hero subjects**. Build photorealistic forms in code using these **5 low-memory layers**:

### Layer A — Hidden Built-In `three@0.188.0` Modeling Superpowers (0 KB External!)
All verified present & working in `three/addons/`:
- **`LoftGeometry`** (`three/addons/geometries/LoftGeometry.js`): Skins a smooth welded surface through an array of 3D cross-section rings (`sections = [Vector3[], ...]`) whose shape, radius, ellipticity, fluting, and twist vary along any path! Use for car bodywork, boat hulls, aircraft fuselages, gnarled trunks/root flares, gothic vaults, watch lugs, ergonomic handles, and ceramic vessels.
- **`RoundedBoxGeometry`** (`three/addons/geometries/RoundedBoxGeometry.js`): Every hard-surface architectural block, frame, mech plate, or cabinet needs a real chamfer (`radius: 0.02–0.08`) to catch specular rim highlights.
- **`DecalGeometry`** (`three/addons/geometries/DecalGeometry.js`): Project cracks, rust streaks, oil stains, moss patches, rivets, or painted markings tightly onto curved geometry.
- **`Sculptor`** (`three/addons/misc/Sculptor.js` — SculptGL port!): Full real-time interactive 3D digital clay/marble sculpting built directly into Three.js r188!
- **`Impostor`** (`three/addons/objects/Impostor.js` + `tsl/utils/ImpostorUtils.js`): Octahedral impostors to render 10,000–50,000 photorealistic trees, rocks, or distant buildings in tiny VRAM & 1 draw call!
- **`GaussianSplat`** (`three/addons/objects/GaussianSplat.js`): Native 3D Gaussian Splatting — can even be generated procedurally in code for ultra-organic foliage canopies, mist, fur, moss, and glowing clouds!
- **`ConvexObjectBreaker` + `ConvexGeometry`**: Real-time sharp-faceted geological fracture, masonry rubble, and crystal clusters.

### Layer B — Verified External Zero-Build Modeling Kernels
- **`manifold-3d@3.0.0` (WASM CAD Kernel — 117 ms boot boolean, 0 `three` duplication!):**
  ```js
  import Module from 'https://cdn.jsdelivr.net/npm/manifold-3d@3.0.0/manifold.js';
  const wasm = await Module({ locateFile: f => 'https://cdn.jsdelivr.net/npm/manifold-3d@3.0.0/' + f });
  wasm.setup();
  const { Manifold } = wasm;
  const part = Manifold.cube([2, 2, 2], true).subtract(Manifold.cylinder(3, 0.6, 0.6, 32, true));
  const m = part.getMesh(); // m.vertProperties (Float32Array), m.triVerts (Uint32Array) -> BufferGeometry
  ```
  Produces **guaranteed watertight manifold solids** for recessed vents, bolted flanges, arched stonework, watch cases, anvils, and precision mechanical parts.
- **`three-bvh-csg@0.0.17` (`esm.sh?external=three,three-mesh-bvh`):** Dynamic Three.js `Brush` booleans (`SUBTRACTION`, `ADDITION`, `INTERSECTION`) sharing your exact `three@0.188.0` instance (`sameThree: true`).
- **`three-subdivide@1.1.5` (`LoopSubdivision`):** `https://cdn.jsdelivr.net/npm/three-subdivide@1.1.5/build/index.module.js` — turn coarse low-poly control cages into smooth organic or cast-metal subdivision surfaces (`LoopSubdivision.modify(geom, 2, { split: false })`).
- **`@dgreenheck/ez-tree` (`https://esm.sh/@dgreenheck/ez-tree?external=three`):** Realistic multi-level branching deciduous/conifer trees with bark & foliage presets (`sameThree: true`), ending lollipop sphere-on-cylinder trees forever.

### Layer C — SDF-to-Mesh Extraction + Boot-Time Baked Vertex AO & Curvature
For organic rocks, cliffs, roots, coral, statues, cast iron, or destructible caves: define a compact analytical SDF using smooth-min (`smin`) + 3D domain-warped FBM, extract a seamless welded mesh via `MarchingCubes` or ~80-line Surface Nets, compute exact normals from `normalize(grad(SDF))`, and **bake analytical SDF ambient occlusion + convex edge-wear curvature into vertex attributes at boot** (0 runtime GPU cost!).

### Layer D — Zero-VRAM Procedural PBR in TSL (`MeshPhysicalNodeMaterial`)
- Never put flat single-color `MeshStandardMaterial` on hero geometry.
- Author 4-channel correlated **Albedo + Triplanar/Bump Normal + Roughness + Cavity AO/Edge Wear** directly in **TSL (`three/tsl`)** using built-in `mx_noise_float`, `mx_worley_noise_float`, `three/addons/tsl/math/curlNoise.js`, and `voronoiNoise.js` — **0 VRAM textures, infinite close-up sharpness!**
- Leverage **`three@0.187+` Energy-Preserving Oren-Nayar (EON)** rough diffuse shading on `MeshPhysicalNodeMaterial` plus `clearcoat`, `anisotropy`, `sheen`, `iridescence`, `transmission`, `ior`, `thickness`, and `dispersion`.
- Add physical grounding cues: **convex edge wear** (smoother/brighter bare metal on edges), **concave crevice grime/patina**, **ground-contact wetness/dust** near `y = 0`, **Parallax Occlusion Mapping (POM)** on masonry/bark/metal, and **Interior Mapping** (2-triangle shader rooms behind skyscraper windows).

### Layer E — 1-Draw-Call Micro-Greeble Instancing
Use `InstancedMesh` / `BatchedMesh` for 500–5,000 rivets, hex bolts, louvers, roof tiles, jittered masonry courses, pebbles, or curved backlit leaf clusters in a single draw call.

---

## 5. Verified `three@0.188.0` WebGPU + TSL Lighting & VFX Pipeline

### Built-In `three@0.188.0` VFX & Lighting Catalog (All Verified Present!)
- **Tone Mapping:** Use **`THREE.AgXToneMapping`** (preserves highlight hue on gold, fire, neon, sunbeams).
- **Real Global Illumination (choose the right tool):**
  - **`SSGINode`** (`three/addons/tsl/display/SSGINode.js`) — dynamic screen-space 1-bounce colored GI + AO (works with moving objects & moving lights).
  - **`VXGINode`** (`three/addons/lighting/vxgi/VXGINode.js`) — **Voxel Cone Tracing GI** (`vxgi(depthNode, normalNode, scene, camera, 128)`): off-screen bounce light with zero screen-space artifacts for static architectural/diorama scenes!
  - **`LightMapper` & `LightProbeGrid`** (`three/addons/lighting/`) — GPU-baked diffuse irradiance & L2 spherical-harmonic probe grids.
- **Reflections, Contact Shadows & Volumetrics:**
  - **`SSRNode`** (`ssr`) — mirror or **2nd-gen Stochastic GGX** rough reflections (`reflectNonMetals: true` for wet roads, marble, wood, puddles).
  - **`GTAONode`** (`ao`) — fast Ground-Truth Ambient Occlusion when full SSGI isn't needed.
  - **`SSSNode`** (`sss`) — **Bend-Studio Screen-Space Contact Shadows** (razor-sharp millimeter shadows under gears, pebbles, feet, rivets).
  - **`GodraysNode`** (`godrays`) + `BilateralBlurNode` + `depthAwareBlend` — raymarched volumetric light shafts with zero light bleeding!
  - **`ClusteredLighting`** (`three/addons/lighting/ClusteredLighting.js`) — Forward+ clustered shading for 100+ dynamic point/spot lights at 60 fps!
  - **`OITPassNode`** (`oitPass`) — Order-Independent Transparency for overlapping glass, petals, hair, and smoke.
  - **`TRAANode`** (`traa`), **`TAAUNode`** (`taau`), **`FSR1Node`** (`fsr1`) — temporal anti-aliasing & upscaling.
  - **`SoftParticles`** (`three/addons/tsl/utils/SoftParticles.js`) — depth-softened smoke/steam/fire with zero hard ground-clipping seams.
  - **Structured PMREM IBL:** Build a procedural studio/sky scene with distinct bright softbox cards, dark negative-fill cards (critical for metallic contrast!), horizon gradient, and warm/cool ground bounce, then bake via `PMREMGenerator` (rewritten in r187 to cube render targets).

### Copy-Paste Verified Zero-Error WebGPU `RenderPipeline` Template (`three@0.188.0`)
Verified live in headless RTX Chrome (`0` console errors, `WebGPUBackend`):
```js
import * as THREE from 'three/webgpu';
import { pass, mrt, output, diffuseColor, normalView, packNormalToRGB, unpackRGBToNormal,
         metalness, roughness, velocity, vec2, sample } from 'three/tsl';
import { ssgi } from 'three/addons/tsl/display/SSGINode.js';
import { ssr } from 'three/addons/tsl/display/SSRNode.js';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { traa } from 'three/addons/tsl/display/TRAANode.js';

const renderer = new THREE.WebGPURenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
await renderer.init(); // WebGPU on Chrome/RTX, auto-fallback WebGL2 elsewhere

const pipeline = new THREE.RenderPipeline(renderer);
const scenePass = pass(scene, camera);
scenePass.setMRT(mrt({
  output,
  diffuseColor,
  normal: packNormalToRGB(normalView),
  metalrough: vec2(metalness, roughness),
  velocity,
}));

const scColor = scenePass.getTextureNode('output');
const scDepth = scenePass.getTextureNode('depth');
const scDiff  = scenePass.getTextureNode('diffuseColor');
const scNorm  = sample(uv => unpackRGBToNormal(scenePass.getTextureNode('normal').sample(uv)));
const scMR    = scenePass.getTextureNode('metalrough');
const scVel   = scenePass.getTextureNode('velocity');

const gi   = ssgi(scColor, scDepth, scNorm, camera);
const refl = ssr(scColor, scDepth, scNorm, {
  metalnessNode: scMR.r, roughnessNode: scMR.g, reflectNonMetals: true, binaryRefine: true, camera
});
const beauty = scColor.mul(gi.a).add(scDiff.rgb.mul(gi.rgb))
  .add(refl.rgb.mul(refl.a))
  .add(bloom(scColor, 0.22, 0.4, 1.15));

pipeline.outputNode = traa(beauty, scDepth, scVel, camera);
// In animation loop: pipeline.render();
```
*(Tip: for lighter scenes or laptop fallback, swap `ssgi` for `ao(scDepth, scNorm, camera)` from `GTAONode.js`, and optionally add `sss(scDepth, camera, sunLight)` from `SSSNode.js` for crisp contact shadows!)*

---

## 6. Recent Reddit Standout Repos & 8 Fresh Experience Concepts

### High-Signal Recent Repos & Showcases (`r/threejs`, `r/WebGames`, `r/proceduralgeneration`, `r/aigamedev`)
- **`Thunder Passage`** (Chetan Ankola) — Three.js r187 WebGPU compute Tessendorf FFT ocean cascades, hydrostatic hull buoyancy, wake foam & dynamic storms.
- **`takepole.tech`** — 22-car multiplayer F1 browser racer in Three.js with wet-track SSR, raymarched tiled volumetric clouds & pure-JS synth engine audio.
- **`theo-bod/light-through-the-storm`** (forked from Prasenjit Nayak's *Golden Line*) — WebGPU Willys MB Jeep driving a muddy storm-lit track with procedural audio & rain atmosphere.
- **`braedonsaunders/voidstrike`** — WebGPU + TSL RTS combining `GTAO`, `SSR`, `SSGI`, volumetric fog, `TRAA`, FSR/RCAS upscaling, and custom per-instance motion vectors for `InstancedMesh`.
- **`NervForge`** — Real-time WebGPU procedural tree generator using attraction/repulsion space-colonization branching.
- **`Twinklebear/webgpu-marching-cubes-bonsai`** — Multi-threaded WebGPU compute Marching Cubes isosurface extraction.
- **`Makio64/advanced-threejs-tsl-webgpu-rendering`** — TSL `NodeCache`, `.isolate()`, workgroup shared-memory compute optimization.
- **`Axion-Engine` & `CozyWater`** — Data-oriented WebGPU chunk streaming / indirect culling and stylized-yet-physical water buoyancy & boat wakes.

### 8 Brand-New Next-Gen Ideas (Complementing `#181–#190` in `docs/BACKLOG.md`)
1. **`vxgi-sun-temple` (VXGI Brutalist Sun Temple)** — `VXGINode` Voxel Cone Tracing GI + `GodraysNode` + `manifold-3d` monolithic concrete oculus & colored bounce-light reflectors; move the sun & reflectors to watch off-screen GI repaint the chamber (`ninja-keys` `Cmd+K` + museum placard).
2. **`sss-micro-foundry` (Contact-Shadow Watchmaker Bench)** — `SSSNode` Screen-Space Contact Shadows + `LoftGeometry` + `manifold-3d` milled brass gears + `ClusteredLighting` jewel lamps where every 2 mm screw casts crisp contact shadows (`NexusUI` hardware rack).
3. **`mud-storm-jeep` (Storm Track Off-Roader)** — Inspired by *Light Through the Storm*: deformable muddy ruts, stochastic `SSRNode` puddles, windscreen raindrop trails, headlight `GodraysNode`, `LoftGeometry` body & diegetic dash + hold-to-open radial wheel.
4. **`marble-sculpt-studio` (Live Digital Marble Atelier)** — Powered by `three@0.188.0`'s built-in `Sculptor.js` + EON rough Carrara marble/terracotta PBR + `SSSNode` + `LightProbeGrid` studio softboxes; carve busts live with a Krea-style `Lucide` floating icon rail.
5. **`impostor-alpine-valley` (50k Octahedral Forest Flight)** — `@dgreenheck/ez-tree` + built-in `Impostor.js` + `LOD.transition` (`lodDither`) + `GodraysNode`: soar over 50,000 photorealistic branching pines & oaks at 60 fps in <25 KB with zero pop-in.
6. **`procedural-splat-bonsai` (Code-Generated 3D Gaussian Splat Garden)** — Synthesize `GaussianSplat` primitives purely in math (0 external files!) for velvety moss, mist & backlit blossoms over a `three-subdivide` rock basin (`Tweakpane v4` collapsed drawer).
7. **`rain-gp-circuit` (22-Car Rain GP Telemetry)** — Inspired by `takepole.tech`: spline-lofted open-wheel racers kicking up `SoftParticles` spray over `SSRNode` wet tarmac under volumetric clouds with WebAudio multi-harmonic engine synth & minimal cockpit HUD.
8. **`clustered-night-market` (128-Lantern Rain Market)** — `ClusteredLighting` powering 128+ dynamic swaying lanterns & neon stalls at 60 fps, `three-bvh-csg` carved shopfronts, Interior Mapping upper windows, `OITPassNode` rain/steam & `@pmndrs/uikit` 3D street signs.

---

## 7. AAA Full-Experience Checklist (Reference Implementation: `x/race-the-rain`, 2027-01-01)

To move beyond single-screen tech demos into complete, replayable browser experiences comparable to top `r/threejs` & `r/WebGames` showcases (*Project Endurance*, *Slow Roads*, *PolyTrack*, *takepole.tech*) and our own flagship `x/prism-gate`, every flagship experience should satisfy this end-to-end checklist while staying `<= 30 KB` gzip:

1. **Live 3D-Preview Main Menu & Customiser (No Dead Splash Screens):**
   - Boot directly into the live 3D scene with an orbiting showcase camera framing the hero cleanly next to a glass panel (desktop left rail; mobile bottom sheet with shifted vertical camera target so the hero sits cleanly in the upper viewport).
   - Offer real-time visual customisation (silhouette/geometry variants via `LoftGeometry` / parametric builders, metallic liveries/palettes, lighting/weather arcs, quality mode) persisted in `localStorage` and shareable via `#s=` URL hash.
   - In `?demo` mode, bypass the menu cleanly and launch straight into a cinematic autopilot/showcase run with zero cluttered UI.
2. **Full Platform `shared/*` Ecosystem Integration:**
   - `shared/gallery-bridge.js` (`recordVisit`, `reportScore`, `showToast`) — Passport medals & gallery best scores.
   - `shared/daily-seed.js` (`getDailySeed`, `isDailyUrl`, `mulberry32`, `recordDailyRun`, `copyDailyShare`, `createGhostRecorder`) — deterministic Daily Challenge mode, PB Ghost replay, streaks & shareable result card.
   - `shared/gamepad.js` (`createGamepad`) — full controller support alongside mouse/keyboard + dedicated mobile touch controls (`390×844` verified).
   - `shared/studio-capture.js` (`capturePng`, `export3D`, `copyShareUrl`, `decodeStateHash`) — dedicated Photo Studio (`P`) with free orbit, PNG snapshot, live `.glb` 3D hero export & spec URL sharing.
   - `shared/audio-react.js` (`connectAudioReact({ experienceId, pill: false })`) — optional Audio Stage visual reactivity.
3. **Complete Game Loop, Progression & Tactile Juice:**
   - Multiple distinct modes (e.g., `Endurance GP` vs rivals, `Time Attack` vs PB Ghost, `Daily Storm` deterministic circuit).
   - Risk-reward core mechanic (e.g., Apex Clipping + Slipstream Drafting recharging ERS boost; wet-grip slip physics; bump sparks; split-sector live deltas; countdown drama & medal finish modal).
   - Multiple cameras (`Chase`, `Cockpit/Hood`, `Broadcast`, `Photo Studio`), multi-layer procedural WebAudio synth (`M` mute), instant zero-reload restart (`R`), and `⌘K` (`ninja-keys`) + `Lucide` floating icon rail.
4. **Two-Pass Self-Review Verification (Before Shipping):**
   - Run `node tools/capture.mjs <id>` (`0` errors, `0` warnings, `<= 30 KB` gzip) AND visually inspect `media/<id>.jpg` + all 4 `tmp/review/<id>_*.jpg` frames.
   - Run a real interactive Playwright playtest (without `?demo`) driving actual menu tabs, customiser swaps, gameplay controls, camera/photo modes, and mobile `390×844` touch pads — visually inspect every screenshot before shipping.
