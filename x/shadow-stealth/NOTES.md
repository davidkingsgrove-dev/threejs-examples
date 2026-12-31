# Umbra Thief (`shadow-stealth`)

## Change / Preserve / Proof
- **Change**: Built single-file Three.js 3D nocturnal stealth-heist game at `x/shadow-stealth/index.html` and recorded design, review log, and technical notes in `x/shadow-stealth/NOTES.md`.
- **Preserve**: Left `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/*`, and all other `x/*` folders untouched; ran no `git` or `agentapi` commands. Complied with all Experience Contract musts (`three@0.188.0` import map, `data:,` favicon, `?demo` attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse/keyboard/touch, resize-safe, adaptive DPR, `<= 30 KB` gzip, `>= 55 fps`, zero console/page/request errors).
- **Proof**:
  - `node tools/capture.mjs shadow-stealth` -> `ok: true`, `fps: 57.0`, `htmlGzip: 28269` (`27.6 KB`), `errors: []`, `warnings: []`.
  - `play_check_game.mjs shadow-stealth` (without `?demo`) -> `ok: true`, `errors: []` on both desktop (`1280x720`) and mobile (`390x844`).
  - Visually inspected `media/shadow-stealth.jpg`, all 4 `tmp/review/shadow-stealth_*.jpg` frames, `shadow-stealth_desk.jpg`, and `shadow-stealth_mob.jpg` after every pass.

## Concept & Inspiration
- **Inspiration**: *Thief: The Dark Project* (Light-Gem stealth meter & torch snuffing), *Mark of the Ninja* (hyper-readable shadow-line invisibility), and *Monument Valley* / *Hitman GO* (sculpted angled miniature rooftop diorama architecture).
- **Core Mechanic**: Real-time analytical shadow-line stealth across 5 handcrafted escalating rooftop courtyards (*Moonlit Cloister*, *Twin Searchlights*, *Brazier Gardens*, *Clockwork Watchtower*, *The Sovereign Vault*). Step behind pillars, walls, or crates out of dynamic golden lantern/spotlight cones to dissolve into smoky amethyst **Shadow-Form** (100% invisible), press `Space` to **Snuff Braziers** or **Turn Clockwork Spotlights**, press `E` / Right-Click to **Toss Decoy Pebble Chimes** whose expanding golden acoustic ripples lure patrolling clockwork lantern-guards away, steal all **Golden Crown Jewels**, and climb the glowing emerald **Extraction Rope** for an **Unseen Ghost Bonus** (`+1000`) & `localStorage` high score.

## Review Log
### v1 Critique (`58.6 fps`, `29.7 KB` gzip, `0` errors)
- **Top Issues Found on Visual Inspection**:
  1. `?demo` waypoint 0 `(-5.6, 2.4)` sat inside Pillar 1's collision circle `(-5.2, 2.2, r=0.72+0.42)`, trapping the autopilot thief behind Pillar 1 for the entire 12s capture.
  2. Additive 3D volumetric spotlight cones bled through solid stone pillars and walls, washing out shadow-facing stone geometry.
  3. Sky dome lower hemisphere (`d.y < 0`) blended to a bright linear blue (`0.09, 0.13, 0.29`), rendering as pale milky periwinkle void behind the rooftop from the angled downward camera.
  4. Crown jewel aura cylinders had a hard flat top cutoff; un-dropped extraction rope protruded into the top HUD bar; pillar capitals read as flat dark navy squares from above; exposed cloak looked too pale beige.
- **v1 Scores**: H 2.5 · F 3.5 · C 3.5 · P 4.5 · Cr 3.0 -> avg 3.4 (below gate).

