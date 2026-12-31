# Neon Prism Sniper (`ricochet-billiards`)

## Brief — Change / Preserve / Proof

### Change
- **Owned paths**: `x/ricochet-billiards/index.html` and `x/ricochet-billiards/NOTES.md` (plus capture outputs `media/ricochet-billiards.*` and `tmp/` via `tools/capture.mjs`).
- **What it is**: Single-file Three.js 3D luxury trick-shot ricochet puzzle game set on a dark-obsidian, velvet-slate, and brushed satin-brass gallery tabletop illuminated by architectural downlights.
- **Core gameplay**:
  - One single shot per puzzle to shatter every faceted glowing ruby crystal target in a piercing domino chain.
  - Drag anywhere on the felt (or `A`/`D`, arrows) to aim the precision Plasma Striker with a live, deterministic **Multi-Bounce Trajectory Preview** (100% shared physics through brass rails, rotated mirrors, cyan 45° beam splitters, violet/amber warp portals, dark gravity wells, and moving shield gates).
  - Click/drag any brushed-silver **Mirror Pillar** directly on the felt (or `Tab` + `Q`/`E`, or mobile hold buttons) to rotate its angle in real time.
  - Press `Space` / `Enter` / Fire button (or tap Striker) to unleash a luminous Trick-Shot Orb with dynamic 3D ribbon trails, micro hit-stop, camera shake/FOV punch, floating trick-shot callouts, escalating pentatonic marimba & glass-shatter WebAudio SFX (`M` mutes, gesture-gated), and a cinematic **0.33x Slow-Mo Final Target Shatter** with tumbling 3D faceted ruby shards and feathered GLSL shockwave rings.
  - 8 handcrafted, mathematically verified escalating puzzles (`I. Golden Bank` through `VIII. Prism Finale`) with Par/Star tracking and `localStorage` best score, `R` instant zero-reload shot reset, and bespoke 90°-oriented portrait framing on mobile (`390x844`).
  - `?demo` attract mode showcases smooth mirror rotation, beam-splitter forks, portal warps, curved gravity-well slingshots, and slow-mo shatters across multiple arenas from second 1, yielding seamlessly to any real player input.

