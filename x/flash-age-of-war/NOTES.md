# Age of War (`flash-age-of-war`)

## Brief — Change / Preserve / Proof

- **Change (owned paths)**: Created `x/flash-age-of-war/index.html` (single self-contained file, zero external assets, `three@0.188.0` via jsDelivr import map) and `x/flash-age-of-war/NOTES.md`. Capture writes `media/flash-age-of-war.*` and `tmp/*`.
- **Original Flash Reference**: *Age of War* (Louissi / Armor Games, 2007). Classic 2D side-scrolling base tug-of-war with 5 historical-to-sci-fi eras, XP-driven manual evolution, 3 unit classes per era (melee / ranged / heavy), 5-slot training queue with full-refund cancel, up to 3 stacked base turrets (expandable slots + buy/sell 50%), era-specific Special Attacks on cooldown, enemy AI escalation, and heroic orchestral-march music mood.
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences remain untouched (parallel-run isolation). No git or agentapi commands.
- **Proof**:
  1. Stage 1 non-`?demo` Playwright audits at `1280×720` and `390×844` verifying original-behaviour invariants via real keyboard/mouse/touch input (temp scripts & screenshots in `$env:TEMP` deleted after inspection).
  2. Stage 2 `node tools/capture.mjs flash-age-of-war --seconds 14` exiting 0 with `ok: true`, `0` errors, `0` warnings, `59.1 fps` (`worstFrameMs: 26.7`), `htmlGzip: 29499` bytes (`28.8 KB`), plus visual inspection of `media/flash-age-of-war.jpg`, `tmp/review/flash-age-of-war_*.jpg`, and non-`?demo` screenshots across 2 polish passes.

## Original Behaviour Audit

All checks executed in real non-`?demo` Chromium sessions (`playwright-core`, `channel: 'chrome'`, GPU flags from `tools/capture.mjs`):

| Invariant | Result | Evidence |
|---|---|---|
| Initial state (`Stone`, `175g`, `0 XP`, `500/500 HP`, `1` slot) | PASS | `era=Stone, gold=176, hp=500/500, slots=1` |
| Scrollable battlefield (`A`/`D`, ArrowLeft/ArrowRight, drag, `<`/`>`, minimap) | PASS | `start=-8.5, D=6.66, ArrowL=-10.5, drag=-1.59, mini=15.36` |
| Training queue (5-slot cap, progress bar, cancel refunds 100% Gold) | PASS | 6th Clubman rejected (`len=5, goldDelta=74`); cancel `q2` refunded (`len=4, gold 101->116`) |
| Friendly line-queue spacing & ranged firing over allies | PASS | Live clash measured `minGap=1.99` with Slingshots & Archers firing over front-line tanks |
| Earn Gold + XP on real enemy kills | PASS | Live Stone clash + Meteor Rain yielded `kills=6, xp=390, gold=327` (exceeding `350 XP` Castle threshold) |
| All 5 Ages (units, turrets, bases, biomes, special attacks) | PASS | Verified Stone (Clubman/Slingshot/Dino + Meteor Rain), Castle (Swordsman/Archer/Knight + Arrow Volley), Renaissance (Duelist/Musketeer/Cannon + Artillery Barrage), Modern (Rifleman/Grenadier/Tank + Bomber Airstrike), Future (Blaster/Sniper/Mech + Orbital Ion Laser) |
| Buy / expand / sell up to 3 stacked Base Turrets | PASS | `Rock Drop` bought (`turrets=["Rock Drop",null,null]`), sold via Sell mode for 50% (`gold 30->82`); Future expanded to `slots=3` & mounted stacked `Pulse Laser` |
| Enemy AI trains units, buys turrets, evolves over time | PASS | Idle base faced `enemyUnits=6`; combat run verified autonomous `enemyTurrets=["Rock Drop",null,null]` |
| `M` mute toggle & `R` instant restart (no reload) | PASS | `mute on=true, off=false`; `R` reset `era=0, q=0, cd=0, units=0` |
| Mobile `390×844` touch controls & clean layout | PASS | Touch card tap trained unit & tapped Special; zero HUD overlap verified in screenshot |
| Victory / Defeat states + Demo mode (`?demo`) | PASS | `damageBase` triggers `victory`/`defeat` overlay + `R` replay; `?demo` runs Stone+Meteor → Castle+Arrow Volley → Renaissance+Artillery Barrage within 14s |
| Experience contract (`three@0.188.0`, `window.__ready`, 0 errors/warnings) | PASS | Fixed Stage 1 import-map path typo (`/three.module.js` → `/build/three.module.js`); `0` errors, `0` warnings across all audits & capture |

