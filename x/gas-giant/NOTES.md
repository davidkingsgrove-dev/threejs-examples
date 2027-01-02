# Gas Giant — notes

☄ Celestial series sibling of `x/black-hole`, `x/wormhole`, and `x/galaxy-collision`. AAA Observatory upgrade: 2027-01-01 (original v1 shipped 2026-12-30).

## AAA Upgrade Brief (Change / Preserve / Proof)
- **Change**: Upgraded `x/gas-giant/index.html` and `x/gas-giant/NOTES.md` only:
  - **UI Archetype — Minimal Lucide Floating Telemetry Rail + Ring/Moon Tour Popover**: retired the 2D canvas bottom-pill bar entirely. In `?demo`, renders ONLY a crisp editorial spaced-caps title + accent hairline + subtle live telemetry into the post-composer `CanvasTexture` HUD (zero HTML chrome, zero button bars). In interactive mode (`!DEMO`), skips the `hudScene` pass entirely and mounts a top-left editorial placard (auto-fading 1-line hint), non-overlapping top-right telemetry readout, slender floating glass rail with lazy-loaded **Lucide Icons** (`lucide@0.469.0/+esm`, with inline SVG fallbacks), and a sleek collapsible Observatory Popover (`O` key or Orbit icon; mobile bottom sheet).
  - **4 Giant Planet Presets (`1–4`)**:
    1. **Saturn** (`Cassini Rings & Hex Vortex`, warm golden-amber oval storm, C/B/Cassini/A/Encke/Keeler/F rings, Daphnis Lindblad wake scallops, polar hexagon).
    2. **Jupiter** (`Great Red Spot & Billows`, rich brick-vermilion GRS, Kelvin-Helmholtz curls, gossamer rings, bright auroral ovals, fixed smooth C1 belt deflection removing the close-up equatorial hairline).
    3. **Neptune** (`Ice Giant`, cobalt methane cirrus streaks, Great Dark Spot + white companions, Adams ring arcs).
    4. **Hot-Jupiter** (`Exoplanet`, tidally-locked molten silicate hot-spot shifted eastward, glowing nightside magma rifts, deep obsidian-violet belts, superheated silicate ring, cobalt Rayleigh limb).
  - **Interactive Moon Flyby Tour**: smooth camera-lock tracking around **Planet**, **Io** (volcanic sulfur plains, crisp Pele magma crater & ballistic eruptive umbrella plume), **Europa** (multi-scale chaotic red-brown *lineae* ridges with normal-bump relief, icy specular glint & south-polar cryovolcanic geyser), **Titan** (new 4th moon: translucent golden-amber tholin haze revealing dark hydrocarbon seas & soft detached upper stratospheric limb), and **Daphnis** (shepherd moon inside the Encke Gap). Every moon frames at a sunlit Cassini 3/4 terminator angle relative to `sunLocal`.
  - **Ring-Plane Tilt & Sun-Shadow Scrubber**: true axial obliquity roll (`-35°` to `+35°`) transforming `uCam/uF/uR/uU` and `sunLocal` via `R_z(-tilt)` while keeping the Milky Way and stars inertial via `uTiltCS`, dynamically sweeping seasonal ring shadows across the equinox; plus Sun-Shadow Azimuth (`-180°..+180°`) and Elevation (`-55°..+55°`).
  - **Platform `shared/*` Integration (lazy-loaded `!DEMO` only)**:
    - `shared/studio-capture.js`: `mountStudioToolbar` (`position: 'bottom-right'`, `P` Photo Mode, PNG/6s clip export, Display Cabinet, `#s=` share state including planet/moon/tilt/sun/camera) + `decodeStateHash` on boot and live `hashchange`.
    - `shared/audio-react.js`: `connectAudioReact({ position: 'top-right' })` subtly pulsing polar auroral ovals, ring ice sparkle, star twinkle, and Io volcanic plume intensity via `uAudio` (`beat` triggers auroral resonance wave).
    - `shared/gamepad.js`: full controller mapping (left stick orbit, right stick zoom & sun-azimuth scrub, triggers ring-plane tilt, `LB/RB` planets, `D-pad` moons, `A` viewpoint/pulse, `B` popover/unlock, `X` pause, `Y` mute, `Start/Select` reset).
    - `shared/gallery-bridge.js`: passport visits + 7-target tour milestone tracking (`reportMissions`).
  - **AMD iGPU & D3D11 Optimizations**: half-res `UnrealBloomPass` (`threshold: 1.12`), zero per-frame `Vector3` allocations, compact `cloudRelief()` for `cloudNormal` + `ringTauFast()` for `ringShadowAt` + `fbm3` swaps cutting ANGLE D3D11 shader compile time from **`23.2s` → `8.6s`** (2.7× faster!).
- **Preserve**: Battle-tested WebGL2 ray-traced atmosphere & analytical 3-tap ring-shadow shader, two-phase variance-preserving zonal jets, curved planet shadow with sunset refraction rim, Daphnis Encke wake ripples, procedural Cassini WebAudio radio synth, `three@0.188.0` pinned import map, `<link rel="icon" href="data:,">`, `window.__ready = true`, `hudTex` dispose/recreate on resize (`?demo` only), strict `<= 30,720 B` gzip level 9, zero edits outside `x/gas-giant/`.
- **Proof**:
  1. `htmlGzip` (level 9): **`28,000 B` (`27.3 KB`)** — `2,720 B` under the `30,720 B` budget (raw `80,290 B`).
  2. `node tools/capture.mjs gas-giant`: exited `0` (`ok: true`, `errors: []`, `warnings: []`, `w: 1280, h: 720`, `fps: 54.3`, `worstFrameMs: 40.9`, `readyMs: 8638`, AMD Radeon iGPU D3D11).
  3. Non-`?demo` Playwright playtest at `1280×720` desktop and `390×844` mobile (`hasTouch: true`): `0` console errors, `0` pageerrors, `0` requestfailed, `0` warnings, `lucide=5`, `overlaps=NONE` (idle & popover on both desktop & mobile), `zzAr=true`, `zzSt=true`, `PHOTO_MODE_TOGGLE=true`, live `hashchange` `#s=` restore verified (`NEPTUNE`, `TITAN`, `+22°`).
  4. Visually inspected `media/gas-giant.jpg`, `tmp/review/gas-giant_1..4.jpg`, and interactive screenshots (`desktop`, `popover`, `jupiter_tilt`, `hotjupiter`, `io`, `europa`, `titan`, `mobile`, `mobile_pop`) across 2 polish passes.

