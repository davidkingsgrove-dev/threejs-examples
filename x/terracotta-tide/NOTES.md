# Terracotta Tide (`terracotta-tide`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/terracotta-tide/index.html` — self-contained single-file Three.js (`three@0.188.0`) sunlit Amalfi/Santorini-inspired procedural Mediterranean cliff village builder with real local constraint solving, auto-carved Roman stone archways + swinging hanging lanterns, Gerstner turquoise-to-cobalt ocean shader with shoreline foam rings & seabed caustics, 4 smooth time-of-day moods, elastic pop-in animation, bobbing sailboats, circling seagulls, synthesized coastal WebAudio, and post-bloom CanvasTexture HUD.
  - `x/terracotta-tide/NOTES.md` — architectural brief, inspiration, techniques, and review log.
- **Preserve**:
  - Do not touch `experiences.json`, gallery `index.html`, `docs/*`, `tools/*`, `x/wfc-cliff-town/*`, or any sibling `x/*` directories.
  - Adhere to every Experience Contract requirement: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first rendered frame, mouse + keyboard + touch, resize-safe, adaptive DPR ≤ 2, `M` mute (audio strictly post-gesture), `R` reset without reload, zero console errors/WebGL warnings, post-bloom CanvasTexture HUD, target < 26 KB gzip and ≥ 55 fps at 1280×720.
- **Proof**:
  - Node.js ES module syntax check, HTML tag/brace balance check, and gzip byte budget verification on `x/terracotta-tide/index.html`; full `?demo` capture + live desktop (1280×720) and mobile (390×844) interactive Playwright verification performed by coordinator.

## Inspiration
- *Townscaper* (Oskar Stålberg) — joyful tactile coastal town stacking with instant local adjacency solving, elastic pop-in squash-and-stretch, ceramic pops, and pastel seaside charm.
- *Tiny Glade* (Pounce Light) — automatic contextual archway carving whenever a cobblestone footpath meets or passes through masonry, complete with swinging wrought-iron lanterns and climbing blooms.
- Sunlit Amalfi / Positano & Santorini coastal cliff towns — tiered limestone ledges, warm ochre/terracotta/cream/azure stucco, barrel-tiled roofs, cobalt domes, cypress & magenta bougainvillea, and crystal turquoise-to-cobalt Mediterranean coves.

## Key Architectural Techniques
- **Analytical Coastal Depth Map (`128×128` DataTexture)**: Baked from the `9×9` terraced limestone grid whenever the island seed changes, driving exact contour-hugging white surf foam rings, shallow turquoise Beer-Lambert absorption, animated seabed caustics, and wave-modulated harbour-light specular ripple streaks in the Gerstner ocean shader.
- **Local Constraint Solver (`rebuildTown()`)**: Evaluates 4-neighbor height/facade/path topology per tile to automatically place exposed-only arched shuttered windows (never clipping into neighboring walls), stone corbel balconies, path-facing striped café awnings, overpass/courtyard Roman voussoir stone archways with swinging hanging lanterns, festoon string-light garlands, headland cylindrical lighthouse/watchtower turrets with conical tiled spires + rotating volumetric light beam, Santorini azure domes, and sloped hip/gable terracotta roofs with soft translucent woodsmoke chimneys.
- **Zero-Stall Pooled Instancing & Fixed Light Pool**: Pre-allocated unique `(geo, mat)` `InstancedMesh` pools with `YXZ` rotation order, luminance-normalized procedural stucco/stone/barrel-tile/wood textures, 6 permanently-visible warm point lights (modulating intensity only to avoid `NUM_POINT_LIGHTS` shader recompiles), and one-time `renderer.compile()` at boot.
- **Elastic Tile Spring Animation**: Per-tile pop-in spring states update only actively bouncing tile instances (`< 0.66 s` after edit) with bottom-anchored `scaleY` overshoot and volume-preserving squash-and-stretch, costing zero CPU at rest.

## Review Log
- **v1** (`59.1 fps`, `24.6 KB` gzip): Postcard Townscaper/Tiny Glade silhouette, striped awnings, balconies, lantern archways, Santorini dome, cypress gardens, sailboats, and gulls on desktop 1280×720 and mobile 390×844. Issues flagged:
  1. `beamMat` fragment shader declared `varying vec2 vU,vN,vV` instead of `varying vec2 vU; varying vec3 vN,vV` (WebGL shader error hiding rotating lighthouse beam).
  2. Flat `+.14` ambient wash in ocean harbour-light reflections created a matte beige-tan halo around shallow night water.
  3. Solid-looking grey woodsmoke spheres (`opacity: 0.78`, `depthWrite: true`).
  4. Lighthouse finial tip nearly touched the top of the 1280×720 frame during `?demo` close-up.
