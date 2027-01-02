# Total Eclipse — notes

## AAA Observatory Upgrade Brief (Change / Preserve / Proof)
- **Change**: Upgraded `x/eclipse/index.html` (+ this `NOTES.md`) into an Editorial Observatory edition:
  - **UI Archetype**: Editorial Observatory Placard + lazy-loaded `<ninja-keys@1.2.2>` (`Cmd/Ctrl+K`, `openHotkey=''`, zero single-letter item hotkeys) + minimal hairline totality scrubber (`C1 → C2 → TOTALITY → C3 → C4`), retiring the chunky 2D canvas bottom-pill dock. In `?demo`, renders ONLY the restrained spaced-caps editorial title card, hairline rule, and subtle live totality telemetry directly into the WebGL `CanvasTexture` HUD (zero buttons/pills/HTML chrome).
  - **4 Viewing Vantages (`1`–`4`)**:
    1. `Alpine Mirror Lake · 2,480 M` — serrated peaks, refined diagonal glacial facets, mirror lake reflection, pre-totality shadow bands.
    2. `Red Rock Mesa · 1,620 M` — stratified sandstone buttes, salt-flat mirror pool, warm desert 360° horizon ring.
    3. `Stratosphere Jet · 15 KM` *(new)* — curved Earth horizon with horizon-aligned Rayleigh sapphire/amber limb glow, billowing sunlit cloud deck punched by the dark lunar umbral shadow wave & fiery penumbra edge, distant wingtip strobe & muffled jet-hush audio layer.
    4. `Lunar Shadow · 408 KM Orbit` — seamless planar-tangent Earth cloud deck, cyan Rayleigh limb, moving umbral shadow cone, pure vacuum stars & boosted corona.
  - **HDR Exposure Bracket Mode (`E` / palette / chip)**: `AUTO HDR (EV 0.0)`, `1/4000s · PROMINENCES (EV −2.2)`, `1/250s · INNER CORONA (EV −0.8)`, and `2.0s · 8 R☉ STREAMERS (EV +1.8)` revealing outer equatorial helmet streamers & luminous blue-slate Earthshine lunar maria, complete with shutter micro-SFX and subtle bracket frame ticks.
  - **Click-to-Highlight Solar Features (`F` / click-tap / palette)**: Interactive angular-matched projection and shader reticle + floating glass Observatory placard with gold SVG leader line for Baily's Beads, Magnetic Loop Prominence (10:30), Active Flame Plume (4:30), H-Alpha Chromosphere, Equatorial Helmet Streamers, Polar Plume Brushes, and Venus — with `Prev / Zoom / Next` controls.
  - **Platform `shared/*` Wiring**: `shared/studio-capture.js` (`mountStudioToolbar` with `photoHotkey: false` so typing `p`/`r` inside `<ninja-keys>` Shadow DOM never leaks into Photo Mode or Reset, `renderNow` fresh PNG snapshots, `#s=` totality moment share & decode on boot, Display Cabinet), `shared/audio-react.js` (`connectAudioReact` live beat/energy modulation of coronal shimmer, bloom & drone filter, harmonized `.zz-ar` corner styling), and `shared/gallery-bridge.js` (`recordVisit('eclipse')`).
- **Preserve**: Kept the battle-tested WebGL2 harmonic-matched lunar limb (`lunarH`), 192-sample CPU↔GPU Baily's beads (`uBeads[6]`), Diamond Ring diffraction flares, crimson H-alpha chromosphere & ruby prominences, Alpine/Mesa mirror reflections, Orbit umbral cone, `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse/keyboard/touch, resize-safe `hudTex` disposal, `M` mute, `R` reset, zero console errors/warnings, and strict ownership (ONLY `x/eclipse/*` edited).
- **Proof**:
  - `node tools/capture.mjs eclipse` exited `0`: `ok: true`, **`59.1 fps`** at full **`1280×720`** on **AMD Radeon(TM) Graphics**, `worstFrameMs: 25.1 ms`, `errors: []`, `warnings: []`, **`htmlGzip: 29202` B (`28.5 KB` ≤ 30.0 KB)**, `mp4Bytes: 637976`, `gifBytes: 767274`.
  - Non-`?demo` Playwright playtest (`1280×720` desktop + `390×844` touch mobile) verified `0` errors / `0` warnings, `dOverlaps: []`, `mOverlaps: []`, `palOpen1: true`, `photoAfterPR: false`, `photoOn: true`, `shareOk: true`, `R` reset, `M` mute, Stratosphere Jet, HDR Brackets, Feature Inspector, Orbit, Mesa, and visually inspected `media/eclipse.jpg`, `tmp/review/eclipse_1..4.jpg`, and all playtest screenshots.

