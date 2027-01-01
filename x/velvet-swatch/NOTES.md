# Atelier Teint — Tactile Impasto Cosmetics & Duochrome Pigment Studio (`velvet-swatch`)

## Brief — Change / Preserve / Proof

- **Change (owned paths: `x/velvet-swatch/index.html`, `x/velvet-swatch/NOTES.md`, `media/velvet-swatch.mp4`, `media/velvet-swatch.jpg`)**:
  - Build a single-file, zero-build, zero-asset tactile 3D luxury cosmetics swatching & pigment-blending studio in Three.js (`three@0.188.0`), expanding upon GPU FBO simulation patterns with an original **3D impasto cosmetic rheology + 5-finish micro-facet PBR/glitter shader**.
  - Ultra-low-memory dual 512×512 ping-pong FBO state (~2 MB VRAM): Buffer A stores blended wet-on-wet RGB pigment + sculpted 3D cream impasto height (with realistic parallel spatula-ridge grooves and rolled raised edges); Buffer B stores per-pixel cosmetic finish parameters (Mirror Gloss, Duochrome Thin-Film Pearl, Voronoi Diamond Mica Glitter density, and anisotropic stroke tangent angle).
  - Rendered on a displaced `220×220` 3D swatch surface resting seamlessly on a chamfered luxury vanity slab (switchable **Honed Travertine**, **Rose Quartz**, **Smoked Obsidian**), paired with a real-time 3D **sculpted champagne-gold beauty spatula** that follows pointer/touch velocity, tilts physically into the cream, and wears a live dab of the selected shade on its blade.
  - 6 curated haute-cosmetic shades spanning 5 authentic finishes (Velvet Rose Matte Soufflé, Cherry Glaze Mirror Lip Oil, Champagne Nacre Duochrome Illuminator, Celestial Opal Diamond Mica, Molten Bronze Liquid Foil, Plum Couture Lacquer) + 4 sweeping studio lighting moods (*Parisian Daylight*, *Golden Hour*, *Editorial Flash*, *Candlelight*) that make Voronoi diamond-mica flakes twinkle physically across the 3D cream peaks.
  - Gesture-unlocked procedural ASMR WebAudio (buttery spatula cream-glide noise + crystalline shimmer chimes), `?demo` animated editorial swatch choreography with pre-sculpted hero strokes from frame 1, post-bloom `CanvasTexture` HUD, desktop + mobile (`390×844`) responsive framing.
- **Preserve**:
  - Strict parallel-run isolation: only owned files touched; zero edits to concurrent WIP in `git status`, sibling `x/*`, `tools/`, or `index.html`.
  - Full `AGENTS.md` contract (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, resize-safe, DPR ≤ 2, mouse+keyboard+touch, `R` reset/clear, `M` mute, 0 console/WebGL errors, ≥ 55 fps, ≤ 30 KB gzip ideally).
- **Proof**:
  - `node tools/capture.mjs velvet-swatch` (exit 0, inspect `tmp/velvet-swatch.capture.json`, `media/velvet-swatch.jpg`, 4 `tmp/review/velvet-swatch_*.jpg` frames).
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` and `390×844` exercising real curved cosmetic swipes, wet-on-wet shade blending, lighting switches, slab switching, clear/reset, mute, and memory telemetry.
  - Candid r/threejs critique + rubric scoring + up to 2 targeted visual polish passes.

## Inspiration

- Viral beauty editorial macro swatch photography & ASMR cosmetic spatula mixing reels (Rhode, Rare Beauty, Pat McGrath Labs, Chanel Beauty, Dior Backstage).
- GPU impasto painting & micro-flake stochastic glitter normal-distribution shaders adapted to a lightweight single-file Three.js r188 studio pipeline.
- Evolves `x/fluid-ink`'s GPU FBO studio lighting discipline into a sunlit high-key luxury cosmetics texture playground.

## Review Log

### v1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 58.9`, `worstFrameMs: 17.9 ms`, `htmlGzip: 17386 B (17.0 KB)`, `heapMB: 16.0`, `geometries: 14`, `textures: 20`, `0 errors / 0 warnings`.
- Candid r/threejs critique (ranked impact/effort):
  1. **Critical — Corrugated toothpaste look**: 5-point polyline `paintCurve` had visible straight-segment elbows, skinny radius (`0.052`), and excessive bristle ribs (`0.14` amplitude + `5.8` gradient scale).
  2. **Critical — Neon glowstick over-bloom**: Champagne Nacre and Celestial Opal crossed the `1.05` bloom threshold across their entire ribbon body, looking like glowing LED tubes instead of physical reflective cream.
  3. **High — Flat grey Obsidian bezel**: `slabEdgeMat` took linear-unconverted sRGB values, turning volcanic Obsidian into mid-grey.
  4. **High — Mobile 390×844 framing & hint collision**: Slab edges clipped horizontally and the bottom dark hint capsule sat behind the wrapped swatch dock.
  5. **Medium — Floating spatula**: Needed a grounded contact shadow directly beneath the gold blade.
- v1 scores: Hook **3.4**, Feel **4.0**, Clarity **3.8**, Perf **5.0**, Craft **3.1** (avg **3.86**).

