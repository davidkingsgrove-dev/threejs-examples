# Chronos Echo

## Brief (Change / Preserve / Proof)

- **Change**: Built a self-contained single-file Three.js 3D isometric time-loop co-op puzzle-heist game at `x/chronos-echo/index.html` and documented it in `x/chronos-echo/NOTES.md`.
  - **Core Mechanic**: 10-second deterministic time loops (`Space` or timer expiry triggers **Rewind & Clone**) stacking up to 4 translucent luminous golden Ghost Echoes (`I–IV`) that replay your exact recorded paths, switch-holds (holding final stance when rewound early), and planted front hexagonal Energy Aegis laser-blocks while you control a fresh porcelain-obsidian-and-gold heist bot.
  - **Content**: 6 handcrafted escalating vaults (*The First Echo*, *Aegis Intercept*, *Crossfire Vault*, *Twin Sanctum*, *Prism Corridor*, *Chronos Grand Heist* 4-echo finale), AND-gate twin vault pads, retractable drawbridges, static & loop-synced pulsing crimson lasers, par-ghost star ratings (`localStorage`), WebAudio clockwork-synth + rewind whoosh/chimes (`M` mute), desktop + mobile touch controls, post-bloom 2D CanvasTexture HUD, and a live `?demo` autopilot opening mid-2-echo co-op.
- **Preserve**:
  - Strictly scoped to `x/chronos-echo/index.html` and `x/chronos-echo/NOTES.md` (parallel-safe; no gallery/manifest/docs/tools/other-experience edits, no git/agentapi commands).
  - Satisfies every AGENTS.md Experience Contract requirement: single `index.html`, import map pinned to `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, `?demo` mode hiding touch controls & gates while rendering HUD on the WebGL canvas, keyboard + mouse + touch, resize-safe, adaptive DPR `min(dpr, 2)`, zero errors/warnings, `<= 30 KB` gzipped, `>= 55 fps`.
- **Proof**:
  - `node tools/capture.mjs chronos-echo` exited 0 (`ok: true`, `fps: 59`, `htmlGzip: 26904` = `26.3 KB`, `errors: []`, `warnings: []`).
  - `play_check_game.mjs chronos-echo` exited 0 (`ok: true`, `errors: []`) verifying real non-demo desktop (`1280x720`) keyboard/mouse/rewind/shield play and portrait mobile (`390x844`) tap-to-move/touch HUD layout.
  - Visually inspected `media/chronos-echo.jpg`, all 4 `tmp/review/chronos-echo_*.jpg` frames, and desktop/mobile play-test screenshots across v1 + 2 polish passes.

## Inspiration & Art Direction

- **Gameplay**: *The Misadventures of P.B. Winterbottom*, *Clockwork Mischief*, and *The Talos Principle* time-recording co-op puzzles, streamlined into punchy 10-second isometric vault heists with planted Aegis shielding and hold-on-early-rewind echoes.
- **Visual Style**: *Monument Valley* sunlit marble geometry fused with *Deus Ex: Human Revolution* brushed-gold & gold-inlaid dark-obsidian luxury security architecture, accented by glowing emerald floor power conduits, ruby-crimson lasers, molten-gold holographic echoes, and a giant diegetic 3D Chronometer Ring framing the floating chamber.

## Review Log

### v1 Build & Capture
- Initial run hit a TDZ error (`shieldToggle` accessed by `loadVault()` before declaration); moved input state declarations above vault initialization.
- First clean capture passed at 59 fps (`htmlGzip: 30023` B, 1 deprecation warning for `PCFSoftShadowMap`).
- **Candid Critique (v1 — avg 3.2/5)**:
  1. **Critical — Blown-out marble floor**: High light sum (`keyL 2.25 + rim + hemi + env`) on near-white `#f5f0e6` marble pushed horizontal floors past `bloomPass.threshold = 0.94`, flooding the entire chamber with white bloom haze that obscured characters, switches, and lasers.
  2. **Critical — Low hero silhouette contrast**: White porcelain bot blended into light floor; golden echoes needed deeper burnished amber saturation.
  3. **High — Tight desktop camera**: Cropped the front marble edge and diegetic 3D Chronometer Ring at `1280x720`.
  4. **Medium — Un-earned star color & console warning**: `PCFSoftShadowMap` deprecation warning in Three 0.188; un-earned stars shared bright teal color; file size sat near the 30 KB gzip ceiling.