## Visual Critique & Polish Log

### Pre-Pass 1 Critique (from Stage 1 screenshots)
1. **[CRITICAL]** Import map typo (`three@0.188.0/three.module.js` missing `/build/`) blocked startup (`404`). Fixed immediately before Stage 1 pass.
2. **[CRITICAL]** Flat untextured terrain, smooth ball hills, party-hat volcano lava cap, gray blob cave hut, and raw sky showing under the cliff slab on portrait mobile.
3. **[HIGH]** Arrow Volley impacts triggered black cannon smoke explosions via shared `explode()`.
4. **[HIGH]** Top-center `YOU`/`FOE` labels washed out over bright skies; mobile `AGE OF WAR` overlapped `AGE 1 · STONE`.
5. **[MEDIUM]** Base HP bar scaled around center instead of anchoring flush to each base edge; Modern bombs looked like tumbling unlit boxes.

### Facelift Pass 1
- Added procedural canvas PBR textures (`roadTex`, `grassTex`, `cliffTex`, `masonryTex`, emissive cyberpunk `winTex`) + deep overhanging turf lip + extended bedrock slab so `390×844` portrait view looks cleanly framed.
- Sculpted all 5 era biomes: volcanic caldera with jagged rocks, lava fissures & animated smoke; twin medieval keeps & tiered pines; Florence-style domed cathedral & cypresses; hyperboloid `LatheGeometry` cooling towers with rising steam; emissive window-grid cyberpunk arcologies + orbital ring + neon highway strips.
- Rebuilt Stone cave-hut as faceted cliff-cave cluster + bone tusks + campfire; upgraded units with contact shadow discs, Dino fangs/crest, Knight caparison/plume, glowing Future visors.
- Fixed Arrow Volley to emit golden dust sparks instead of black smoke; added multi-layered flaming Meteor cores/halos, finned jet bombs, hitstop (`0.035s`), and coaxial Orbital Ion Laser beams.
- Added frosted `VS` Base HP pill, role-icon cards, crisp outlined `AGE OF WAR` title repositioned cleanly below top panels on both desktop and mobile, and flush edge-anchored base HP bars.

### Polish Pass 2 (from first capture frames)
- Grounded Castle keeps, Renaissance cathedral, Modern cooling towers, and Future arcologies deep below the hills (`y = -0.8..-6.5`) to eliminate floating lower edges in background parallax.
- Fixed Future neon vertical tower strips flush onto each building facade (`z = 1.94` inside per-tower group).
- Widened stat panel (`254px` desktop / `198px` mobile) so `AGE 3 · RENAISSANCE` never crowds `1,850/2,200 XP`.
- Pushed Castle foreground heraldic banners back to `z = -7.2` so poles never clip behind Knight heads.
- Added Dino eyes + 3 dorsal spikes, Horse mane + pointed ears, higher-res stratified `cliffTex` (`512×256` with dark bedrock gradient), crisp outer stroke on `AGE OF WAR`, slightly lowered `evolveBanner` (`H * 0.28`), and refined Future bloom (`0.44 → 0.36`).

## Interesting Techniques & Discoveries
- **Unified Single-Source CanvasTexture HUD (`computeLayout`)**: Drawing every top-right icon button, unit/turret card, 5-slot training queue, minimap, and camera scroll arrow from one CSS-pixel rect table keeps hit-testing and visuals 100% locked across `1280×720` and `390×844` while recording natively into `captureStream()` MP4/GIF output.
- **Line-Queue Spacing with Over-Ally Ranged Fire**: Sorting allies by X forward order and blocking only forward movement when `gap < r1 + r2 + 0.25` keeps classic single-file Age of War fronts crisp while allowing Slingshots, Archers, Musketeers, Grenadiers, and Snipers to shoot seamlessly over melee tanks.
- **Smooth Multi-Era World Morph**: Exponentially lerping sky shader horizon/mid/zenith/aurora uniforms, fog, hemisphere/sun lighting, road/grass/cliff tints, and highway emissive glow yields dramatic living-world transitions (`Stone → Castle → Renaissance → Modern → Future`) with zero frame drops (`59.1 fps`, `worstFrameMs: 26.7`).

