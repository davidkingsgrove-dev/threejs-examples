# Supernova — notes

## Brief (Change / Preserve / Proof)
- **Change**: AAA Observatory upgrade to `x/supernova/index.html` (+ this `NOTES.md`), keeping the battle-tested WebGL2 raymarched volumetric shock / 3D filament remnant engine intact while upgrading UI, astrophysics depth, visual craft, and AMD iGPU performance:
  1. **UI Archetype**: Retired the 2D canvas bottom-pill bar completely in favor of a **collapsible Tweakpane v4 Observatory Console** (`expanded: false` by default, lazy-loaded ONLY when `!DEMO`, high-contrast dark frosted glass, compact `Console` mode on mobile) + a **clean HTML/CSS/SVG hairline timeline scrubber** (`>= 40px` mobile touch targets, clear of `.zz-st` FAB). In `?demo` mode, ALL interactive HTML panels are hidden — rendering ONLY a crisp editorial spaced-caps `SUPERNOVA` title and subtle live telemetry marks.
  2. **3 Progenitor Classes** (distinct geometry, physics, breakout, remnant, and WebAudio):
     - **Type II Core-Collapse** — boiling crimson Betelgeuse red supergiant → core bounce → prolate 3D cauliflower Rayleigh-Taylor blast → Crab Pulsar Wind Nebula with Chandra double-ring torus & sweeping lighthouse beams.
     - **Type Ia White Dwarf Thermonuclear** — compact degenerate blue-white White Dwarf with a **raymarched Keplerian accretion spiral disk & Roche tidal stream** → crisp near-spherical Tycho/Kepler double-shock ejecta shell with **zero central neutron star or pulsar beams**.
     - **Hypernova Bipolar Gamma-Ray Burst** — spinning oblate Wolf-Rayet collapsar with nascent pre-breakout jets → pinched bipolar hourglass cocoon + ultra-collimated relativistic polar GRB jets & polar-biased shrapnel needles.
  3. **Interactive Shock-Phase Scrubber + Freeze-Frame Inspection** (`T−10s → Core Bounce → Shock Breakout → Blast → +1000 yr Remnant`) with `K` freeze-frame toggle (respecting `P` for `studio-capture.js` Photo Mode!) and smooth multi-wavelength / class switching while frozen.
  4. **Multi-Wavelength Filter** (smoothly morphed across sky, stars, dust, star/disk, blast shell, filaments, pearl ring, ejecta, core & jets): **Optical** (Hubble/JWST), **X-Ray** (Chandra 0.5–8 keV), and **Infrared** (JWST MIRI 7–25 μm glowing dust!).
  5. **4 Camera Bookmarks**: `Wide Remnant`, `Blast Wave Front`, `Central Neutron Core`, and `Filament Fly-Through` (`C` cycles or select in Tweakpane; immediately yields on user drag/wheel).
  6. **3D Cauliflower Noise & iGPU Optimization**: Replaced spherical-angle `dTang` noise (radial dandelion spokes) with true 3D isotropic billowing noise (`pDef * invRM`), routed blast cooling cleanly through crimson/magenta/indigo (eliminating the `t=0.65` olive sheen), sharpened the neutrino/gamma shock ring, sized `UnrealBloomPass` explicitly at half-res after `composer.setSize()`, cut redundant raymarch `fbm` evals (24 steps, early-out `trans < 0.03`, reused `lobe`/`finger` for shock rim), and eliminated per-frame `Vector3` allocations in `updCam`.
- **Preserve**: Strict ownership — edited only `x/supernova/index.html` and `x/supernova/NOTES.md`. Preserved 100% of `shared/audio-react.js` (`connectAudioReact({ demo: DEMO, position: 'top-right-below', onActiveChange })`) and `shared/studio-capture.js` (`mountStudioToolbar`), AND wired full **#s= share URL** (initial load + live `hashchange`) + **Display Cabinet** (`getCabinetState`, `getCabinetName`, `onLoadCabinet`) + explicit `renderNow: () => composer.render(0)` for crisp WebGL PNG snapshots and shelf thumbnails.
- **Proof**: `node tools/capture.mjs supernova` exits 0 (`ok: true`, `errors: []`, `warnings: []`, `28,843` B gz9 <= `30,720`, `50.4 fps` at `989×556` on AMD Radeon iGPU); full non-`?demo` Playwright playtest at `1280×720` and `390×844` verifying `0` console/page/request errors, `0` UI overlaps, working Tweakpane console, hairline scrubber, freeze-frame `K`, Display Cabinet save, `#s=` live hash restore, Photo Mode `P`, mute `M`, reset `R`, and visually inspecting all screenshots (`media/supernova.jpg`, `tmp/review/supernova_1..4.jpg`, desktop, mobile, Type Ia accretion, Hypernova X-Ray, Infrared remnant).

## Inspiration
- Real astrophysics observatories: ALMA Betelgeuse convection cells, Chandra X-ray + Hubble Crab Nebula, Tycho SN 1572 Type Ia double shock, SN 1998bw / Eta Carinae bipolar GRB collapsar, SN 1987A pearl ring, and JWST MIRI glowing infrared dust lanes.
- Observatory console UI archetype: collapsible Tweakpane v4 drawer (`expanded: false`) paired with a razor-thin hairline phase scrubber inspired by JWST/Chandra mission timelines.

