# Mini RTS (`mini-rts`)

## Brief — Change / Preserve / Proof
- **Change**: Built a self-contained single-file Three.js experience at `x/mini-rts/index.html` (plus this `NOTES.md`): a sunlit miniature 3D tabletop Real-Time Strategy game on a sculpted valley-and-bridge island diorama. Features Blue Player Citadel (west) vs Crimson Bot Citadel (east), gently winding alpine river with a vaulted stone arch bridge & flickering corner torch braziers, 6 glowing golden Crystal Mines (4 flank + 2 high-yield center ridges), low-poly stylized pines & meadow wildflowers, vertex-shader waving team banners, and 3 distinct procedural unit silhouettes (**Harvester** with golden mining laser beam & growing cargo crystal, **Vanguard Knight** with kite shield & dash-slash crescent arcs, and **Prism Ranger** firing dark-cased HDR plasma bolts & beam streaks). Includes full desktop + touch RTS controls (glowing cyan box-select marquee, selection rings, 3D green move-chevrons, red attack-target reticles, `1/2/3/Q/A/R/M` hotkeys, crisp canvas production pills, and 90°-rotated edge-to-edge portrait mobile framing), a smart Crimson AI commander, gesture-gated synthesized WebAudio SFX, and a mid-skirmish `?demo` attract mode.
- **Preserve**: Left gallery (`index.html`), manifest (`experiences.json`), docs (`docs/*`), tools (`tools/*`), and all sibling `x/*` folders untouched. Verified every Experience Contract must-have: `three@0.188.0` static CDN import map, zero external asset files, `<link rel="icon" href="data:,">`, `touch-action: none`, `?demo` autopilot with immediate 2 s hook & graceful user handoff, `window.__ready = true` after first rendered frame, post-processed CanvasTexture HUD with `hudTex.dispose()` on resize, desktop + 390×844 mobile touch controls (`DPR <= 1.25` on coarse pointers), `R` restart without reload, `M` mute (silent in `?demo`), zero console/page/request errors, `58.7 fps` at 1280×720, and `28.4 KB` gzipped (`29077` bytes `<= 30 KB`).
- **Proof**:
  1. Final `node tools/capture.mjs mini-rts` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `fps: 58.7`, `htmlGzip: 29077` = `28.4 KB`).
  2. Final interactive play-test (`play_check_any.mjs mini-rts`, without `?demo`) exited 0 (`{"id":"mini-rts","ok":true,"errors":[]}`) across 1280×720 desktop and 390×844 mobile.
  3. Direct visual inspection of `media/mini-rts.jpg`, `tmp/review/mini-rts_1..4.jpg`, `mini-rts_desk.jpg`, and `mini-rts_mob.jpg` after v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Classic streamlined tabletop RTS games (*Bad North*, *Tooth and Tail*, *Warcraft III* / *Age of Empires* micro clarity) fused with sunlit r/threejs miniature island diorama craft (warm directional key + sky hemisphere lighting, turquoise coastal shallows, clean unit silhouettes, tight HDR bloom restricted to plasma, crystals, and slashes).

## Review Log

### v1 Critique (Captured: 58.7 fps, 30.9 KB gz [over 30 KB cap], 0 errors)
- **Scores**: Hook 3 · Feel/juice 4 · Clarity 4 · Performance/robustness 4 · Craft 3 (avg **3.6**)
- **Top issues identified on real frames (`media/mini-rts.jpg`, `tmp/review/*`, desktop & mobile)**:
  1. **Ocean shader showed a regular diagonal polka-dot grid** (`(sin+cos)/2` peaks) plus a horizontal white foam line crossing the northern river mouth.
  2. **Mobile portrait HUD overlap**: `R` and `SFX` pills overlapped the right end of the subtitle hint on 390×844, and `4⚔` rendered as an off-style orange emoji.
  3. **Prism Ranger plasma bolts were too short & fast** (`0.58` length, `18.5` speed) to read dramatically in 30fps video & still frames, and Harvesters lacked a visual mining tether.
  4. **File size was `31,676` bytes gzipped (`30.9 KB`)** — 956 bytes over the 30 KB experience budget.
  5. **Demo timing**: `MINI RTS` title left a faint 15% ghost over the river at the 4.8 s poster frame, and the push hadn't yet begun damaging the Crimson Citadel by 10 s.

### Polish Pass 1 (Captured: 58.8 fps, 28.5 KB gz, 0 errors)
- Replaced the grid ocean shader with an organic dot-product value-noise water shader featuring layered ocean swells, concentric coastal ripples masked cleanly out of the river mouth, and flowing river current/pier-wake streaks.
- Added golden Harvester mining laser beams, elongated dark-cased HDR plasma bolts with launch beam streaks, larger Vanguard dash-slash crescent arcs, sunlit meadow wildflowers, and curved bridge arches.
- Moved mobile `R` / `SFX` pills cleanly above the bottom-right command bar (zero header overlap), replaced `4⚔` with crisp `4 UNITS`, faded the title cleanly by `3.05 s`, preserved selection on empty box-drags, and tightened code structure via `addM()` helpers (`29,213` bytes gz = `28.5 KB`).
- **Remaining issues spotted on Polish Pass 1 frames**:
  1. The bridge's curved `TorusGeometry(2.45)` arch ribs at `y = -0.58` rose *above* the bridge deck instead of vaulting underneath it.
  2. Overlapping additive HDR sparks (`2.0` RGB, `gl_PointSize <= 64`) summed into a bright white bloom puff over the eastern bridgehead in `media/mini-rts.jpg`.
  3. Four offshore sea-stack dodecahedrons floated awkwardly over open water right behind the portrait header hint, and white wildflower domes popped slightly too brightly in shade.

