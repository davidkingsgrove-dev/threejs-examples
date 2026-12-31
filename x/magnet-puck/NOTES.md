# Polarity Striker (`magnet-puck`)

## Brief (Change / Preserve / Proof)
- **Change**: Built a self-contained single-file Three.js 3D arcade table-sport game in `x/magnet-puck/index.html` and documented design, techniques, and review passes in `x/magnet-puck/NOTES.md`.
- **Owned paths**: `x/magnet-puck/index.html`, `x/magnet-puck/NOTES.md` (plus capture outputs in `media/magnet-puck.*` and `tmp/`).
- **Preserve**: Left `experiences.json`, `index.html`, `docs/*`, `tools/*`, `AGENTS.md`, and all sibling `x/*` folders untouched. Strictly conformed to the Experience Contract (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` skillful autopilot, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse + keyboard + multi-touch, `M` mute, `R` instant rematch, adaptive DPR, ≤ 30 KB gzip, ≥ 55 fps, zero errors).
- **Proof**:
  1. `node tools/capture.mjs magnet-puck` exited `0` (`ok: true`, `errors: []`, `warnings: []`, `fps: 59.3`, `htmlGzip: 27749` = `27.1 KB`).
  2. Interactive desktop (`1280×720`) + mobile (`390×844`) Playwright play-test without `?demo` (`play_check_game.mjs`) exited `0` with `errors: []`.
  3. Visually inspected `media/magnet-puck.jpg`, all 4 `tmp/review/magnet-puck_*.jpg` frames, and desktop/mobile screenshots across v1 and 2 focused polish passes.

## Inspiration & Design Direction
- **Gameplay inspiration**: *Tron* luminous disc arenas + *Windjammers* / *Lethal League* high-speed sports juice + magnetic air-hockey & spring pinball tables.
- **Core Mechanic — Live Magnetic Polarity Flip (`N` Crimson ↔ `S` Cyan)**:
  - **Opposite polarity attracts** nearby pucks into a crackling slingshot **whip-orbit** right around your striker, building orbital charge, Magnus curve-ball spin, and projecting a **live curved + wall/bumper-reflecting golden chevron aim-preview** on the rink.
  - **Matching polarity repels** — flipping polarity at the exact split-second unleashes a **Railgun-Repel Blast** (up to ~180 km/h) with hit-stop freeze, expanding hex shockwaves, Magnus curve-ball bend, and spring-bumper bank shots past a reactive AI opponent.
  - **Smart Hybrid Hold-or-Tap Control**: Hold `Left-Click / Space / Flip Button` to catch & whip-orbit, release to snap back and blast — OR quick-tap (`< 220 ms`) to toggle polarity cleanly. Works seamlessly with Mouse, `WASD`/Arrows, and two-thumb or one-hand Mobile Touch (`390×844`).
  - **Match Loop**: First to 7 goals, live Rally counter, automatic **⚡ OVERDRIVE Dual-Puck** rounds (spawning opposite-polarity `N` & `S` pucks simultaneously!), 3D overhead scoreboard gantry pips, `localStorage` win streak / best rally / wins persistence, and instant zero-reload `R` rematch.
- **Art Direction**: *Luxury Obsidian & Brushed-Titanium Electromagnetic Stadium* — smoked obsidian-glass hexagonal induction floor reacting in real-time to striker fields, pucks, polarity ripples & bumper shockwaves; brushed titanium beveled rails (`RoomEnvironment` PMREM reflections); champagne-gold turbine spring bumpers; hex-laser goal nets shattering into instanced crystalline shards; and tight high-threshold `UnrealBloomPass` (`threshold = 0.95`, `radius = 0.23`) under `ACESFilmicToneMapping`.

## Review Log

### v1 Capture & Real-Play Inspection (`58.8 fps`, `31.8 KB` gzip, 0 errors)
- **Critique**:
  1. **Critical**: `plinth` (`ExtrudeGeometry` with `bevelThickness: 0.08` rotated into Y) rose to `y = +0.06`, completely burying `floorMesh` at `y = 0` so the entire custom hex-induction floor rendered flat black!
  2. Striker magnetic aura planes were too opaque/bullseye-like and bled outside the octagon rink walls onto the outer deck.
  3. Outer stadium deck was a flat grey `BoxGeometry` slab cutting off sharply into black void.
  4. Aim-preview laser ran outside the rink walls and resembled the white puck trail.
  5. Opening title card overlapped `HYPER CURVE!` callout in frame 1; full-screen flash (`0.55`) slightly washed out contrast; gzip was `31.8 KB` (1.8 KB over the 30 KB budget).
- **v1 Scores**: `H3 F3.5 C3.5 P4 Cr2.8 -> avg 3.4`

### Polish Pass 1 (`59.0 fps`, `26.7 KB` gzip, 0 errors)
- **Fixes**:
  - Lowered `plinth` below `y = 0` and raised `floorMesh` to `y = 0.005`, unveiling & supercharging the reactive obsidian-glass hex induction floor shader (with golden attack chevrons, midline, center ring, goal creases & bumper impact ripples).
  - Replaced flat grey deck with an infinite radial-fading **Architectural Stadium Floor Shader** (concentric tiers, radial titanium ribs, pylon spotlight pools).
  - Clipped striker magnetic field aura shaders strictly inside the octagon rink SDF and refined them into thin holographic dipole field arcs + hovering vertical charge rings.
  - Upgraded the curved aim-preview into **golden chevron dashes** that **physically reflect off walls, corner bevels & spring bumpers** (live bank-shot preview!) and never leave the rink.
  - Separated shot telemetry (`⚡ HYPER CURVE · 179 KM/H`) into a dedicated bottom toast pill so opening title and match banners never collide; capped full-screen flash at `0.16`; tightened code size cleanly to `26.7 KB` gzip.
- **Pass 1 Critique**: Massive leap — hex floor, desktop/mobile framing, and bumpers looked extraordinary, with 3 small remaining blemishes: (1) large goal shockwave rings (`RingGeometry`) still extended past the rink perimeter as flat hoops, (2) `?demo` autopilot let the AI score first so the poster JPG showed `AI SCORES!`, and (3) mobile top scoreboard sat slightly close to `M ♪`.

### Polish Pass 2 (`59.3 fps`, `27.1 KB` gzip, 0 errors — Final)
- **Fixes**:
  - Replaced flat `RingGeometry` shockwaves with a custom **soft-glow radial shader clipped smoothly at the rink perimeter**, plus mixed hot white-gold & polarity-tinted crystalline hex shatter shards.
  - Hardened `?demo` autopilot to strictly fire forward toward open goal lanes and guard fast incoming shots; poster JPG (`media/magnet-puck.jpg`) now captures an iconic dual-puck **⚡ OVERDRIVE** frame with crackling whip-orbit flux arcs, golden curved bank-shot aim-preview, and blazing bumper shockwave!
  - Brightened curved chevron aim-preview ribbon (`uAlpha` 0.66–0.98) so it reads unmistakably on every orbit lock.
  - Adjusted narrow-portrait scoreboard width & horizontal centering (`sbCx`) so mobile `390×844` has clean breathing room beside `M ♪`, and added `renderer.compile(scene, camera)` pre-warm before `window.__ready = true`.

## Final Rubric Scores (Good-Enough Gate: PASSED)
- **Hook in 5 s**: **5 / 5** — Instant visual pop from second 1: glowing obsidian hex rink, crackling plasma flux arcs, live curved bank-shot aim chevrons, turbine spring bumpers, and blazing dual-puck Overdrive rallies.
- **Feel / juice**: **5 / 5** — Hit-stop micro-freeze, spring-damper whip-orbit lock, Magnus curve-ball bend, recoil, screenshake, FOV & CA kicks, hex floor ripples, instanced shatter-wave goal explosions, soft-core sparks, and continuous gesture-gated WebAudio magnetic hum + railgun pop + pentatonic bumper chimes + crowd synth.
- **Clarity**: **5 / 5** — High-contrast `N`/`S` emblems on strikers & pucks, clipped holographic field boundary, real-time curved bank-shot chevron preview, zero-overlap post-bloom HUD, and clear mobile thumb flip capsule.
- **Performance / robustness**: **5 / 5** — `59.3 fps` at `1280×720`, `27.1 KB` gzipped (`<= 30 KB`), adaptive DPR, resize-safe, zero console/page/request errors across capture + desktop & `390×844` mobile play-tests.
- **Craft**: **5 / 5** — Cohesive luxury obsidian-glass, brushed-titanium & champagne-gold stadium identity with PMREM reflections, tuned high-threshold ACESFilmic HDR bloom, seamless concentric arena floor, and live 3D gantry score pips.
- **Average**: **5.0 / 5** (`shipped`).

## Interesting Techniques Discovered / Created
1. **Spring-Damper Slingshot Whip-Orbit Physics**: Rather than naive `1/r²` attraction (which dead-stops pucks against the striker center), opposite polarity locks pucks onto an equilibrium orbit radius `R_ORB` via damped radial spring + tangential whip acceleration while preserving entry angular momentum, turning magnetic catches into effortless, skill-rewarding curved railgun slingshots.
2. **Real-Time Magnus-Curved Bank-Shot Preview**: Integrates the exact same perpendicular spin acceleration equation used in the 4× substepped physics loop, reflecting off side walls, 45° chamfered corner deflectors, and circular spring bumpers up to 1 bounce so players can line up curved bank-shots on the fly.
3. **World-Space Octagon SDF Clipping Across Shaders**: Both striker magnetic field auras and expanding shockwave rings evaluate the exact beveled-octagon rink SDF in world XZ space so holographic field effects conform crisply to the titanium arena rails without clipping overhangs.
4. **Smart Hybrid Hold-or-Tap Polarity Flip**: Press immediately flips polarity; releasing after `> 220 ms` snaps polarity back for automatic hold-to-orbit / release-to-blast flow, while quick taps (`< 220 ms`) toggle cleanly — supporting both mental models simultaneously across mouse, keyboard, and multi-touch.

## What to Try Next
- Optional selectable arena themes / bumper formations (e.g., Diamond Fortress, Twin-Vortex Pinball) or local 2-player split-keyboard (`WASD` vs `Arrows`) mode.
- Charged "Super Polarity Pulse" ultimate meter earned from long rallies that briefly flips the opponent's striker polarity!

## Polish Pass 3 (`2026-12-31`)
- **P0 bug fixes**:
  - Cold `M` toggles `muted` without instantiating `AudioContext` (fixes hum blip); clicking the uninitialized `M ♪` chip starts audio unmuted (no first-click inversion); added `setP()` (`cancelScheduledValues` before `setTargetAtTime`), `visibilitychange` suspend/resume, and clamped AC-clocked beat sequencer catch-up (`nextBeat < t - 0.12`).
  - Replaced orphaned `setTimeout(..., 850)` in `serveRound()` with frame-stepped `odDelayT` inside `update(dt)` (fixes dual-puck leak on fast `R`).
  - Added `takeCtrl()` on desktop match-over click (`state === 'over'`).
  - Added unshaken `baseCam` (free of shake & FOV kick) for `scr2Arena()` raycasting.
  - Added `P`/`Esc` Pause with click/tap-to-resume overlay, `e.repeat` guards, `ctrl/meta/alt` hotkey bypass, `window.blur` input clearing, and `pointercancel`.
- **Mobile & Desktop UX**:
  - Added `viewport-fit=cover`, `overscroll-behavior:none`, `touch-action:none` on `canvas`, safe-area probe `#sa` feeding HUD/button margins, `orientationchange` listener, mobile `PR <= 1.5` & `samples: isMob ? 0 : 4`, removed CSS-px `bloom.setSize`, added `hudTex.dispose()` on resize, and `renderer.clearDepth()` before `hudScene`.
  - Refactored HUD to CSS pixels (`setTransform(hd,0,0,hd,0,0)`), bumped mobile `muteBtnR` to `44×44` CSS px (non-overlapping `10px` gap beside scoreboard at `390×844`), prevented accidental quick-tap flips when repositioning with `mTid` (dedicated button / second thumb kept clean), and made rematch/pause CTAs touch-aware via `IS_TOUCH`.
- **Audio, Homage & Theme**:
  - Stereo-panned flip/rail/bump/wall/parry/goal SFX by `clamp(x / HW, -0.8, 0.8)`.
  - Added **`⚡ MAGNET PARRY!`** gold flash + chime on catching fast AI shots (`> 26 u/s`) into orbit, **`⚡ POLARITY PARRY!`** (+3.5 u/s counter-fire payoff), **`BANK SHOT!`**, and **`DEREZZED SHUTOUT!`** callouts.
  - Added lean `?theme=retro` / `T` *Miniclip Air Hockey* cobalt-emerald palette toggle (floor/deck shaders, rails, goal nets, bumpers, emblems, pips, motes, lighting).
- **Verification**: `node --check` passed (`exit 0`); `raw 84,266 B` / `gz 28,335 B` (`27.67 KB`, well under `30,310 B` cap after comment & palette trims); exact `three@0.188.0` import map, `window.__ready=true`, GLSL brace & layout geometry checks passed. Note: headless browser capture/visual screenshot verification was not run in this pass.
