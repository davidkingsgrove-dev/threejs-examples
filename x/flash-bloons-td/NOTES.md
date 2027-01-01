# Bloons TD (`flash-bloons-td`)

## Brief — Change / Preserve / Proof

- **Change (owned paths)**: Created `x/flash-bloons-td/index.html` (single self-contained file, zero external assets, `three@0.188.0` via jsDelivr import map) and `x/flash-bloons-td/NOTES.md`.
- **Original Flash Reference**: Classic *Bloons TD* (Ninja Kiwi / Kongregate, 2007; extended with the prompt-specified classic Lead / Rainbow / Ceramic hierarchy). Core loop: place 5 distinct towers off the winding path, pop layered bloons for `$1`/layer + wave clear bonus, lose lives equal to leaked bloon RBE, upgrade/retarget/sell (80%) towers across 15 escalating waves.
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, and every other `x/*` experience untouched (parallel-run isolation). No git or agentapi commands.
- **Proof**: Non-`?demo` Playwright audits at `1280×720` and `390×844` (scripts + temp screenshots deleted after inspection) plus `node tools/capture.mjs flash-bloons-td --seconds 14` exiting 0 with 0 errors, 0 warnings, and `58.2 fps`.

## Original Behaviour Audit

All checks executed in real non-`?demo` Chromium sessions (`playwright-core`, `channel: 'chrome'`, GPU flags from `tools/capture.mjs`):

| Invariant | Result | Evidence |
|---|---|---|
| Initial state (`lives=100, cash=650, wave=0`) | PASS | Verified on fresh load (`1280×720`) |
| Exact RBE hierarchy table | PASS | `red:1, blue:2, green:3, yellow:4, pink:5, black:11, white:11, lead:23, rainbow:23, ceramic:56` |
| `1`–`5` keys + clickable/tappable bottom HUD cards | PASS | Keys `1`/`2`/`3`/`4`/`5` desktop + card tap at `390×844` |
| Placement validation (no path, no overlap, live green/red preview + range ring) | PASS | Track click rejected (`towers=0, cash=650`); valid meadow Dart placed (`$650→$450`); overlapping click rejected (`towers=1, cash=450`); Tack placed (`$450→$130`); unaffordable Bomb rejected |
| Selected-tower controls (2-tier upgrades, 80% sell refund, `First / Strong / Close` target cycle) | PASS | Tack sell refunded exact `$256` (`$320×0.8`); Dart target cycled `First→Strong→Close`; Dart T1 upgrade spent `$140` (`refund=$272 = $340×0.8`) |
| Wave 1 `$1`/layer + wave clear bonus + `2x` speed + `Space` + `M` mute + `R` restart | PASS | 12 Red popped (`+$12`) + Wave 1 bonus (`+$102`) = `$360` exact; `M` toggled mute; `R` reset cleanly without reload |
| Leak decrements exact remaining RBE | PASS | Zero-defense Wave 1 leaked 2 Reds → `lives=98` |
| Black explosion-immune & splits into 2 Pinks | PASS | Wave 8 Bomb-only triggered `immuneExp=1`; Dart popped Black (`splits.black=1`) |
| White freeze-immune & splits into 2 Pinks | PASS | Wave 9 Ice triggered `immuneFreeze=1` with `frozenWhites=0` |
| Lead sharp-immune; Bomb & Super Monkey Laser/Plasma pop Lead into 2 Blacks | PASS | Wave 10 Dart triggered `immuneSharp=1`; Bomb popped Lead (`splits.lead=1`); Super Monkey T1 Laser Vision upgraded (`energy` dmgType pops Lead) |
| Ceramic 10-HP shell splits into 2 Rainbows | PASS | Wave 13 Laser Vision chipped Ceramic shell and split into Rainbows (`splits.ceramic=1`) |
| Mobile `390×844` touch layout & full track framing | PASS | Card tap → meadow tap places Dart; 2-row header, hint line, `selBar`, and full Entry→Exit track fit cleanly inside `390px` |
| Demo mode (`?demo`) immediate lively showcase | PASS | Opens immediately mid-Wave 5 with all 5 classic towers (Dart, Tack Blade Ring, Bomb, Ice Permafrost, Super Monkey Laser Vision + exit Triple Shot) battling Red–Ceramic bloons |
| Console errors & warnings | PASS | `0` errors, `0` warnings across all audits and capture |