### Polish Pass 2 — Final (Captured: 58.7 fps, 28.4 KB gz, 0 errors)
- Repositioned the bridge stone arch ribs cleanly underneath the deck (`TorusGeometry(2.38)` at `y = -2.16`) spanning directly into the river piers for an authentic unobstructed vaulted stone viaduct.
- Recalibrated `UnrealBloomPass` (`strength: 0.20, radius: 0.18, threshold: 0.97`) and tightened the circular particle shader (`gl_PointSize <= 22.0`, sharp `exp(-r*r*7.8)` core, calibrated `0.85..1.30` spark RGB) — completely eliminating the white bloom blob while keeping every melee spark and plasma bolt crisp!
- Removed the 4 floating offshore sea-stack rocks (leaving clean turquoise sea behind the portrait title/hint) and toned wildflowers to warm buttercup, blossom pink, and clover tufts.
- Tuned Ranger volley cadence (`0.86 s`, `boltSpd: 11.4`) and balanced Crimson's opening bridgehead rangers so `media/mini-rts.jpg` and all review frames showcase unmistakable crisscrossing blue & crimson plasma volleys, bridge breakouts, and an active Crimson Citadel siege (`29,077` bytes gz = `28.4 KB`).

### Final Rubric Scores
- **Hook in 5 s**: `5/5` — Sunlit island-and-bridge valley diorama, waving team banners, glowing crystal mines, animated cyan box-select marquee, red attack-target reticle, and vivid blue vs crimson plasma volleys across the stone bridge land immediately.
- **Feel / juice**: `5/5` — Selection rings, box-select marquee with corner brackets, 3D green move-chevrons & red target-lock brackets, Vanguard dash-slash crescent arcs, dark-cased plasma bolts + beam tracers, golden Harvester mining lasers, hit flashes, camera shake, Citadel debris fireworks, and full synthesized WebAudio SFX.
- **Clarity**: `5/5` — Three instantly distinguishable unit silhouettes, crisp overhead HP bars, live gold/unit/affordability production pills, and 90°-rotated edge-to-edge portrait mobile layout with zero overlap.
- **Performance / robustness**: `5/5` — `58.7 fps` at 1280×720, zero console/page/request errors across desktop & mobile play-tests, `HalfFloatType` EffectComposer, `frustumCulled = false` on all instanced pools, `hudTex.dispose()` on resize, adaptive DPR, and `28.4 KB` gzipped.
- **Craft**: `4/5` — Organic stylized sunlit ocean & river-mouth shader, vaulted stone bridge with flickering torch braziers, multi-tier instanced pines & wildflowers, and articulated citadels/units; per-limb walk animation or normal-mapped masonry would elevate close-ups further.
- **Final Average**: **4.8 / 5.0** — **Status: `shipped`**

## Interesting Techniques Discovered / Created
- **River-mouth masked coastal swell shader**: Combining an analytical superellipse island SDF `coastField(x, z)` with the curved river channel `abs(x - sin(z * 0.20) * 1.15)` and dot-product value noise produces concentric animated shore swells and river rapids without a single texture lookup or regular sine-grid artifact — while masking shoreline foam by `(1.0 - inRiv)` prevents artificial foam bars across river mouths.
- **Dark-cased HDR plasma bolts + launch beam streaks**: Wrapping an HDR cyan/amber core capsule (`1.55×`) inside a slightly wider deep-navy/crimson outer sleeve (`opacity: 0.84`) plus a `0.22 s` launch tracer beam keeps ranged volleys razor-sharp over sunlit green grass and stone even under H.264/GIF compression without triggering muddy white bloom clouds.
- **Zero-stuck analytical bridge funnel**: Classifying west/east river sides analytically against `riverX(z)` lets every Harvester, Knight, and Ranger smoothly funnel across the arched central stone bridge without requiring an A* grid, while soft team-weighted separation prevents bridgehead deadlocks.
- **90° lengthwise portrait RTS framing**: Rotating the camera onto the `-X -> +X` axis on portrait phones (`aspect < 0.88`) places the Blue Citadel at the bottom and Crimson Citadel at the top with the stone bridge horizontally centered — making drag box-select and tap-to-order effortless on 390×844 touch screens.

## What to Try Next
- Add a secondary flank wooden footbridge or destructible stone watchtower guard posts at each bridgehead.
- Add rally-point flags on the Blue Citadel (`right-click` with Citadel selected) and unit Veterancy chevrons for survivors of bridge clashes.
- Add a shareable `?seed=` island layout selector (Twin Bridges, River Island Motherlode, Highland Pass) and Hard/Brutal AI difficulty toggle.
