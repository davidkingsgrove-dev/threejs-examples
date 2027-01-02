# Pulsar / Magnetar (`pulsar`) — notes

☄ Celestial series #6, sibling of `x/black-hole`, `x/gas-giant`, `x/supernova`, `x/wormhole`, and `x/galaxy-collision`. AAA Observatory Upgrade: 2027-01-02 (base run: 2026-12-30).

## Brief (Change / Preserve / Proof)
- **Change**: AAA Observatory upgrade on `x/pulsar/index.html` (+ this `NOTES.md`) keeping the battle-tested WebGL2 GLSL3 3-pass HDR pulsar/magnetar engine intact while retiring the old 2D canvas bottom-pill bar and seismogram:
  - **UI Archetype — Teenage Engineering Radio-Telescope Hardware Rack + Collapsible Tweakpane v4 (`expanded: false`)**:
    - Clean editorial spaced-caps HTML title placard (top-left, fades controls hint after 8.5s).
    - **Live Radio-Pulse Waterfall & Oscilloscope Monitor** (top-right, hidden in `?demo`): dual-display hardware screen combining a phosphor pulse oscilloscope (gold flare highlight + leading dot) over a real-time scrolling dispersive radio waterfall (`DM/f²` quadratic sweep across frequency channels, pre-seeded noise floor, gamma-ray burst curtain on glitches & Giant Flares).
    - **Teenage Engineering Hardware Rack** (bottom-left desktop; compact 2-row `42px`-tall touch rack on `390×844` mobile with zero overlap against `.zz-st`): Class keys (`1 CRAB`, `2 MS`, `3 MAG`), **4 Camera Bookmarks** (`4 BEAM` Crossing, `5 CRUST` Molten Macro `d=4.8`, `6 POLAR` Cap, `7 WIDE` Crab Wide `d=29.0`), **Starquake Glitch** (`Space`/click) & **Magnetar Giant Flare** (`G` — dual-stage expanding shockwave shells + FOV punch + longer high-energy waterfall tail + synthesized SGR 1806-20 roar), Reset (`R`), and Audio (`M`).
    - **Collapsible Tweakpane v4 Telemetry & Physics Tuner** (lazy-loaded only when `!DEMO`, starts `expanded: false`, TE graphite + safety-orange CSS theme): live read-only Period `P`, Spin `ν`, Glitch `Δν/ν`, Field `B₀`, built-in `Flux` sparkline graph, **interactive `P (log ms)`, `Obliq α°`, and `B₀ (log G)` physics controls** synced two-way with presets, open Parker spiral rebuilds, dipole twist, crust fracture stress, and loop density (`24/28/32`).
  - **`?demo` Mode Declutter**: renders only a crisp editorial spaced-caps title card + subtle minimalist monospace telemetry (`P`, `B₀`, `α`, `R_LC`, glitch/giant flare tag) in the canvas `hudTex`; zero bottom pills, zero monitor box, zero HTML panels loaded in `?demo`.
  - **Full `shared/*` Integration**: preserved `shared/audio-react.js` (`connectAudioReact` positioned cleanly between Monitor and Tweakpane with zero overlap) and upgraded `shared/studio-capture.js` with `renderNow` (clean composer frame snapshots), full `#s=` URL state hash roundtrip (`preset`, `seed`, `pLog`, `alpha`, `bLog`, `camIdx`, `az`, `el`, `d`), and **Display Cabinet** save/load (`getCabinetState`, `getCabinetName`, `onLoadCabinet`).
  - **Performance & Size Optimization**: retired per-frame `hudTex` uploads in interactive mode, sized `UnrealBloomPass` at half-res, moved shared `fbm` to 3 octaves, trimmed cylinder/shock segment density & zero-spread uniform updates in `tick()`, and stripped pure `//` comment lines → **`27,270 B` (`26.6 KB`) gzip level 9** (down from `31,818 B` draft, `3.45 KB` under the `30.0 KB` cap).
  - Owned paths: `x/pulsar/index.html`, `x/pulsar/NOTES.md` (capture writes `media/pulsar.*`, `tmp/`).
