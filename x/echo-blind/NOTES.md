# echo-blind — Sonar Abyss

## Change / Preserve / Proof Brief

- **Change**: Built a self-contained single-file Three.js 3D deep-sea echolocation stealth-exploration game at `x/echo-blind/index.html` (and this `x/echo-blind/NOTES.md`).
  - **Core Mechanic**: Pitch-black sunken Atlantean basalt canyon (`ambient ~0.015`) dynamically illuminated by expanding spherical **3D World-Space Sonar Wavefronts** injected via shared 6-slot `uPingPos[6]` / `uPingMeta[6]` uniforms into all world geometry shaders (terrain, fluted columns, ruined arches, thermal vents, extraction gate, and Leviathan armor).
  - **Risk/Reward Stealth Loop**: Tap `Space`/Click for a **Quiet Short-Range Ping** (safe local cyan contour scan) or hold `Space`/Click to charge a **Loud Long-Range Sonar Blast** (canyon-wide electric cyan-emerald topographic illumination & golden Relic resonance echoes for ~3.4s — which also alerts blind bioluminescent **Leviathan Stalkers** to shriek back in crimson and hunt the exact coordinates where you pinged). Hold `Shift` (**Silent Drift**) to cut engines, dim exterior lights, coast behind carved basalt columns, and earn `SILENT EVASION +250`. Gather 5 Relic Shards per sector to ignite the 5 rune sockets and open the swirling **Abyssal Extraction Gate** across escalating sectors.
  - **Controls & Audio**: `WASD`/Arrows + `E`/`Q` depth + mouse drag steering + full mobile touch controls (virtual stick, Ping tap/hold, Silent toggle, `▲`/`▼` depth). Gesture-gated WebAudio submarine hydrophone pings with canyon slapback delay, depth-charge bass thump, deep whale-synth ambient drone, and Leviathan shrieks (`M` mutes). `R` zero-reload restart, `localStorage` best score/sector, `?seed=` deterministic runs.
- **Preserve**:
  - Only created/edited files inside `x/echo-blind/` (plus allowed capture outputs in `media/echo-blind.*` and `tmp/`).
  - Satisfied every `AGENTS.md` Experience Contract must-have: import map pinned to `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, skillful `?demo` autopilot with no click gate, post-bloom 2D `CanvasTexture` HUD, adaptive DPR `min(dpr, 2)`, resize-safe, `<= 30 KB` gzip, `>= 55 fps`, zero console/page/request errors.
- **Proof**:
  - `node tools/capture.mjs echo-blind` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `fps: 59.1`, `htmlGzip: 25659` = `25.1 KB`).
  - Interactive desktop (`1280x720`) + mobile (`390x844`) Playwright play-test without `?demo` exited 0 (`ok: true`, `errors: []`).
  - Visually inspected `media/echo-blind.jpg`, all 4 `tmp/review/echo-blind_*.jpg` frames, desktop `echo-blind_desk.jpg`, and mobile `echo-blind_mob.jpg` after every build and polish pass.

## Inspiration & Art Direction
- Inspired by echolocation stealth/exploration classics (*Scanner Sombre*, *Stifled*, *Subnautica* abyssal trenches) fused with Monument-Valley-style sculpted sunken Atlantean ruins and crisp arcade stealth-chase tension.
- Palette: deep abyssal indigo-black (`#01050b`), brushed brass & maritime titanium bathysphere with warm amber cockpit lantern, electric cyan-emerald sonar wavefronts & `fwidth()` laser bathymetric contours, liquid gold Atlantean Relic Shards, warm ember-orange hydrothermal vents, and volcanic crimson Leviathan acoustic shrieks.

## Review Log

### v1 Capture & Play-Test (`fps: 58.8`, `htmlGzip: 30852` / `30.1 KB`, `errors: []`)
- **Critique (demanding r/threejs & r/WebGames viewer)**:
  1. `htmlGzip` was `30.1 KB` (132 bytes over the `30 KB` ideal ceiling).
  2. `?demo` autopilot spawned with 3 Leviathans nearby and slowed during `Silent Drift` right at its ping point, resulting in hull breaches and death (`LOST IN THE ABYSS`, `SCORE 0`) plus camera clipping inside an arch pier.
  3. Leviathan dorsal fin boxes over-bloomed under ACES Filmic into flat clipped pastel-pink rectangles.
  4. Multiple overlapping additive pings (Cyan + Gold + Crimson) washed the arch into muddy yellow-beige, and world-space elevation contour stripes looked overly thick up close.
  5. Top subtitle text collided with floating event callouts, bottom demo caption collided with the controls hint, and the mobile `▼` depth button slightly touched the `PING` ring.