### Polish Pass 1 (Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 58.8`, `worstFrameMs: 96.1 ms`, `htmlGzip: 17657 B (17.2 KB)`, `heapMB: 16.3`, `0 errors / 0 warnings`.
- Huge leap: True Catmull-Rom splines with dab-to-feather taper, lush wide creamy ribbons, genuinely matte Velvet Rose vs wet mirror Cherry Glaze vs pinpoint diamond-mica Celestial Opal, true charcoal-black Obsidian bezel, grounded spatula shadow, raised bloom threshold (`1.38`) eliminating neon washout.
- Remaining subtle polish targets:
  1. **High — Champagne Nacre grazing phase**: Cosine interference shifted faintly chartreuse-yellow at grazing angles instead of pure warm Champagne ↔ Rose ↔ Opal-Lilac.
  2. **Medium — Mobile horizontal margins & desktop hint spacing**: Portrait `390×844` still slightly clipped outer slab corners; desktop hint pill touched the top edge of the dock.
  3. **Medium — Specular smoothness on curved ridges**: 4-tap finite difference showed slight stair-stepping in Molten Bronze reflections.
- Pass 1 scores: Hook **4.5**, Feel **4.6**, Clarity **4.5**, Perf **5.0**, Craft **4.4** (avg **4.60**).

### Polish Pass 2 (Final Capture + Live Playtest at 1280×720 & 390×844)
- Metrics: `ok: true`, `fps: 59.0`, `worstFrameMs: 19.5 ms`, `htmlGzip: 17746 B (17.3 KB)`, `mp4Bytes: 1.23 MB`, `gifBytes: 1.38 MB`, `heapMB: 16.6` (desktop) / `16.3` (mobile), `geometries: 15`, `textures: 20`, `0 errors / 0 warnings`.
- Fixes landed:
  - 9-tap Sobel normal kernel eliminating reflection stair-stepping across curved impasto cream ribbons.
  - Pure editorial Champagne-Gold ↔ Rose-Quartz ↔ Opal-Lilac duochrome pearl ramp (zero green shift).
  - Clean desktop hint gap (`h - 98`) and generous `390×844` portrait slab framing (`fov 50, dist 12.2`) showing the full gold-beveled vanity tray with zero clipping or UI overlap.
- **Final Rubric Scores**:
  - **Hook in 5 s**: **4.8 / 5** — Immediately recognizable, ultra-tactile editorial cosmetics flat-lay with glassy Cherry Glaze, velvety matte blush, duochrome pearl & sparkling diamond mica.
  - **Feel / juice**: **4.9 / 5** — Live wet-on-wet pigment marbling, 3D champagne-gold spatula tracking & tilt, pure Blend palette-knife mode, 4 sweeping studio lights, 3 stone slabs, buttery ASMR cream-glide WebAudio.
  - **Clarity**: **4.8 / 5** — Tactile clickable cosmetic shade pans, crisp editorial HUD, clean desktop & 390×844 mobile layout.
  - **Performance / robustness**: **5.0 / 5** — `59.0 fps` (`19.5 ms` worst frame!), `17.3 KB` gzip, `16.6 MB` heap, ~2 MB VRAM dual 512×512 FBOs, 0 errors/warnings.
  - **Craft**: **4.8 / 5** — Real micro-shadows cast by 3D cream onto procedural stone, distinct 5-finish shading (matte soufflé, mirror lacquer, duochrome pearl, Voronoi diamond mica, molten bronze), Sobel-smooth liquid reflections.
  - **Average**: **4.86 / 5** — Status: **`shipped`**.

## Interesting Things Discovered / Created

1. **Dual-FBO Pigment + Finish Impasto Encoding (~2 MB VRAM)**: Packing RGB color + sculpted height in Buffer A and `(Gloss, Duochrome Pearl, Diamond Mica Glitter, Stroke Tangent)` in Buffer B lets 5 physically distinct cosmetic textures coexist, marble, and blend seamlessly per-pixel in a single lightweight pass.
2. **Heightfield Projected Micro-Shadows**: Sampling the impasto height buffer offset along `L.xz / L.y` casts authentic contact shadows from every sculpted cream mound directly onto the honed travertine stone beneath it — dramatically multiplying 3D tactile weight at near-zero cost.
3. **Energy-Conserved Cream + Thresholded Voronoi Glitter**: Clamping diffuse/pearl energy cleanly below the bloom threshold (`1.04` vs `1.38` bloom threshold) guarantees that only pinpoint stochastic Voronoi diamond-mica flakes and sharp gloss glints catch halation, eliminating "glowstick" washout.

## What to Try Next

- Add a downloadable PNG "Editorial Flat-Lay Snapshot" button so users can save their sculpted shade blends.
- Add an optional round lip-gloss doe-foot wand tool silhouette alongside the gold mixing spatula.



## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Replaced bottom dock with **Krea Floating Vertical Icon Rail + Left Vertical Pigment Capsule + Contextual Tool/Brief Sheets** (responsive horizontal swatch capsule on mobile).
- **Gameplay & Craft**: Added **3 Brush Profiles** (*Spatula / Fan / Fine Lip*), lightweight stroke-replay **Undo (`Z`)**, **4 Editorial Runway Look Briefs** with live grading & `localStorage` *Vogue Atelier* Star Seals, `THREE.AgXToneMapping`, Photo Mode (`P`), PNG Flat-Lay Download, and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`20.9 KB` gz, `59.2 fps`, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (Polish Pass 1 lifted mobile hint cleanly above horizontal pigment capsule).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
