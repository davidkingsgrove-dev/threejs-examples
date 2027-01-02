# Ocean Floor → Black Hole — notes

☄ Celestial series grand finale (`scale-zoom`, Backlog #33). Sibling of `x/black-hole`, `x/wormhole`, `x/gas-giant`, and `x/nebula-flight`. Initial ship: 2026-12-30. **AAA Observatory Upgrade**: 2027-01-02.

## Brief (Change / Preserve / Proof)
- **Change (2027-01-02 AAA Upgrade)**: upgraded `x/scale-zoom/index.html` (+ this `NOTES.md`) while keeping the battle-tested WebGL2 GLSL3 `10⁰–10¹⁵ m` logarithmic Powers-of-Ten shader intact:
  1. **Editorial Observatory Placard + `<ninja-keys>` (`Cmd/Ctrl+K`, `openHotkey=''`) + Sleek Vertical Logarithmic Scale Ruler (right edge)**: retired the 2D canvas bottom pill bar completely! Added top-left glassmorphic Editorial Observatory Placard with lazy-loaded `Lucide` icons (inline SVG fallback), top-right live metric & exponent readout (cleanly clearing `.zz-ar`), right-edge touch-scrubbable vertical `10⁰ → 10¹⁵ m` ruler (`44px` touch width, clickable landmark dots + tooltips + live thumb reticle), and dark-obsidian themed `<ninja-keys>` Cosmic Landmark Jump palette with **capture-phase Shadow DOM guard** so typing `p`/`r`/`m`/`i` never fires Photo Mode, Reset, Mute, or Field Guide hotkeys.
  2. **`?demo` Declutter**: zero HTML chrome in `?demo` — only a crisp Criterion-style canvas title plate (`OCEAN FLOOR → BLACK HOLE` + active regime + live exponent readout) drawn on `hudCv` (top edge only, 96%+ unobstructed canvas), driven by **wall-clock elapsed time** so all 6 regimes play through reliably regardless of GPU speed.
  3. **Smooth Guided Observatory Tour (`T` / Tour button / `⌘K`) & Brief Scientific Field-Guide Captions (`I` / Guide button)**: quintic-eased optical glides + `3.2s` dwell across all 6 regimes (`10⁰ m` Hydrothermal Vent → `10² m` Storm Ocean → `10⁷ m` Blue Marble → `10⁹ m` Ringed Gas Giant → `10¹³ m` Emission Nebula → `10¹⁵ m` M87* Black Hole) with real physical/astrophysical field notes, `‹ PREV` / `NEXT ›` buttons, and a live `2px` tour progress hairline. Desktop starts open; mobile starts collapsed for `>= 90%` viewport clearance.
  4. **Shader & Visual Upgrades**:
     - Upgraded `evalOcean` foam from thresholded noise to **advected Lagrangian Voronoi cellular whitecaps & windward spindrift streaks** using the baked inverted Worley channel (`1.0 - N3().a`).
     - Added subtle **Einstein gravitational-lensing arc warp** + event-horizon shadow clearance in `evalNebula` (`e = 12.05..13.45`) before the geodesic black hole march takes over.
     - Opened Saturn's ring tilt (`satTilt = normalize(vec3(0.36, 0.82, -0.44))`) so the golden B-ring, dark Cassini Division, Encke gap, and curved planet shadow read brilliantly across `10⁹–10¹⁰ m`.
     - **AMD iGPU optimization**: bounding-cylinder early-out in `chim()`, `fine` flag skipping surface-detail noise during march steps, 4-tap tetrahedral normals, AABB ray-slab early-out on the 20-step hydrothermal plume, bounding early-outs in `nebD()`, `dnF` disk fast path beyond `r > 9.5`, `118` BH geodesic steps, half-res `UnrealBloomPass`, removed `powerPreference: 'high-performance'`, omitted `hudTex` updates outside `?demo`, and fast wall-clock adaptive DPR (`PR >= 0.68`).
  5. **Shared Ecosystem Wiring**: wired `../../shared/audio-react.js` (`connectAudioReact`, subtle audio-reactive `uAud` modulation across all 6 regimes + bloom breath), `../../shared/studio-capture.js` (`mountStudioToolbar`, `decodeStateHash`, `copyShareUrl`, `#s=` exact exponent + look-angle + caption bookmark restore + live `hashchange` sync + Display Cabinet), and `../../shared/gamepad.js` (analog zoom `RT/LT`/`LY`, orbit `RX/RY`, `LB/RB` regime jump, `A` tour, `X` guide, `Y` photo mode, `B` mute, `Start` reset, `Select` `⌘K`).
- **Preserve**: strict ownership (`x/scale-zoom/index.html`, `x/scale-zoom/NOTES.md` only; zero edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `shared/*`, `tools/*`, other `x/*`; zero git commands). Preserved all 6 GLSL3 regimes, `64³` RGBA `Data3DTexture`, `HalfFloatType` probe + fallback, continuous 6-layer WebAudio soundscape + whale glide, `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `window.__ready`, mouse/keyboard/touch/resize safety, and `<= 30,720 B` gzip9 budget.
- **Proof**:
  1. Gzip9 verified: `raw: 82,716 B`, **`htmlGzip: 30,025 B` (`29.3 KB` gz, `695 B` under `30,720 B` cap)**.
  2. `node tools/capture.mjs scale-zoom --seconds 14` exited `0`: `ok: true`, `errors: []`, `warnings: []`, `readyMs: 4409`, `fps: 26.4` on **AMD Radeon(TM) Graphics iGPU** (`worstFrameMs: 94.7 ms`, `w: 870, h: 489`, `mp4Bytes: 1,413,279`, `gifBytes: 1,960,849`). Visually inspected `media/scale-zoom.jpg` and all 4 `tmp/review/scale-zoom_1..4.jpg`.
  3. Non-`?demo` Playwright playtest (outside repo in artifact scratch dir) at **`1280×720` desktop** and **`390×844` mobile** (`hasTouch: true`, `deviceScaleFactor: 2`): `errors: []`, `warnings: []`, `reqFailed: []`, `desktop.overlaps: []`, `mobile.overlaps: []`, `mobile.overlapsGuideOpen: []`, `lucideLoaded: true`, all 5 mobile tap targets `40×40px`, `guideClosedAfterI: true`, `rulerScrubReadout: "10^12.8 m · 46.8 AU"`, `bhReadout: "10^14.5 m · 0.035 ly"`, `<ninja-keys>` `openHotkey: ""` + typing `pr` did NOT trigger Photo Mode or Reset, `tourOn: "1"`, `resetReadout: "10^0.7 m"`, `hashRestore: "10^5.8 m"`. Visually inspected all screenshots (Abyss, Ocean, Solar, Lensing, Black Hole, Palette, Orbit Hash, Mobile).

## Inspiration
- Charles & Ray Eames' *Powers of Ten* (1977) and Cary Huang's *The Scale of the Universe*.
- Sibling Celestial series (`x/black-hole`, `x/gas-giant`, `x/nebula-flight`), museum/observatory exhibition placards, Raycast/Linear command palettes, BBC *Blue Planet* vents & North Atlantic storms, NASA/Cassini Saturn imagery, JWST *Pillars of Creation*, and EHT *M87* / DNEG *Gargantua*.

## Review log

### Initial Ship (2026-12-30, RTX 5080)
- **v1 → Polish 2**: `ok: true`, `59.1 fps` (RTX 5080), `worstFrameMs: 24.0`, `htmlGzip: 28,506 B`, `0` errors/`0` warnings. Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → **avg 4.8**.

### AAA Observatory Upgrade (2027-01-02, AMD Radeon iGPU)
- **Draft 1** (`ok: true`, `htmlGzip: 29,459 B`, `0` errors/`0` warnings, **`fps: 4.7`**, `worstFrameMs: 469.5`):
  UI archetype, `?demo` Criterion title plate, Nebula→BH lensing emergence, and Black Hole looked extraordinary immediately — but real inspection caught **6 high-impact issues**:
  1. *(Critical)* `evalAbyss` executed ~788 trilinear `N3()` fetches/pixel (`4.7 fps` on AMD iGPU), and `dt`-clamped `t` trapped all 4 demo review frames in Abyssal Floor!
  2. *(Critical)* `Storm Ocean` read like neon-cyan marbled mercury (`dot(V, -sD)` lit the entire wave field electric cyan while low-freq Worley distortion made smooth ribbons).
  3. *(High)* Mobile `390×844` `#placard` overlapped `.zz-ar` (`Sync Audio`) by `13×34 px`.
  4. *(High)* `<ninja-keys>` showed a light-grey footer/backdrop without explicit dark CSS vars and loaded lazily on first `Ctrl+K`.
  5. *(Medium)* Same-page `#s=` hash navigation didn't trigger `hashchange`; `#readout` sat tight (`4px`) against `.zz-ar` on desktop; Saturn's rings sat nearly edge-on and aliased at `PR = 0.52`.
  6. *(Medium)* Faint orange nebula gas lingered inside the Black Hole event-horizon void during `e=12.85` crossfade.
- **Polish Pass 1** (`ok: true`, `htmlGzip: 30,046 B`, `0` errors/`0` warnings, **`fps: 36.2`**, `worstFrameMs: 145.6`, `w: 665×374`, all 6 regimes reached in `?demo`!):
  Fixed wall-clock `demoT0` (initialized on first frame), added bounding-cylinder/AABB/tetrahedral/fast-path shader optimizations (**~8× faster on AMD iGPU!**), fixed mobile `#placard` width (`220px`, all 5 buttons `40×40px`, **`0` overlaps** closed & guide-open!), widened desktop `#readout` gap (`+156px`), styled `<ninja-keys>` in dark obsidian + preloaded after `1.4s`, added `hashchange` listener (verified `#s=` restores `10^5.8 m`), fixed `lucide` class tagging (`lucideLoaded: true`), and tightened BH Doppler clamp (`0.78`).
  Remaining flaws caught in PNGs: Ocean still had fluorescent cyan pools from `dot(V, -sD)` facing the sun; Saturn rings looked edge-on/dashed at `PR = 0.52`; tiny stray orange nebula puff inside the BH void at `e = 12.8`.
- **Polish Pass 2** (`ok: true`, **`htmlGzip: 30,025 B` / `29.3 KB` gz**, `0` errors/`0` warnings, **`fps: 26.4`** on AMD Radeon iGPU, **`worstFrameMs: 94.7 ms`**, **`w: 870×489`**):
  Transformed Storm Ocean into moody North-Atlantic indigo-navy water (steep-face gated subtle sea-glass SSS, crisp multi-scale capillary perturbation breaking chrome bands, high-freq crest-locked Lagrangian whitecaps & bubble trails); tilted Saturn rings wide open (`normalize(vec3(0.36, 0.82, -0.44))`) revealing razor-sharp Cassini Division, Encke gap & curved planetary shadow in `media/scale-zoom.jpg` and `scale-zoom_solar.png`; added `holeClr` clearance in `evalNebula`; raised adaptive DPR floor to `0.68` so rings and stars stay razor-sharp.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **4** *(vsync `59 fps` on RTX-class; `26.4 fps` / `94.7 ms` worst on AMD Radeon iGPU after 8× shader speedup)* · Craft **5** → **avg 4.8, shipped**.

## Interesting things discovered / created
- **Bounding-volume + `fine`-flag SDF raymarching**: gating chimney `N3()` fetches behind a simple cylinder check, skipping fine rock detail until `hit > 0.5`, switching to 4-tap tetrahedral normals, and AABB-clipping the hydrothermal plume slab cut `evalAbyss` from `~788` to `~65` 3D texture lookups/pixel (**~8× faster on integrated GPUs with cleaner plumes**).
- **Shadow DOM `<ninja-keys>` capture-phase guard**: `studio-capture.js`'s global `P` Photo Mode hotkey checks `e.target.tagName`, which misses `<input>` inside `<ninja-keys>` Shadow DOM. Stopping keydown propagation in capture phase whenever `composedPath()` contains `NINJA-KEYS` (while keeping `Cmd/Ctrl+K` and `Escape`) completely prevents typing `p`/`r`/`m`/`i` from triggering background hotkeys.
- **Wall-clock `?demo` timing**: driving `?demo` from real elapsed wall-clock time anchored at the first rendered frame (`demoT0 = now`) ensures captures always traverse every regime at intended timestamps on both RTX and integrated GPUs.
- **Baked Worley inverted web for foam**: sampling `1.0 - N3().a` (our pre-normalized Worley distance channel) at high dual-scales advected by wave slope shear gives interlocking cellular sea-foam lace with zero extra texture memory.

## What to try next
- Replace the 4-sine `seaH` heightfield with a rotated 6-octave Gerstner FBM sum to eliminate the subtle smooth foreground swell contours visible in extreme Ocean close-ups.
- Add an optional `Space` click-to-drop star perturbation inside `evalBH` (`e > 13.5`) inspired by `x/black-hole`.