- **v1 Scores**: Hook 3 · Feel 4 · Clarity 3 · Perf 4 · Craft 3 → avg **3.4**.

### Polish Pass 1 (`fps: 59.0`, `htmlGzip: 25339` / `24.7 KB`, `errors: []`)
- **Implemented fixes**:
  - Replaced blocky contour bands with `fwidth()` screen-space derivative anti-aliased laser bathymetric contours (`aaLine`) and limited the horizontal sonar grid strictly to flat floor surfaces (`smoothstep(0.55, 0.92, abs(N.y))`).
  - Switched ping accumulation from muddy additive sum to dominant-hue blending (`max(sAcc, c) + 0.32 * min(sAcc, c)`).
  - Replaced boxy Leviathan dorsal fins with sculpted swept biological cones/quills + spherical lateral bioluminescent pearls in deep saturated crimson (`emissiveIntensity: 1.55`).
  - Re-spaced Leviathan patrol wings, upgraded `?demo` autopilot evasion, added initial camera obstacle pull-in, tightened code to `24.7 KB` gzipped, and fixed all HUD text and mobile touch button overlaps.
- **Critique after Pass 1**:
  1. Desktop (`1280x720`) and mobile (`390x844`) shots looked crisp and clean with zero HUD overlap, and autopilot grabbed 2 Relics (`1,700` score).
  2. **Root-cause bug spotted**: the 6-slot circular ping FIFO buffer allowed 4 Relic Resonance Echoes + 2 Leviathan Shrieks triggered by a Loud Blast to **evict the player's own cyan-emerald Loud Sonar Blast** within ~1.2s, leaving the scene overly red/dark!
  3. Midpoint-only camera check still allowed a tall basalt pillar at `t ~ 0.75` along the camera arm to occlude the left side of `media/echo-blind.jpg`.
  4. Mobile `SONAR ABYSS` title sat very close to the top-left telemetry box.
- **Pass 1 Scores**: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 4 → avg **4.4**.

### Polish Pass 2 — Final (`fps: 59.1`, `htmlGzip: 25659` / `25.1 KB`, `errors: []`)
- **Implemented fixes**:
  - **Partitioned the 6-slot sonar uniform buffer by acoustic channel**: slots `0–1` dedicated exclusively to Player Cyan/Emerald Sonar waves, `2–3` to Leviathan Crimson Shrieks, and `4–5` to Golden Relic Resonance Echoes — player waves now shine uninterrupted across the entire canyon for their full 3.4s duration!
  - Replaced midpoint camera check with an **exact 2D segment-vs-cylinder closest-point line-of-sight solver** (`resolveCamPos`), applied both pre- and post-lerp, eliminating pillar occlusion.
  - Enhanced cyan-emerald wavefront vibrancy, softened crimson vignette edges so dark ruins stay readable, sharpened autopilot vertical/lateral Leviathan dodge (earning `SILENT EVASION +250` + `1,950` score across the 12s clip), and nudged mobile portrait title down for cleaner top breathing room.
- **Visual Check Verdict**:
  - `echo-blind_1.jpg` and `echo-blind_3.jpg` look striking: crisp electric-cyan topographic contours across carved Atlantean arches, contrasting golden rotating Relics and glowing crimson Leviathan echoes, clean `SILENT EVASION +250` feedback, zero HUD collisions.
  - `echo-blind_desk.jpg` and `echo-blind_mob.jpg` frame the illuminated brass bathysphere, fluted columns, glowing Relic-in-arch vista, and responsive mobile controls cleanly.
  - Minor remaining imperfection: high overhead arch lintels (above pier cylinders) and a passing Leviathan tail can still briefly graze the chase camera lens during tight climbs (`media/echo-blind.jpg`, `echo-blind_4.jpg`).

## Final Rubric & Verdict
- **Hook in 5 s**: 4 / 5
- **Feel / juice**: 5 / 5
- **Clarity**: 5 / 5
- **Performance / robustness**: 5 / 5 (`59.1 fps`, `25.1 KB` gzip, zero errors on capture + desktop/mobile play-test)
- **Craft**: 4 / 5
- **Average**: **4.6 / 5** — **GOOD ENOUGH → SHIPPED** (`status: 'shipped'`).

