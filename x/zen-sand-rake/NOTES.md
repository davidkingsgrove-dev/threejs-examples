# Karesansui Zen Sand Garden (`x/zen-sand-rake`)

## Brief — Change / Preserve / Proof
- **Change**: Built `x/zen-sand-rake/index.html` and `x/zen-sand-rake/NOTES.md` for **Karesansui Zen Sand Garden** — #7 of the *Cabinet of Impossible Instruments* collection. A hyper-tactile Kyoto dry-landscape miniature stone garden framed in mortised hinoki cypress timber with real-time `512×512` `R16F` interactive sand raking, articulated 3D wooden rake (*kumade*) with 4 tools (`1 5-TINE`, `2 3-TINE WIDE`, `3 RIPPLE RING`, `4 SMOOTH`), interactive mossy *Kurama* granite *iwakura* boulder placement (`S`) with automatic concentric ripple halos, a living physics-driven tipping bamboo *shishi-odoshi* water clacker + *tsukubai* basin with flowing parabolic water arc and splash ripples, a carved stone *toro* lantern with feathery Fresnel candle halo, overhanging weeping sakura bough + 76 drifting notched sakura petals, 3 atmospheric lighting moods (`MORNING MIST`, `KYOTO SUNSET`, `MOONLIT LANTERN`), crisp post-bloom canvas HUD (`toneMapped: false`), and gesture-gated procedural WebAudio.
- **Preserve**: Strict isolation — did not edit `experiences.json`, `docs/*`, `index.html`, `tools/*`, or any other `x/*` folder, and did not run git commit/push. Satisfied full Three.js experience contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `?seed=`, `window.__ready = true`, `window.__metrics()`, `renderer.info.autoReset = false`, `THREE.PCFShadowMap`, `UnrealBloomPass` threshold `1.15 >= 1.12`, mouse/keyboard/touch/pinch-zoom, resize-safe, `<= 28 KB` gzip, `< 25 MB` JS heap, `>= 55 fps` at 1280×720, `0` errors, `0` warnings).
- **Proof**:
  - `node tools/capture.mjs zen-sand-rake --seconds 14` → exited `0`, `fps: 59.1`, `worstFrameMs: 18.4`, `htmlGzip: 25601` (`25.0 KB`), `errors: []`, `warnings: []`. Inspected `media/zen-sand-rake.jpg` and all 4 `tmp/review/zen-sand-rake_*.jpg`.
  - Live Playwright playtest (`playtest_zen.mjs` in scratch dir, no `?demo`) exercised real mouse raking (`5-TINE`, `3-TINE WIDE`), stone placement (`S`, stones `5 → 6`), lighting cycle (`L`: Sunset → Moonlit Lantern → Morning Mist), orbit (`V`), reset (`R`, stones `6 → 5`), mute (`M`), and verified full-res desktop (`1280×720`) + mobile (`390×844`) screenshots and `window.__metrics()` (`fps: 59.3–60.0`, `jsHeapMB: 11.7–19.4 MB`, `sceneCalls: 85–115`, `0` errors, `0` warnings).

## Inspiration
- Classical Kyoto *karesansui* temple dry gardens (Ryōan-ji, Daitoku-ji, Tōfuku-ji), macro photography of low-angle dawn sunlight raking across *shirakawa-suna* granite gravel, and Japanese *shishi-odoshi* courtyard water basins.

## Review Log

### v1 Critique (Initial Build)
- **Metrics**: `fps: 59.0`, `htmlGzip: 26,526 B (25.9 KB)`, `jsHeapMB: 13.3–15.5 MB`, `sceneCalls: 84–126`, `0 errors`, `0 warnings`.
- **Demanding r/threejs Viewer Findings**:
  1. **Critical Bug**: `trayBed` top sat at `y = -0.04` while carved sand troughs dipped to `y = -0.145`, punching dark brown wooden slits right through the bottoms of the grooves.
  2. **Sand Mesh Aliasing**: Coupling full `0.145` vertex displacement onto a `160×112` plane created visible diagonal "sawtooth beads" along angled curves and concentric rings.
  3. **Boulder Faceting**: `IcosahedronGeometry(1, 3)` without fragment micro-bump showed polygonal facets and flat green moss patches.
  4. **Rake Handle Clipping**: Long `3.6`-unit handle crossed through the boulder during `RIPPLE RING` orbit.
  5. **Lantern & Courtyard Depth**: `MOONLIT LANTERN` candle light fell off too quickly to warm the sand ridges, and the far side horizon felt bare beyond the single back fence.
  6. **Mobile Framing & Scrim**: Top-left radial scrim had a faint visible rectangular box cutoff at `x = 280` on `390×844`, and portrait camera cropped the tray corners tightly.
- **v1 Scores**: Hook 3.2 · Feel 3.8 · Clarity 4.4 · Perf 4.6 · Craft 3.0 → **Avg 3.80**.

