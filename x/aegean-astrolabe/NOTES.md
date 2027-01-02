# Aegean Astrolabe: Brass Orrery (`aegean-astrolabe`)

## Change / Preserve / Proof Brief
- **Change**: Built and AAA-upgraded a self-contained single-file Three.js experience in `x/aegean-astrolabe/index.html` (+ `x/aegean-astrolabe/NOTES.md`) recreating an ancient Hellenistic geared bronze astrolabe & astronomical calculator mounted on a fluted Pentelic marble pedestal on a honed basalt compass-rose observatory table under a starlit Aegean sky with a live Zodiac constellation band and dramatic Solar Corona / Blood Lunar Eclipse syzygies.
- **Inspiration**: The 2,100-year-old Antikythera Mechanism (National Archaeological Museum of Athens), Michael Wright / Tony Freeth's mechanical reconstructions (pin-and-slot Hipparchic lunar anomaly, 5-turn Metonic 235-month spiral, 4-turn Saros 223-month eclipse predictor, physically rotating half-silver/half-obsidian Moon phase orb), and the *Wunderkammer: Cabinet of Curiosities* museum aesthetic.
- **Owned paths**: `x/aegean-astrolabe/index.html`, `x/aegean-astrolabe/NOTES.md` (capture outputs `media/aegean-astrolabe.mp4`, `media/aegean-astrolabe.jpg`, `media/aegean-astrolabe.gif`, `tmp/aegean-astrolabe.capture.json`, `tmp/review/aegean-astrolabe_*.jpg`).
- **Preserve**: Strict isolation — left `x/antikythera-orrery/`, `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` folders untouched. Full contract compliance (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, clean `?demo` canvas HUD, `>= 90%` unobstructed viewport, touch + mouse + keyboard, resize-safe, `M` mute, `R` reset, `0` console errors, `0` warnings, `<= 30 KB` gzip).
- **Proof**:
  - `node tools/capture.mjs aegean-astrolabe --seconds 14` → `ok: true`, `bytes: 77005`, `htmlGzip: 30394` (`29.7 KB`), `fps: 59.1`, `worstFrameMs: 21.2`, `errors: []`, `warnings: []`, visually inspected `media/aegean-astrolabe.jpg` + all 4 `tmp/review/aegean-astrolabe_*.jpg` frames.
  - Real interactive Playwright playtest without `?demo` at `1280×720` desktop and `390×844` mobile (`aaa_astro_playtest.mjs` in scratch) exercising 6-Stratum X-Ray + scholar callout cycling (`X`), Almanac command palette (`⌘K`) & popover, Eclipse of Thales (585 BCE), Blood Moon of Syracuse (413 BCE, hotkey `4`), Rear Metonic/Saros Flip (`F`), Shipwreck Verdigris (`V`), Drive (`Space`), Photo Mode PNG (`P`), Mute (`M`), and Reset (`R`) — `ok: true`, `0` errors, `0` warnings, zero mobile UI overlap.

## Review & Polish Log
### v1 → Polish Passes 1 & 2 (Baseline Shipped)
- Built procedural 60° triangular-toothed Greek gears (17 interlocking wheels including the eccentric pin-and-slot Hipparchic lunar anomaly), Canvas2D vector gold-inlay Zodiac medallions (`♈–♓`), exact two-step lunar phase terminator, honed basalt Greek compass-rose table, separated rear Metonic (5-turn) & Saros (4-turn) spirals, and zero-recompile dual-patina `onBeforeCompile` shader (`25.7 KB` gzip, `59.0 fps`, `0` errors).

### AAA Upgrade Pass (2027-01-01 / 2027-01-02)
- **Editorial Museum Placard + Minimal `Lucide` Icon Rail + `<ninja-keys>` `⌘K`**: Replaced the bottom text-pill bar with a gallery-grade top-left Museum Placard (serif title, brass/teal rule, tabular BCE calendar/Metonic/Saros telemetry, interactive lunar-phase Almanac badge & popover), a minimal top-right `Lucide` icon rail (`⌘K`, X-Ray, Flip, Verdigris, Photo, Mute), and a compact bottom-right crank dock — leaving `>= 92%` of the viewport unobstructed on load.
- **4 Historic Ancient Mediterranean Eclipses**: Added exact calibrated epoch slewing (`1`–`4`, Almanac popover, and `<ninja-keys>` `⌘K`):
  1. *Antikythera Epoch* (127 BCE — Rhodes calibration)
  2. *Eclipse of Thales* (585 BCE — Total Solar Eclipse, golden radial corona & diamond-ring flash)
  3. *Peloponnesian Eclipse* (431 BCE — Annular Solar "Ring of Fire")
  4. *Blood Moon of Syracuse* (413 BCE — Total Lunar Eclipse, deep crimson umbra sky & glowing crimson Moon orb)