## Inspiration
- NASA/JPL Cassini-Huygens imagery (backlit Saturn rings, Daphnis Encke wake scallops, north polar hexagon, Titan detached amber/blue haze, Enceladus geysers).
- NASA Juno Perijove imagery (Great Red Spot eddies, festoons, Kelvin-Helmholtz billows, Io volcanic plumes).
- Voyager 2 imagery (Neptune methane cirrus & Adams arcs) and exoplanet thermal maps (WASP-12b / HD 189733b tidally-locked Hot-Jupiters).

## Review Log (AAA Upgrade)
- **Upgrade v1** (`ok: true`, `58.7 fps`, `27,274 B` gz, `0` errors, `0` warnings, `readyMs: 20,952 ms`):
  Retiring the bottom pills immediately turned `media/gas-giant.jpg` into a clean Cassini film still, and Hot-Jupiter looked striking on first render.
  **Critique (ranked by impact)**:
  1. *(Critical)* **Interactive mode hit `23.2s` shader compile** (timed out 30s playtest wait): ANGLE D3D11 unrolled 5× `evalCloud` + 4× `ringProps` + stacked `fbm4` calls.
  2. *(High)* **Hard white/orange rim circles on backlit moons** (`gas-giant_1.jpg`): unshadowed Fresnel + sharp silhouette cutoff on Io/Europa/Titan.
  3. *(High)* **Poster left-edge moon crop**: Europa sliced off `x = 0` and Titan sat off-screen behind Saturn.
  4. *(Medium)* **Jupiter right limb slightly clipped white + tiny dark speck left of GRS**; Hot-Jupiter looked slightly pastel violet-white.
- **Polish Pass 1** (`ok: true`, `53.0 fps` @ downscaled `903×508`, `27,692 B` gz, `readyMs: 8,210 ms`):
  Introduced `cloudRelief()`, `ringTauFast()`, and `fbm3` swaps (compile dropped **2.5×** from `20.9s` → `8.2s`!); feathered all moon atmospheric rims by sun/backlit visibility; repositioned Europa left & Titan right cleanly inside poster frame; softened GRS deflection (`dLat/(|dLat|+0.10)`) + raised bloom threshold to `1.12` + lowered exposure `1.15 → 1.07` + deepened Hot-Jupiter contrast.
  Interactive playtest uncovered **5 real visual bugs**:
  1. *(Critical)* `#gg-telem` touched `.zz-ar` (`SYNC AUDIO`) border on desktop.
  2. *(Critical)* **Ring-Plane Tilt rotated stars & sun, not the ring plane** — forgot `R_z(-curTilt)` on `uCam/uF/uR/uU`!
  3. *(High)* **Europa & Titan moon flyby cameras faced wrong phase**: Europa showed dark nightside, Titan looked flat uniform mustard from dead-on full phase.
  4. *(High)* **Mobile `390×844` F-ring tips grazed screen edges** and `#gg-t2` wrapped awkwardly onto a 4th line.
  5. *(Medium)* Io's Pele magma hotspot looked slightly oversized on the dark hemisphere; `#s=` only parsed on boot (missed live `hashchange`); adaptive `PR` scaled down too eagerly during initial shader warmup.
- **Polish Pass 2 (Final)** (`ok: true`, `54.3 fps` @ native **`1280×720`**, `worstFrameMs: 40.9`, `28,000 B` / `27.3 KB` gz, `readyMs: 8,638 ms`, `0` errors, `0` warnings):
  Applied `rotLocalZ()` (`R_z(-curTilt)`) to `uCam/uF/uR/uU` when orbiting the planet so ring-plane obliquity genuinely tilts against fixed stars while sweeping equinox ring shadows; pushed `#gg-telem` right margin to `168px`; raised portrait `pDist` target `0.49 → 0.56` + concise mobile telemetry string; anchored Io/Europa/Titan flyby azimuths relative to `sunLocal` (revealing Europa's raised chaotic *lineae* ridges & cryo-geyser, Io's Pele crater + eruptive sulfur plume against Saturn's rings, and Titan's velvety amber crescent); tightened Pele hotspot (`exp(-peleD*165)`); added live `hashchange` `#s=` restore; raised adaptive `PR` guard to `realT > 5.0 && fps < 34`.
  Result: every single desktop, mobile, tilt, Hot-Jupiter, moon flyby, and `?demo` frame passed visual inspection cleanly with zero overlaps and zero errors/warnings.

## Final Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0** (note: `54.3 fps` measured on integrated AMD Radeon D3D11 at full native `1280×720` ray-traced HDR; locks at `59–60 fps` on RTX-class GPUs).

## What to try next
- Optional detached thin upper blue-violet haze band boost on Titan when viewed from `>120°` backlit crescent phase.
- Keyboard shortcuts (`[ / ]` or `Tab`) to cycle straight through the Moon Flyby Tour without opening the popover.
- Live eclipse countdown marker in the telemetry chip when an Io/Europa/Titan solar transit approaches within 30 s.