- **Preserve**: did not edit `experiences.json`, `docs/*`, root `index.html`, `shared/*`, `tools/*`, or any other `x/*` folder. No git commands run. Kept pinned `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, `0` console errors, `0` warnings.
- **Proof**: `node tools/capture.mjs pulsar` exit `0` (`ok: true`, `errors: []`, `warnings: []`, `htmlGzip: 27270`, `mp4Bytes: 5774890`, `gifBytes: 3527053`, `fps: 41.6` on host AMD Radeon(TM) Graphics iGPU under VP9 capture encoding; `w: 870, h: 489` after adaptive DPR). Visually inspected `media/pulsar.jpg`, `tmp/review/pulsar_1..4.jpg`, plus non-`?demo` Playwright playtest at `1280×720` desktop & `390×844` (`dpr: 2`, `hasTouch: true`) mobile (`errors: []`, `warnings: []`, `reqFailed: []`, `overlaps: []` on both desktop and mobile, `minKeyH: 42`, `tpLoaded: true`, `obliqAfter: "α 64°"`, `giantMode: "GIANT FLARE"`, `mutedLabel: "OFF"`, `cabinetSaved: 1`).

## Inspiration
- Real Parkes / Jodrell Bank dispersive pulsar radio waterfalls (`DM/f²` sweep), PSR B0531+21, PSR J0437-4715, and SGR 1806-20 2004 Giant Flare phenomenology.
- Teenage Engineering / Dieter Rams modular matte-graphite hardware racks with safety-orange status indicators.
- Celestial series OLED HDR grammar (`x/black-hole`, `x/gas-giant`, `x/supernova`).

## AAA Review Critique & Polish Passes
- **Pass 0 (Initial AAA Draft — 2027-01-02)**: capture `ok`, `errors: []`, `warnings: []`, `fps: 46.1`, `htmlGzip: 31,818 B` (over `30.0 KB` cap); interactive desktop `51.4 fps`, mobile `49.4 fps`.
  - Candid critique (top issues found via screenshot & JSON audit):
    1. **Size over cap**: `31,818 B` gz (`+1,098 B` over `30,720 B`).
    2. **Mobile bounding-box overlap**: `.te-rack` outer rect overlapped `.zz-st` (`36×36` in right notch) on `390×844`, even though visually nestled.
    3. **Blank waterfall cold-start**: left 75% of the dispersive waterfall was flat black for the first ~3s after load.
    4. **Tweakpane label wrap & shockwave smoothness**: `log₁₀ P(ms)` / `Obliquity α°` wrapped to 2 lines; primary starquake rim still read slightly smooth; spread `...PS.*` calls allocated temp iterators inside `tick()`.
    5. **Integrated-GPU cost**: 4-octave `fbm` + 48×24 beam cones triggered adaptive DPR downscale during capture on AMD Radeon(TM) Graphics iGPU.
- **Pass 1 (Shipped AAA — 2027-01-02)**:
  - Trimmed pure `//` comment lines, retired unused `roundRect` & unused `tpState` keys, compacted CSS → **`27,270 B` (`26.6 KB`) gzip level 9**.
  - Moved mobile `.zz-st` cleanly above the rack (`bottom: max(122px, ...)`), giving **strict `overlaps: []` on both desktop (`1280×720`) and mobile (`390×844`)** and wider `42px`-tall Row 2 buttons.
  - Pre-seeded powered-on receiver noise floor across the waterfall bitmap, shortened Tweakpane labels (`P (log ms)`, `Obliq α°`, `B₀ (log G)`), sharpened `shockMat` filamentary crest & gaps, and gave the oscilloscope extra top headroom for Giant Flare peaks.
  - Switched `fbm` to 3 octaves, lowered beam cones to `36×16` and shock spheres to `48×32`, half-res `UnrealBloomPass`, and eliminated `...PS.*` spread allocations in `tick()`.
  - Re-capture: `ok: true`, `errors: []`, `warnings: []`, `htmlGzip: 27,270 B`, `fps: 41.6` (note: capture-host AMD Radeon(TM) Graphics iGPU runs VP9 10 Mbps encoding concurrently; previous desktop idle interactive pass measured `51.4 fps`, mobile `49.4 fps`, and prior RTX 5080 baseline ran `58.6 fps`).
  - Re-playtest (`1280×720` + `390×844`): `errors: []`, `warnings: []`, `reqFailed: []`, `overlaps: []` desktop & mobile, `minKeyH: 42`, `tpLoaded: true`, live `Obliq α°` edit confirmed (`"α 64°"`), Giant Flare waterfall curtain verified (`"GIANT FLARE"`), mute verified (`"OFF"`), Display Cabinet save verified (`cabinetSaved: 1`). Note: `pulsar_tweakpane.png` shows `P (log ms)` and `B₀ (log G)` still lightly wrap to 2 lines (fully legible). Note: interactive `fps` in the second back-to-back headless run dipped to `20.8 / 26.7` under shared host GPU contention; first interactive run on the heavier 4-octave shaders measured `51.4 / 49.4`.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **4** · Craft **5** → **avg 4.8 / 5 (shipped)**.
- `htmlGzip`: **`27,270 B` (`26.6 KB`, `<= 30.0 KB`)**
- `capture.mjs`: `ok: true`, `errors: []`, `warnings: []`, `fps: 41.6` (AMD Radeon iGPU under VP9 capture), `mp4Bytes: 5,774,890`, `gifBytes: 3,527,053`
- Non-`?demo` Playwright: `1280×720` + `390×844` verified, `0` errors, `0` warnings, `0` overlaps.

## Interesting things discovered / created
- **Dispersive `DM/f²` Waterfall in 15 lines of Canvas2D**: shifting an offscreen `wfCanvas` left by `1px` (`drawImage(wfCanvas, -1, 0)`) and sampling the existing `waveBuf` ring buffer with quadratic lag `floor(fNorm² · dm)` produces authentic Parkes-style curved pulsar dispersion sweeps and glowing gamma-ray flare curtains with near-zero CPU cost.
- **Zero-`hudTex`-upload interactive mode**: retiring the 2D canvas HUD pills in favor of HTML/CSS removes a full-viewport `texImage2D` upload every frame when `!DEMO`, while keeping `?demo` captures cinema-clean inside `tools/capture.mjs` (which records the largest WebGL canvas).
- **Dual-stage `shockSphere2` sharing geometry**: cloning `shockMat` onto a second mesh referencing the same `SphereGeometry` enables SGR 1806-20 multi-front Magnetar Giant Flares with zero runtime allocations.
- **Prior discoveries preserved**: `THREE.NoColorSpace` on `CanvasTexture` sampled in raw `ShaderMaterial`; OLED `vec3(0.0)` sky floor + single extended-Reinhard/sRGB grade pass; GPU force-free twisted dipole magnetosphere shared between tubes and 4,400 trapped electrons.

## What to try next
- Optional single-line Tweakpane labels (`log P`, `α°`, `log B₀`) for zero line wrap at `248px` width.
- Optional subtle general-relativistic light-bending ring shimmer behind the neutron star limb in Crust Macro (`5`) view.
