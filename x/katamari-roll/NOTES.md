# Cosmic Clump (`katamari-roll`)

## Change / Preserve / Proof Brief
- **Change**: Created `x/katamari-roll/index.html` and `x/katamari-roll/NOTES.md` — a single-file Three.js (`three@0.188.0`) 3D browser game built entirely in code (procedural merged-primitive toy town, procedural canvas textures & linear-HDR shaders, synthesized WebAudio funk-bass & xylophone SFX) featuring exponential Katamari sticky-ball growth (`18 cm -> 17.0 m+`) across a sunlit Mediterranean coastal village.
- **Preserve**: Strictly confined all file edits to `x/katamari-roll/`; zero modifications to gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, or sibling `x/*` experiences; no `git`/`agentapi` commands invoked. Full `AGENTS.md` contract compliance.
- **Proof**:
  - `node tools/capture.mjs katamari-roll` exited `0`: `ok: true`, `fps: 59.2` (`worstFrameMs: 40.8`), `htmlGzip: 26612` (`26.0 KB`), `errors: []`, `warnings: []`.
  - Non-demo interactive Playwright play-test (`play_check_game.mjs katamari-roll`) on desktop (`1280×720`) and mobile (`390×844` touch) exited `0` with `errors: []`.
  - Visual inspection of `media/katamari-roll.jpg`, all 4 `tmp/review/katamari-roll_*.jpg` frames, and desktop/mobile play-test screenshots across v1 + 2 polish passes.

## Inspiration & Visual Identity
- **Gameplay**: *Katamari Damacy* physical surface-sticking exponential growth combined with a 90-second *Size Rush* arcade loop (`Free Roll` toggle via `F`/`Tab` or HUD pill), `Space` / touch `DASH` Charge Dash burst, `R` instant fresh seeded town (`?seed=`), and `localStorage` biggest-diameter record.
- **Visual identity**: Sunlit Amalfi/Santorini coastal tabletop toy diorama — warm travertine & terracotta checkered central piazza with cobalt compass-rose medallion, basalt cobblestone avenues, miniature emerald park, pastel terracotta cottages, striped café umbrellas, colorful retro cars, harbor pier with moored sailboats, sculpted distant Amalfi islets, and shimmering turquoise shoreline-foam sea under bright `ACESFilmicToneMapping`.

## Review Log & Polish Passes

### v1 Capture & Critique (`fps: 59.1`, `28.5 KB` gzip, 1 warning)
- **What worked**: Core physical sticking, 22 procedural props, shadow-following sun, mobile HUD layout, and WebAudio groove booted cleanly with zero errors.
- **Candid critique (ranked by visible impact)**:
  1. **Blown-out ground exposure**: Pale cream piazza (`#fbf1dc`) under combined sun+hemi+rim lighting exceeded `1.0` and triggered bloom on the floor, washing out the `18 cm` star-core on desktop & mobile.
  2. **Autopilot stalled at `80 cm`**: Radial obstacle repulsion around a `1.05 m` café table & `2.68 m` lamp trapped the autopilot in a local minimum on frames 3–4 instead of showcasing giant growth.
  3. **Blurry close-up ground & heavy dash RGB split**: Single `1024 px` full-island texture was `17 cm/px` at `18 cm` scale; dash chromatic aberration (`0.014`) created distracting cyan/red fringes.
  4. **Console deprecation warning**: `PCFSoftShadowMap` triggered a `three@0.188.0` warning.
  5. **Boxy traffic cone base** looked clunky when stuck on a small ball.

### Polish Pass 1 (`fps: 59.2`, `25.8 KB` gzip, 0 errors, 0 warnings)
- Balanced sunlit Mediterranean lighting (`exposure 0.94`, `sun 1.68`, `hemi 0.50`, `bloom threshold 1.15`), deepened ground values (honey-sandstone/terracotta piazza, basalt avenues, rich park grass), added a dedicated high-res Central Piazza disc, switched to `PCFShadowMap`, cut dash aberration to `0.0024`, sleeked traffic cones, and upgraded autopilot with blocked-target filtering + progress watchdog + tangential wall-sliding.
- **Pass 1 visual inspection caught**:
  1. `SIZE UP!` tier banner overlapped `"COSMIC CLUMP"` in frame 1 and touched `"×38 CLUMP COMBO!"` on poster/frame 2.
  2. Demo growth reached `22.0 m` cap too early (frame 3), and a `0.78×` inner core sphere visually swallowed houses at giant scale.
  3. Distant islets looked overly geometric (1 cylinder + 1 cone), shockwave rings were chunky at 20 m scale, and desktop play-test hit a `34 cm` pot right ahead of spawn.

### Polish Pass 2 — Final (`fps: 59.2`, `26.0 KB` gzip, 0 errors, 0 warnings)
- Upgraded Central Piazza texture to `2048×2048` (`1.5 cm/px`) for razor-sharp close-up compass lines on `390×844` mobile.
- Separated HUD zones cleanly: suppressed tier banners during initial title fade (`introFade > 0.2`), tightened banner position (`H * 0.145`) and combo text (`×N COMBO!`) so zero HUD elements ever collide.
- Tuned inner core ratio (`0.95 -> 0.58` as diameter grows) + deeper radial outward bristling + smooth diminishing growth above `7.5 m`, producing an ideal 12 s demo arc across all 4 frames (`62 cm` -> `2.19 m` -> `2.68 m` poster -> `11.2 m` house/tree clump -> `17.0 m` harbor lighthouse & sailboat clump!).
- Sculpted Amalfi-style layered hillside islets with tiny hilltop villas & cypresses, sleeked shockwave rings (`0.88..1.0`), clamped max particle point size (`48 px`), and arranged immediately-edible coins & dice along the spawn arc so desktop play-test immediately clumps `20 cm` (`×2 COMBO!`).

