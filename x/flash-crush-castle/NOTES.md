# Crush the Castle (`flash-crush-castle`)

Faithful replica + modern 3D golden-sunset facelift of the classic Flash siege game **Crush the Castle** (Joey Betz / Armor Games, 2009).

## Brief — Change / Preserve / Proof

- **Change** (owned paths only: `x/flash-crush-castle/index.html`, `x/flash-crush-castle/NOTES.md`):
  - Single self-contained HTML5 / Three.js `0.188.0` experience with an authentic 2-click timing trebuchet, custom 2D/2.5D rigid-body SAT+Sequential Impulse structural physics (Wood / Stone / Glass), 4 selectable multi-ammo types, royals (King, Queen, Guard, Jester) with panic animations & crush slow-mo, 6 progressive handcrafted castles, par medal system (Gold/Silver/Bronze + `localStorage` best), smooth auto-tracking projectile camera + manual pan, and a painterly 3D medieval golden-sunset facelift with procedural PBR textures, articulated trebuchet, volumetric bomb blast, particles, WebAudio SFX, and CanvasTexture HUD.
- **Preserve**:
  - Zero edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or any other `x/*` folder. No git or `agentapi` commands run.
  - Full Experience contract: single file, no build step, `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first rendered frame, WebGL canvas-rendered HUD via `CanvasTexture`, mouse + keyboard + touch, resize-safe, `M` mute, `R` retry, audio gated on user gesture, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip.
- **Proof**:
  - Stage 1: Real non-`?demo` Playwright (`channel: 'chrome'`, GPU flags from `tools/capture.mjs`) audit at both `1280×720` and `390×844` exercising every original-behaviour invariant (**15/15 PASS**, 0 console/page errors).
  - Stage 2: `node tools/capture.mjs flash-crush-castle --seconds 14` (**58.4 fps**, 0 errors, 0 warnings, `28,900 B` / `28.2 KB` gzip) + visual inspection across 2 polish passes.

## Original Flash Game Reference & Invariants Checklist

Reference: **Crush the Castle** (Joey Betz / Armor Games, 2009).

- [x] **Authentic 2-click timing trebuchet** (NOT slingshot dragging):
  - Click/Space #1 starts the counterweight arm swinging smoothly.
  - Click/Space #2 releases the sling at the exact chosen arm angle (early = high lob, mid = optimal drive, late = low smash) with a diegetic angle timing arc (`LOB / SWEET / LOW`) + previous-shot ghost arc.
- [x] **Rigid-body 2D/2.5D castle structural physics** (gravity, stacked boxes, toppling torque, angular velocity, impulse damage):
  - **Wood** (light, breakable, splinters)
  - **Stone** (heavy, strong, crenellated battlements, crack decals)
  - **Glass** (fragile, leaded crystal, shatters cleanly)
- [x] **Royals** (`King`, `Queen`, `Guard`, `Jester`): crushed by direct impact, falling rubble/toppling beams, or bomb blast; accurate crown counter + panic arm-waving animation + flying crown pop + slow-mo hitstop.
- [x] **4 selectable multi-ammo types** (`1`–`4` keys or clickable HUD buttons):
  1. Single Stone
  2. Triple Scatter (splits into 3 fanned stones mid-air on click/Space)
  3. Heavy Iron Ball (massive momentum, smashes straight through towers/stone)
  4. Explosive Fire Bomb (click/Space mid-air or auto-detonate on impact with radial blast impulse & dynamic light)
- [x] **6 handcrafted castles** progressing from wooden watchtower to multi-tier stone/glass fortress:
  - Win when ALL royals are crushed; Gold / Silver / Bronze medal based on shots vs par.
  - Lose when out of ammo with royals still alive.
  - `R` instant retry without reload; `N` / `P` stage skip (and clickable HUD buttons).
- [x] **Smooth auto-tracking projectile camera + manual pan** (`A`/`D`, Arrow keys, or horizontal pointer drag).
- [x] **Responsive desktop (`1280×720`) & mobile touch (`390×844`)**, `M` mute toggle, audio only after gesture, 0 console errors.
- [x] **Demo mode (`?demo`)**: fires authentic 2-click Heavy Iron (Castle 1), Fire Bomb (Castle 2 Glass Conservatory), and Triple Scatter mid-air split (Castle 5 Bell Tower Citadel) within 14 s.

## Original Behaviour Audit

Verified in real headless Chrome **without `?demo`** via temporary Playwright script (`$env:TEMP/audit_crush_castle.mjs`, deleted after run) at `1280×720` and `390×844`:

| Check | Status | Evidence |
|---|---|---|
| Castle 1 idle rock-steady (sleeping, zero jitter) | PASS | `royals=3/3, wood=10, glass=2, phase=aim` |
| Manual pan `A`/`D` | PASS | `pan0=0 → afterD=6.6 → afterA=0` |
| Manual pan mouse drag | PASS | `before=0 → afterDrag=11` |
| Mute toggle (`M`) | PASS | `m1=true, m2=false` |
| 6 Castles skip `N`/`P` & Wood/Stone/Glass mix | PASS | `1:Oak Watchtower(3R) · 2:Glass Conservatory(4R) · 3:Twin Keeps(5R) · 4:Ironheart Gatehouse(5R) · 5:Bell Tower Citadel(6R) · 6:Grand Sovereign Fortress(8R)` |
| Ammo hotkeys `1`–`4` | PASS | `scatter,iron,bomb,stone` |
| Ammo HUD button click | PASS | `selected=iron` |
| 2-click trebuchet Early > Mid > Late elev | PASS | `early(vy/vx)=0.99 (17.19,16.95) · mid=0.28 (24.22,6.77) · late=0.01 (25.32,0.14)` |
| Triple Scatter mid-air split | PASS | `splitUsed=true, projCount=3` |
| Heavy Iron smashes tower & royals | PASS | `royals=2/3, wood=8, glass=0` |
| Fire Bomb blast eliminates castle | PASS | `royals=0/3, wood=0, glass=0, phase=win, medal=GOLD` |
| Win & Par Medal banner | PASS | `phase=win, royals=0, shots=1, par=2, medal=GOLD` |
| Out-of-Ammo Lose condition | PASS | `phase=lose, shots=9, royals=5, ammo=all 0` |
| Mobile `390×844` touch 2-tap launch | PASS | `phase=flight, shots=1` |
| Zero console/page errors | PASS | `clean` |

**Bugs caught & fixed during Stage 1:**
1. **Top-left title text alignment bleed**: `g.textAlign` carried over as `'center'` from bottom hint/ammo slots on the next frame, clipping `CRUSH THE CASTLE` to `HE CASTLE`. Fixed by setting `g.textAlign = 'left'` explicitly.
2. **Sweet-spot trajectory arc overshot Castle 1**: Lowered launch elevation curve & release height (`y=6.2..7.6`, `elev=0.05..1.06`) so mid sweet-spot drives squarely through lower/mid castle pillars while early high lobs drop vertically onto back roofs.
3. **Trebuchet frame & camera framing**: Fixed A-frame legs to meet cleanly at the iron axle cap (no protruding ears), widened desktop idle framing (`tz=41.5, tx=3.2`), and gave portrait `390×844` focus-tracking camera (`tx=-12` on aim/swing, tracking into castle on flight/settle).
4. **Mobile `SCATTER` button overflow & stone apron Z-fighting**: Widened mobile ammo slots (`86px`) with compact icon/text offsets and lowered meadow plane `y=-0.06` below dressed-stone pads (`top y=0.00`).

## Visual Critique & Polish Log

- **Initial screenshots → Stage 1 facelift**: Replaced flat low-poly icosahedron explosions with custom radial-noise `CanvasTexture` volumetric sprites + glowing ember sparks; enriched skybox with golden sunset cumulus clouds against violet twilight zenith; added tiered cypress & multi-cluster oak foliage.
- **Capture 1 (`58.4 fps`, 31.3 KB gzip) critique**:
  1. Distant abbey ruin silhouette floated above the mid-hill ridge.
  2. Poster JPG (snapped at 40% = 5.6 s) caught post-shot rubble instead of peak explosion action.
  3. Bright right-edge sun disk washed slightly over the banner.
  4. Glass columns felt slightly thick/matte; meadow texture looked soft up close.
  5. Simultaneous `ROYAL CRUSHED!` / `KING CRUSHED!` banners overlapped horizontally.
  6. `htmlGzip` was ~1.2 KB over 30 KB target.
- **Polish Pass 1 & 2 (`58.4 fps`, 0 errors, 0 warnings, `28.2 KB` gzip)**:
  - Grounded abbey ruin firmly into the hill crest; tightened apricot sun core and added drifting golden sunset pollen motes; upgraded painted grass-blade texture + crystalline diagonal-glint leaded glass + automatic crenellated stone merlons on elevated parapets.
  - Re-timed `?demo` across 3 castles: **Castle 1 Heavy Iron** (0–3.5 s) → **Castle 2 Fire Bomb detonation right at the 5.6 s poster mark** → **Castle 5 Triple Scatter mid-air split collapsing the Bell Tower Citadel** (9–14 s).
  - Softened shockwave ring geometry/opacity, added vertical anti-overlap staggering in `addPop()`, and trimmed standalone comments/whitespace so `htmlGzip` dropped cleanly to **28,900 B (28.2 KB)**.

### Rubric Scores
- **Hook in 5 s**: **5.0 / 5** — Instant golden-sunset siege vista, articulated swinging trebuchet with timing arc, Heavy Iron smashing through Castle 1, and a jaw-dropping Fire Bomb detonating inside the Glass Conservatory right at the poster frame!
- **Feel / juice**: **4.8 / 5** — Hitstop + slow-mo Royal Crush, flying golden crowns, volumetric fireball + dynamic point light, directional shake, splintering wood/stone/glass debris, previous-shot ghost arc, and synthesized WebAudio SFX.
- **Clarity**: **4.7 / 5** — Diegetic `LOB / SWEET / LOW` arc centered on the trebuchet pivot, crisp CanvasTexture HUD with crown icons, ammo stock toolbar, non-overlapping stacked crush banners, and responsive `390×844` mobile layout.
- **Performance / robustness**: **4.8 / 5** — `58.4 fps` (RTX 5080), 0 errors, 0 warnings, `28.2 KB` gzip, sleep-stabilized 120 Hz SAT physics, touch/keyboard/mouse verified.
- **Craft**: **4.7 / 5** — Rich golden-hour medieval hillside palette, dressed-stone crenellations, leaded diamond glass, fluttering heraldic banners, and sculpted crowned royals with panic animations.
- **Average**: **4.8 / 5** (`shipped`).

## Interesting Techniques & Discoveries

- **Box2D-lite 2-point SAT clipping manifold + resting sleep**: Computing full Sutherland-Hodgman 2-point contact manifolds between OBBs combined with initial sleeping lets 4-storey handcrafted castles sit rock-steady at spawn, yet collapse with realistic torque, sliding friction, and impulse crushing on impact — in ~160 lines of zero-dependency JS.
- **Punch-through projectile impulse damping**: Scaling projectile recoil down to `14%` (Heavy Iron) / `36%` (Stone) whenever a hit *destroys* a block lets iron balls tear straight through wooden/glass walls without awkwardly bouncing off splintered planks.
- **Anti-overlap projected popup staggering**: Checking active world-projected crush banners inside `addPop()` keeps simultaneous multi-royal eliminations (`QUEEN DOWN!`, `KING CRUSHED!`, `ROYAL CRUSHED!`) cleanly stacked during explosive chain reactions.
- **Soft radial-noise CanvasTexture explosion sprites**: Replacing low-poly additive spheres with billowy painted radial sprites plus a thinner translucent shockwave ring makes bomb explosions read dramatically cleaner under H.264 compression.

## Polish Pass — 2026-12-31

- **Byte trims (fit comfortably under `30,310 B` gzip budget)**: Removed dead `smokeGeo`, `flowerData`, `BLOCK_Z_DEPTH`, unused `AMMO_META.color`/`desc`, `rc`/`rs`, `panicT`, `head` ref, `mat.clone ? mat : mat`, and standalone comments; compacted `CASTLES` piece arrays (`[x,y,w,h,'w'|'s'|'g']` / `[x,y,'g'|'k'|'q'|'j']` decoded by `decPiece`); added `F`/`pill`/`mkHudTex` HUD helpers and shared 1.2s WebAudio `noiseBuf` + pooled `_pv` projection vector.
- **P0 fixes**:
  - `?demo` now yields cleanly (`demoActive`) on real gameplay gestures (never Mute or modifier keys) and allows WebAudio after takeover while preserving exact poster timing.
  - Fixed Castle 6 (8 Royals) crown counter cap by switching to a crown + `alive/total` count badge when `royalsTotal > 6`.
  - Unified both win branches into `triggerWin()` so fallback win saves `localStorage` medal; displayed earned Gold/Silver/Bronze medal disc (`G`/`S`/`B`) inline beside `CASTLE X/6`.
  - Reset `panOffset = 0` inside `startSwing()` (fixes mobile pan trap); wired `hudKey` dirty check; disposed particle/ring materials on expire & `clearWorld()`; reused shared `crownGeo`.
  - Audio & input hardening: cold `M` sets `muted` without cold-booting `AudioContext`; clicking visible uninitialized `♪` chip starts audio unmuted (no inversion); routed SFX through `masterGain` using `cancelScheduledValues` + `setTargetAtTime`; added `visibilitychange` suspend/resume, `Esc` Pause (`KeyP` kept strictly Prev Castle), `e.repeat` + modifier guards, `window.blur`, and `pointercancel`.
- **Mobile (`390×844` DPR 2) & desktop (`1280×720`) polish**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, `#sa` safe-area probe feeding HUD margins, `hudMat.map.dispose()` on resize, `toneMapped: false` + `renderer.clearDepth()`, mobile `PR <= 1.5` & `samples: 0`, HUD DPR `<= 2`, explicit `HalfFloatType` `EffectComposer` RT without `bloomPass.setSize`, portrait `45°` FOV, `>= 44px` mobile utility buttons & Win/Lose/Pause CTAs, `>= 10px` fonts, and `IS_TOUCH`-aware swing/special badges.
- **Graphics & 2009 Armor Games homage**: Added counterweight-drop dust puff (`cwX`) on release, fluttering gold confetti burst on win, royal panic popups (`MY CROWN!`, `GUARDS!`, `TREBUCHET?!`), and `BY ROYAL DECREE: CRUSHED!` / `ARMOR SIEGE MASTER` subtitles.
- **Verification**: `node --check` passed on extracted ES module, exact `three@0.188.0` import map & `window.__ctc` schema preserved, all 6 `CASTLES` piece/material/royal counts verified (`3/4/5/5/6/8`).

