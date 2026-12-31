# Murano: Molten Glassblower (`glass-blower`)

## Brief — Change / Preserve / Proof

- **Change (owned paths: `x/glass-blower/index.html`, `x/glass-blower/NOTES.md`, plus capture outputs `media/glass-blower.mp4`, `media/glass-blower.jpg`)**:
  - Build a single-file, zero-build, zero-asset Three.js (`three@0.188.0`) interactive Venetian glassblowing studio inspired by Murano *fornace* artisans and the *Wunderkammer: Cabinet of Curiosities* collection.
  - **Studio & Furnace Bay**: Arched firebrick **glory-hole furnace** with deep recessed glowing brick kiln tunnel, 24 wedge-tapered soot-kissed voussoirs, riveted cast-iron collar & baffle doors, and turbulent volumetric flame hearth shader; dark oiled Venetian oak workbench & polished steel **marver slab**; iron blowpipe yoke & spinning heat-blued steel **blowpipe** with brass cooling fins; 4 clickable **Murrine Frit Pigment Trays** (Venetian Cobalt, Lagoon Emerald, Murano Ruby, 24k Gold Leaf); interactive 3D brushed-brass **glassblower's jacks**; drifting furnace embers; and a crimson-velvet & brushed-brass octagonal **museum annealing plinth** with grounded foot shadow and live RGB caustic pool.
  - **Zero-GC Molten-to-Crystal Hollow Glass Engine**: Pre-allocated watertight double-walled revolving vessel mesh (`48` axial stations × `48` radial segments = `98` rings × `49` seam-wrapped cols = `4,802` vertices with outer wall, rounded lip bevel, inner cavity wall, heavy crystal heel, and exact analytical normals updated in-place with zero heap allocation). Driven by Arrhenius-like temperature viscosity (`T ∈ [200°C .. 1150°C]`), internal inflation pressure (`BLOW`), real-time brass-jacks pinching/flaring/fluting (direct drag on spinning glass), Laplacian molten surface-tension smoothing, and helical Venetian *zanfirico / reticello* pigment canes encoded in a live `48×2` `DataTexture`.
  - **Physical Blackbody → Cauchy RGB Crystal Shader**: Dual-pass `BackSide` + `FrontSide` custom GLSL shader combining core-to-limb blackbody radiation (incandescent honey-gold core → blazing molten tangerine → deep cherry-crimson limbs) seamlessly cooling into jewel-clear translucent Murano crystal with Cauchy RGB dispersive refraction, Schlick Fresnel, Beer-Lambert optical absorption, dark-field Venetian softbox + negative-fill studio reflections, parallax-embedded helical pigment canes, fine *lattimo* pinstripes, and sparkling 24k gold-leaf aventurine flecks.
  - **Tactile Controls & Procedural WebAudio**: Hold `Space`/`BLOW` to inflate, drag glass directly with brass jacks to pinch/flare/elongate, `1–4` or click 3D frit trays/pills to swirl color canes, `H` to reheat at the glory-hole, `A` to anneal & stand upright on the museum plinth, `P` to cycle classic forms (*Venetian Amphora*, *Teardrop Decanter*, *Fluted Chalice*), `R` to reset gather, `M` to mute. Gesture-gated WebAudio synthesizes furnace hearth roar, pressurized air-blow hiss + resonant pipe hum, brass-jacks friction whisper, frit sizzle chimes, reheat whoosh, crystal tap clink, and singing-bowl anneal chord.
  - **Post-Bloom In-Canvas HUD**: Crisp `CanvasTexture` quad rendered after `EffectComposer` + `UnrealBloomPass` + `OutputPass` (`toneMapped: false`, `renderer.autoClear = false; composer.render(); drawHUD(); renderer.clearDepth(); renderer.render(hudScene, hudCam);`) with spaced-caps title, live Temperature thermal bar & Air Pressure bar, clickable pills, fading 1-line hint, and responsive `390×844` mobile layout.
  - **`?demo` Attract Choreography**: Opens on a glowing incandescent gather spinning before the glory-hole furnace, immediately inflates, swirls Cobalt & 24k Gold Leaf canes, pinches a graceful Venetian amphora neck & flares a fluted lip with angled brass jacks amidst golden contact sparks, then anneals seamlessly into museum crystal upright on the spotlighted velvet plinth.