## AAA Review & Polish Log
- **Pass 0 (initial upgrade capture `44.4 fps` @ `860×484`, `readyMs: 15147 ms`, `29074 B` gz)**:
  - Critique:
    1. Heavy `fbm3` Milky Way + full-octave water reflections dropped AMD iGPU resolution to `860×484` at `44.4 fps`.
    2. Half-res `UnrealBloomPass` with wide `bloomFactors` spilled a grey veil over the sky Moon disk.
    3. Uniform `sin(ab * 26.0)` polar plumes read like radial eyelashes.
    4. Stratosphere cloud deck was over-scaled (flat orange-brown sheet) with a boxy corner wingtip and a flat horizontal limb cutoff.
    5. `EV +1.8` clipped inner equatorial corona wings into bright white squares.
    6. Mobile `390×844` `.obs-card` slightly overlapped `.obs-tel`.
    7. `<ninja-keys@1.2.2>` uses `.visible` (not `.opened`), causing `isPaletteOpen()` to return `false`.
- **Pass 1 (`49.6 fps` @ `1049×590`, `readyMs: 7465 ms`, `29170 B` gz)**:
  - Replaced `fbm3`/`n3` with fast planar `fbm2` Milky Way; tightened `bloomFactors` to `[0.54, 0.16, 0.04, 0, 0]` (`bThr: 1.48`) restoring obsidian-black Moon disk; switched polar plumes to organic multi-scale `fbm2` tufts; rescaled Stratosphere cloud perspective + localized glowing umbral shadow wave + sleek wingtip; restrained `EV +1.8` inner corona with radial-masked `far` streamer boost; fixed mobile `.obs-card`/`.obs-tel` widths (`mOverlaps: []`); fixed `ninja-keys` `pal.visible` check (`palOpen1: true`, `photoAfterPR: false`).
  - Remaining issues spotted in Pass 1 inspection: faint straight horizon haze line in Stratosphere Jet, slight dark Milky Way dust blotches & faint far-left `r = 11` dotted arc in Orbit mode, slightly puffy Alpine snow bands, and room to push AMD iGPU FPS cleanly from `49.6` to `≥ 55 fps` at full `1280×720`.
- **Pass 2 (final capture **`59.1 fps` @ `1280×720`**, `worstFrameMs: 25.1 ms`, `0` errors, `0` warnings, `29202 B` gz)**:
  - Bent Stratosphere sky twilight glow to match curved Earth horizon `hArc` (eliminating flat line); softened Milky Way dust lane floor and smoothly faded outer corona boundary `outerEnv` (eliminating far-left Orbit arc & ink blotches); sharpened Alpine glacial facets; trimmed redundant reflection octaves (`isRefl`) so AMD Radeon iGPU hits locked **`59.1 fps` at full native `1280×720`**.

## Final Rubric Scores
- **Hook in 5 s**: **5.0** — Obsidian totality with ruby loop prominence, organic polar plumes, mirror lake reflection, and Baily's beads burst.
- **Feel / juice**: **4.8** — Smooth HDR exposure bracketing with shutter SFX, adaptive wind/jet/cathedral drone audio + `audio-react.js`, micro-pan/zoom, click-to-highlight reticle, shadow bands.
- **Clarity**: **4.9** — Unobstructed Editorial Observatory UI, hairline C1→C4 scrubber, `⌘K` command palette, `0` desktop & mobile overlaps, clean feature callout cards.
- **Performance / robustness**: **5.0** — `59.1 fps` @ `1280×720` on AMD Radeon iGPU, `worstFrameMs: 25.1 ms`, `0` errors, `0` warnings, `28.5 KB` gzip, touch + keyboard + `#s=` share + Photo Mode verified.
- **Craft**: **4.9** — Druckmüller-inspired multi-bracket astrophotography fidelity across 4 distinct altitudes/vantages with zero placeholder visuals.
- **Average**: **4.92 / 5.0** (`shipped`).

## Previous Notes Preserved (Summary)
- Original `v1`–`Pass 2` WebGL2 engine established harmonic CPU↔GPU `lunarH` crater valleys (`uBeads[6]`), non-linear C1→C4 scrub warp, single-pass planar mirror reflection, seamless planar-tangent Orbit clouds, and zero-warning D3D11 shaders (`4.8` avg, `20.0 KB` gz, RTX 5080).
- **What to try next**: Historical eclipse presets (`2017 Oregon`, `2024 Texas`, `2026 Iceland`) via `?seed=` varying solar-cycle streamer geometry, prominence layouts, and dipole tilt.