### Polish Pass 1
- Dropped `trayBed` to `y = -0.46` (top `-0.24`), eliminating trough clipping completely.
- Decoupled subtle smooth physical vertex relief (`VERT_SCALE = 0.048`) from full-depth `512×512` `R16F` analytical Sobel normals + 9-step heightfield raymarched micro-shadows (`SHADE_SCALE = 0.172`) with blended smooth cosine/triangular `grooveWave()`, eliminating diagonal sawtooth beading!
- Added `dFdx`/`dFdy` screen-space derivative rock bump mapping + backlit velvet moss rim sheen on boulders; added U-shaped bamboo *takegaki* courtyard walls, stepping stones, overhanging sakura branch, upscaled `1.18×` *shishi-odoshi* with dark hollow bamboo mouth, refined shorter braced wooden rake, and linear top scrim fade.
- **Remaining Flaws Spotted in Pass 1 Visuals**:
  1. Translucent orange sphere around *toro* lantern showed a hard bubble silhouette edge.
  2. Flat rectangular `BoxGeometry` moss strip behind the wooden tray looked geometric.
  3. High-contrast `sin(vBLocal.y * 12)` rock bands looked like horizontal zebra stripes on boulders.
  4. `RIPPLE RING` rake handle tilted inward (`+0.48` around local X) instead of radially outward (`-0.52`).
  5. Overhanging sakura clusters were faceted dodecahedrons clipped near the top viewport edge.

### Polish Pass 2 (Final Shipped State)
- Replaced lantern bubble with a **Fresnel-attenuated Gaussian volumetric glow shader** (`pow(max(dot(N, V), 0.0), 3.4)`) — seamless candlelit halo with zero bubble edge!
- Replaced rectangular moss box with a **sculpted undulating multi-tone procedural moss earth plane** with soft alpha-feathered organic edges blending into the dark *engawa* veranda planks.
- Rewrote boulder granite albedo with **organic multi-scale mottled *Kurama* basalt, delicate hairline fissures, pale jade lichen flecks, and velvet moss tufts** — zero zebra stripes, photorealistic mineral texture!
- Fixed `RIPPLE RING` handle outward tilt sign (`-0.54` around local X) so the handle leans cleanly radially outward away from boulders at every angle.
- Lowered and sculpted the overhanging cherry bough with **140 instanced cupped 5-petal sakura blossoms** framing the upper-right lantern.
- Lowered sun elevation slightly (`MORNING MIST` `y = 3.45`, `SHADE_SCALE = 0.215`) for crisp macro-photography ridge relief; instanced fence rails, corner caps, and lantern mullions (`sceneCalls` down to `85–115`, `jsHeapMB: 11.7–16.7 MB`), and tuned mobile portrait framing (`aspectMul = 1.92`).

### Final Rubric Scores
- **Hook in 5 s**: **5.0 / 5** — Instant museum-photo Kyoto garden on frame 0 with razor-crisp raking dawn micro-shadows, live wooden rake carving S-waves & concentric boulder halos, tipping *shishi-odoshi*, and warm-vs-cool moonlit lantern finale.
- **Feel / juice**: **4.8 / 5** — Smooth sub-stepped multi-tine heightfield carving with outer shoulder berms, flying quartz dust particles, spring-damped wooden rake plunge/tilt, boulder drop settle + automatic concentric halo, real *shishi-odoshi* fill/tip/spill/tok physics, selective HDR lantern bloom, and speed-modulated WebAudio gravel + bamboo *tok!* + wind-chimes.
- **Clarity**: **4.9 / 5** — Immediate drag-to-rake interaction, clear dark-backed status pills, responsive 2-row non-overlapping mobile dock at `390×844`, stone hover targeting ring, and fading controls hint.
- **Performance / robustness**: **4.9 / 5** — `59.1 fps` (capture) / `59.3–60.0 fps` (live desktop & mobile), `18.4 ms` worst frame, `11.7–19.4 MB` JS heap (`< 25 MB`), `25.0 KB` gzip (`<= 28 KB`), `85–115` draw calls, `0` errors, `0` warnings, full touch/pinch/resize support.
- **Craft**: **4.9 / 5** — Decoupled vertex + pixel Sobel/raymarched heightfield sand, mottled mossy *Kurama* boulders, feathered moss courtyard, mortised hinoki cypress joinery, Fresnel lantern glow, and cupped 5-petal sakura bough.
- **Final Average**: **4.90 / 5.0** — **Status: `shipped`**.

## Interesting Techniques Discovered / Created
1. **Decoupled Vertex Relief + 9-Step Heightfield Raymarched Micro-Shadows on `512×512` `R16F` `DataTexture`**: Keeping physical vertex displacement gentle (`0.044`) while driving fragment Sobel analytical normals and a 9-tap UV-space sun-ray march at full depth (`0.215`) completely eliminates diagonal triangle-mesh sawtooth aliasing while producing true ridge-to-trough cast micro-shadows that dynamically lengthen from dawn to sunset and moonlight.
2. **Dirty-Rectangle `Float32Array → Uint16Array` (`THREE.DataUtils.toHalfFloat`) Packing**: Converting only the dirty brush bounding box (~1,200 texels/frame) into a WebGL2-native hardware-bilinear `R16F` `DataTexture` keeps interactive 512² sand raking under `0.1 ms` CPU and `1.5 MB` total buffer RAM with zero extension warnings.
3. **Outward-Leaning Radial Rake Kinematics**: When carving concentric `RIPPLE RING` halos around boulders, tilting the rake handle `-0.54 rad` around its local travel-axis tilts the shaft radially outward away from the stone at all 360° angles so it never intersects the rock.

## What to Try Next
- Add a *seigaiha* (traditional overlapping Japanese scalloped wave) specialty comb tool or PNG snapshot postcard export of the user's finished garden.