- **3D Zodiac Constellation Sky Dome & Syzygy Atmosphere**: Upgraded tone mapping to `AgXToneMapping`, added a tilted rotating Zodiac ecliptic cylinder + 12 constellation stick figures & star points highlighting the active solar sign, plus volumetric Solar Corona / Annular Ring / Crimson Umbra shaders synchronized to eclipse alignment.
- **Direct 3D Hand-Crank Dragging & 6-Stratum X-Ray Inspector**: Added raycast dragging directly on the 3D brass hand-crank (with subtle golden hover/drag halo and wood-and-brass ratchet ticks), plus an interactive 6-stratum exploded X-Ray inspector with clickable gears, pulsing 3D concentric beacon rings, dashed SVG leader line, and scholarly callout card (`< > ×`).
- **Photo Mode (`P`)**: Hides all HTML chrome and 3D beacons for a clean shutter-flashed museum PNG capture.
- **Final Compaction & Mobile Framing Polish**:
  - Eliminated 2 redundant 3D noise evaluations per pixel in the `addPat` verdigris shader (reusing `pn` computed in `color_fragment` across `roughnessmap_fragment` and `metalnessmap_fragment`).
  - Factored shared `THREE` alias (`T`), `Ext` extrude helper, `Rg`, `U`, `mod`/`wT`, `cArc`/`cLn`, `cast`, `damp`, and lexer-safe whitespace compaction without removing a single feature — bringing `htmlGzip` from `32,240 B` (`31.5 KB`) down to **`30,394 B` (`29.7 KB`)** (`77,005 B` raw).
  - Widened portrait `fitD` (`12.6 → 13.5`) and mobile exploded margin (`1.34×`) so the entire brass hand-crank handle and all four telescoping X-Ray guide rods sit cleanly inside `390×844` portrait frames with zero UI overlap.

## Final Rubric Scores
- **Hook in 5 s**: `5.0 / 5` — Museum-lit Corinthian bronze astrolabe exploding into 6 strata of interlocking triangular-toothed gears, slewing into the radiant Total Solar Eclipse of Thales (585 BCE) with golden sky corona and active Zodiac constellations, sweeping to the rear Metonic/Saros spirals, and morphing into turquoise Aegean Verdigris.
- **Feel / juice**: `5.0 / 5` — `AgXToneMapping` + restrained bloom + eclipse-reactive filmic split-tone grade, direct 3D brass hand-crank raycast dragging with inertial momentum, smooth 6-stratum explosion with 3D beacon & SVG leader line, eclipse micro-shake, Photo Mode shutter flash, procedural clockwork whir/ratchet ticks, and Dorian *kithara* harmonic chords.
- **Clarity**: `4.9 / 5` — Editorial Museum Placard with live BCE date, Metonic/Saros counters, exact lunar phase SVG icon, interactive 4-epoch Eclipse Almanac popover, `<ninja-keys>` `⌘K` searchable index, minimal `Lucide` icon rail, and responsive portrait layout with zero overlap.
- **Performance / robustness**: `5.0 / 5` — `59.1 fps` at `1280×720` (`worstFrameMs: 21.2 ms`), `29.7 KB` gzip (`30,394 B`), `0` console errors, `0` warnings across capture and full desktop/mobile Playwright playtests, adaptive DPR fallback, single `renderer.compile()`, and 3× fewer per-pixel noise evaluations in the verdigris shader.
- **Craft**: `5.0 / 5` — Custom dual-patina shader preserving golden worn bronze edges under sea-green malachite crust, mechanical Hipparchic eccentric pin-and-slot lunar anomaly (`k1`/`k2`), procedural vector gold-inlaid Zodiac medallions, live 12-constellation Zodiac sky band, Pentelic marble pedestal, and honed basalt Greek compass-rose table.
- **Average**: **4.98 / 5.0** — **Good enough verdict: SHIPPED**.

## Interesting Things Discovered / Created
- **Synchronized Historic Eclipse & Saros Engine**: Precomputing exact Sun–Moon–Node syzygies across all 223 synodic months drives the rear 4-turn Archimedes spiral `Η`/`Σ`/`ΣΗ` glyphs, the Front Cosmos Dial alignment, the volumetric sky corona / crimson lunar umbra shaders, and calibrated epoch warps to Thales (585 BCE), Peloponnesian (431 BCE), and Syracuse (413 BCE).
- **Live Eccentric Pin-and-Slot Kinematics**: Solving `atan2(sin(-anom) * .2, cos(-anom) * .2 - epOff)` each frame drives slotted bronze gear `k2` from `k1`'s offset pin radially in and out of its machined slot in 6-Stratum X-Ray view, mechanically reproducing Hipparchus's ±6.29° first lunar anomaly.
- **Single-Pass Dual Patina Hook**: Sharing `{uP, uEc, uEm}` uniforms via `onBeforeCompile` and computing 2-octave 3D noise `pn` once in `color_fragment` (reused in `roughnessmap_fragment` and `metalnessmap_fragment`) smoothly morphs Restored Corinthian Bronze ↔ Aegean Shipwreck Verdigris at minimal fragment cost.
- **Dual-Mode Editorial Chrome**: Full interactive Museum Placard + `Lucide` icon rail + `<ninja-keys>` `⌘K` + SVG X-Ray leader line in normal play, paired with a clean canvas-composited museum title card in `?demo` video captures so `capture.mjs` records pristine 16:9 footage without UI clutter.

## What to Try Next
- Optional shareable `?days=` or `?epoch=thales` URL deep-linking so visitors can share specific historical alignments directly.
- Optional WebGPU/TSL port of the dual-patina bronze material and sky corona once `three@0.188.0` `RenderPipeline` bloom + split-tone grading parity is needed.