## Interesting Techniques Discovered / Created
1. **Channel-Partitioned Shared World-Space `uPingPos[6]` / `uPingMeta[6]` Uniforms**: Dedicating 2 uniform slots each to player cyan sonar, predator crimson shrieks, and golden relic echoes prevents cascade-triggered echoes from evicting the player's primary scan wave while staying within a compact 6-slot shader loop across terrain, instanced columns/arches/vents, gate, and predators.
2. **Dominant-Hue HDR Sonar Blending (`max(a,b) + 0.30*min(a,b)`)**: Prevents overlapping cyan, gold, and crimson wavefronts from summing into muddy beige-white under ACES tone mapping — preserving crisp pure-hue wave intersections.
3. **Derivative Anti-Aliased Bathymetric Contours (`fwidth()`) + Acoustic Origin Relief**: Shading swept surfaces using `dot(N, normalize(pingOrigin - worldPos))` combined with `fwidth()`-stabilized elevation lines gives carved columns and arches dramatic 3D sculptural volume and razor-sharp 1.5px contours at every distance.
4. **Wavefront-Reactive Marine Snow**: Passing the shared `uPingPos` uniforms into the soft-core circular particle vertex shader makes drifting deep-sea plankton sparkle in the exact hue of every sonar pulse washing through the water volume.

## What to Try Next
- Add 3D bounding-box camera collision for overhead arch lintels so steep upward chases never graze an arch keystone.
- Add an acoustic decoy flare (`F` key) with limited charges per sector so players can actively bait Leviathans into opposite wings of the canyon.
- Add deeper sector biomes (Sector 2 sunken amphitheater with dual currents, Sector 3 volcanic rift with pulsing magma visibility).

## Polish Pass 3 — Cross-Device, Audio & Homage (`2026-12-31`)
- **Size & syntax**: `83,075` B raw / `29,588` B gzip (`28.89 KB`, under `30,310` B cap); `node --check` passed on extracted module script; exact `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `window.__ready = true`, 6-slot partitioned `uPingPos/uPingMeta`, dominant-hue blending, `fwidth()` contours, and `?demo` opening preserved.
- **P0 fixes**: Replaced the hardcoded mute hit zone with exact CSS-px `uiRects` stored during `drawHUD` (`mute`, `restart`, `pause`/`resume`, `>= 44px` tall on mobile/portrait); added `toneMapped: false` on the post-bloom `hudScene` quad material; fixed cold-`M` drone thump (`M` toggles `muted` without booting `AudioContext`, clicking uninitialized `SOUND` pill boots audio unmuted, `cancelScheduledValues` before every `setTargetAtTime`); added `e.repeat` and modifier-combo guards on hotkeys, gated `claimControl()` to gameplay gestures (not mute/modifiers), added `P`/`Esc` Pause + `window.blur` input clear + safe `pointercancel` (no accidental ping) + `visibilitychange` audio suspend/resume; disposed per-sector materials and `InstancedMesh` buffers in `buildSector()`.
- **Mobile & rendering**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, safe-area CSS probe (`#sp`) for Canvas HUD and touch margins, `hudTex.dispose()` on resize, mobile 3D `PR <= 1.5` and `hudDpr <= 1.5`, CSS-px `ctx.setTransform(hudDpr,0,0,hudDpr,0,0)` with `>= 10px` font floor and `~30 Hz` / dirty-hash HUD redraw throttling; fixed `ping`/`silent` overlap on `390×844` (`minHitGap = 5.0px`, `dn`/`up` diameter `53.0px`); anchored virtual stick dynamically to left-half touch-down inside safe bounds; switched control hints to `IS_TOUCH`; added explicit `WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: IS_MOB ? 0 : 4 })` in `EffectComposer`, removed CSS-px `bloomPass.setSize`, and added overhead arch-lintel clearance checks in `resolveCamPos()`.
- **Feel & homages**: Added hull-1 pressure creak SFX, sonar wavefront echo sparkle motes, *Hunt for Red October* `"ONE PING ONLY +500"` sector-clear bonus (`<= 3` loud blasts), *MGS*-style 2-tone predator alert chime and projected `!` diamond above hunting Leviathans, *Subnautica* deadpan Sector 2+ telemetry (`"MULTIPLE LEVIATHAN-CLASS SIGNATURES DETECTED"`), and optional `?palette=scope` vintage emerald CRT sonar mode with subtle scanlines.
- **Note**: Visual/browser capture was not run in this pass per subagent rules (no `tools/capture.mjs`); verified via `node --check`, static invariant checks, and hitbox math across `390×844`, `360×640`, and `844×390`.