## AAA Upgrade Pass — 2027-01-01

### Change / Preserve / Proof
- **Change** (owned paths only: `x/flash-crush-castle/index.html`, `x/flash-crush-castle/NOTES.md`):
  - **UI Archetype — Minimal Medieval Siege HUD + SVG Radial Ammo Wheel**: Retired the 2D canvas bottom pill bar. Normal play uses crisp HTML/CSS medieval top-left header, top-center crowns/par pill, compact top-right icon rail (`‹ › ↻ ♪ ☰`, mobile hides `‹ ›` into the drawer for zero overlap and `>= 40px` touch targets), collapsible **Fortress & Studio Drawer** (all 8 castles with saved medals, Daily Siege, Random Seed, `Share #s=`, `Snap PNG`, `Export .GLB`, Pause), HTML Win/Lose/Pause modals, and a bottom-right **SVG Radial Ammo Wheel** (`Stone 1`, `Scatter 2`, `Iron 3`, `Bomb 4` + active center hub + `Q`/`E`/gamepad cycling). `?demo` hides all HTML chrome cleanly and draws only title, subtitle, crowns/par badge, timing arc, and crush popups on the WebGL canvas.
  - **Major Geometry Overhaul**: Replaced raw box/primitive stacks with cached 1-segment `RoundedBoxGeometry` (`rb`) beveled timber beams with iron end-caps/collars, stone arch masonry with corbels, keystones & crenellated merlons, jewel-toned `MeshPhysicalMaterial` stained-glass blocks (`clearcoat: 1`), `LatheGeometry` fluted Mediterranean cypresses & organic multi-lobe oaks with diverging limbs and gentle sway, beveled field-wall coping & flagstone pads, articulated double-cord rope sling + leather pouch cup, 8-spoke iron-rimmed medieval trebuchet wheels, boulder-filled counterweight bucket, `LatheGeometry` royal robes, `CapsuleGeometry` arms, and extruded beveled heater shield.
  - **Lighting, Tone Mapping & Performance (r188 + AMD iGPU safe)**: Replaced `RoomEnvironment` + ACES with a custom **Golden-Hour Hillside PMREM IBL** (sun softbox, apricot horizon, violet zenith, dark negative-fill cards, olive/ochre ground bounce) + **`THREE.AgXToneMapping`** (`exposure: 1.05`), `antialias: false` on `WebGLRenderer`, `samples: 0` `HalfFloatType` `EffectComposer` target, half-res `UnrealBloomPass` (`threshold: 1.18`), `THREE.PCFShadowMap`, and `hudTex` dispose/recreate on resize.
  - **Slow-Mo Royal Impact Cam**: Royal eliminations trigger `0.35×` slow-mo (`0.96s` King/Queen, `0.62s` Guard/Jester), screen-space warm vignette pulse shader, golden shock ring, deep tympani thump + bell chime SFX, and smooth camera zoom/dolly + FOV squeeze onto `(impactX, impactY)`.
  - **8 Castles + Daily Seeds + Shared Platform Wiring**: Preserved Castles 1–6 verbatim and added **Castle 7: Cathedral Rose Keep** (`6R, 4W, 11S, 6G, par 4`) and **Castle 8: Emperor's Citadel** (`10R, 8W, 15S, 4G, par 5`). Wired `shared/gallery-bridge.js` (`recordVisit`, `reportScore`, `showToast`), `shared/daily-seed.js` (`getDailySeed`, `isDailyUrl`, `mulberry32`, `recordDailyRun`, `copyDailyShare`, `getDailyStats`, `getTodayKey` + deterministic procedural `buildSeeded()` fortress generator), `shared/studio-capture.js` (`copyShareUrl`, `decodeStateHash`, `capturePng`, `export3D` with live `hashchange` support; `KeyP` kept strictly Prev Castle), and `shared/gamepad.js` (`createGamepad`).