## Visual Critique & Polish Log

### Pre-Pass 1 Critique (from Stage 1 screenshots + first capture)
1. **[CRITICAL]** `trackMesh` and `edMesh` triangle winding pointed `-Y`, causing WebGL backface culling to hide the entire stone road except thin curve slivers.
2. **[CRITICAL]** High hemisphere/sun exposure + pastel grass + `bloom` threshold `1.05` washed out the meadow and turned tiny white flowers into glowing fairy blobs.
3. **[HIGH]** Mobile `390×844` HUD overlapped `WAVE 1/15` with `1×`, clipped the controls hint horizontally, and crowded `selClose` against `SELL`.
4. **[MEDIUM]** `popSprites` canvas (`160px`) clipped `"Sharp Darts!"` to `"harp Darts"`, and the `R` restart button glyph inherited dark `pill()` fill colour.
5. **[MEDIUM]** Wave warning banner overlapped the fading `"BLOONS TD"` title; `THREE.PCFSoftShadowMap` emitted a deprecation warning; `IMMUNE` tags double-stacked on Leads.

### Polish Pass 1
- Fixed CCW upward `+Y` winding on `trackMesh` and `edMesh`, aligned bevelled limestone curb stones flush tangent to the spline, and added subtle etched flow chevrons.
- Re-tuned sunlit daylight contrast: richer emerald mowed turf, darker pine cones, warmer `sun` (`0xffe9bf`), lower `hemi` (`0.50`), `toneMappingExposure = 0.94`, matte wildflowers, and raised `UnrealBloomPass` threshold to `1.24` (glow strictly on laser/plasma/explosions/ice core).
- Upgraded `Super Monkey` laser beams with a white-hot inner core and added incandescent explosion core spheres + rising charcoal smoke puffs on Bomb blasts.
- Moved `WAVE X/15` to row 2 left on portrait phones, auto-scaled hint text to fit viewport width, raised mobile `selBar` height to clear `×`, reset `fillStyle` for the `R` icon, widened `popSprites` canvas to `256×64`, hid title banner whenever `bannerT > 0`, rate-limited per-bloon `IMMUNE` labels, and switched to `THREE.PCFShadowMap` (0 warnings!).

### Polish Pass 2
- Tightened curb stone spacing (`0.34` step, `0.20×0.14×0.34` blocks aligned exact tangent) to wrap smoothly around tight bends.
- Pushed distant rolling hills lower/farther so cerulean sky & floating clouds peek cleanly around the floating diorama island.
- Pulled portrait `390×844` camera distance slightly back (`clamp(..., 38, 72)`) so 100% of Entry and Exit gates sit comfortably inside the screen.
- Tinted Lead `IMMUNE` tag warm amber (`#ffe07d`) for crisp contrast over sunlit flagstones.

## Interesting Techniques & Discoveries
- **Single-source HUD rect table (`computeLayout`)**: Drawing every CanvasTexture HUD button and hit-testing every `pointerdown` event from the exact same CSS-pixel rectangle dictionary eliminated DPR/resize drift across `1280×720` and `390×844`.
- **Per-projectile `hitIds` + split-child registration**: Marking newly spawned split children inside the projectile's `hitIds` set prevents piercing darts from double-hitting twin splits from the same impact while still allowing exact multi-damage overflow down one branch (`$1` per popped layer, zero duplicated cash).
- **Procedural 3-stage ceramic crack CanvasTextures**: Swapping shared `MeshPhysicalMaterial` textures at HP thresholds (`>7`, `>3`, `<=3`) visually telegraphs the 10-HP Ceramic shell fracturing right before it bursts into 2 Rainbows.

