# Binary Mass Transfer — notes

## Brief (Change / Preserve / Proof)
- **Change**: AAA Observatory Upgrade of `x/binary-accretion/index.html` (+ this `NOTES.md`). Preserved the battle-tested WebGL2 analytical Roche-lobe teardrop, RK4 Coriolis gas stream, flared 3D raymarched accretion disk, and RS Ophiuchi bipolar nova hourglass shaders while replacing the legacy 2D bottom-pill bar with a collapsible **Tweakpane v4 Binary Astrophysics Console** (`expanded: false`, lazy-loaded only when `!DEMO`).
  - **3 Binary Systems**:
    1. **Cataclysmic Variable WD** (`1`): boiling crimson M-dwarf donor, degenerate CO white dwarf, pearlescent-cyan spiral accretion disk, RS Ophiuchi H-α/O-III bipolar hourglass nova shell.
    2. **Cygnus X-1 Microquasar Jet** (`2`): cobalt O/B supergiant donor, pure black Schwarzschild event horizon + warped golden photon ring + Doppler-beamed disk + relativistic bipolar jets.
    3. **Symbiotic Red-Giant Nova** (`3`): deep ruby-wine Mira red-giant donor (`q = 0.82`), warm golden accretion disk with emerald-teal hot spot & wide dusty L2 outflow.
  - **Interactive Astrophysics**: live **Mass Ratio `q` (`0.25–0.95`)** slider dynamically rebuilding the Roche teardrop, Eggleton-capped disk, stream, and contours (disposing old GPU buffers); **Transfer Rate `Ṁ` (`0.2×–4.0×`)** scaling live mass flux, spark velocity, nozzle heat, and nova charge rate; **Manual Classical Nova Detonation (`N`)**; **Toggleable Roche Equipotential L1 Contour Overlay (`I`)** (Marching-Squares figure-8 critical L1 lobe, L2 envelope, inner equipotentials, L1/L2/L3 Lagrange diamonds & L1 saddle tick).
  - **4 Camera Bookmarks** (+ Hero `0`): **L1 Saddle Close-Up (`4`)**, **Hot-Spot Impact (`5`)**, **Bipolar Nova Shell (`6`)**, **Orbital Polar (`7`)** with smooth target + orbit interpolation.
  - **Platform Hooks**: wired `shared/studio-capture.js` (`#s=` share hash restore/copy, Display Cabinet, Photo Mode `P`, 2x PNG snapshot, WebM clip, `.glb`/`.stl` donor export) and `shared/audio-react.js` (harmonic disk/hot-spot/jet/bloom audio reactivity; `.zz-ar` repositioned beside `.zz-st` at bottom-right with zero desktop/mobile overlap). Pause moved to `F` to avoid conflicting with `studio-capture.js` Photo Mode (`P`).
  - **UI Archetype & `?demo` Declutter**: retired all 2D canvas bottom pills. `?demo` displays only spaced-caps editorial title, system subtitle, and subtle top-right telemetry (`Ṁ · q` + hairline Nova Charge meter). Desktop interactive mode shows fading 1-line hint top-left, quiet telemetry bottom-left, collapsed `Observatory` Tweakpane top-right, and `Sync Audio` + camera FAB bottom-right. Mobile `390×844` docks collapsed `Observatory` (`bottom-left`) cleanly opposite `Sync Audio` + camera FAB (`bottom-right`, all `≥ 40 px` touch targets) with upward-expanding frosted sheet (`max-height: 48vh`).
- **Preserve**: strict ownership isolation — only `x/binary-accretion/index.html` and `x/binary-accretion/NOTES.md` edited (capture writes `media/binary-accretion.*` and `tmp/`). Root `index.html`, `experiences.json`, `docs/*`, `shared/*`, `tools/*`, and sibling `x/*` untouched; zero git commands. Contract: `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse/keyboard/touch, resize-safe `hudTex` dispose/recreate, `M` mute, `R` reset, `0` errors/warnings, `≤ 30.0 KB` gzip level 9.
- **Proof**:
  - `htmlGzip` (level 9): **`26,547` B (`25.9 KB`)** — `4,173` B under the `30,720` B cap (`630` B smaller than pre-upgrade `27,071` B!).
  - `node tools/capture.mjs binary-accretion --seconds 12` exited `0`: `ok: true`, `errors: []`, `warnings: []`, `readyMs: 2802`, `fps: 49.4` on **AMD Radeon(TM) Graphics iGPU** (`1088×612`, `mp4Bytes: 2,552,655`, `gifBytes: 1,565,268`).
  - Real non-`?demo` Playwright playtest at `1280×720` desktop and `390×844` mobile (`hasTouch: true`) passed with `0` errors, `0` warnings, `0` failed requests, `0` overlaps across collapsed/expanded Tweakpane, `.zz-ar`, and `.zz-st`; verified all 3 systems, Roche contours (`I`), all camera bookmarks (`4–7`, `0`), nova detonation (`N`), reset (`R`), pause (`F`), mute (`M`), Studio Capture popover, and `#s=` share hash reload. Visually inspected `media/binary-accretion.jpg`, `tmp/review/binary-accretion_1..4.jpg`, and desktop/mobile PNGs.

## Inspiration
- Sibling Celestial visual language (`x/black-hole`, `x/supernova`), Lubow & Shu (1975) Coriolis stream overflow, Eggleton (1983) Roche-lobe radius formula, von Zeipel gravity darkening, RS Ophiuchi / V407 Cygni bipolar hourglass shells, and Cygnus X-1 microquasar jets.