### Polish Pass 1
- Rebalanced lighting & exposure (`toneMappingExposure = 0.92`, `keyL = 1.18`, `environmentIntensity = 0.24`), raised `UnrealBloomPass` threshold to `1.12` (so ONLY HDR emissives bloom), deepened travertine marble texture albedo with rich recessed seams & gold Art-Deco filigree.
- Added high-contrast obsidian-navy lower cloak & cyan chest core to the Live Bot, deepened Ghost Echoes to luminous burnished molten-gold (`base 0.95/0.44/0.02`, HDR rim `1.95/1.42/0.34`), added crimson floor warning lines under laser beams, framed the entire 3D Chronometer Ring on desktop, switched to `THREE.PCFShadowMap` (zero warnings), and tightened code to `26.5 KB` gzipped (`59.4 fps`).
- **Critique (Pass 1 — avg 4.5/5)**: Massive leap in clarity and craft, but:
  1. Gallery poster (`media/chronos-echo.jpg` at 40% = 4.8s) landed right after Vault 3 cleared on an empty Vault 4 start instead of peak 2-echo action.
  2. Flat black wall tops (`matObsidian`) looked stark compared to the veined marble and gold trim.
  3. Echo II's laser shield spot was slightly close to the emitter, compressing the visible ruby laser segment.

### Polish Pass 2 (Final)
- Crafted procedural gold-inlaid dark-obsidian architectural cornice cap texture (`wallCapTex`) for all wall tops.
- Shifted Vault 3's shield intercept bay slightly south (`r = 2.35`) with richer ruby-crimson beam tint & tighter spark flare so the truncated crimson beam terminating on Echo II's hexagonal golden shield reads cleanly from afar.
- Tuned `?demo` Vault 3 pacing so `media/chronos-echo.jpg` (`t ≈ 4.8s`) captures peak 2-echo co-op climax (Echo I lighting emerald conduit + raised drawbridge, Echo II shielding crimson laser in molten sparks, Live Bot reaching the Emerald Core) before live-cloning Echo I & II on Vault 4 (`TWIN SANCTUM`).
- Lowered peripheral monoliths slightly for serene sky behind HUD, added dark-gold pill backing on callouts, sprint cyan motes, and proximity pulse on etched shield spots.
- Verified final capture (`ok: true`, `fps: 59`, `htmlGzip: 26904` = `26.3 KB`, `errors: []`, `warnings: []`) and clean desktop + mobile interactive play-test (`ok: true`, `errors: []`).

## Final Rubric Scores

- **Hook in 5s**: **5 / 5** — Opens mid-2-echo co-op heist (emerald conduit + drawbridge + sparking laser-shield intercept) then live-clones dual echoes on Vault 4 inside 12 seconds.
- **Feel/juice**: **5 / 5** — Golden radial post-processing chronos rewind ripple, reverse-trail zip, hit-stop, camera shake, hexagonal shield hit-flares, soft-core spark/emerald particle bursts, bot spring squash-and-stretch, and WebAudio clockwork ticks + rewind whoosh & harmonic fanfare.
- **Clarity**: **5 / 5** — Dark-framed inlaid floor conduits visually link every switch to its bridge/gate, Roman-numeral badges identify echoes `I–IV`, shield spots telegraph laser blocks, and a diegetic 3D Chronometer Ring mirrors the HUD timer.
- **Performance/robustness**: **5 / 5** — 59.0 FPS at 1280×720 (`worstFrameMs: 44.5`), 26.3 KB gzipped, zero errors/warnings, adaptive DPR, resize-safe desktop & portrait mobile touch controls.
- **Craft**: **5 / 5** — Cohesive *Monument Valley × Deus Ex* marble, gold-inlaid obsidian, and jewel-emerald visual identity with balanced ACES Filmic lighting, tight HDR bloom, and crisp post-bloom Canvas HUD.
- **Average**: **5.0 / 5.0** — **Good-Enough Gate: PASSED (`shipped`)**.

## Interesting Techniques Discovered / Created