## Final Rubric Scores
- **Hook in 5 s**: 4.6 / 5
- **Feel/juice**: 4.5 / 5
- **Clarity**: 4.6 / 5
- **Performance/robustness**: 4.7 / 5 (`58.2 fps`, `worstFrameMs: 49.3`, `0` errors, `0` warnings, `29.1 KB` gzip)
- **Craft**: 4.5 / 5
- **Average**: **4.58 / 5** — Status: **`shipped`**

## What to Try Next
- Add classic **MOAB** boss blimp on Wave 20 Freeplay, **Spike Factory** / **Boomerang Monkey** bonus towers, and an optional `?map=2` switchable meadow track layout.


## Polish Pass (2026-12-31)
- **Byte trims & leak fixes (`99,333 → 85,894 B` raw, `29,761 → 27,235 B` gzip, `-2,526 B` gz)**: Stripped verbose divider/prose comments, omitted default `false` immunity flags in `BLOONS`, deduplicated `LOOP_TYPES`, added compact `sm()`/`mk()` and geometry alias helpers (`buildTowerMesh`/`buildGate`/`addPineTree`/world props), added `setFont(sz, w)` in `renderHud`, removed the extra projectile `THREE.Group` wrapper, shared static projectile/beam/explosion/ring geometries and cached `pMats[hex]` in `spawnBurst`, and disposed `popSprites` materials (`s.sp.material.dispose()`), `vfxRings`/`beams` materials, and cloned `setGhost` materials on replacement.
- **P0 correctness & input/audio**: Made `?demo` yield cleanly (`let demoActive = DEMO` with damped `demoSway`) and unlock audio on real gameplay gestures (gated away from Mute and modifier/non-game keys); prevented cold `M`/Mute button from instantiating `AudioContext` (unmuting calls `audioInit()`); added `cancelScheduledValues` before `setTargetAtTime`; replaced `setTimeout` in `sfx('cash')` with WebAudio `t + 0.055`; added `visibilitychange` audio suspend/resume; added `P` pause (separate flag so `window.__btdInfo` schema stays exact), desktop shortcuts (`U` upgrade, `S`/`Backspace` sell, `T` target), `e.repeat` + modifier guards, and `blur`/`pointercancel` input clearing.
- **Mobile (`390×844`) & desktop (`1280×720`) UX**: Added `viewport-fit=cover`, `overscroll-behavior: none`, `canvas { touch-action: none }`, and `#sa` safe-area probe feeding `computeLayout`; synced `PR` (capped `<= 1.5` mobile, `samples: initMob ? 0 : 4`), `composer.setPixelRatio(PR)`, `hudTex` disposal on canvas resize, `ctx.setTransform(hp, 0, 0, hp, 0, 0)` (no double-DPR scaling), `>= 10 CSS px` Canvas HUD font floor, `>= 44×44` portrait hit targets (non-overlapping `restart`/`mute`/`speed`/`nextWave`/`cards`/`selClose`/`selTarget`/`selUpgrade`/`selSell`), compact 1-line upgrade `desc` in mobile `selBar`, extra portrait clearance below row 2 for title/banners, and touch drag-to-place ghost + range ring offset `+1.6` screen-up (`z - 1.6`) committing on `pointerup`.
- **Graphics & homage**: Added gentle sky drift/bob on the 3 perimeter clouds, 3-note ascending wave-clear fanfare (`sfx('wave')`), micro-shake on Ceramic cracks/pop, and Ninja Kiwi '07 toasts (`"HEAVY METAL!"` on first Lead pop outside demo; `"NINJA KIWI MASTER · ZERO LEAKS!"` on 0-leak victory).
- **Invariants & verification**: Preserved `lives=100, cash=650, wave=0`, 15 `WAVES`, exact `BLOONS` RBE (`red:1..ceramic:56`), immunities (`black` `expImm:1`, `white` `freezeImm:1`, `lead` `sharpImm:1, freezeImm:1`, `rainbow→[black,white]`, `ceramic` 10 HP / 3 cracks), 5 `TOWERS` + upgrades, 80% sell refund, `canPlace`, `hitIds` split protection, and exact `window.__btdInfo` schema. Verified `three@0.188.0` import map, `window.__ready = true`, `toneMapped: false`, `renderer.clearDepth()`, `node --check` exit `0`, and `27,235 B` gzip (`3,075 B` under `30,310 B`).

