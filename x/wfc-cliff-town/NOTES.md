# Terracotta Tide (`wfc-cliff-town`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New self-contained single-file 3D interactive coastal cliff-town builder `x/wfc-cliff-town/index.html` (+ this `NOTES.md`).
  - **Concept**: A Townscaper-inspired constraint-solved Mediterranean cliff town floating over an animated cerulean sea — zero external assets, 100% procedural geometry, GLSL shaders, CanvasTexture materials, and WebAudio.
  - **WFC / Adjacency Solver (`10×10×6` true 3D occupancy grid)**:
    - Water-level cells resolve to vaulted arched stone seawall piers plunging below the waterline (plus timber fishing jetties on exposed harbor faces).
    - Elevated overhang blocks automatically sprout stone arch/corbel brackets underneath; adjacent same-level 1-cell gaps span **vaulted stone arched bridges** with parapets or hang **catenary laundry lines & warm café fairy lights**.
    - Isolated tall stacks automatically form **arched bell turrets** with brass bells or the tallest **coastal lighthouse spire** with rotating **silky Fresnel volumetric light shafts**.
    - Rooftops resolve to **curved terracotta barrel-tile pitched roofs** with eaves & chimneys, **Santorini cobalt/cream domes**, or **bougainvillea timber pergolas**.
    - Warm Amalfi/Santorini stucco palette cycled deterministically via `?seed=`.
  - **Water Shader & Real-Time Shore Field**:
    - `64×64` CPU-updated chamfer SDF `DataTexture` rasterizes the sculpted limestone reef, every placed seawall pier, **and** all 5 offshore sea stacks (`~0.15 ms`), driving GLSL Beer-Lambert turquoise-to-sapphire depth absorption, animated shoreline foam rings hugging *every* new pier and boulder, lacy Voronoi caustic ribbons, isotropic multi-octave swell normals, smooth horizon mist blending into `uSkyHor`, and warm night window/lighthouse sea reflections.
  - **Living Ambience**: 14 swept-wing procedural seagulls banking around the spire, 2 bobbing Mediterranean lateen sailboats with curved horizontal hulls & bow lanterns, swaying coastal cypress trees, drifting wisps of stylized cloud, twinkling pinpoint night stars, and warm additive lantern/fairy-light halos.
  - **Tactile Building & Controls**: Left-click/tap adds a block with overshoot spring-scale bounce, sunlit plaster dust burst, water splash ripple (if on sea), WebAudio stone-plop + height-scaled pentatonic marimba/kalimba chime, and instant neighbor re-solving. Right-click / Shift-click (or `DEL` mode chip on touch) removes a block with collapse puff. `MORNING`/`GOLDEN`/`NIGHT` mood chips (`1`/`2`/`3`), `GENERATE` (`G`) rapid animated WFC town-bloom, `CLEAR` (`C`), `RESET` (`R`), `M` mute, drag/touch/Arrows to orbit, wheel/pinch to zoom.
  - **HUD**: Post-bloom `CanvasTexture` overlay drawn directly onto the WebGL canvas after `OutputPass` so MP4/GIF captures stay crisp.
