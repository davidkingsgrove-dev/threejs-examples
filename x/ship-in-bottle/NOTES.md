# Mariner's Relic: Ship in a Bottle (`ship-in-bottle`)

## Change / Preserve / Proof Brief (AAA Elevation — 2027-01-01)
- **Change**: Elevated `x/ship-in-bottle/index.html` (and documented in `x/ship-in-bottle/NOTES.md`) into a museum-grade **Interactive 18th-Century Naval Craft Diorama & Maritime Relic Sandbox**:
  - Retired the legacy bottom text-pill bar and top-right text-chip row completely in favor of an **Editorial Maritime Museum Placard + `ninja-keys` (`⌘K`) Ship's Log + Minimal Frosted-Brass 5-Icon `Lucide` Cluster + Sleek Left-Edge Vertical Braided Rigging Cord Scrubber** (`95.56%` viewport unobstructed on load; all HTML controls cleanly hidden in `?demo` leaving only a crisp post-bloom editorial canvas title placard).
  - Upgraded lighting & color science to **`THREE.AgXToneMapping`**, beveled mahogany display plinth tiers via **`RoundedBoxGeometry`**, satin-matte antique mahogany desk surface eliminating grazing specular washout, and structured negative-fill PMREM IBL.
  - Made the desk **brass pocket compass genuinely alive**: blued-steel North pointer with crimson tip & silvered South tail under a domed mineral crystal dynamically spring-tracks true north relative to the viewer's live camera azimuth + bottle roll inertia.
  - Added **Direct Physical 3D Interactions** via `THREE.Raycaster`: click or drag the waxed cork / bottle neck / brass pull-handle directly in 3D to uncork and haul all 3 hinged masts upright/flat in staggered sequence; click the bottle body / turquoise resin sea directly to excite directional rolling swells rocking the bottle on its baroque brass cradles.
  - Added **Miniature Broadside Cannon Salute (`C`)**: sequential 6-gun broadside firing from the camera-facing brass gunports with bright additive muzzle flashes, curling cotton-white cannon smoke puffs strictly confined inside `bottleInnerR(x)` so smoke swirls up along the curved glass ceiling, damped hull recoil, and authentic muffled glass-enclosed *pop-thump!* WebAudio synthesis.
  - Added **Tempest Galleon exterior rain streaks & condensation mist** running down the upper curved exterior bottle glass alongside cobalt lightning flashes, plus enriched **Moonlit Ghost bioluminescent emerald V-wake & rising spectral wisps**.
  - Added **4 Curated Camera Bookmarks** (*Full Relic*, *Quarterdeck Macro*, *Stern Cabin Lanterns*, *Cork & Rigging Neck*) in `<ninja-keys>` Ship's Log plus **1-Click Photo Mode PNG (`P`)**, **Glass Cutaway (`G`)**, **Audio Mute (`M`)**, and clean full **Reset (`R`)**.