- **Preserve**:
  - Strict isolation: untouched `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` directories; zero `git` or `agentapi` calls.
  - Full `AGENTS.md` contract: single `index.html`, pinned `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, `THREE.PCFShadowMap`, procedural `PMREMGenerator` environment (temp cards disposed after bake), constant light count, `renderer.compile()` once at boot, mouse + keyboard + touch, resize-safe, DPR ≤ 2, `0` errors/warnings, `≥ 55 fps` at `1280×720`, `htmlGzip ≤ 28 KB`.
- **Proof**:
  - `node tools/capture.mjs glass-blower --seconds 14` (exit 0; inspect `tmp/glass-blower.capture.json`, `media/glass-blower.jpg`, and 4 `tmp/review/glass-blower_*.jpg` frames).
  - Real Playwright live playtest without `?demo` at `1280×720` and `390×844` driving Space blow, Frit colors, direct glass drag-shaping, Preset, Anneal, Orbit, Reheat, and Mute, inspecting all 8 PNG screenshots visually.
  - Candid r/threejs critique, rubric scoring, and 2 targeted polish passes.

## Inspiration

- Venetian Murano *fornace* glassblowing studios — specifically the dramatic optical phase transition from 1100°C incandescent molten honey glowing against dark firebrick to translucent *zanfirico / reticello* crystal vessels.
- Physical blackbody core-vs-limb cooling gradients and Beer-Lambert optical absorption in thick-heeled soda-lime blown glass.
- Negative-fill dark-field studio glass photography paired with museum *Wunderkammer* presentation lighting.

## Review Log

### v1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.3`, `worstFrameMs: 20.6 ms`, `htmlGzip: 27,186 B (26.5 KB)`, `heapMB: 14.8` (desktop) / `12.3` (mobile), `0 errors / 0 warnings`.
- Candid r/threejs critique (ranked impact/effort):
  1. **Critical — Blown-out pure white molten glass & bloom fog**: High HDR blackbody peaks (`2.30, 1.98, 1.32`) stacked across dual BackSide+FrontSide passes + bright furnace glow + bloom threshold `0.86` clipped the entire molten gather to `#ffffff`, erasing 3D form, twisted canes, and brass jacks.
  2. **Critical — Washed-out milky crystal in annealed mode**: Wide bright studio env reflections + bright `lattimo` wash hid the Royal Cobalt & 24k Gold spiral canes inside the annealed crystal amphora.
  3. **High — Blocky floating furnace arch bricks**: 18 uniform emissive salmon rectangles floated around a flat hearth disc with gaps and zero recessed depth.
  4. **High — Desktop frit tray framing & foreshortened brass jacks**: Frit trays were cropped beneath the bottom HUD on 1280×720 and the Ruby tray slightly kissed the velvet plinth on mobile; jacks pointed straight along `-Z` instead of a legible 3/4 artisan angle.
  5. **Medium — Pre-flare diamond pinch silhouette at 5.6s poster**: Pinching the neck before opening the trumpet lip produced a pinched diamond tip right at the poster timestamp.
- v1 scores: Hook **3.0**, Feel **3.8**, Clarity **4.2**, Perf **4.9**, Craft **2.8** (avg **3.74**).

### Polish Pass 1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.2`, `worstFrameMs: 22.0 ms`, `htmlGzip: 25,450 B (24.9 KB)`, `heapMB: 14.8` (desktop) / `13.2` (mobile), `0 errors / 0 warnings`.
- Huge improvements:
  - Saturated photographic blackbody curve with strong core-to-limb temperature roll-off + lowered bloom (`strength 0.24, threshold 1.04`) immediately revealed rich glowing honey-tangerine 3D curvature, twisting ribbons inside the molten gather, and sparkling contact embers.
  - Dark-field studio optics with narrow Venetian canal-blue softbox strips + negative-fill flags transformed the annealed vessel into genuine transparent Murano crystal with unmistakable front- and back-wall twisted Cobalt, Ruby & 24k Gold canes!
  - Replaced blocky bricks with 24 tightly-fitted wedge-tapered voussoirs, riveted cast-iron collar, and deep recessed brick kiln tunnel; angled brass jacks to a crisp 35° artisan silhouette at the 5.6s poster!
- Remaining eagle-eyed catches spotted in visual inspection:
  1. **Critical — Sawtooth orange ring inside furnace mouth**: Tapered back end of `tunnel` cylinder (`r = 1.16`) intersected the larger `hearthDisc` (`r = 1.22`), creating a bright jagged polygon edge ring visible when orbiting.
  2. **High — Resting brass jacks clipping Ruby/Gold frit trays & desktop HUD proximity**: Parked jacks at `z = 0.05` overlapped the Ruby/Gold dishes; inner frit trays sat slightly behind the bottom HUD bar on 1280×720.
  3. **Medium — Annealed lip proximity to top badge & molten/gold richness**: Top flared lip touched the top-center `ANNEALED MURANO CRYSTAL` pill; molten cherry-orange roll-off and burnished 24k gold warmth could punch even harder.