## Final Rubric Scores & Verdict
- **Hook in 5 s**: `5/5` — Immediate tactile sticking & breathtaking 12 s scale journey from `62 cm` duck/coin ball to `17.0 m` cottage/lighthouse clump.
- **Feel / juice**: `5/5` — True slip-free quaternion rolling, magnetic snap-pop overshoot, squash-and-stretch recoil, micro hit-stop, camera shake & FOV punch, soft-core circular particles, Charge Dash streaks, and 122 BPM funk-bass + ascending pentatonic xylophone WebAudio.
- **Clarity**: `5/5` — Crisp circular Katamari Size Gauge with 5-tier progress pips, on-ground magnetic reach ring, immediate welcome coin arc, `TOO BIG! NEED Xm` feedback, and clean desktop + mobile HUD.
- **Performance / robustness**: `5/5` — `59.2 fps` (`40.8 ms` worst frame), `26.0 KB` gzip, zero console/page/request errors and zero warnings across capture, `1280×720` desktop, and `390×844` mobile touch.
- **Craft**: `4/5` — Cohesive sunlit Mediterranean palette, `2048 px` compass piazza, scale-following texel-snapped shadows, 23 distinct procedural multi-part props, and shoreline-foam ocean shader (minor low-poly primitiveness on close-up cars/houses keeps it a humble 4).
- **Average**: **`4.8 / 5`** — **Verdict: `shipped`**.

## Interesting Techniques Discovered / Created
- **Scale-Following Texel-Snapped Sun Shadows**: Dynamically scaling the directional shadow camera frustum (`shSpan = clamp(visDiam * 9.5 + 8, 8.5, 98)`) and snapping its target to `(shSpan * 2) / 1536` texels gives razor-sharp, shimmer-free soft shadows across a **100× scale span** (from `18 cm` dice to `17 m` cottage clumps!).
- **Dual-Layer Instanced World + Bounded Local-Space Crust**: Rendering ~660 world props via 23 dynamic `InstancedMesh`es (`frustumCulled = false`), transforming absorbed items into `ballSpin`'s inverse quaternion frame with slight radial outward slerp (`tall` props bristle heroically!), and retiring deeply buried sub-crust items above `135` stuck meshes keeps draw calls low while preserving authentic relative scale.
- **Dedicated High-Res Piazza Decal Overlay**: Layering a `2048×2048` (`1.5 cm/px`) central piazza disc at `y = 0.008` over the full-island map eliminates close-up texture blur at `18 cm` without wasting texture memory on distant cliffs.

## What to Try Next
- Moving harbor sailboats and cruising toy cars along the ring boulevard so players can chase down rolling traffic.
- Optional "Cosmic Star-Making" finale where the finished Katamari launches into the night sky to become a constellation.
- Stepped multi-tier hillside terrace ramps overlooking the harbor with downhill speed-boost physics.

### Polish Pass (2026-12-31 — `29.16 KB` gzip, P0/Mobile/Homage Hardening)
- **P0 / Audio / Input**: Clamped `scheduleGroove()` catch-up (`if (nextBeat < AC.currentTime - 0.15) nextBeat = AC.currentTime + 0.05;`) to prevent queued note bursts on unmute/resume/restart; cold-`M` now toggles `muted` without booting `AudioContext`/`setInterval` (clicking uninitialized `♪` chip starts unmuted, no first-click inversion), smooth `cancelScheduledValues` + `setTargetAtTime`, and `visibilitychange` suspend/resume; added `e.repeat` guards on `M`/`P`/`Esc`/`R`/`F`/`Tab`, modifier-key ignores, gameplay-key-only `takeManualControl()` (Mute stays inside `?demo`), `P`/`Esc` Pause overlay, `0.5s` finish-card grace lock (`doneT > 0.5`), `window.blur` key-clear, `pointercancel`, `renderer.clear()` / `renderer.clearDepth()`, and `pmrem.dispose()`.
- **Mobile (`390×844`) & Desktop (`1280×720`) UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, canvas `touch-action:none`, and CSS safe-area probe (`#sap`) lifting top HUD and bottom `DASH!` above notches/home bars; moved HUD rendering to CSS pixels (`setTransform(hudDpr,0,0,hudDpr,0,0)`), added `hudTex.dispose()` on resize, synced `composer.setPixelRatio(PR)`, removed CSS-px `bloomPass.setSize(w, h)`, capped mobile `PR <= 1.5` and shadows `1024`, expanded top-right `mode`/`reset`/`mute` pills to `>= 44×44 CSS px` (`gap 10px`, `±4px` hit pad => zero overlap, `12px` gauge gap at `390px`), and switched touch hints / finish CTA to `IS_TOUCH`.
- **Graphics & Homage**: Added explicit `HalfFloatType` `WebGLRenderTarget` (`samples: isMob ? 0 : 4`, `antialias: false`); animated cruising roundabout (`r=19.5`) & outer-boulevard (`r=46`) retro cars plus sailing/bobbing harbor boats; added collectible Tier-4 *Porco Rosso* Crimson Seaplane bobbing in the bay (`(-19, 63)`), tiny golden royal crown on starting core, deadpan *King of All Cosmos* finish critiques by star rating, and upbeat 6-note brass horn fanfare on breaking `GOAL_DIAM` (`14.5m`).
- **Verification**: `node --check` passed (`SYNTAX_OK`), `gz = 29,859 B` (`29.16 KB <= 30,310 B`, `451 B` margin), exact `three@0.188.0` import map, `touch-action:none`, `window.__ready = true`, no broken GLSL `#ifdef`, mathematically verified zero hitbox overlap across `390×844` (with/without notch) and `1280×720`. Not visually re-captured (capture tool forbidden for this task).
