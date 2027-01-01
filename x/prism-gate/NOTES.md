# Prism Gate (`prism-gate`)

Sister experience to [`missile-tunnel`](../missile-tunnel/) keeping the same pure geometric-cutout reflex-threading soul & escalating per-level speed — reinvented in a completely different spatial format: an **open sunlit infinite mirror-floor horizon** where you glide laterally and snap-roll a sculpted ivory-and-gold prism blade (`0° / 45° / 90° / 135°`) through towering matte-obsidian monoliths with chamfered brushed-gold cutouts.

## Brief (Change / Preserve / Proof)
- **Change**: Build `x/prism-gate/index.html` (self-contained `three@0.188.0` WebGPU + TSL), this `NOTES.md`, media captures (`media/prism-gate.mp4|.jpg|.gif`), and register both `missile-tunnel` & `prism-gate` in `docs/BACKLOG.md`, `experiences.json`, `docs/LOG.md`, and `docs/HANDOFF.md`.
- **Preserve**: Do not touch or stage unrelated concurrent WIP files in the workspace, root `index.html`, `tools/capture.mjs`, `AGENTS.md`, or other `x/*` experiences. Satisfy every Experience Contract rule (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, DPR ≤ 2, `R` instant restart, `M` mute, gesture-gated audio, 0 console errors, ≥ 55 fps, ≤ 30 KB gzip, distinct non-pill UI archetype).
- **Proof**:
  1. `node tools/capture.mjs prism-gate --seconds 14` verifying `ok: true`, `errors: []`, `warnings: []`, `fps >= 55`, compact gzip size, plus visual inspection of `media/prism-gate.jpg` and all 4 `tmp/review/prism-gate_*.jpg` frames.
  2. Non-`?demo` Playwright playtest at `1280×720` (desktop) and `390×844` (mobile touch) driving lateral steering, click/Space/Q-E `45°` blade roll snaps, exact 7-point rotated blade collision & safe passage, level speed acceleration, `⌘K` (`ninja-keys`) command palette, `M` mute, `R` restart, and inspecting screenshots.

## Format Contrast vs. Missile Tunnel
- **Missile Tunnel**: Enclosed white circular tunnel · invisible 1st-person POV · 2D XY steering · Red-on-White Swiss viewfinder + Lucide rail.
- **Prism Gate**: Wide-open sunlit mirror-floor horizon · sculpted 3rd-person ceramic-and-gold blade with twin corkscrew wingtip ribbons & live planar reflections · lateral glide (`X`) + crisp `45°` snap-roll angle matching (`0° / 45° / 90° / 135°`) through towering obsidian monoliths with brushed-gold cutouts, sliding tracks & rotating aperture rotors · Editorial HUD + live 45° protractor + `ninja-keys` (`⌘K`) command palette.

## Review & Polish Log

### v1 Capture & Desktop/Mobile Playtest Critique (as an r/threejs viewer)
- v1 ran cleanly (`59.3 fps`, `22.2 ms` worst frame, `0` errors / `0` warnings, `20.7 KB` gz), and mobile touch drag + tap snap-roll worked immediately.
- **Issues found by inspecting screenshots & telemetry**:
  1. **Passed monoliths occluded the chase camera (`z = +7.6`)**: between `z = 0` and `z = +7.6`, passed dark monolith walls temporarily blocked the view of the blade and sunlit horizon.
  2. **Wingtip ribbons looked chunky/kinked** right behind the blade near the camera edge.
  3. **Flat monolith facades & washed morning sky**: monolith walls needed vertical architectural fluting and richer warm-blue-to-champagne sunlit sky contrast + flanking horizon obelisks.
  4. **`ninja-keys` hotkey double-fire**: passing `hotkey: 'm'` to `ninja-keys` fired both the palette shortcut and the global `window` listener on a single `M` press.

### Polish Pass 1
- Added a **TSL world-space golden dissolve plane (`step(positionWorld.z, 0.95)` + golden rim glow)** to both monolith materials so passed walls vaporize crisply right behind the blade, giving 100% unobstructed horizon & blade visibility on every frame!
- Added fluted architectural slate TSL seams to monolith walls, richer blue-to-champagne HDR sky moods (`Morning Ivory`, `Rose Alabaster`, `Golden Dusk`, `Platinum Twilight`), flanking mirrored horizon obelisks, brighter porcelain-white blade surfaces, and silky relaxed gossamer wingtip ribbons (`hw = 0.032`) that fade cleanly to zero before reaching the chase camera (`z = 1.2..5.2`).
- Removed duplicate `hotkey` bindings from `ninja-keys` so `M`, `P`, `R`, `1–9` fire cleanly once.

### Polish Pass 2 (Final)
- Upgraded flanking obelisks to sharp pyramidal Monument-Valley spires placed wider (`x = ±18.5..32`) so they never cross top-left/top-right HUD numerals.
- Thinned the gate-pass golden shockwave ring (`1.82..1.875`) with gentle forward drift, added soft contrast halo behind top HUD numerals so `LVL` & `VELOCITY` stay crisp even when a close monolith rises behind them, and checked `ninjaEl.visible` alongside `opened`.
- Final verification: `ok: true`, `errors: []`, `warnings: []`, **`58.8 fps`**, `worstFrameMs: 20.9 ms`, `htmlGzip: 22,353 B` (`21.8 KB`), desktop `1280×720` & mobile `390×844` playtests both `errors: []`.