- **Preserve**:
  - 100% of authentic Stage-1 Flash invariants: 2-click timing trebuchet release (`early > mid > late`), SAT+2-point Wood/Stone/Glass structural physics, 4 ammo types (Stone, Scatter ×3 split, Heavy Iron punch-through, Fire Bomb radial blast + mid-air trigger), royals crushed = win, out-of-ammo = lose, par medals (`ctc_medals`), `R` retry, `N`/`P` stage skip, `M` mute, `Esc` pause, and `window.__ctc()` schema (extended non-destructively with `totalCastles`, `isDaily`, `customSeed`, `slowMoT`, `timeScale`, `camZ`).
  - Zero edits outside `x/flash-crush-castle/`; zero `git` commands; `htmlGzip` level 9 strictly `<= 30720` B.
- **Proof**:
  - Size: `76,047 B` raw / **`30,708 B` (`30.0 KB`) gzip level 9** (`<= 30,720 B`).
  - Capture (`node tools/capture.mjs flash-crush-castle`, AMD Radeon Graphics iGPU): `ok: true`, `errors: []`, `warnings: []`, **`57.2 fps`**, `readyMs: 2169 ms` (down from `13,187 ms`), `worstFrameMs: 61.5 ms`, `mp4Bytes: 2,384,879`, `gifBytes: 2,495,926`.
  - Playtest (non-`?demo` Chrome, `1280×720` + `390×844` touch DPR 2): **`18/18 PASS`**, `Errors: 0`, `Warnings: 0`. Verified Castle 1 idle sleep, desktop & mobile zero HUD overlap (`>= 40px` touch targets), Fortress Drawer (8 cards), Daily Siege procedural fortress (`Daily #Z68B`), `#s=` live hashchange load (Castle 7), all 8 castles `N`/`P` cycle & material counts (`R3/4/5/5/6/8/6/10`), `M` mute, `A`/`D` + drag pan, `1–4` + SVG radial wheel click/tap, `early=1.5 > mid=0.51 > late=0.09`, Scatter split `n=3`, Heavy Iron smash + `slowMoSeen=true`, Fire Bomb Win + `GOLD` medal modal (`bodies=0`), Out-of-Ammo Lose (`shots=9`), `R` reset, and mobile 2-tap launch.