## Final Rubric Scores
- **Hook in 5 s**: 4.6 / 5
- **Feel/juice**: 4.5 / 5
- **Clarity**: 4.7 / 5
- **Performance/robustness**: 4.8 / 5 (`59.1 fps`, `worstFrameMs: 26.7`, `0` errors, `0` warnings, `28.8 KB` gzip)
- **Craft**: 4.4 / 5
- **Average**: **4.6 / 5** — Status: **`shipped`**

## What to Try Next
- Add a classic **Super Soldier / Easter Egg** secret unit toggle, destructible decorative road props (barrels/fences that shatter during bombardments), and an optional `?mode=hard` AI difficulty modifier.

## Polish Pass 3 (2026-12-31)
- **Byte trims & leak fixes**: Replaced 24+ repeated HUD font strings with `F(s,w=800)`, added `M()`/`MB()` material helpers, compacted `ERAS` via `U()`/`T()` (dropping unused unit `id`, redundant turret `tier`, and default `splash:0`), unified `applyEraBiomeImmediate` + `tickFX` lerp into `syncBiome(e,k)` (also smoothing `hemi` sky/ground colors), and shared static geometries/particle materials across `burst`, `ringShock`, `addBeam`, `spawnProjectile`, and unit HP bars/shadow discs while disposing per-instance beam/ring materials on removal (`98,866 -> 95,987 B` raw; `29,718 B` / `29.02 KB` gz, `592 B` under `30,310 B`).
- **P0 fixes**: Converted `DEMO` to yieldable `demoActive` (`yieldDemo()` on real gameplay/pan/action gestures, never Mute/modifiers, unlocking audio & AI); eliminated cold-`M`/first-click mute cold-boot & inversion, guarded `tone()`/`noise()`/`tickMusic()` with `audioCtx.state === 'running'`, added `cancelScheduledValues` before `setTargetAtTime`, sequencer catch-up clamp, and `visibilitychange` audio suspend/resume; auto-panned camera to player base (`-getCamBounds().limit`) on entering `sellMode`; added `0.5s` grace lock on Victory/Defeat dismiss, `P`/`Space` pause overlay, `e.repeat`/modifier guards, `window.blur`/`pointercancel` release, and crisp dark stroke outlines around floating combat popups.
- **Mobile & desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, safe-area inset CSS probe feeding Canvas HUD margins, `hudTex.dispose()` + `toneMapped: false` on HUD resize (HUD DPR capped at `2`), mobile 3D DPR cap `<= 1.5` with explicit `HalfFloatType` `WebGLRenderTarget` (`samples: isMob() ? 0 : 4`), `composer.setPixelRatio(PR)` after `addPass` (removed CSS-px `bloomPass.setSize` overwrite), touch-aware `IS_TOUCH` hints, `>= 10 CSS px` mobile text, and `>= 44 CSS px` zero-overlap portrait controls (`stat` `272px`, `btnMute`/`btnRestart` `44px`, action bar `58×44px`, queue slots `44px`, `panL`/`panR` `46px`, minimap hit height `44px`).
- **Graphics & Louissi / Armor Games homage**: Dynamic shadow camera tracking (`sun.position.x = camX - 16; sun.target.position.x = camX`), reused `evolveBanner` for Special Attack callouts (`METEOR RAIN!`, `ARROW VOLLEY!`, `ARTILLERY BARRAGE!`, `AIRSTRIKE!`, `ORBITAL ION LASER!`, preserving evolution banner priority), dark rising smoke below 35% base HP, layered brass octave horn swell on Era evolution (*Glorious Morning* homage), and `"WARLORD OF THE AGES · GLORIOUS MORNING!"` Victory rank.
- **Preserved & verified**: All 5 `ERAS` stats/XP/HP/specials/costs, `era=0, gold=175, xp=0, baseHp=enemyHp=500, slots=1`, `SLOT_COSTS=[0,250,600]`, 5-slot queue/100% cancel refund, 50% turret sell refund, line-queue ranged over-ally fire, AI escalation, `?era=1..5`, `?demo` poster timing, and exact `window.__state` schema. Checks: `node --check` passed, `three@0.188.0/build/three.module.js` intact, `0` overlapping/OOB/`<44px` rects across `390×844` (with & without safe areas), `360×640`, and `1280×720`, `29,718 B` gz (`29.02 KB`). (Note: live browser capture skipped per subagent rules.)