- **Preserve**: Owned files ONLY (`x/ship-in-bottle/index.html` and `x/ship-in-bottle/NOTES.md`). Untouched all other `x/*`, `experiences.json`, `docs/*`, `index.html`, `shared/*`, and `tools/*`. Preserved all magical core craft (dual-shell hand-blown sea-glass bottle, waxed twine cork & authentic hinged fold-to-raise mast rigging pull-cord, sculpted turquoise resin ocean with wake foam, `HMS AURELIA` plaque, compass-rose chart caustics, Glass Cutaway, 3 moods, stability & reset invariants, `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, `THREE.PCFShadowMap`, `performance.now()`, constant 5-light rig, `renderer.compile(scene, camera)`).
- **Proof**:
  1. `node tools/capture.mjs ship-in-bottle --seconds 14` exited `0` (`ok: true`, `htmlGzip: 28738` = `28.06 KB` <= `30.0 KB`, `fps: 58.7`, `worstFrameMs: 34.2`, `1280×720`, `0` errors, `0` warnings).
  2. Visually inspected `tmp/ship-in-bottle.capture.json`, `media/ship-in-bottle.jpg`, and all 4 `tmp/review/ship-in-bottle_*.jpg` review frames across Pass 1 and Pass 2.
  3. Executed real live non-`?demo` Playwright playtest (`aaa_bottle_playtest.mjs`, `channel: 'chrome'`) across desktop `1280×720` and mobile `390×844` verifying vertical braided rigging cord drag (`100% → 0% → 100%`), direct 3D cork click & sea swell click, Broadside Cannon Salute (`C`), Glass Cutaway (`G`), Swell (`W`), `⌘K` Ship's Log open + mood & camera bookmark switches, Photo Mode PNG (`P`), Audio Mute (`M`), Reset (`R`), zero UI overlap (`overlapPR: false`, `4.44%` UI coverage), `0` console errors, `0` warnings; visually inspected `aaa_bottle_desktop.png`, `aaa_bottle_mobile.png`, `aaa_bottle_broadside.png`, `aaa_bottle_folded.png`, `aaa_bottle_cutaway.png`, `aaa_bottle_log.png`, `aaa_bottle_tempest.png`, and `aaa_bottle_ghost.png`.

## Inspiration & Concept
Inspired by 18th-century maritime Wunderkammer curiosities and authentic sailors' folk-art ships in bottles — centered on the historical hinged fold-to-raise mast rigging pull-cord mechanism, now elevated with tactile 3D relic manipulation, miniature broadside salutes inside the glass, live navigational instruments, and a restrained gallery UI that leaves `>95%` of the frame to pure maritime craft.

## Interesting Techniques Discovered / Created
1. **Analytically Confined Inside-Glass Broadside Smoke Puffs**: A zero-GC 96-particle billowy procedural cloud `Points` system rendered at `renderOrder = 6` (before the inner/outer glass shells) clamps every smoke puff against `bottleInnerR(x) - 0.14` each frame, causing miniature cotton-white cannon clouds to blast outward from the gunports, collide with the curved sea-glass wall, and curl gracefully upward along the bottle ceiling.
2. **Curved Exterior Bottle Rain Streaks & Condensation Mist (Zero Extra Draw Calls)**: Computed directly inside the outer hand-blown glass fragment shader (`uIn < 0.5 && uStorm > 0.02`) in bottle cylindrical coordinates (`vBPos.x`, `1.57 - atan(vBPos.y, vBPos.z)`), combining randomized teardrop heads, narrow trailing rivulets, micro-beads, and a finer static mist layer that perturbs the glass surface normal to catch moonlight, lantern warmth, and cobalt lightning while honoring the Glass Cutaway mask.
3. **Dirty-Flagged Rigging Geometry & Demo Placard Uploads + Half-Res Bloom**: Guarding jib/shroud buffer rebuilds behind `abs(riggingPull - lastGeoPull) > 5e-4` (while wind billowing stays live in `sailMat`), dirty-checking `drawDemoPlacard` to eliminate redundant 3.6 MB per-frame CanvasTexture uploads, guarding the second Ghost `fbm()` behind `uGhost > 0.01`, and running `UnrealBloomPass` at half-resolution lifted integrated AMD Radeon iGPU performance from `38.3 fps` to **`58.7 fps`** (`34.2 ms` worst frame) at full `1280×720`.
4. **Live Azimuth-Tracking Blued-Steel Pocket Compass**: Computes the viewer's live orbit azimuth relative to the compass dial casing (`atan2(cam.x - target.x, cam.z - target.z) - compassBaseRot`) and drives a spring-damped angular integrator coupled with `bottleRoll`, rotating a blued-steel North pointer beneath a domed mineral watch-crystal in real time.
5. **Collision-Free `<ninja-keys>` + Single-Letter Hotkeys**: Omitting duplicate single-letter `hotkey` fields from `<ninja-keys>` items (displaying key hints cleanly in item titles) and guarding `window` keydown listeners against `shipLog?.visible` and `composedPath()` prevents double-toggle bugs and lets users search the Ship's Log freely without misfiring `C`/`G`/`W`/`P`/`M`/`R`.

## AAA Upgrade Review & Polish Log

### AAA v1 Build & Playtest
- **Telemetry**: `htmlGzip: 33843` (`33.0 KB`, over `30.0 KB` cap), `fps: 14.5` under contention / `38.3` standalone, `0` errors, `0` warnings.
- **Candid r/threejs Critique**:
  1. *(Critical)* `htmlGzip` (`33.8 KB`) exceeded the `30,720`-byte cap.
  2. *(Critical)* Driving `demoT += dt` (clamped `0.045s`) caused slow-motion choreography when frame rate dipped, leaving all 4 review frames in Golden Brigantine.
  3. *(Critical)* Broadside smoke `gl_PointSize` (`aSize = 14..44 / 8.5 ≈ 2–5 px`) read as tiny specks instead of lush cotton-white miniature smoke clouds.
  4. *(High)* Tempest rain cells looked slightly grid-regular rather than organic dripping streaks with mist condensation; Moonlit Ghost `Stern Cabin Lanterns` bookmark (`az = -1.14`) peered through the thick glass punt into an overly bright cabin window backdrop.
  5. *(Medium)* Top brass cradle corner reflected above `bloomPass.threshold = 1.06`, creating a bright glare hotspot; `⌘K` tiny badge touched the Compass SVG rim on desktop; per-frame HUD & rigging buffer uploads taxed iGPU FPS.

### AAA Polish Pass 1
- **Fixes Applied**:
  - Switched `?demo` choreography to wall-clock `(now - readyT) / 1000`, boosted broadside smoke sizes `4.5×` with volumetric multi-lobe puff shading, upgraded Tempest rain shader with randomized teardrop columns + rivulet trails + fine mist beads, refined `Stern Cabin Lanterns` bookmark to `az = -0.78` beside the punt with richer emerald bioluminescent V-wake, raised desktop icon buttons to `40×40px` with clean icon/keycap separation, added dirty-checked HUD/rigging + half-res bloom + `uGhost` shader guard, and compacted code to `30,683` bytes (`29.96 KB`).
- **Telemetry**: `htmlGzip: 30683`, `fps: 58.8`, `worstFrameMs: 30.9`, `0` errors, `0` warnings.

### AAA Polish Pass 2 (Final)
- **Remaining Critique from Pass 1**:
  1. Negative-azimuth orbit views (`media/ship-in-bottle.jpg` and `Stern Cabin Lanterns`) showed a pale grazing specular reflection band on the far right of the mahogany desk slab (`roughness: 0.42`).
  2. `media/ship-in-bottle.jpg` snapped right as Cutaway opened (`t ≈ 6.7s`) due to ~0.8s capture setup offset after `__ready`.
  3. Left brass cradle stud still produced a mild bloom spot at `threshold = 1.24`, and `htmlGzip` (`29.96 KB`) sat right on the `30.0 KB` ceiling.
- **Fixes Applied**:
  - Made the mahogany desk top rich satin-matte (`roughness: 0.88, metalness: 0.01, envMapIntensity: 0.16, color: 0x6e3e22`, `46×36`), completely eliminating grazing reflection sheets across 360° orbits.
  - Raised `bloomPass.threshold` to `1.36` with brushed satin brass/gold (`envMapIntensity: 0.68–0.72`) while lifting stern lantern cores (`1.62×`) & cannon muzzle flashes (`3.2, 1.72, 0.45`).
  - Shifted `?demo` beats (`Broadside @ 1.65s`, `Full Hero Bottle 3.8–7.8s`, `Cutaway Macro 7.8–10.2s`, `Tempest Rain 10.2–12.6s`, `Moonlit Ghost 12.6–15.0s`), locking `media/ship-in-bottle.jpg` cleanly onto the complete sunlit bottle while all 4 review frames highlight Broadside, Full Relic, Quarterdeck Cutaway, and Moonlit Ghost.
  - Cleanly compacted code style & helpers (`mS`, `T` alias, concise loops) down to **`28,738` bytes (`28.06 KB`)** — dead center of the `25–29.5 KB` target.
- **Final Verified Telemetry**: `htmlGzip: 28738` (`28.06 KB`), `fps: 58.7`, `worstFrameMs: 34.2`, `1280×720`, `errors: []`, `warnings: []` (both 14s capture & desktop/mobile live playtest).

## Final Rubric Scores (AAA Upgrade)
| Criterion | Score | Notes |
| --- | :---: | --- |
| **1. Hook in 5 s** | **5.0 / 5** | Opens immediately in full sunlit `AgXToneMapping` glory, fires a 6-gun miniature broadside salute with curling cotton smoke trapped inside crystal sea-glass by `t = 1.7s`, and reveals the beveled mahogany plinth & unobstructed `HMS AURELIA` brass plaque. |
| **2. Feel / Juice** | **5.0 / 5** | Direct 3D cork/neck drag hauling staggered hinged masts, directional 3D sea-click swells, sequential broadside flashes + glass-confined smoke + hull recoil + muffled glass-cavity cannon WebAudio, live azimuth-tracking blued-steel compass, rain streaks & bioluminescent wake. |
| **3. Clarity** | **4.9 / 5** | Zero bottom pill clutter (`95.56%` viewport unobstructed): restrained editorial museum placard, crisp 5-icon frosted-brass `Lucide` cluster (`⌘K`, `G`, `C`, `P`, `M`), tactile left-edge vertical braided `RIG` cord scrubber, and searchable `<ninja-keys>` Ship's Log with 4 camera bookmarks. |
| **4. Performance / Robustness** | **5.0 / 5** | Locked `58.7 fps` (`34.2 ms` worst frame) at full `1280×720` even on integrated AMD Radeon Graphics, `28.06 KB` gzip, `0` console errors, `0` warnings, clean reset & verified `390×844` mobile portrait layout. |
| **5. Craft** | **4.9 / 5** | `AgXToneMapping` candlelit warmth, `RoundedBoxGeometry` beveled mahogany plinth, dual-shell sea-glass with exterior Tempest rain streaks & surgical Cutaway, live blued-steel pocket compass, braced stitched canvas sails, and rich emerald Moonlit Ghost wake. |
| **Average** | **4.96 / 5** | **Verdict: SHIPPED (AAA Museum-Grade)** |

## What to Try Next
- Optional clickable miniature **brass spyglass lens overlay** when entering the `Cork & Rigging Neck` bookmark to peer down the bottle bore toward the gilded figurehead.
- Optional **customizable ship name engraving** via `?name=` query parameter updating the `HMS AURELIA` brass plaque texture at boot.