### AAA Review Critique & Polish Pass 1 Fixes
Initial inspection of `capture` frames + desktop/mobile/drawer/action/castle7/castle8 PNGs caught:
1. **Mobile `390×844` header/rail overlap**: 5-button `#rail` (`212px`) collided with `#hdr` (`174px`). Fixed by hiding `#bP`/`#bN` on `<= 639px` (1-tap castle picking stays in `#stat` / `☰` drawer), keeping `↻`, `♪`, `☰` at `40×40px` (`ov=[]`, `tiny=[]`).
2. **`.zz-toast` overlapped top-center `#stat`**: Repositioned `.zz-toast` cleanly to bottom-center meadow (`bottom: calc(18px + var(--sb))`), verified zero overlap in `c7.png`/`c8.png`.
3. **Missing `hashchange` handler**: Added `on('hashchange', loadHash)` so `#s=` links swap live without reload.
4. **Poster frame caught bomb pre-impact & square motes**: Re-timed `?demo` (`C1` dwell `1.75s`, `C2` bomb fuse `1.15s`) so the `4.8s` poster JPG (`media/flash-crush-castle.jpg`) captures peak Fire Bomb detonation + `QUEEN DOWN!` / `KING CRUSHED!` / `ROYAL CRUSHED!`; textured `motes` with `puffTex` for soft golden bokeh; thinned shock rings (`0.91–1.0`, opacity `0.48`); smoothed oak/cypress foliage (`flatShading` removed); lowered aiming prompt pill cleanly below the wheel so the articulated sling stays unobstructed.
5. **SVG Radial Ammo Wheel legibility**: Tucked `1–4` keycap labels cleanly inside wedges (off the brass rim) and brightened the dark Bomb icon rim stroke + specular highlight so it pops against the wedge background on both desktop and mobile.
6. **`mHp` crack threshold bug**: Added missing `mHp` field to returned body objects so damage cracks render properly below `68%` HP.

