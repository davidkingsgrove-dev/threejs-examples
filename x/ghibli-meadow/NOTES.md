# Wind Meadow (`ghibli-meadow`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Self-contained single-file Three.js experience `x/ghibli-meadow/index.html` (`25.3 KB` gzipped) + this `NOTES.md`.
  - **Concept**: Painterly Studio Ghibli sunlit hillside meadow (*My Neighbor Totoro*, *Howl's Moving Castle*, *The Wind Rises*) with **104,000 GPU-instanced wind-rippling grass blades** (66,000 on coarse touch pointers) in a single draw call, synchronized rolling cloud shadows, sweeping diagonal wind waves, 1,650 stemmed wildflowers, a solitary wind-swept hilltop oak with unified painterly gouache canopy + 560 trembling outer leaf-sprig tufts + fluttering forked crimson-ivory wind ribbon, weathered cedar split-rail fence, mossy limestone roadside cairn, distant red-roofed hillside cottage & spinning white windmill, gliding swallows, gossamer visible breeze wisps, distance-faded dandelion fluff, twilight bokeh fireflies, and interactive cursor grass parting + click/hold swirling wind vortex + `Space` gust shock-ring.
  - **3 Painterly Moods** (`1–3`): `1 BREEZE` (deep cerulean sky, towering sunlit Kazuo Oga cumulus castles, emerald-gold meadow & cool teal cloud shadows), `2 GOLDEN` (indigo-coral sunset sky, spun-gold grass backlighting & warm cottage windows), `3 TWILIGHT` (starry midnight sky, moonlight halo, teal silk waves, glowing cottage windows & 140 flickering golden fireflies).
  - **Audio (WebAudio, after gesture)**: filtered brown/pink wind-in-grass swell synced dynamically to the gust envelope + gentle D-major pentatonic wooden wind-chime glints (`M` mute).
  - **HUD**: crisp post-bloom `CanvasTexture` overlay rendered after `EffectComposer` so video captures and poster stay razor-sharp on desktop (`1280×720`) and portrait mobile (`390×844`).
- **Preserve**: Strict ownership of `x/ghibli-meadow/index.html` and `x/ghibli-meadow/NOTES.md` only. Gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` experiences untouched. All contract must-haves verified (`three@0.188.0` static import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `PCFShadowMap`, `R` reset, `M` mute, `<= 30 KB` gzip, `>= 55 fps`, zero console/page/request errors).
- **Proof**:
  - Final capture `node tools/capture.mjs ghibli-meadow` exited 0: `ok: true`, `errors: []`, `warnings: []`, **`fps: 59.1`**, `worstFrameMs: 22.8`, **`htmlGzip: 25923` (`25.3 KB`)**.
  - Final interactive play-test `play_check_any.mjs ghibli-meadow` (without `?demo`, testing click, drag, WASD, Space, M, R on `1280×720` desktop + touch tap on `390×844` mobile) exited 0: `ok: true`, `errors: []`.
  - Visually inspected `media/ghibli-meadow.jpg`, all 4 `tmp/review/ghibli-meadow_*.jpg` frames, plus live desktop (`ghibli-meadow_desk.jpg`) and mobile (`ghibli-meadow_mob.jpg`) screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Studio Ghibli sunlit countryside vistas & Kazuo Oga gouache cloud/meadow palettes (*My Neighbor Totoro*, *Howl's Moving Castle*, *The Wind Rises*).
- Viral `r/threejs` GPU-instanced grass wind-wave & normal-transferred painterly foliage techniques (radial canopy-center shading + trembling botanical outer leaf sprigs).

## Review Log

### v1 Baseline Capture & Candid r/threejs Critique (`fps: 59.1`, `19.0 KB` gz, `ok: true`)
- **Initial scores**: Hook `3.3`, Feel `3.8`, Clarity `4.0`, Perf `5.0`, Craft `3.1` -> Avg `3.84`.
- **Top 6 visible issues identified from screenshots**:
  1. **Hard-edged triangle cones in sky**: the 3 `ConeGeometry` sunbeam meshes read as sharp geometric white/pink triangles slicing through the sky.
  2. **Overexposed, washed-out grass**: pale lime tips + heavy sheen + dense fog (`0.0082`) turned the sunlit foreground and `GOLDEN` hour into chalky cream-white mush, hiding wind waves and rolling cloud shadows.
  3. **Plastic green-balloon oak canopy & hidden ribbon**: 150 smooth spheres shaded by their own local normals read as inflated grapes, and the crimson ribbon was buried inside the spheres.
  4. **Weak clouds & blank horizon**: clouds smeared into a flat horizon mist band with no layered distant countryside ridges behind the hill.
  5. **Giant snow-blob dandelion sprites, stemless floating flowers & dark cairn**: near-camera point sprites blew up into blurry white orbs; wildflowers lacked stems; cairn sat blocking the dirt path as charcoal discs.
  6. **Mobile portrait framing & fading hint**: oak crown clipped off the left edge at `390×844`, and the half-faded hint chip cluttered the poster frame.

### Polish Pass 1 (`fps: 58.5`, `25.1 KB` gz, `ok: true`)
- Replaced geometry sunbeam cones with ultra-soft angular godrays & towering sculpted 3-tone Ghibli cumulus cloud castles inside the sky dome shader, plus two layered distant blue-green countryside ridge rings, a tiny red-roofed hillside cottage & spinning white windmill, and 5 gliding swallows.
- Deepened grass root AO (`#0b2c16` -> `#2a7629` -> `#8ac438`), switched to true circular-arc blade bending with view-space edge thickening across 104,000 blades (66,000 on coarse touch), boosted diagonal wind-wave and cool teal cloud-shadow contrast, cut fog density nearly in half (`0.0044`), and added darkened-trough / sunlit-rim parted furrow shading.
- Rebuilt the hilltop oak with radial canopy-center normal transfer + 3-band gouache dapple, mossy sun-dappled bark, outer botanical leaf-sprig cards, and a dedicated clear projecting lower branch flying a forked vermilion-ivory ribbon.
- Added swaying green stems to all 1,650 instanced wildflowers, moved the cairn off-path with mossy limestone shading, replaced near-lens particle blobs with distance-faded custom shaders, added gossamer visible wind ribbons, centered the oak cleanly on portrait mobile (`390×844`), and choreographed `?demo` to showcase all 3 moods (`BREEZE` -> `GOLDEN` -> `TWILIGHT`).

### Polish Pass 2 (`fps: 59.1`, `worstFrameMs: 22.8 ms`, `25.3 KB` gz, `ok: true`)
- Fixed the top-left HUD title radial scrim clipping seam by expanding the fill rect past the zero-alpha radius.
- Replaced non-indexed `IcosahedronGeometry` oak puffs (which showed slight polygonal facets up close on mobile) with smooth indexed noise-displaced `SphereGeometry` and expanded the 560 outer botanical leaf-sprig tufts onto the outer crown shell for a lush, hand-painted leafy silhouette.
- Repositioned the distant cottage & turning windmill cleanly onto the sunlit right ridge crest so the turning sails read charmingly against the sky; upgraded the split-rail wooden fence from dark PBR shadows to a warm sun-weathered cedar shader; enriched the mossy cairn with deeper granite contrast, crevice AO, and cloud-shadow reception.
- Tightened cumulus cloud edge contours with an extra scalloped billow octave, softened gossamer wind ribbons so they skim gracefully above the grass without crossing the tree trunk, warmed dandelion pollen motes (removing spiky star-spokes against blue sky), and lifted `TWILIGHT` oak moonlight rim + 140 foreground fireflies.

### Final Rubric Scores (Verdict: `shipped`)
| Axis | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | **4.9 / 5** | Instant Studio Ghibli anime keyframe: towering Kazuo Oga cumulus castle, wind-swept oak with fluttering crimson-ivory ribbon, sweeping emerald-gold grass waves, spinning distant windmill, and 3-mood arc (`BREEZE` -> `GOLDEN` -> `TWILIGHT`). |
| 2. Feel / Juice | **4.8 / 5** | Circular-arc wind waves, rolling cloud shadows, 10-slot cursor grass parting + click/hold swirl vortex, `Space` radial gust shock-ring, fluttering cloth ribbon, gossamer breeze wisps, dandelion bursts & WebAudio wind + pentatonic chimes. |
| 3. Clarity | **4.9 / 5** | Zero start gate, crisp post-bloom canvas HUD with high-contrast mood/gust/audio pills on both `1280×720` desktop and `390×844` mobile, intuitive mouse/keyboard/touch controls. |
| 4. Performance / Robustness | **5.0 / 5** | `59.1 fps` (`22.8 ms` worst frame) at `1280×720` with 104k blades (66k coarse touch), `25.3 KB` gzipped, zero console/page/request errors on desktop & mobile play-tests. |
| 5. Craft | **4.9 / 5** | Cohesive Ghibli gouache color story across all 3 moods: normal-transferred leafy oak crown, sculpted 3-tone cumulus towers, stemmed wildflowers, weathered cedar fence, mossy cairn, and balanced ACES + restrained bloom. |
| **Average** | **4.9 / 5** | Far exceeds good-enough threshold (all axes >= 4.8, avg 4.9). |

## Interesting Techniques Discovered / Created
1. **Canopy-Center Normal Transfer + Outer Botanical Sprig Shell**: Blending ruffled smooth-indexed puff normals strongly toward the macro radial direction from the oak crown center (`mix(macroN, localN, 0.28)`) eliminates the "cluster of spheres" look completely, while placing 560 alpha-cutout multi-leaf sprig billboards around the outer shell (lit with the exact same macro canopy normal & 3-band gouache ramp) creates a hand-painted Studio Ghibli leafy silhouette in just 2 instanced draw calls.
2. **Synchronized Cloud Shadow & Wind-Gust Ribbon Field**: Sharing `cloudShadow(xz, t)` and `gustField(xz, t)` across the terrain, 104k circular-arc grass blades, 1,650 stemmed wildflowers, cedar fence, and mossy cairn ties the entire hillside into one cohesive atmospheric simulation where sunlit emerald-gold waves chase cool teal cloud shadows across every surface simultaneously.
3. **Spherical-Coordinate Sculpted Cumulus Towers**: Composing cumulus castles in sky-dome `(azimuth, elevation)` space with directional self-shadow offset toward `uSunDir` yields crisp, towering Miyazaki cloud silhouettes with sunlit cream crowns and lavender-periwinkle undersides at negligible fragment cost and zero volumetric raymarch overhead.

## What to Try Next
- Add an optional gentle summer shower mood (`4 RAIN`) with slanting silver rain streaks, darker wet earth on the footpath, and rippling sky reflections.
- Let users plant small paper pinwheels or wildflower clusters along the hillside by double-clicking.
- Add gentle fluttering cabbage-white butterflies that take flight from wildflower patches when the cursor parts the grass nearby.
