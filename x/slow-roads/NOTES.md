# Slow Roads Lite (`slow-roads`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/slow-roads/index.html` — self-contained single-file Three.js (`three@0.188.0`) endless procedural scenic highway drive inspired by *Slow Roads*.
  - `x/slow-roads/NOTES.md` — design brief, inspiration, review log, final rubric scores, and techniques.
  - Capture outputs via `node tools/capture.mjs slow-roads`: `media/slow-roads.mp4`, `media/slow-roads.jpg`, `media/slow-roads.gif` (local), `tmp/slow-roads.capture.json`, `tmp/review/slow-roads_*.jpg`.
- **Preserve**:
  - Untouched: gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` directories.
  - Full experience contract verified: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `touch-action: none`, `?demo` attract mode (hides click gates, yields immediately on input), `window.__ready = true` after first frame, CanvasTexture HUD rendered after post-processing (`hudTex.dispose()` on resize), keyboard + mouse + touch (`390×844` portrait-ready with `>= 52px` pills), DPR capped (`<= 2` desktop, `<= 1.25` coarse pointer), `R` restart without reload, `M` mute (WebAudio unlocked only on user gesture; silent in demo), `0` errors/warnings, `>= 55 fps`, `<= 30 KB` gzipped.
- **Proof**:
  - Final `node tools/capture.mjs slow-roads` exited 0: `ok: true`, **`58.3 fps`**, **`28.0 KB` gzip** (`28,699 B`), `0 errors`, `0 warnings`, RTX 5080 ANGLE D3D11.
  - Final interactive Playwright playtest (without `?demo`) via `play_check_any.mjs slow-roads` exited 0 (`{"id":"slow-roads","ok":true,"errors":[]}`) across both `1280×720` desktop (click, drag-look, `W+D` throttle/steer, `Space` autopilot, `M` mute, `R` reset) and `390×844` mobile portrait; all poster, review, desktop, and mobile screenshots visually inspected.

## Inspiration
- *Slow Roads* by Anslo (`slowroads.io`) — meditative endless procedural scenic highway driving with zero fail states, smooth autopilot cruise, scenic ridge overlooks, and cozy atmosphere.
- *Art of Rally* & *Firewatch* — crisp linear-HDR golden-hour color grading, stratified terracotta cliffs, sun-scattered aerial perspective fog, and clean low-poly/stylized natural silhouettes.
- Classic European alpine GT roadsters (Porsche 356 / Alfa Spider) — open-air cognac-leather cockpit, twin brushed-aluminum roll hoops, and jewel-ruby twin round taillights.

## Review Log

### v1 (`ok: true`, `59.0 fps`, `26.4 KB` gz, `0` errors/warnings; desktop + mobile playtested)
- First build caught and fixed a `mergeGeometries` UV attribute mismatch on the sailboat geometry and redundant `.toNonIndexed()` calls on `IcosahedronGeometry`.
- **Candid r/threejs visual critique (ranked by impact/effort)**:
  1. *(Critical 10/10)* **Chunk ring-buffer slot mismatch (`rebuildAllChunks` vs `step`)**: `rebuildAllChunks` populated `chunks[i]` instead of `chunks[((chunkIdx % N) + N) % N]`, so recycling chunk `-2` overwrote chunk `18` mid-horizon, leaving floating mountain-arch holes!
  2. *(Critical 10/10)* **Inverted terrain normal cross-product (`V × U` instead of `U × V`)**: pointed terrain normals straight down (`-Y`), making `slope = 1.0` everywhere and plunging the sunlit left alpine hills into dark muddy brown with zero green meadows.
  3. *(High 9/10)* **Too-dark asphalt & hard-edged taillight glow cutoff**: road albedo `#2d3138` looked near-black under ACESFilmic and `if (fwdD < -1.2)` drew a crisp straight-edged red box behind the bumper; chrome rear trim also bloomed slightly white at sunset.
  4. *(High 9/10)* **Boxy roadster rear & pale orange taillights**: needed sculpted GT pontoon haunches, recessed dark rear fascia, saturated ruby-red lamps, wider rear stance, and vintage plate detail.
  5. *(High 8/10)* **Close pines blocking lake overlook & small overhead peanut clouds**: right-side pines popped straight above the guardrail, and small low-elevation clouds looked bumpy overhead.
  6. *(Medium 7/10)* **Active HUD pills washed out against bright sky** (`rgba(246,206,146,0.28)` on pale horizon) and title card lingered half-faded into the `4.8s` poster.
- v1 Rubric Scores: Hook `3.0` · Feel `4.2` · Clarity `4.0` · Perf `4.6` · Craft `2.6` → avg **`3.68`**.