- Pass 1 scores: Hook **4.4**, Feel **4.6**, Clarity **4.6**, Perf **4.9**, Craft **4.3** (avg **4.56**).

### Polish Pass 2 (Final Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.0`, `worstFrameMs: 34.9 ms`, `htmlGzip: 25,358 B (24.8 KB)`, `mp4Bytes: 2.40 MB`, `gifBytes: 1.91 MB`, `heapMB: 14.4` (desktop) / `12.3` (mobile), `0 errors / 0 warnings`.
- Surgical fixes verified across all 5 capture frames + 8 desktop/mobile live playtest screenshots:
  - Straightened kiln `tunnel` cylinder (`r = mouthR - 0.01`) and placed `hearthDisc` cleanly behind (`z = -0.57`) with seamless brick-to-ember shading — completely eliminating the sawtooth ring from every angle.
  - Repositioned all 4 flanking Murrine Frit Trays cleanly forward-clear of the octagonal velvet plinth and above the HUD dock, and parked the resting brass jacks neatly behind-right on the oak bench (`z = -0.58`).
  - Deepened molten cherry-crimson limb roll-off, enriched electric-sapphire Cobalt and burnished 24k Gold Leaf cane pigments, and adjusted annealed showcase camera framing (`targetDist = 5.45`, `lookY = +0.14`) for generous breathing room below the top badge.
- **Final Rubric Scores**:
  - **Hook in 5 s**: **4.9 / 5** — Instant Venetian glassworks atmosphere: glowing arched glory-hole kiln, spinning incandescent honey-tangerine gather inflating immediately, angled brass jacks pinching an amphora neck with cascading sparks, then annealing into museum-grade twisted-cane crystal.
  - **Feel / juice**: **4.8 / 5** — Tactile real-time blowing & brass-jacks sculpting with Laplacian surface tension, arcing colored frit streams, furnace flare on reheat, pontil crack-off spark ring onto the velvet plinth, live RGB caustics, and gesture-gated procedural WebAudio.
  - **Clarity**: **4.8 / 5** — Unmistakable live Temperature thermal gauge (`1080°C` → `200°C`), Air Pressure bar, clickable frit trays & color-dot pills, clean desktop and `390×844` mobile layout with zero overlap.
  - **Performance / robustness**: **4.9 / 5** — `59.0 fps`, `34.9 ms` worst frame, `24.8 KB` gzip, `14.4 MB` JS heap, zero per-frame allocations on the `4,802`-vertex double-walled mesh, `0` console/WebGL errors or warnings.
  - **Craft**: **4.9 / 5** — Seamless recessed brick kiln tunnel, core-to-limb blackbody shading, dark-field negative-fill Murano crystal refraction with front & back parallax *zanfirico* canes, grounded shadow + chromatic caustic velvet plinth.
  - **Average**: **4.86 / 5** — Status: **`shipped`**.

## Interesting Things Discovered / Created

1. **Core-to-Limb Blackbody Temperature Roll-Off vs. ACES Filmic Whiteout**: Driving ACES Filmic tone mapping with high blue-channel blackbody values (`> 0.35`) rapidly clips glowing objects to flat white under bloom. Keeping blue low (`≤ 0.16`) while subtracting a strong grazing-angle limb cooling term (`-360°C * (1 - N·V)^1.12`) preserves rich incandescent honey-gold interiors framed by deep molten tangerine and translucent cherry-crimson edges.
2. **Unified Watertight Double-Walled Lathe Topology with Analytical Normals**: Indexing a single `98`-ring profile loop (`base center → 48 outer stations → rounded lip bevel → 47 inner cavity stations → thick glass heel floor`) yields exact outward-into-air normals (`T_θ × T_p`) across both outer and inner hollow walls from one unified cross product, enabling zero-GC in-place sculpting and crisp 14-flute Venetian ribbing at `59 fps`.
3. **Dual-Pass `BackSide` + `FrontSide` Parallax *Zanfirico* Canes**: Rendering the same `BufferGeometry` twice (`BackSide` with `depthWrite: false`, then `FrontSide` with `depthWrite: true`) and dialing down `BackSide` emission when hot while preserving crisp back-wall pigment ribbons when cool creates true 3D hollow Murano glass where rear cobalt and gold spirals visibly curve behind clear front crystal windows.

## What to Try Next

- Add optional marver-flattening tool (`F`) to roll hexagonal/faceted sides into the molten gather before blowing optic flutes.
- Add a shareable `?vessel=` compact profile URL encoder or studio PNG snapshot button once annealed onto the museum plinth.