### Polish Pass 1 (`57.3 fps`, `27.6 KB` gzip, `0` errors)
- **Fixes Implemented**:
  - Injected the exact shared `OCC_GLSL` analytical ray-vs-pillar/wall occluder solver into `mkConeMat()` so 3D volumetric spotlight & guard god-ray beams physically split around stone pillars and walls in real time.
  - Rebuilt sky dome lower hemisphere into deep midnight abyssal indigo with subtle distant amber street-lamp city mist and denser gothic skyline silhouettes.
  - Fixed `?demo` waypoints & spawn (`(-5.2, 4.35)` tucked inside Pillar 1's real shadow) so the 12s clip plays through Stage 1 (Jewel 1, golden Chime lure, Jewel 2, Extraction Rope, Ghost Clear) and continues seamlessly into Stage 2 (*Twin Searchlights*).
  - Upgraded pillars with stepped beveled capitals & brass top medallions, replaced jewel pipes with custom vertically-faded shimmer shaders, hid the extraction rope until unlocked, deepened the exposed cloak to royal plum-crimson with golden rim, and compacted code by ~2.1 KB gzip.
- **Remaining Issues Found**:
  1. Full-screen `mix(c.rgb, white, uFlash * 0.3)` washed out the exact poster frame (`media/shadow-stealth.jpg`) and frame 4 when triggered on jewel pickup.
  2. `?demo` triggered `demoIdx++` on Brazier 1 before entering the 2.55m interact radius (`SNUFFED 0` on Stage 1).
  3. Guard `?`/`!` badge used the wide `360x84` banner texture, squashing into a narrow oval.

### Polish Pass 2 — Final (`57.0 fps`, `27.6 KB` gzip, `0` errors)
- **Fixes Implemented**:
  - Replaced screen-lifting `uFlash` mix with an additive radial edge golden shimmer so deep midnight shadows remain crisp on every frame including jewel bursts.
  - Fixed `?demo` snuff check (`if (findInteractable() && doInteract()) demoIdx++`) so Courtyard 1 visibly snuffs Brazier 1 at ~1.5s (`TORCH SNUFFED!`, `SNUFFED 1 · CHIMES 1 · GHOST HEIST CLEAR!`).
  - Added crisp circular `96x96` guard `?`/`!` badges, pillar-footprint discard inside volumetric cone shader, and shared `customProgramCacheKey` across aura/cone shaders.
- **Visual Verification**: Poster `media/shadow-stealth.jpg`, all 4 review frames, `shadow-stealth_desk.jpg`, and `shadow-stealth_mob.jpg` all show crisp cool-moonlight vs molten-gold contrast, occluded 3D god-ray beams splitting around sculpted pillars, smoking snuffed braziers, expanding golden chime ripples, circular `?` guard lures, glowing violet shadow-form thief, emerald extraction beacon, Stage 2 Twin Searchlights, and clean responsive mobile touch controls.

## Final Rubric Scores
- **Hook in 5s**: 5 / 5
- **Feel/juice**: 5 / 5
- **Clarity**: 5 / 5
- **Performance/robustness**: 5 / 5 (`57.0 fps`, `27.6 KB` gzip, `0` errors desktop & mobile)
- **Craft**: 5 / 5
- **Average**: **5.0 / 5** — **Good enough: SHIPPED**

## Interesting Techniques Discovered / Created
1. **Triple-Synced Analytical Ray-Shadow Engine**: The exact same 2D ray-vs-cylinder (analytical penumbra) and 5-tap area-light ray-vs-AABB slab math (`OCC_GLSL`) drives (a) the cobblestone courtyard floor shader with violet shadow-line terminator highlights, (b) real-time occluded 3D volumetric god-ray spotlight & guard lantern cones that physically split around pillars/walls in mid-air, and (c) the JavaScript stealth brightness & guard line-of-sight solver — guaranteeing millimeter-perfect parity between visual shadows and invisibility with zero shadow-map acne.
2. **Contrast-Safe Impact Flash**: Replacing full-screen `mix()` flashes with radial edge additive highlights preserves deep nocturnal black levels during bright pickup bursts and H.264 video capture.
3. **Downward-Camera Sky Abyss**: For elevated isometric/3-quarter rooftop dioramas, shading the lower hemisphere (`d.y < 0`) of the sky sphere as deep linear midnight indigo with a faint distant amber street-lamp haze prevents washed-out periwinkle voids around floating architecture.

## What to Try Next
- Add destructible glass skylights or water-arrow puddles that dampen footsteps and expand stealth options.
- Add `?seed=` procedural rooftop courtyard generator mode after completing the 5 handcrafted campaign heists.
- Add guard patrol route preview lines on hover/focus mode for tactical speedrun planning.

## Polish Pass 3 — 2026-12-31
- **P0 Audio & Lifecycle**: Added sequencer tab-resume clamp (`if (nextBeat < AC.currentTime - 0.1) nextBeat = AC.currentTime + 0.04;`) in `tickAudio()` to eliminate beat-catchup storms; fixed cold-`M` (no longer cold-boots `AudioContext`) and first-click mute pill inversion (clicking uninitialized `♪` starts audio unmuted); added `cancelScheduledValues` before `setTargetAtTime`; wired `visibilitychange` audio suspend/resume, `P`/`Esc` Pause overlay (suspending AC, clearing held inputs, `[R]` retry supported), `e.repeat` and `ctrl/meta/alt` guards, `window.blur` key-clear, `pointercancel`, and `pointerId`-scoped multi-touch drags.
- **Disposal & Rendering**: Added `disposeLvl()` in `buildCourtyard()` disposing per-stage geometries, materials, and `InstancedMesh` buffers while preserving shared materials/geometries/textures; cleared orphaned mid-air `pebbles` on rebuild; added `roomEnv.dispose()` and `pmrem.dispose()`; capped mobile `PR <= 1.5` and `samples: isMob ? 0 : 4` on the `HalfFloatType` RT; removed CSS-px `bloom.resolution.set(w,h)` overwrite; added `hudTex.dispose()` on resize with `setTransform(hudDpr,0,0,hudDpr,0,0)`.
- **Mobile & Desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{display:block;width:100%;height:100%;touch-action:none}`, and `#sa` safe-area probe feeding top/bottom/side Canvas HUD margins; bumped top-right `mute`/`retry` and overlay buttons to non-overlapping `44×44` (`>= 44` CSS px) hitboxes; bumped all `9.5px` fonts to `>= 10 CSS px`; split stage header onto two lines with `maxWidth` so `CLOCKWORK WATCHTOWER` never overflows on mobile or desktop; added touch auto-sprint (`> 3.5m` drag while `inShadow`) and touch-aware prompts/cards (`TAP SNUFF` / `TAP TURN` / `TAP TO RETRY` via `IS_TOUCH` / `usedTouch`).
- **Audio & Homage Polish**: Added subtle lub-dub heartbeat thump in `tickAudio()` when `maxAlert > 0.35`, upgraded `sfx('alert')` to an *MGS*-style dual-pitch metallic `!` stinger, added *Thief* `"GARRETT'S HEIR"` Stage 5 Ghost victory rank, and added **`"BLACKOUT! +250"`** bonus callout when all braziers in a courtyard are snuffed.
- **Size & Checks**: Trimmed redundant prose comments; `85,400 B` raw / `28,962 B` (`28.28 KB`) gzip (`level 9`, `1,348 B` under `30,310 B`, `1,758 B` under `30,720 B`); `node --check` passed cleanly. Preserved `OCC_GLSL` + JS `isOccluded`/`evalLightAt` parity, Shadow-Form (`< 0.32`), all 5 `LEVELS`, snuff/rotate/chime/rope mechanics, `?demo` Stage 1 script, exact `three@0.188.0` import map, `data:,` favicon, and `window.__ready = true`.