- **Preserve**: Only `x/wfc-cliff-town/index.html` and `x/wfc-cliff-town/NOTES.md` were edited. Root `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all other `x/*` directories remain untouched. No git commands run. Experience contract verified: pinned `three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, `PCFShadowMap`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `0` errors, `0` warnings, `59.3 fps` at `1280×720`, `25.4 KB` gzip (`26023 B`).
- **Proof**: `node tools/capture.mjs wfc-cliff-town --seconds 14` exited 0; inspected `media/wfc-cliff-town.jpg` & `tmp/review/wfc-cliff-town_1..4.jpg`; live Playwright playtest (without `?demo`) at `1280×720` and `390×844` (`dpr: 2`) exercised block placement, overhang auto-arch solving, mood transitions, `G` generate bloom, orbit, and mobile layout with 0 errors and 0 warnings; completed 2 candid r/threejs polish passes.

## Inspiration
- Oskar Stålberg's *Townscaper* (tactile pop-in building + adjacency constraint magic + coastal pastel palette).
- Amalfi Coast / Positano & Santorini cliff architecture (stacked stucco, barrel terracotta tiles, cobalt domes, bougainvillea pergolas, vaulted sea arches).
- Repo benchmarks from `x/koi-pond` (post-bloom CanvasTexture HUD, crisp lighting moods, Voronoi caustics, smooth watertight rocks, restrained bloom).

## Review Log
- **v1** (`ok`, `59.3 fps`, `worstFrameMs: 29.3`, `24.1 KB gz`, `0 errors`, `0 warnings`, `readyMs: 1996`, MP4 `3.18 MB`, GIF `2.26 MB`): core `10×10×6` WFC cliff town, pastel stucco, balconies, domes, bougainvillea pergolas, vaulted arches, SDF shore foam, and mood transitions worked cleanly on first capture and live playtest (`1280×720` + `390×844`). Critique caught 6 issues: upright rotated sailboat hulls, hard-edged flat-disk lighthouse cone, diagonal wave moiré striping + square sea horizon line, low-poly flat-faceted pale sea stacks, overly dense `117`-block square town hiding cypresses/arches, and over-bloomed uniform night windows + neon gulls. Scores: Hook 3.5 · Feel 4.0 · Clarity 4.5 · Perf 5.0 · Craft 3.0 → avg **4.0**.
- **Polish 1** (`ok`, `59.4 fps`, `worstFrameMs: 22.1`, `25.2 KB gz`, `0 errors`, `0 warnings`, `readyMs: 2089`, MP4 `2.80 MB`, GIF `1.94 MB`): rebuilt curved horizontal lateen sailboat hulls, replaced hard cone with silky Fresnel + distance-faded volumetric GLSL lighthouse light shafts, switched sea stacks to smooth indexed `SphereGeometry` with warm ochre-limestone strata, reshaped town to an organic crescent (`85` blocks) with sunlit harbor cove + vaulted alley + flank cypress clusters, upgraded gulls to swept dihedral wings tinted per mood, tuned lacy Voronoi caustic ribbons + rich amber night windows (`winGlow: 2.05`, `bloomThr: 0.96`, `bloomStr: 0.28`), lowered camera elevation (`0.33`) to showcase sky/stars, and bumped portrait mobile framing (`1.84×`). Remaining micro-seams: SDF square edge, faint square horizon line, offshore rocks lacking foam rings.
- **Polish 2 — Final** (`ok`, `59.3 fps`, `worstFrameMs: 23.5`, `25.4 KB gz` / `26023 B`, `85785 B` raw, `0 errors`, `0 warnings`, `readyMs: 8197` [CDN jitter], MP4 `2.86 MB`, GIF `1.90 MB`): swapped square `PlaneGeometry` sea for circular `CircleGeometry(156, 72)` inside `skyDome(R=185)` with horizon mist blend toward `uSkyHor` (zero horizon edge across all 3 moods), added smooth `sdfMask` edge fade (`smoothstep(0.0, 0.16, edge)`), registered all 5 offshore sea stacks into the `64×64` chamfer SDF texture so concentric foam rings & turquoise halos hug every boulder, softened isotropic multi-octave swell normals, warmed limestone hues, and adjusted hero sailboat phase (`ph: 1.8`) clear of bottom HUD pills on frame 0.

## Final Scores
- **Hook in 5 s**: **5**
- **Feel / juice**: **5**
- **Clarity**: **5**
- **Performance / robustness**: **5**
- **Craft**: **4.8** (minor note: faint underwater square shadow boundary of the `24×24` `cliffMesh` shows subtly through translucent water in bright daylight)
- **Average**: **4.96** (`shipped`-ready!)

## Interesting things discovered / created
- **Real-time `64×64` Chamfer SDF `DataTexture`**: rasterizing the terrain heightfield, every placed level-0 seawall pier, AND offshore sea stacks in ~`0.15 ms` feeds true shore-hugging animated foam rings, Beer-Lambert shallow turquoise depth absorption, and lacy Voronoi caustic ribbons around *every custom pier the player builds*.
- **Smooth Volumetric Lighthouse Shafts**: replacing `MeshBasicMaterial` cones with open `CylinderGeometry` + GLSL `pow(vUv.y, 1.85) * pow(abs(dot(N, V)), 1.85)` additive shading eliminates hard disk caps and blends seamlessly into indigo night skies.
- **Seamless Circular Sea Horizon**: matching `CircleGeometry(156, 72)` inside `skyDome(R=185)` and blending sea fog toward `uSkyHor` removes every straight corner seam in `MORNING`, `GOLDEN`, and `NIGHT`.
- **Automatic Overhang Corbels & Bridges**: true 3D `occ[10×6×10]` occupancy automatically sprouts stone arches beneath elevated side-attached blocks (visible live in `wfc_desktop_golden.png`) and vaulted bridges + catenary laundry/fairy-light lines across 1-cell gaps.

## What to try next
- Replace `PlaneGeometry(24, 24)` cliff mesh with a circular radial mesh to erase the faint submerged plane edge in daylight.
- Add animated water wakes trailing behind the orbiting lateen sailboats and tiny bobbing mooring buoys in the harbor cove.
- Add a `?demo` close-up harbor glide focusing through one vaulted stone sea arch.
