# TSL Prism Tide (`webgpu-swarm`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file WebGPU + TSL experience in `c:\Src\ThreeJSExamples\x\webgpu-swarm\index.html` (+ this `NOTES.md`).
  - **Concept**: *TSL Prism Tide* — a museum-grade showcase proving pure JavaScript **Three.js Shading Language (TSL)** node shaders compile natively to **WGSL on WebGPU** and **GLSL on WebGL2** with zero raw GLSL strings.
  - **Hero Visuals**:
    - **12,000 instanced iridescent glass crystal shards** (`InstancedMesh` + `MeshPhysicalNodeMaterial` + pure TSL `positionNode`, `normalNode`, `colorNode`, `emissiveNode`, `roughnessNode`, `metalnessNode`) flowing entirely on the GPU via `instanceIndex` with analytical tangent-frame orientation along 4 morphing 3D attractors:
      1. `TORUS` — twisted luminous Hopf torus tide weaving diagonally around the core
      2. `HELIX` — soaring double-helix crystal DNA ribbons with energy bridge rungs
      3. `VORTEX` — deep-sea sapphire-and-gold maelstrom funnel with differential spin
      4. `LOTUS` — blooming geometric Fibonacci mandala petals unfurling in 3D
    - **Molten TSL Iridescent Liquid Core**: high-subdivision sphere displaced by animated multi-octave TSL trigonometric/gyroid waves with finite-difference surface normals, dark ferro-obsidian body, and view-dependent thin-film rainbow Fresnel sheen.
    - **Ambient Star-Mote Field**: 600 instanced micro-octahedra (works identically at full crisp size on WebGPU where `Points` are clamped to 1 px) drifting with subtle prismatic twinkle.
    - **Studio Lighting + TSL RenderPipeline Bloom**: deep obsidian-indigo TSL vignette sky dome, warm champagne key + cyan rim + violet under-rim directional lights, inner pulsing core point light, and `THREE.RenderPipeline` + `BloomNode` calibrated with high threshold for jewel glints without whiteout.
    - **In-Canvas Crisp HUD**: rendered directly into the WebGL/WebGPU canvas so capture video shows the title, live backend badge (`WEBGPU` or `WEBGL2 FALLBACK`), shard count, interactive formation pills (`1–4`), `PULSE`, `M` mute toggle, and fading one-line controls hint.
  - **Interactions**:
    - Pointer/touch hover bends the TSL flow field radially via a smooth `uniform(vec3)` attractor with sparkling crest highlights.
    - Click/tap/`Space` triggers a radial **Prism Shockwave** rippling outward across every shard, accompanied by a WebAudio crystalline pentatonic arpeggio.
    - Drag / Arrow keys orbit camera; scroll / pinch zoom; `1–4` morph formations; `R` reset; `M` mute.
  - **Demo Mode (`?demo`)**: Opens on diagonal `TORUS`, triggers shockwave at `t = 2.6s`, smoothly morphs into `HELIX` at `t = 6.2s`, then `LOTUS` at `t = 10.2s`.
- **Preserve**: strict isolation — only `x/webgpu-swarm/index.html` and `x/webgpu-swarm/NOTES.md` are edited (capture generates `media/webgpu-swarm.*` and `tmp/`). Do not touch `experiences.json`, `docs/*`, root `index.html`, `tools/*`, any other `x/*` directory, or run git commands.
- **Proof**:
  - `node tools/capture.mjs webgpu-swarm --seconds 14` exits 0 with 0 errors, 0 warnings, `>= 55 fps` at `1280×720`, `<= 25 KB gz`.
  - Throwaway Playwright playtest script (outside repo) tests live non-demo mode at `1280×720` (all 4 formations, shockwave, pointer bend, orbit) and `390×844` (`dpr: 2`).
  - Visually inspect all capture & playtest screenshots, run candid r/threejs critique, and execute up to 2 polish passes before finalizing.

## Inspiration
- Modern Three.js WebGPU + TSL community showcases (Mr.doob, Sunag, Maxime Heckel, Yuri Artiukh) — dichroic glass instancing, Hopf torus curl flows, and ferro-iridescent liquid cores running natively on WGSL + GLSL from one JS node graph.

