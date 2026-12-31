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