### Final Rubric Scores (AAA Upgrade)
- **Hook in 5 s**: **5.0 / 5** — Clean golden-hour sunset poster captures peak stained-glass Fire Bomb detonation with thin shock rings, flying crowns, and stacked royal crush banners.
- **Feel / juice**: **4.9 / 5** — `0.35×` Slow-Mo Royal Impact Cam with vignette pulse & FOV squeeze, hitstop, tympani/bell accent, boulder counterweight dust, confetti, double-cord sling whip.
- **Clarity**: **4.8 / 5** — Minimal Medieval Siege HUD + SVG Radial Ammo Wheel with crisp icons/keycaps/counts, `LOB/SWEET/LOW` arc, and clean `390×844` mobile layout with zero overlaps.
- **Performance / robustness**: **4.8 / 5** — `57.2 fps` on AMD Radeon iGPU (`readyMs 2.17s`), 0 errors, 0 warnings, `18/18` Playwright invariants PASS, `30.0 KB` gzip level 9.
- **Craft**: **4.9 / 5** — AgX + bespoke Golden-Hour PMREM IBL, chamfered timber/masonry/arches/merlons, jewel-toned clearcoat stained glass, sculpted cypress/oak canopies, spoked siege wheels, 8 handcrafted castles + deterministic Daily Siege generator.
- **Average**: **4.88 / 5** (`shipped`).