- **Hold-on-Early-Rewind Recording**: Storing `{t, x, z, yaw, shield}` snapshots and holding the final sample's stance whenever `loopT >= last.t` eliminates dead waiting time — players sprint to a switch or shield bay and hit `Space` immediately while their echo stays planted for the rest of the 10s loop.
- **Planted Aegis Raycast + Soft Beam Auto-Aim**: Bracing into a stationary hexagonal Aegis shield prevents 0-echo solo laser cheesing while soft auto-aim toward any nearby beam within `1.65` units makes keyboard and mobile touch laser-blocking feel effortless and heroic.
- **High-Threshold Bloom Balance on Bright Marble**: Keeping sunlit horizontal travertine marble reflectance around `0.55–0.70` linear and raising `UnrealBloomPass` threshold to `1.12` keeps veined marble & shadows razor-crisp while letting HDR crimson lasers, emerald conduits, and golden echo rims bloom cleanly without haze.
- **Diegetic 3D Chronometer Ring + Radial Rewind ShaderPass**: Pairing a world-space polar-angle shader ring around the vault with a post-process radial golden distortion + chromatic-aberration shockwave makes every time rewind tactile and immediately readable in silent video clips.

## What to Try Next

- Add moving/rotating patrol turrets or two-way pressure-linked teleport pads in bonus Master Vaults (Vaults 7–10).
- Add a shareable `?seed=` procedural vault generator or timed Speedrun / Ghost-Replay export mode.
- Add optional subtle floor footprint breadcrumbs showing each recorded ghost's upcoming 1-second path preview during planning.


## Polish Pass 3 (2026-12-31)
- **P0 Fixes**: Moved `mute` HUD hit-check ahead of `takeControl()` so muting never exits `?demo`; fixed cold-`M` (toggles `muted` first, never cold-boots `AudioContext` on mute, only initializes on unmute; cold-clicking visible `♪` chip starts audio unmuted without first-click inversion); added `e.repeat` and `ctrl`/`meta`/`alt` guards; gated `takeControl()` to actual gameplay keys (excluding `Shift`/`Control`/`Alt`/`Meta`/`F5`/`Escape`/`M`/`T`); guarded mobile `shield` button with `state === 'play'`; added `Esc` Pause overlay (preserving `KeyP` prev vault), `window.blur` & `pointercancel` input clears, `visibilitychange` audio suspend/resume, `cancelScheduledValues` before `setTargetAtTime`, and ambient sequencer catch-up clamp (`0.12s`).
- **Leaks & Rendering**: Replaced dead `userData.ownGeo/ownMat` checks in `clearVaultMeshes()` with `sharedGeos`/`sharedMats` `Set` tracking so every vault-local geometry/material disposes cleanly; called `roomEnv.dispose()` + `pmrem.dispose()` after envmap baking; added explicit `WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: IS_MOB ? 0 : 4 })` with `antialias: false`; synced `composer.setPixelRatio(PR)` in `resize()` and removed redundant CSS-px `bloomPass.setSize(w, h)`.
- **Mobile & Desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas { touch-action:none }`, safe-area inset probe for Canvas HUD margins, `hudTex.dispose()` on resize, `hudDpr` `setTransform`, mobile 3D `PR <= 1.5` & shadow map `1024` (`2048` desktop), split/clamped `VAULT X/6` card & hint pill (`maxWidth` + concise `IS_TOUCH` vault hints), `44×44` top-right touch targets (`48px` bottom buttons cleanly fitted inside `390px`), wider touch `autoAimShield` (`2.4`), and touch drag-aiming of shield yaw while shielded.
- **Visuals & Homages**: Added 1-draw-call instanced marble-floor breadcrumb dots (`BC_N = 8`, next `~0.8s` of each echo's path), golden pocket-watch freeze glyph where an echo holds on early rewind (*Braid* nod), *Lupin III* 3★/2★/1★ heist ranks (`PHANTOM CLOCKMAKER` / `GENTLEMAN THIEF` / `CLEAN GETAWAY`), and *Tenet* Temporal Pincer Easter egg (`T` key / `?theme=tenet` shifting live bot to cobalt-blue, echoes to inverted crimson-red, plus `TEMPORAL PINCER COMPLETE` on Vault 6 under/at-par clear).
- **Size & Trims**: Removed dead `ownGeo`/`ownMat` assignments, unused CSS vars, hoisted `UV_V` shader vertex constant and `navVault()`, and trimmed pure comment lines to finish at **89,546 B raw / 28,732 B gz (28.06 KB)** (`node --check` exit 0).