## AAA Upgrade Pass (2027-01-01)

### Change / Preserve / Proof
- **Change (owned paths only)**: `x/flash-bloons-td/index.html`, `x/flash-bloons-td/NOTES.md` (capture regenerated `media/flash-bloons-td.*` and `tmp/`).
- **Preserve**: 100% of authentic Stage-1 Flash invariants (`lives=100, cash=650, wave=0`, exact RBE hierarchy `red:1, blue:2, green:3, yellow:4, pink:5, black:11, white:11, lead:23, rainbow:23, ceramic:56`, Black explosion-immune, White freeze-immune, Lead sharp/freeze-immune, Ceramic 10-HP 3-crack shell splitting into 2 Rainbows, Rainbow splitting into Black+White, 5 classic towers + Path A classic names/costs/stats, 80% sell refund, `First / Strong / Close` target priority), `window.__btdInfo` compatibility, `window.__ready = true`, `R` restart, `M` mute, `P` pause, `?demo` self-playing showcase, and `<= 30.0 KB` gzip9 (`30,133 B`).
- **Proof**:
  - `node tools/capture.mjs flash-bloons-td` → `ok: true`, `errors: []`, `warnings: []`, `fps: 56.6` (AMD Radeon iGPU), `htmlGzip: 30133` (`29.4 KB`), `mp4Bytes: 2103005`, `gifBytes: 2238969`.
  - Non-`?demo` Playwright playtest at `1280×720` desktop & `390×844` mobile (`hasTouch: true`) → `ok: true`, `0` errors, `0` warnings, `0` desktop overlaps, `0` mobile overlaps; all 13 checks passed (init & RBE incl. `moab:424`, placement validation, 2-tier Path A/B upgrades + target cycle + 80% sell refund, Wave 1 `$114` exact, Twin Canyon switch, `R` reset, `shared/daily-seed.js` widget toggle, Wave 8 Black immunity, Wave 9 White immunity, Wave 10 Lead immunity + Super Laser pop, Wave 13 Ceramic split, Wave 15 MOAB boss spawned `200/200`, mobile touch build/select/inspector).

