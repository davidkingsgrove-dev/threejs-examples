# Isle Architect (`isle-architect`) — Notes

An interactive, zero-asset **Townscaper-inspired procedural coastal town builder & autonomous AI Master Architect** in a single HTML file: click-to-grow Mediterranean cliffside villages on a gently warped organic hex lattice, coupled in real time to a custom GLSL Gerstner/caustic/foam ocean via a live Coastline SDF, with automatic vaulted stone bridges, cypress courtyards, seaside café umbrellas, a single focal verdigris-copper Duomo bell tower, red-and-white striped coastal lighthouses with sweeping volumetric beams, fluttering bunting, autonomous SDF-steering sailboats, soaring gulls, Morning/Golden/Starlit lighting, and Lydian/pentatonic marimba WebAudio.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Created `x/isle-architect/index.html` and `x/isle-architect/NOTES.md` (capture produced `media/isle-architect.jpg`, `media/isle-architect.mp4`, `media/isle-architect.gif`, and `tmp/isle-architect.capture.json`).
- **Preserve**: Strict parallel-run isolation — left concurrent WIP folders, modified sibling experiences, `index.html`, `experiences.json`, `docs/*`, and `tools/*` completely untouched. Passed every Experience Contract requirement (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` 3-act attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `M` mute, `R` reset, 0 errors, 0 warnings, 59.0 fps at 1280×720, 25.9 KB gzip).
- **Proof**:
  - Final capture: `node tools/capture.mjs isle-architect --seconds 14` exited 0 (`ok: true`, `errors: []`, `warnings: []`, **`fps: 59.0`**, **`worstFrameMs: 21.6`**, `w: 1280, h: 720`, `htmlGzip: 26517` / **25.9 KB**, `mp4Bytes: 4920975`, `gifBytes: 2663078`).
  - Final interactive playtest (without `?demo`, real mouse click-to-build, orbit drag, mood switches, preset cycling, AI toggle, mute) at `1280×720` and `390×844` passed with `errors: []`, `warnings: []`.
  - Visual inspection of `media/isle-architect.jpg`, all 4 `tmp/review/isle-architect_*.jpg` frames, and desktop/mobile playtest screenshots across v1 and 2 full polish passes.

## Inspiration & Trend Patterns Synthesized
- Oskar Stålberg's *Townscaper* & *Pastel Harbour* (organic warped grids, contextual architectural grammars, tactile pop-in spring feedback).
- Viral r/threejs & Show HN zero-asset procedural dioramas (sub-30 KB instant load, GPU `InstancedMesh` architecture, custom GLSL Gerstner/caustic/foam water).
- Legible interactive AI design agents (multi-objective urban aesthetic scoring acting collaboratively alongside manual player sculpting).

## Review Log

### v1 (Capture `58.8 fps`, `worstFrameMs: 27.8`, `htmlGzip: 26629`, `errors: []`, 1 `PCFSoftShadowMap` warning)
- **Candid r/threejs Critique**:
  1. `LatheGeometry` profile points for roofs, cypress trees, and domes were ordered top→bottom, inverting normals so roofs rendered hollow/inside-out.
  2. `makeHexCyl` applied `.rotateY(PI/6)`, misaligning hex flat faces by 30° from neighbor vectors `DIRS` and sinking windows slightly inside walls.
  3. AI Architect and starter presets scored flat `h = 0` expansion too high, creating wide flat stone slabs with criss-crossing 6-way asterisk bridges (`1 HOMES · 89 ARCHES` on Canals).
  4. Night windows stayed dark because `instanceColor` was only multiplied into diffuse albedo, not emissive.
  5. Volumetric lighthouse cones and water beam reflection were too wide/opaque at night; top-left title lacked contrast over bright morning water; `PCFSoftShadowMap` emitted a Three.js r188 deprecation warning.
- **v1 Scores**: Hook 3 · Feel 3.5 · Clarity 4 · Perf 4.5 · Craft 2.5 → **avg 3.5**.

### Polish Pass 1 (Capture `59.0 fps`, `worstFrameMs: 22.8`, `htmlGzip: 26098`, `errors: []`, `warnings: []`)
- Reversed `LatheGeometry` winding bottom→top (instant sunlit terracotta clay roofs, emerald cypresses, gleaming copper domes); removed `PI/6` rotation so hex faces and flush windows align cleanly with `DIRS`.
- Overhauled bridge solver (`bridgedMid` deduplication + `>= 2` open-water neighbor canal rule) and rebalanced AI Architect + Amalfi/Canals/Citadel seeds so lush colorful villages and clean Venetian canals form immediately.
- Added striped seaside café umbrellas, sleek narrow volumetric lighthouse beams, frosted dark title scrim, wider bottom dock/hint spacing, and switched to `THREE.PCFShadowMap` (0 warnings).
- **Remaining Critique**: Night windows still didn't glow (`#ifdef USE_INSTANCING_COLOR` is `USE_COLOR` in r188 fragment shaders); 6–7 copper domes dominated the skyline instead of one iconic focal Duomo; terracotta roof palette leaned slightly dark maroon; mobile portrait (`390×844`) cropped island edges.
- **Pass 1 Scores**: Hook 4.2 · Feel 4.5 · Clarity 4.8 · Perf 5.0 · Craft 4.0 → **avg 4.5**.

### Polish Pass 2 — Final (Capture `59.0 fps`, `worstFrameMs: 21.6`, `htmlGzip: 26517`, `errors: []`, `warnings: []`)
- Built a dedicated 25-line custom GLSL `ShaderMaterial` for `winPaneMat` reading `instanceColor` directly: reflective coastal glass with crisp window mullions by day transitioning into hundreds of warm, vertically-graded flickering candlelit amber/honey interiors at dusk and night (mixed with ~24% unlit rooms for realism).
- Restricted copper bell-tower cupola to a single prominent central Duomo landmark (`findBellTowerCell`) with a warm glowing belfry lantern, brightened terracotta roofs to warm sun-baked Tuscan clay, stepped village silhouettes down gracefully toward cypress/umbrella harbor terraces, and widened portrait `fitDist` (`clamp(1.06 / aspect, 1.0, 2.30)`) so the full island + sailboats breathe cleanly on `390×844` mobile.

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Instant sunlit Amalfi cliff village on turquoise shallow water with live AI block-by-block construction, Golden Hour sunset glow, and breathtaking candlelit Starlit Night finale.
- **Feel/juice**: **5 / 5** — Elastic overshoot pop-in springs, live Coastline SDF ripples, limestone/sea-spray particle bursts, height-mapped pentatonic marimba & ceramic water-plop WebAudio + coastal surf, tight bloom, sailboats & soaring gulls.
- **Clarity**: **5 / 5** — Crisp hex ghost preview, 6-color Amalfi palette dock + `+ BUILD`/`CHISEL` toggle, frosted glass HUD readable in all 3 lighting moods, clean mobile portrait framing.
- **Performance/robustness**: **5 / 5** — **59.0 fps** at native **1280×720** (`worstFrameMs: 21.6 ms`), 0 errors, 0 warnings, **25.9 KB gzip**, zero external assets, adaptive DPR safeguard, full mouse/touch/keyboard controls.
- **Craft**: **5 / 5** — Harmonious Positano palette, ribbed terracotta clay roofs, flush mullioned arched windows with warm parlor glow, wet-waterline stone seawalls, single iconic Duomo cupola + striped coastal lighthouse with sweeping beams, cypress gardens, café umbrellas, vaulted stone arches & fluttering bunting.
- **Average**: **5.0 / 5.0** — **SHIPPED** (isolated cleanly for integration).

## Interesting Techniques Discovered / Created
1. **Live 64×64 Coastline SDF Coupling**: Recomputing a 16 KB `RGBA8` `DataTexture` on town mutations simultaneously drives Beer-Lambert shallow turquoise water color, submerged animated Voronoi caustics, dual-band lapping shoreline foam, night harbor reflections, AND O(1) gradient obstacle avoidance for autonomous sailboats.
2. **Smooth Domain-Warped Axial Hex Grid**: Perturbing hex centers by a low-frequency sinusoidal warp (`±0.14`) keeps exact 6-way axial topology and flush neighbor face alignment (`CylinderGeometry(6)` without `PI/6` offset) while giving harbors and rooftops organic *Townscaper*-like curves.
3. **Zero-Macro Instanced Emissive Windows**: Using a tiny custom `ShaderMaterial` for instanced window panes avoids Three.js version-specific `#ifdef USE_INSTANCING_COLOR` pitfalls, adds procedural cross-mullions and warm vertical parlor gradients for free, and keeps daylight glass crisp while lighting up the entire cliffside at dusk/night.

## Manifest Entry (Ready for Integration)
```json
{"id":"isle-architect","title":"Isle Architect","blurb":"Townscaper-inspired coastal town builder & AI Master Architect: live SDF turquoise sea, stone arches, Duomo & candlelit night.","tags":["procedural","ai","sandbox","3d","shader","audio","interactive"],"status":"shipped","date":"2026-12-30","kb":25.9,"fps":59.0}
```

## What to Try Next
- Shareable compact base64 island blueprint hash (`#town=...`) so players can share custom coastal creations via URL.
- Optional stone cliff staircases automatically connecting adjacent elevation terraces and subtle rising chimney smoke ribbons.