## AAA Upgrade Pass (2027-01-01)

### Change / Preserve / Proof
- **Change (owned paths)**: `x/flash-age-of-war/index.html` and `x/flash-age-of-war/NOTES.md` (capture updated `media/flash-age-of-war.*` and `tmp/flash-age-of-war.capture.json`).
- **Preserve**: 100% of authentic Stage-1 Flash invariants (5 evolving eras `Stone -> Castle -> Renaissance -> Modern -> Future`, exact unit/turret stats/HP/XP/costs/ranges/rates, 5-slot unit queue with 100% cancel refund, up to 3 stacked turrets with `SC=[0,250,600]` & 50% sell refund, era Specials, line-queue spacing & over-ally ranged fire, AI escalation, `?era=1..5`, `M`, `R`, `P`/`Space`, `A`/`D`/arrows/drag/minimap pan, `Q`, `E`, `T`, `1`/`2`/`3`, Victory/Defeat, `window.__state()`) plus all existing `shared/daily-seed.js`, `shared/studio-capture.js`, and `shared/gallery-bridge.js` hooks without double-mounting.
- **UI Archetype**: Compact chamfered dark-navy/gold Tactical Corner Command Bar (top-left era/gold/XP/diff/mode/icons, top-center VS HP strip, top-right 3 cards + `UNITS`/`TURR` + `Q` conic cooldown + `AUTO` + pulsing `▲ ERA` + `◎` wheel button + 5-slot queue strip, bottom-center `< minimap >`), plus Hold-`Tab`/Button 8-wedge SVG Radial Era & Turret Wheel (`EVOLVE`, 3 turrets, `SELL`, `+SLOT`, `SPECIAL`, `AUTO`). Minimal `?demo` canvas HUD (`hSc`/`dDemo`) renders only VS HP bars + `AGE OF WAR` + `AGE N · ERA`; HTML chrome is hidden in `?demo`.
- **Geometry, Lighting & Gameplay Upgrades**:
  - Replaced raw primitive stacks with cached 1-segment `RoundedBoxGeometry` (`gRB`) & sculpted `LatheGeometry` (`gLT`) era citadels, biomes, turrets, and articulated Dino/Knight/Cannon/Tank/Mech/infantry units with team pennants (`flags`).
  - Built layered road/grass/masonry/cliff embankment with `InstancedMesh` verge rocks (76), flush buttresses (16), grass tufts (110), and 72 floating dust/ash/data motes.
  - Upgraded renderer to `antialias: false`, `THREE.PCFShadowMap`, `THREE.AgXToneMapping`, 7-card Golden-Hour Battle PMREM IBL (with negative-fill dark cards), `HalfFloatType` `EffectComposer` RT (no MSAA), half-res `UnrealBloomPass` (`threshold: 1.18`), zero-alloc hot loops (`_bC`/`_bK`/`_fA`), and resize-safe `hTx` dispose/recreate.
  - Added 3 Difficulties (`NORMAL`, `BRUTAL`, `DAILY SIEGE` synced with `dailyMode`), `BATTLE`/`ENDLESS` mode, `AUTO` auto-train toggle (`F`), and wired `shared/gamepad.js` (`createGamepad`).
  - Fixed pre-existing `SPEC_CALL` undefined ReferenceError on Special attack trigger (now `E.special.toUpperCase()+'!'`), fixed `#f4e` CSS magenta typo (`#edc`), fixed `hudSg`→`hudSig` reset typo, and ensured `wOp` is strictly boolean (`!!(...)`).