## AAA Review log
- **Pass 0 (baseline before upgrade)**: `25,664` B gz (before shared hooks: `26,323` B gz on disk).
  - Baseline had bottom 2D rounded-pill bar, `P pause` conflict with Photo Mode, radial dandelion smear on blast shell, thick lavender neutrino ring, olive sheen around `t=0.65`, single progenitor class, single optical band, and no Display Cabinet wiring.
- **Pass 1 (feature build + 3D noise + iGPU optimization)**: `ok: true`, `49.5 fps` (up from `23.8 fps` on AMD Radeon iGPU after cutting redundant `fbm4` calls and moving to 24-step 3D cauliflower raymarch!), `28,654` B gz, `0` errors/warnings.
  - Visual wins: Radial blast smear completely replaced by billowing crimson-tangerine cauliflower plumes; clean magenta transition with zero olive sheen; razor-sharp Crab Nebula remnant; jaw-dropping Type Ia White Dwarf accretion disk, Hypernova X-Ray bipolar GRB jets, and Infrared glowing dust.
  - Critique (defects caught by inspecting real PNGs & playtest JSON):
    1. **Tweakpane v4 dark body text during expand**: `.tp-rotv_c` transitioned from `opacity: 0`, caught dim in screenshot, and needed stronger `--tp-label-foreground-color` / `--tp-input-foreground-color` / `--tp-groove-foreground-color` contrast.
    2. **`.tl-hint` clipped by top edge of `#tl`** at `1280×720` (`bottom: 56px` overlapped `#tl` top at `65px`).
    3. **Mobile `390×844` top header & scrubber overlap**: `OBSERVATORY CONSOLE` (`250px`) clipped the `A` of `SUPERNOVA`, and `T−10s` overlapped `BOUNCE` on the mobile scrubber.
    4. **Synthetic `setPointerCapture` exception** in headless pointer tests + missing `hashchange` listener for live `#s=` switching.
- **Polish Pass 2 (final)**: `ok: true`, **`50.4 fps`** at `989×556` on **AMD Radeon iGPU**, `worstFrameMs: 107.3`, `readyMs: 3775`, **`28,843` B gz** (`28.2 KB` <= `30.0 KB`), `0` errors, `0` warnings; desktop & mobile live playtests passed with `0` errors, `0` warnings, `0` failed requests, `0` overlaps (`overlaps: []`).
  - Fixed Tweakpane v4 contrast & instant crisp open (`opacity: 1!important; transition: none!important` on expanded `.tp-rotv_c`/`.tp-fldv_c`, high-contrast `#fff` / `rgba(224,234,248,.92)` tokens, dark `<select>` options).
  - Raised `.tl-hint` to `bottom: max(76px, calc(var(--sab) + 74px))` cleanly above `#tl`.
  - Shrunk mobile Tweakpane title/width to `'Console'` / `170px` (`left: 210px` on `390px`), leaving generous margin beside `SUPERNOVA`, and hid `BOUNCE` on `<= 720px` so mobile shows clean `T−10s` / `+1000 yr` with zero overlap and `40×40px` touch targets.
  - Guarded `setPointerCapture` with `try/catch` and added live `hashchange` listener (`hashFrz: "1"` verified).

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **4** (`50.4 fps` at `989×556` on AMD Radeon iGPU) · Craft **5** → **avg 4.8 (AAA shipped)**.
- Capture (`tools/capture.mjs supernova`, AMD Radeon iGPU D3D11): `ok: true`, **`50.4 fps`**, **`28,843` B gz (`28.2 KB`)**, `3,525,794` B mp4, `2,550,943` B gif, `0` errors, `0` warnings.
- Playtest (`1280×720` & `390×844`, non-`?demo`): `0` errors, `0` warnings, `0` failed requests, `0` overlaps, Display Cabinet save verified (`cabCount: 1`), `#s=` live hash restore verified (`hashFrz: "1"`), Photo Mode `P` & freeze-frame `K` verified.

## Interesting things discovered / created
- **True 3D isotropic vs spherical-angle raymarch noise**: Sampling `fbm(normalize(p))` stretches Rayleigh-Taylor ejecta into radial dandelion spokes; sampling `fbm(pDef * invRM)` immediately produces authentic 3D billowing solar/supernova cauliflower plumes.
- **Tweakpane v4 custom-container root class**: Mounting with `{ container: el }` creates `.tp-rotv` (not `.tp-dfwv`), and its `.tp-rotv_c` starts at `opacity: 0` with a 0.2s linear fade; overriding `.tp-rotv.tp-rotv-expanded .tp-rotv_c` keeps dark frosted-glass drawers razor sharp immediately on open.
- **Zero-cost multi-class geometry morphing**: Sharing one merged 3D filament cage and raymarch loop across Type II (prolate Crab), Type Ia (spherical Tycho + accretion spiral disk, zero central remnant), and Hypernova (pinched hourglass bipolar GRB cocoon + collimated relativistic jets) delivers three iconic supernova morphologies inside `28.2 KB` gzip.
- **AMD iGPU raymarch budget**: Dropping redundant `fbm4` calls and reusing `lobe`/`finger` for shock-rim breakup plus keeping `UnrealBloomPass` explicitly half-res doubled capture FPS (`23.8 → 50.4 fps`) while improving visual sharpness.