## Rubric Scores (Final)
- **Hook in 5 s**: **5/5** — Instant Monument-Valley sunlit mirror horizon, sculpted ceramic-and-gold blade weaving gossamer helical ribbons through towering fluted obsidian monoliths with brushed-gold cutouts & razor-sharp floor reflections.
- **Feel / juice**: **5/5** — Tactile damped-spring `45°` snap-rolls, live cyan→gold alignment lock-on glow on blade/floor/protractor, expanding golden pass rings, mirrored golden shatter shards, Lydian stereo chimes & level-driven sky mood transitions.
- **Clarity**: **5/5** — Unmistakable sky-lit gold cutouts against dark obsidian walls, live bottom-center 45° angle protractor matching blade vs upcoming slot, clean editorial typography & `⌘K` (`ninja-keys`) command palette.
- **Performance / robustness**: **5/5** — Native WebGPU + TSL (`three@0.188.0`) at `58.8 fps` (`20.9 ms` worst frame), `0` errors / `0` warnings, exact 7-point swept rotated-blade collision, smooth one-thumb mobile drag+tap controls.
- **Craft**: **5/5** — True zero-artifact mirrored world (`scale.y = -1` beneath translucent Fresnel travertine TSL glass floor), world-space TSL golden dissolve wipe behind blade, distinct non-pill editorial UI archetype, `21.8 KB` gzip single file.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered / Created
- **Zero-FBO Planar Mirror World (`scale.y = -1`) + Explicit Transparent RenderOrder + Fresnel TSL Travertine Floor**: By enforcing `y >= 0` on all gameplay geometry (`BLADE_Y = 2.15 > W_HALF = 1.44`, monoliths seated on `y = 0`), mirroring opaque + `renderOrder=1` transparent trails underneath a `renderOrder=2` Fresnel translucent stone-glass plane gives 100% artifact-free live reflections of monoliths, blade, corkscrew ribbons, shockwaves, and bouncing shards at 59 fps with zero extra render targets.
- **TSL Golden Dissolve Wipe Plane Behind Chase Hero (`step(positionWorld.z, 0.95)`)**: Completely eliminates 3rd-person chase-camera wall occlusion in high-speed monolith runners without moving the camera inside the blade, adding a sleek architectural golden scanline dissolve as each cleared monolith vanishes behind you.

## Main Menu & Live Customisation Studio Update (2027-01-01)
- **Live 3D-Preview Main Menu**: Replaced the centered idle modal with a frosted editorial atelier panel (left-docked on desktop, bottom-docked on `390×844` mobile) paired with a smooth 3/4 hero showcase camera orbit framing the hovering blade, its live mirror reflection, and an atmospheric preview monolith — swooping seamlessly into chase view on launch. Clicking the blade on the menu playfully rolls it `45°`.
- **Play & Customise Tabs (`localStorage`-persisted)**:
  - **Game Modes**: `Classic` (1.0× speed, 5 shields), `Zen Flow` (0.82× speed, wider cutouts, 7 shields), `Hyper` (1.22× speed, tighter slots, 3 shields), plus Start Level `1–9` and Atmosphere (`Auto` / `Ivory` / `Rose` / `Dusk` / `Night`).
  - **4 Sculpted Beveled Blade Silhouettes** (live swappable with clean geometry disposal, all matching `W_HALF = 1.44` hitbox & live mirror twin): `Delta Prism`, `Katana Dart`, `Halo Ring`, `Twin Fork`.
  - **5 Hull Finishes**: `Porcelain Ivory`, `Obsidian Carbon`, `Brushed Champagne`, `Cobalt Ceramic`, `Rose Pearl`.
  - **6 Trim & Gate Accents** (uniformly recoloring blade trim, monolith cutout bevels, TSL runway rails & floor lock-on pool, shockwave rings, shatter shards, aligned ribbons, HUD & CSS controls): `Sunlit Gold`, `Emerald Jade`, `Electric Cyan`, `Signal Crimson`, `Royal Violet`, `Pure Platinum`.
  - **3 Ribbon Trail Styles** (`Silk`, `Aurora`, `Hairline`), toggles for `Angle Protractor`, `Camera Roll Bank`, and `Sound FX`, plus `Reset Style`, `MAIN MENU` buttons on Pause/Game Over, a corner menu icon, and `⌘K` actions.
- **Verification**: `?demo` capture `ok: true`, `errors: []`, `warnings: []`, `26.2 KB` gzip (`26,843 B`), desktop `1280×720` & mobile `390×844` Playwright tests confirmed live previews, reload persistence, custom Zen Flow L3 launch, Pause → Main Menu round-trip, and Reset Style (`errors: []`).

## What to Try Next
- Optional `?seed=` endless daily gauntlet leaderboard and continuous free-roll (analog 15°/smooth-scroll) expert mode via `⌘K`.