## Review Log
- **v1** (`ok`, `60 fps`, `worstFrameMs: 26.8`, `12.0 KB gz`, `0 errors`, `1 warning`): WebGPU adapter initialized cleanly with zero WGSL errors, but **3 critical bugs** broke visuals: (1) `pow(negative, 2.0)` in `skyMat` & shockwave `exp(pow(...))` evaluated to `NaN` in WGSL, poisoning the entire `BloomNode` mip chain to solid black; (2) `renderer.clearDepth(); renderer.render(hudScene, hudCam)` after `renderPipeline.render()` left old HUD pixels ghosted across frames; (3) `powerPreference: 'high-performance'` triggered Chrome's Windows `crbug.com/369219127` warning.
- **v1b (NaN + single-pass HUD fix)** (`ok`, `59 fps`, `worstFrameMs: 20.8`, `12.0 KB gz`, `0 errors`, `0 warnings`): replaced all `pow(x, 2)` with `x.mul(x)`, clamped all `pow()` bases to `>= 0.0001`, dropped `powerPreference`, and composited `hudTex` (`NoColorSpace`) directly inside `renderPipeline.outputNode` after `renderOutput(...)`. First full render exploded onto screen with the emerald **`WEBGPU`** badge, molten rainbow core, and 12,000 iridescent shards! Playtest caught: (1) HUD flipped vertically (`uv().y` needed `1 - uv().y`), (2) shockwave blew out `TORUS` to white, (3) `auraMesh` `BackSide` Fresnel left a crisp soap-bubble outline, (4) `TORUS`/`HELIX`/`LOTUS` framing too tight on desktop & mobile, (5) `HELIX` had too many thin corkscrew loops, (6) sky dome slightly bright slate-navy and star-motes too large. Scores: Hook 4.0 · Feel 3.8 · Clarity 2.2 · Perf 5.0 · Craft 4.0 → avg 3.80.
- **Polish 1** (`ok`, `59.1 fps`, `worstFrameMs: 19.2`, `12.2 KB gz`, `0 errors`, `0 warnings`): flipped HUD `uv().y`, deepened obsidian sky dome, widened camera framing (`23.6` desktop, `1.56 / aspect` mobile), reshaped `HELIX` into bold twin ribbons + 12 bridge rungs, carved open sapphire-and-gold `VORTEX` funnel, refined `LOTUS` golden-angle petals, raised bloom threshold (`1.24`), and shrank star-motes into micro-crystals. Huge leap — HUD razor crisp, `VORTEX` & mobile shots jaw-dropping. Remaining issues: `FrontSide` aura slightly lavendared the dark molten core face, pointer hover carved a solid cyan ring on `LOTUS` petals, shockwave still leaned bright white-cyan when overlapping pointer bend.
- **Polish 2 — Final** (`ok`, `59.1 fps`, `worstFrameMs: 17.7`, `12.3 KB gz`, `0 errors`, `0 warnings`, `mp4: 6.89 MB`, `gif: 2.14 MB`): switched `auraMesh` back to **`BackSide`** with `pow(clamp(dot(n, V).negate(), 0.0001, 1.0), 4.8)` so the luminous halo peaks behind the core and fades to `0.0` at the outer edge (zero bubble rim AND deep glossy obsidian core face!), softened shockwave width (`-2.85`) & emissive (`0.68`), turned pointer bend into silky iridescent shimmer (`mul(1.05)`, `ptrE 0.36`), tinted the 12 DNA `HELIX` rungs warm molten gold, and centered the `?demo` `LOTUS` reveal angle (`tAz = 0.12`, `tEl = 0.28`, `tDist = 24.4`). Re-captured & re-playtested cleanly across desktop `1280×720` (all 4 formations, shockwave, hover, orbit) and mobile `390×844` (`dpr: 2`).

## Final Scores
- **Backend**: `WEBGPU` (native WebGPU via `three@0.188.0/build/three.webgpu.js` + `three/tsl`, automatic `WEBGL2 FALLBACK` detection badge).
- **Hook in 5 s**: **5.0** · **Feel/juice**: **4.8** · **Clarity**: **4.9** · **Perf/robustness**: **5.0** · **Craft**: **5.0** → **avg 4.94, ready to ship**.

## Interesting things discovered / created
- **WGSL `pow(negative, 2.0)` NaN bloom-blackout trap**: Unlike loose GLSL drivers that may tolerate negative bases with even integer exponents, strict WGSL compiles `pow(x, y)` via `exp2(y * log2(x))` — a single negative value in the sky dome or shockwave Gaussian feeds `NaN` into `BloomNode`'s mip pyramid and blanks the entire frame silently with zero JS or validation errors. Replacing squares with `x.mul(x)` and clamping all `pow()` bases to `>= 0.0001` eliminated it cleanly.
- **Single-pass untonemapped TSL HUD compositing (`renderOutput` + `NoColorSpace` `CanvasTexture`)**: Setting `renderPipeline.outputColorTransform = false`, wrapping `scenePassColor.add(bloomPass)` in `renderOutput(...)`, and mixing `texture(hudTex, vec2(uv().x, float(1.0).sub(uv().y)))` keeps crisp `#ffffff` HUD pixels untonemapped, eliminates `clearDepth()` ghosting on WebGPU, and renders the whole experience + bloom + HUD in one clean pass.
- **Zero-edge volumetric BackSide halo**: `pow(clamp(dot(n, V).negate(), 0.0001, 1.0), 4.8)` on a `BackSide` sphere puts the glow strictly *behind* the opaque ferro-dichroic core while mathematically reaching `0.0` at the outer silhouette — zero soap-bubble rim and zero haze over the dark obsidian face.
- **Instanced micro-crystal star-motes**: Because WebGPU strictly clamps `Points` primitives to `1×1 px`, instancing elongated micro-octahedra (`MOTE_COUNT = 600`) delivers crisp, shimmering bokeh dust identically across WebGPU and WebGL2.
- **100% GPU analytical-tangent TSL morphing**: All 12,000 faceted crystal shards derive coordinates, finite-difference flow tangents, orthonormal `(N, B, T)` rotation bases, normals, pointer curl, shockwaves, and formation morphing directly from `instanceIndex` in pure JS TSL (`12.3 KB gz`, `59.1 fps`, `17.7 ms` worst frame).
- **Zero-warning Windows Chrome WebGPU**: Omitting `powerPreference: 'high-performance'` from `new THREE.WebGPURenderer({ antialias: true })` silences Chromium's `crbug.com/369219127` warning cleanly.