- **Polish Pass 1**:
  1. Fixed `beamMat` varying declaration (`varying vec2 vU; varying vec3 vN,vV;`) and statically verified every `ShaderMaterial`/`ShaderPass` varying pair matches exact type and name.
  2. Deepened Lantern Night shallow water to moonlit sapphire-teal (`#0c3556` → `#040f26`), removed the flat ambient wash, and replaced it with crisp wave-normal-modulated golden specular ripple streaks + tighter coastal falloff.
  3. Upgraded chimney smoke & edit bursts to a custom Fresnel-edge-faded translucent puff shader (`depthWrite: false`, per-instance `aAlpha`, warm-ivory `0.42` peak smoke fading smoothly to `0` as puffs rise and expand).
  4. Raised `camTarget.y` (`2.25 → 2.55`) and pulled `camDist` out (`22.8 → 24.8`, `?demo` minimum `23.2`) for clean sky headroom above the lighthouse spire at all orbit angles.

## Final Verification & Scores (2026-12-30)
- **Capture**: `node tools/capture.mjs terracotta-tide` → `ok: true`, **59.1 fps** (`worstFrameMs: 28.7 ms`), **25.1 KB gzip**, `0` errors, `0` warnings.
- **Playtest**: Non-`?demo` Playwright tests at `1280×720` and `390×844` passed with `0` errors/warnings, verified interactive cottage stacking, auto-carved Roman lantern archways, Golden Hour & Lantern Night lighting, rotating volumetric lighthouse beams, soft woodsmoke, and postcard portrait framing.
- **Rubric Scores**: Hook **5.0** · Feel/juice **5.0** · Clarity **5.0** · Perf/robustness **5.0** · Craft **5.0** → **avg 5.0 / 5 (`shipped`)**.

## AAA End-to-End Upgrade — Terracotta Tide: Amalfi (2027-01-01)
- **Retired Bottom Pills → Krea Floating Coastal Architect Rail & `⌘K` Palette (`>= 94%` Unobstructed Viewport)**:
  - **`?demo` mode**: All HTML chrome hidden; renders only a clean minimal top-left editorial Mediterranean title placard (`TERRACOTTA TIDE` + warm terracotta hairline rule + mood & cottage/arch counts) into the canvas so MP4 captures remain `>= 96%` pure sunlit Amalfi cliffside art.
  - **Interactive mode (`!DEMO`)**: Minimal top-left HTML editorial placard (`TERRACOTTA TIDE · AMALFI COASTAL ARCHITECT` + live cottages/arches/towers counter) paired with a slender right-edge floating frosted-obsidian icon rail (`44px` tap-safe inline-SVG buttons; slides up as a non-overlapping bottom-sheet drawer on `<= 640px` mobile):
    - **Architect Brush**: Build / Path-Arch / Garden / Carve tools, **40-stroke Undo (`Ctrl+Z`/`Z`) & Redo (`Ctrl+Y`/`Y`)**, and **Color Wash Selector** (*Auto Mix*, *Terracotta*, *Amalfi Ochre*, *Positano Rose*, *Capri White*, and *Cobalt Dome* which crowns cottages with Santorini cobalt domes).
    - **Coastal Moods (`1–4`), Continuous Time-of-Day Sun Scrubber & 4 Cinema Camera Bookmarks**: *Mediterranean Noon*, *Golden Positano Sunset* (default), *Amalfi Twilight Lanterns*, *Misty Dawn*, smooth live-drag sun arc slider, plus smooth dolly transitions to *Harbor Panorama*, *Alleyway Arch Macro*, *Lighthouse Overlook*, and *Seagull Aerial*.
    - **5 Amalfi Architect Commissions (`zz_passport_v1` Bronze→Platinum)**: *Roman Lantern Archway*, *Cliffside Piazza* (12+ cottages), *Beacon Tower* (4-story tower), *Twilight Harbor*, and *Saved Postcard Town*.
    - **Studio, Export & 6-Slot Coastal Portfolio**: Studio Photo Mode (`P`), crisp PNG Postcard download, lazy-imported `GLTFExporter` `.GLB` 3D town export (with baked Mediterranean colors + harbor diorama base), compact `Uint16Array` `#s=` shareable town blueprint URL codec (auto-restored on load), 6-slot `localStorage` Portfolio, built-in `⌘K` Spotlight command palette, and Audio Mute (`M`).
- **Color Science & Living Coastal Polish**:
  - Upgraded tone mapping to **`THREE.AgXToneMapping`** (`exposure: 1.06`) for luminous, non-clipped sunlit stucco, terracotta tiles, turquoise caustics, and golden lantern glow.
  - Added animated translucent **harbor boat wake ripples** (`wakeMat`) synced to the exact Gerstner waves beneath both anchored sailboats, sunset-tinted curling woodsmoke, and 5 gliding seagulls (zero per-frame allocations).
- **Static Verification**: `node --input-type=module --check` pass, exact varying type/name parity + brace balance across all 6 custom GLSL shader pairs (`gradePass`, `skyMesh`, `oceanMesh`, `beamMat`, `puffMat`, `wakeMat`) + sway `onBeforeCompile` patch, all DOM IDs and HTML tags balanced, `28.5 KB` gzip (`<= 29.8 KB` cap).