### AAA Upgrades Shipped
- **UI Archetype — Compact Corner Tactical HUD + Floating Tower Inspector Card**: Replaced full-canvas bottom card wall with frosted glass HTML/CSS corner HUD (`#tl`, `#tr`, compact 5-tile `#dock`, lazy-loaded `lucide@0.469.0` icons), contextual `#insp` card that opens **only** when placing or selecting a tower (with `●○` pips for Path A & Path B), and **zero permanent bottom pill wall in `?demo`** (only crisp canvas-baked editorial title card + boss bar + compact corner telemetry).
- **Sculpted Beveled Hero Towers & Layered Foliage**: Upgraded pedestals (`LatheGeometry`), Dart Monkey (`CapsuleGeometry` torso + T2 gold crossbow), Tack Shooter (`RoundedBoxGeometry` chamfered housing + spinning razor blades), Bomb Tower (`RoundedBoxGeometry` shields + flanged mortar barrel recoil + core glow), Ice Tower (faceted crystalline obelisk + orbiting shards + permafrost halo), and Super Monkey (caped hero silhouette + dual-core crimson/plasma beams). Replaced cone-stack lollipop trees with multi-puff broadleaf foliage clusters (shared materials) and desert saguaro cacti on Twin Canyon.
- **Lighting & Color Pipeline**: `THREE.AgXToneMapping` (`exposure: 1.09`), structured sunlit meadow PMREM IBL (golden key softbox, cool sky card, dark negative-fill card, turf bounce, zenith card), `THREE.PCFShadowMap` (`1024×1024` tight frustum, `shadow.radius: 2`), `antialias: false` swapchain, `HalfFloatType` composer (`samples: 0`), and half-res `UnrealBloomPass` (`threshold: 1.22`).
- **2 Selectable Maps + MOAB Boss + 2×/3× Speed + 2-Tier Paths**: Added **Twin Canyon** (`?map=canyon` or `#mapBtn` toggle) with wind-rippled terracotta sand, basalt curbs, oasis pool, desert mesas, and clean `clearWorld()` resource disposal; **MOAB Zeppelin Boss** on Wave 15 (`hp: 200`, spinning gold propeller, 2 damage hull states, smoke trail below 50% HP, splits into 4 Ceramics, boss HP bar); **`1× / 2× / 3×` fast-forward** (`F` or button); and branching **2-tier Path A & Path B** upgrades for all 5 towers (Path A preserves classic Stage-1 names/costs/stats).
- **Shared Ecosystem Hooks**: Wired `../../shared/gallery-bridge.js` (`reportScore`, `showToast`), `../../shared/daily-seed.js` (`getDailySeed`, `isDailyUrl`, `mulberry32`, `recordDailyRun`, `copyDailyShare`, `mountReplayWidget` at `top-right-low` with 3 mutators), and `../../shared/gamepad.js` (`createGamepad` stick/d-pad cursor, LB/RB tower cycle, A/B/X/Y/Start/Select).

### AAA Review Critique & Fixes Made
1. **[CRITICAL] Inspector DOM detachment mid-wave**: Rebuilding `el.insp.innerHTML` on every pop dropped clicks on `[data-up="0"]` during frantic waves. Fixed with string-diff guard (`if (html !== lastInsp)`) so mounted buttons remain rock-solid.
2. **[CRITICAL] `Twin Canyon` hairpin self-intersections & entry cactus clip**: Tight inner bend radii folded curbs over themselves, and a perimeter cactus clipped the Entry gate. Rebuilt `Twin Canyon` spline into wide sweeping U-switchbacks and gated `addTree` to `distToTrack >= 2.15`.
3. **[HIGH] Range ring faint/missing visibility**: Switched `mkRing` to explicit `transparent: true`, `renderOrder = 2`, and `y = 0.17/0.18` so the golden/green/red range circle cleanly clears curbs at `y = 0.15`.
4. **[MEDIUM] `MOAB` hull UV orientation & boss bar legibility**: Rotated canvas `"MOAB"` lettering 90° to align lengthwise along the `LatheGeometry` dirigible hull, lifted demo boss bar font to `11px`, and moved MOAB to lead Wave 15 so the boss appears immediately.
5. **[MEDIUM] AMD iGPU frame pacing & desert sand texture**: Shared tree/foliage/cactus materials (eliminating ~108 duplicate materials), throttled `?demo` canvas `hudTex` uploads to actual number changes, tightened `1024×1024` shadow frustum (`fps: 51.5 → 56.6–58.8`), and replaced vertical mowed stripes on `Twin Canyon` with horizontal wind-rippled sand strata.

### Final AAA Rubric Scores
- **Hook in 5 s**: 4.8 / 5
- **Feel/juice**: 4.7 / 5
- **Clarity**: 4.8 / 5
- **Performance/robustness**: 4.8 / 5 (`56.6 fps` AMD iGPU, `0` errors, `0` warnings, `29.4 KB` gz)
- **Craft**: 4.7 / 5
- **Average**: **4.76 / 5** — Status: **`shipped`**