### Polish Pass 1 (`ok: true`, `58.5 fps`, `28.0 KB` gz, `0` errors/warnings; desktop + mobile playtested)
- Fixed modulo slot indexing in `rebuildAllChunks()` (eliminated floating mountain holes completely) and flipped terrain normals to `U × V` (`+Y` upward) with fast grid-neighbor interior normals.
- Brightened weathered slate asphalt, replaced hard taillight box with smooth feathered twin-lamp reflection, raised tight `UnrealBloomPass` threshold to `1.05`.
- Upgraded pines to 5 fluted drooping tiers and cleared right-side pines below guardrail level for a sweeping unobstructed lakeside vista; added sunlit roadside alpine grass/wildflower tufts (`InstancedMesh`).
- Rebuilt clouds as wide horizon cumulus banks; upgraded HUD pills to dark smoked glass with warm gold active rings; timed opening title fade before the `4.8s` poster.
- Huge visual leap — lush sunlit alpine meadows, terracotta cliff cuts, sparkling lake with sailboats, blazing Coastal Sunset, and Autumn Mist!
- **Remaining surgical critique for Pass 2**:
  1. *(High 9/10)* Extruded roadster body bevel (`z = 2.16`) partially buried the new dark charcoal rear fascia (`z = 2.02`) and `SLW · 01` license plate (`z = 2.05`); taillights still leaned slightly coral-orange under ACES.
  2. *(High 8.5/10)* Flattened cloud undersides looked slightly grey and pancake-rimmed from below.
  3. *(Medium 8/10)* Far mountain range across the lake looked slightly smooth-wedged; grass tufts were a touch wide.
  4. *(Medium 7.5/10)* `updateMoodBlend` allocated 21 `THREE.Color` instances per frame; Hood Cam occurred between review frames 3 and 4.
- Pass 1 Rubric Scores: Hook `4.5` · Feel `4.6` · Clarity `4.9` · Perf `4.7` · Craft `4.4` → avg **`4.62`**.

### Polish Pass 2 — Final (`ok: true`, `58.3 fps`, `28.0 KB` gz, `0` errors/warnings; desktop + mobile re-verified)
- Moved the charcoal GT rear fascia, chrome accent trim, `SLW · 01` CanvasTexture plate, chrome bumperettes, dual exhausts, and deep saturated crimson-ruby dual taillights (`(1.55, 0.012, 0.016)` linear HDR) cleanly clear of the extruded bevel (`z = 2.11..2.155`).
- Sculpted taller, fluffier cumulus domes with **soft Fresnel volumetric edge feathering** (`smoothstep(0.06, 0.58, abs(dot(N, V)))`) and brighter warm sunlit bottoms — eliminating pancake rims completely.
- Added 2 extra lateral mesh columns and **ridge-folded alpine peak noise** (`1 - abs(noise*2 - 1)`) across the far shore for faceted sunlit mountain peaks; refined grass tufts into slender 4-blade clusters.
- Pre-converted all mood colors once at boot and reused camera scratch vectors (zero per-frame heap allocations); timed Coastal Sunset Hood Cam cleanly onto review frame 3 while keeping Golden Alpine Chase on the `4.8s` poster and Autumn Mist on frame 4.

## Final Rubric Scores
- **Hook in 5 s**: **4.9**
- **Feel / juice**: **4.8**
- **Clarity**: **5.0**
- **Performance / robustness**: **4.8**
- **Craft**: **4.9**
- **Average**: **4.9** (`4.88`) — **`shipped`**

## Interesting Techniques Discovered / Created
- **Fold-free road-aligned terrain fan**: sampling terrain vertices strictly perpendicular to the curving highway within `|lat| <= 14m` (for razor-crisp road cuts, gravel verges, and guardrails) while smoothly relaxing lateral direction toward world `+X` over `14..72m` guarantees `∂wz/∂u < 0` everywhere — zero mesh folding on curves and zero Newton root-finding overhead per vertex.
- **Float64 chunk-anchor infinite driving**: storing every recycled chunk's vertices relative to `(roadX(uStart), 0, -uStart)` and positioning the mesh in world space lets Three.js compute `modelViewMatrix` in 64-bit doubles before GPU upload, preventing float32 vertex jitter even after thousands of kilometers.
- **Unified sun-scattered aerial perspective fog**: sharing the exact same directional Mie in-scattering fog function (`mix(fogCol, fogSun, pow(dot(vDir, sunDir), 4.5))`) across terrain, asphalt ribbon, lake water, swaying pines, rocks, guardrails, and sailboats fuses every layer into a cohesive painted landscape.
- **ACES-calibrated jewel-ruby taillights**: under `ACESFilmicToneMapping`, moderately high red with tiny green/blue (`(1.55, 0.012, 0.016)`) produces rich saturated crimson with a subtle bloom kiss instead of desaturating to salmon-orange.

## What to Try Next
- Optional gentle oncoming touring traffic with warm amber headlights gliding along the opposite lane.
- Shareable `?seed=` scenic route presets (Coastal Cliffs, Red Canyon Pass, Misty Fjord) plus an optional photo-mode free-orbit pause toggle.
- Subtle drifting road-surface autumn leaves swirling behind the roadster's rear wake in Autumn Mist mood.