- **Proof**:
  - `node tools/capture.mjs flash-age-of-war --seconds 14`: exit `0`, `ok: true`, `bytes: 73395`, `htmlGzip: 30700` (`29.98 KB`, `20 B` under `30,720 B`), `fps: 59.1`, `worstFrameMs: 36.3`, `errors: []`, `warnings: []`, `mp4Bytes: 2044092`, `gifBytes: 1620089` (AMD Radeon Graphics D3D11).
  - Real non-`?demo` Playwright playtest (`1280×720` desktop + `390×844` mobile `hasTouch: true`): `0` console errors, `0` warnings, `1` `.zz-rp` + `1` `.zz-st` (no double-mount), `DESKTOP OVERLAPS: NONE`, `MOBILE OVERLAPS (normal): NONE`, `MOBILE OVERLAPS (daily): NONE`; verified initial state, 5-slot queue cap & 100% cancel refund, Special `Q`, `D`/`ArrowLeft`/drag/minimap pan, combat, `T` tab & turret buy, `◎` radial wheel open/`Esc` close, `F` auto-train, Difficulty cycle (`normal -> brutal -> daily` syncing `dailyMode`), `ENDLESS` toggle, `P`/`Space` pause/resume, `M` mute toggle, `R` reset, and `?era=2..5`.

### AAA Review Critique & Polish Pass 1
1. **[CRITICAL → FIXED]** `rI` boulders hovered in front of the vertical cliff slab (`z=4.9..5.75`) on tall `390×844` mobile. Re-seated all 76 boulders onto the grassy verge/road embankment (`z=3.4..4.5` and `-5.8..-3.1`), tucked 16 buttresses (`bI`) flush under the turf lip (`z=4.95`), and doubled `clTx` vertical resolution (`256×256`).
2. **[HIGH → FIXED]** Radial wheel truncated turret names (`ROCK DRO`, `EGG LOBB`). Removed `.slice(0,8)` and tuned `.wt,.ws{font-size:7.5px}` so all turret names display unclipped.
3. **[HIGH → FIXED]** Special cooldown countdown text (`30s`/`39s`) rendered beneath the conic overlay. Added `.ab.sp span{position:relative;z-index:1}`.
4. **[HIGH → FIXED]** Future sky washed out pale teal. Deepened Future sky (`069`/`114`/`001`), fog (`013`), sun (`1.55`), and exposure (`0.94`) for stronger neon-highway and Orbital Ion Laser contrast.
5. **[MEDIUM → FIXED]** Impact flash bubbles & unit white-out flash overpowered silhouettes. Reduced `fI` radius (`*.58`), duration (`*.75`), opacity (`0.52`), and tuned `mt.flash` to warm `hdr('#fe6',1.25)`.
6. **[MEDIUM → FIXED]** Renaissance cathedral read as a flat box and Stone volcano lava sticks protruded. Added cathedral cornice + 3 recessed dark windows and lowered dome to clear `VS`; lowered volcano peak + tucked lava fissures + aligned rising smoke height (`9.8+c*2.1`); added `-webkit-text-stroke:1px #090d16` to `.th h1`; bumped mobile `.qs` to `28×34px` and `.ib`/`.ab` to `40px`.
7. **[BUDGET → FIXED]** Consolidated `#edc`/3-hex `ERAS` and material palettes (keeping `#090d16` UI navy exact and all gameplay stats untouched) + removed blank lines, bringing `htmlGzip` from `32,336 B` (pre-AAA baseline with `shared/*`) down to `30,700 B` (`29.98 KB`).

### Updated Final Rubric Scores (AAA Pass)
- **Hook in 5 s**: 4.7 / 5 (clean `?demo` VS + era title, Stone→Castle→Renaissance showcase, golden-hour keeps, glowing ion laser)
- **Feel/juice**: 4.7 / 5 (hitstop, screenshake, warm hit-flash, conic Special cooldown, siege smoke, animated pennants, adaptive WebAudio + gamepad)
- **Clarity**: 4.8 / 5 (chamfered Tactical Corner Command Bar, unclipped 8-wedge radial wheel, zero desktop/mobile overlap even on `DAILY SIEGE`)
- **Performance/robustness**: 4.9 / 5 (`59.1 fps` AMD iGPU, `0` errors, `0` warnings, `29.98 KB` gz9, resize-safe `hTx`)
- **Craft**: 4.6 / 5 (`AgX`, Golden-Hour PMREM IBL, `RoundedBox`/`Lathe` citadels & units, stratified embankment, cathedral & volcano detail)
- **Average**: **4.7 / 5** — Status: **`shipped`**