### Preserve
- Gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences untouched.
- All Experience Contract musts verified: single self-contained HTML, `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `window.__ready = true` after first frame, adaptive DPR, resize-safe, desktop + mobile touch controls, post-bloom CanvasTexture HUD, zero console/page/request errors, `>= 55 fps`, `<= 30 KB` gzipped.

### Proof
- `node tools/capture.mjs ricochet-billiards`: `ok: true`, `fps: 59.3`, `worstFrameMs: 33.2`, `htmlGzip: 26309` (`25.7 KB`), `errors: []`, `warnings: []`.
- Interactive non-demo Playwright play-test (`play_check_game.mjs ricochet-billiards`) at `1280x720` and `390x844`: `ok: true`, `errors: []`.
- Visual inspection of `media/ricochet-billiards.jpg`, all 4 `tmp/review/ricochet-billiards_*.jpg` frames, desktop `1280x720`, and mobile `390x844` screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Art Deco luxury gallery billiards & precision optical puzzle toys (monolithic obsidian & brushed champagne-gold materiality paired with Peggle/Superhot-style final-shot slow-mo euphoria).

## Review Log

### v1 Capture & Critique (`fps: 59.2`, `27.2 KB` gz, `0 errors`, 1 deprecation warning)
1. **Mobile & desktop brass glare blowout**: `tableLamp` + `keyL` hit flat high-gloss brass rail/wall tops at the exact mirror angle for portrait mobile, causing a white bloom wash on the right edge of `390x844` and a bright hotspot on the center wall.
2. **Blocky flat-yellow walls & rails**: Solid gold boxes on wall tops looked flat and plastic rather than dark obsidian inlaid with satin brass.
3. **Callout overlap**: Center-top trick-shot callout sat directly over the top gold rail (`h * 0.13`), reducing contrast.
4. **Thick flat 2D shockwave donuts**: `RingGeometry` shockwaves looked opaque and heavy.
5. **Level 8 demo miss**: `VIII. Prism Finale` failed in `?demo` due to tight margin on the bottom-rail portal bounce.
6. **Three.js 0.188 warning**: `PCFSoftShadowMap` deprecation warning; switched to `PCFShadowMap`.

### Polish Pass 1 (`fps: 59.2`, `25.6 KB` gz, `0 errors`, `0 warnings`)
- Added procedural **brushed satin-brass texture**, sculpted **obsidian monolith walls with thin inlaid brass frame trims**, recessed continuous obsidian/brass cushion rails with corner escutcheons, and off-specular gallery key/lamp angles (`bloomPass.threshold = 0.98`).
- Built multi-faceted cut ruby crown/girdle/pavilion geometry, dark-obsidian framed brushed-silver optical mirror slabs, and custom GLSL feathered energy shockwave rings.
- Moved event callouts into a crisp dark-obsidian & gold hairline pill cleanly above the top rail (`h * 0.056`), scaled mobile HUD typography, and unified `stepOrb()` across live flight and preview.
- **Critical bug caught in Pass 1 review frames**: Inspecting `ricochet-billiards_3.jpg` + live browser trace revealed `wells.push({ ...w, g, core, acc })` shadowed gravity strength `w.g` with the Three.js `Group` variable `g`, turning orb velocity into `NaN` upon entering any Gravity Well!

### Polish Pass 2 (`fps: 59.3`, `25.7 KB` gz, `0 errors`, `0 warnings`)
- Fixed Gravity Well property shadowing (`grp` instead of `g`) and added an inward-pulsing additive gravitational pull ring to every Gravity Well — immediately restoring smooth curved slingshot previews and 100% 1-shot demo clears across all showcased arenas (`VII. Twin Prism Warp` -> `VIII. Prism Finale` -> `V. Singularity Sling` -> `IV. Warp Vault`).
- Fine-tuned `brassMat` roughness (`0.45`) and softened `rimL` (`0.64`) to eliminate the final corner rail highlight, and balanced vertical portrait framing on `390x844`.
- All 7 inspected screenshots look crisp, luxury, glare-free, and unmistakably readable on both desktop and mobile.

## Final Rubric Scores
- **Hook in 5 s**: 5 / 5 — Dramatic obsidian-and-gold gallery arena; prism forks, violet/amber portal warps, curved gravity slingshots, and slow-mo ruby shard explosions shine immediately.
- **Feel / Juice**: 5 / 5 — Micro hit-stop, 0.33x Slow-Mo Final Shatter Cam with dolly/FOV punch & chromatic aberration, 240 instanced 3D ruby shards, 520 soft-core GLSL circular sparks, feathered GLSL shockwaves, roving orb point light, rail impact flashes, and pentatonic marimba + glass-shatter WebAudio SFX.
- **Clarity**: 5 / 5 — Single unified deterministic `stepOrb()` powers both live flight and the animated color-coded Multi-Bounce Preview (with bounce-point diamonds and golden crystal lock halos).
- **Performance / Robustness**: 5 / 5 — 59.3 fps, zero console/page/request errors, zero warnings, 25.7 KB gzipped, adaptive DPR, responsive desktop + 90°-rotated portrait mobile UX.
- **Craft**: 5 / 5 — Procedural velvet-slate felt + roughness map + brushed brass + `RoomEnvironment` PMREM + off-specular gallery lighting + cut faceted rubies + custom portal vortex & gravity accretion shaders + razor-sharp post-bloom CanvasTexture HUD.
- **Average**: **5.0 / 5.0** — **Verdict: SHIPPED**

## Interesting Techniques Discovered / Created
- **Single-source deterministic `stepOrb(o, dt, tNow, maxOrbs, list, cb)`**: Sharing the exact `1/240s` fixed-step physics core between live flight (rich visual/audio callbacks) and the dotted trajectory preview guarantees 100% visual accuracy through mirrors, 45° beam splitters, warp portals, gravity-well curvature, and real-time moving shield gates.
- **90°-oriented portrait mobile camera**: On narrow viewports (`aspect < 0.82`), rotating the overhead camera along the table's `-X` axis places the Plasma Striker naturally at the bottom of the phone screen shooting upward so the 16×10 tabletop fills ~75% of a `390×844` screen while world-plane raycasting keeps touch aiming and mirror rotation completely seamless.
- **Matched albedo + roughness procedural felt**: Painting the Art Deco inlaid gold lines into both the sRGB color canvas and a low-roughness (`#484848`) specular roughness map while keeping the velvet-slate felt matte (`#dcdcdc`) creates genuine metallic inlaid gold shimmer across the felt.