## Review log
- **AAA v1** (initial capture & playtest caught 2 real runtime errors):
  1. `diskMat` fragment typo (`vec3 ... bh=boxHit(...)` -> `vec2 bh=boxHit(...)`).
  2. `computeBoundingSphere(): Computed radius is NaN` on `Points` (`spPoints`): traced to negative first-frame `dt` (`performance.now()` vs Chromium `rAF` timestamp jitter produced `tSim = -0.0433`, making `(ph0 + tSim * speed) % 1 < 0` and indexing `samples[-3]`). Fixed with `dt = Math.max(0, Math.min(...))` plus positive modulo wrap & clamped `idx` in `updateStreamSparks`.
  - Visual/UX critique (ranked):
    1. Desktop Tweakpane `width: 252px` wrapped `Mass Ratio q`, `Ṁ Transfer ×`, and `Roche Ω (I)` onto 2–3 lines.
    2. Translucent `#tp-wrap` background (`0.5` alpha) lost legibility over bright stars and nova flashes.
    3. Mobile expanded Tweakpane (`490px` tall) covered the orbiting binary system.
    4. Symbiotic Nova donor/disk read too close to Cataclysmic Variable; faint peach outer collar still visible on accretion disk.
    5. Late nova shell poles slightly clipped at top/bottom (`td: 25.4`) in `?demo`.
    6. AMD iGPU capture dropped to `37–45.6 fps` / `832×468` due to raymarch step count (`48`/`36`), redundant `atan` calls inside `evalDisk`, and premature adaptive PR downscale at `tWall > 3`.
- **Polish Pass 1** (clean `ok: true`, `0` errors/warnings, playtest exit `0`):
  - Fixed `dt >= 0` + positive wrap in `updateStreamSparks` (eliminated `NaN` error completely).
  - Widened desktop `#tp-wrap` to `282px`, shortened labels (`Mass q`, `Transfer Ṁ`, `Roche Ω (I)`), added `white-space: nowrap`, deepened frosted glass to `rgba(7,9,15,0.82)` + `blur(18px)`.
  - Collapsed `Camera Bookmarks` folder by default on `<= 680px` mobile and capped `#tp-wrap` at `max-height: 48vh` so the entire binary stays visible above the open sheet.
  - Distinct **Symbiotic Nova** identity: deep ruby-wine Mira donor (`[1.56, 0.28, 0.16]`), golden disk (`[1.24, 0.96, 0.56]`), emerald-teal hot spot (`[0.32, 1.44, 0.98]`).
  - Cached `uHotAng` + early `edgeMask < 0.012` skip in `diskMat`; softened outer disk collar into silky swirling filaments; tightened Cygnus X-1 jet base (`0.15`); widened `Hot-Spot Impact` bookmark (`d: 9.2`) and late `?demo` nova distance (`29.0`).
- **Polish Pass 2** (AMD iGPU perf/sharpness pass — final capture `ok: true`, `49.4 fps`, `1088×612`, `0` errors/warnings):
  - Tuned `diskMat` `STEPS: 32` and `novaMat` `STEPS: 24` with jittered sampling + `tWall > 5.5` PR guard (`PR >= 0.78`, `fps < 38` threshold): boosted AMD Radeon iGPU capture FPS from `37.0` (`832×468`) to **`49.4 fps` (`1088×612`)** with zero visible banding or stepping.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **4** · Craft **5** → **avg 4.8 (shipped)**
*(Note: Perf scored 4 conservatively due to `49.4 fps` on AMD Radeon integrated graphics during concurrent VP9 `MediaRecorder` encoding; `0` errors, `0` warnings, `1088×612`, `25.9 KB` gzip.)*

## Interesting things discovered / created
- **Negative first-frame `rAF` `dt` trap**: Chromium headless can deliver a `requestAnimationFrame` timestamp slightly *before* the synchronous `performance.now()` captured at module boot; clamping `dt = Math.max(0, ...)` prevents negative `tSim` from turning `% 1` indices negative inside `Float32Array` particle advection.
- **Eggleton accretor Roche-lobe clamping**: dynamically capping `rDiskFrac` to `0.77 * R_L1(1/q)` keeps the RK4 Coriolis stream terminating flush on the disk rim across the full interactive `q = 0.25..0.95` slider range.
- **Marching-squares Roche equipotential overlay**: computing the figure-8 critical L1 lobe, L2 envelope, inner equipotentials, and L1/L2/L3 diamonds in `< 2 ms` as a single vertex-colored `LineSegments` draw call makes the astrophysics read like a museum diagram with zero shader cost.
- **Zero-overlap mobile bottom dock**: anchoring Tweakpane v4 (`container: #tp-wrap`) at `bottom-left` (upward expand, `max-height: 48vh`) beside CSS-repositioned `.zz-ar` (`Sync Audio`) and `.zz-st` (`Studio Capture`) FAB keeps all touch targets `≥ 40 px` with zero overlap at `390×844`.

## What to try next
- Real-time eclipse light-curve sparkline monitor inside Tweakpane v4 showing primary/secondary dimming dips as the donor star transits in front of the white dwarf & hot spot.
- Optional click-on-disk shock ripple propagating along the `m=2` spiral arms.