## What to Try Next
- Add a shareable `?seed=` procedural Trick-Shot Endless mode (generating verified solvable mirror + portal + gravity rooms on the fly) and optional dual-striker cooperative trick-shot puzzles.

## Polish Update (`2026-12-31`)
- **Audio & input P0 fixes**: Replaced immutable `DEMO` gates in `initAudio()`/`sfx()` with mutable `auto`, ordering `takeOver()` (`stopDemo()` → `markInteracted()` → `initAudio()`) so audio unlocks cleanly after `?demo` takeover; eliminated cold-`M` `AudioContext` boot & drone pop (lazy boot, startup gain ramp, `cancelScheduledValues` + `setTargetAtTime`); kept uninitialized `#bMut` clicks unmuted (no first-click inversion); replaced `setTimeout` final chime scheduling with jitter-free WebAudio clock offsets; pre-baked one shared `noiseBuf`; added `visibilitychange` suspend/resume; added `e.repeat` and modifier-combo guards, `Escape` pause overlay, `window.blur`/`pointercancel`/window `pointerup` cleanup for `mirHold` & drags, and `stopDemo()` gating away from mute/modifiers/pause.
- **Rendering, leaks & HUD**: Added `toneMapped: false` on the post-bloom `hudScene` quad (fixing ACES-dimmed score/callouts/hint), explicit `HalfFloatType` `EffectComposer` RT with `samples: isMobInit ? 0 : 4` (`antialias: false`), `composer.setPixelRatio(PR)` (removed CSS-px `bloomPass.setSize(w, h)` overwrite), mobile `PR <= 1.5` cap, per-level geometry/material disposal (`disposeLevelGroup()`), safe-area CSS probe + `hudTex.dispose()` on resize, CSS-px `setTransform` HUD drawing with idle redraw throttling, high-contrast bottom hint pill measured `14px` above `#dock` (persists across poster window before fading), and `@media (max-width:680px)` `44px × 38px` non-overlapping touch buttons sized to fit within `390px`.
- **Feel & homage**: Added `hypot > 0.35` mirror-drag pivot deadzone, `Shift` fine-rotate on `Q`/`E`, subtle magnetic angle-snap detent (`< 0.048 rad`) with crystal-lock chime/flash, projected floating `+pts` ruby shatter popups, *Peggle*-inspired 5-note crystalline celesta motif on 1-shot 3★ clears, witty trick-shot callouts (`"NOW YOU'RE THINKING WITH PRISMS!"`, `"EINSTEIN'S BANK SHOT!"`, `"007 — LICENSE TO BANK"`), and `C` / `?felt=emerald` Monte Carlo emerald baize felt toggle (disposing previous textures).
- **Verified**: `node --check` passed (`exit 0`); exact `three@0.188.0` import map & preserved invariants (`1/240s` `stepOrb()`, 8 `LEVELS`, 0.33× slow-mo cam, 90° portrait cam, `?demo` playlist); `93,646 B` raw / `28,438 B` gz (`27.77 KB <= 30,310 B`).
- **Remaining / limits**: Static syntax/contract audit verified; visual/interactive browser capture not run per task rules (never invoke `tools/capture.mjs`).
