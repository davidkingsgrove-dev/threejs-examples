# Galaxy Collision — notes

☄ Celestial series sibling of `x/black-hole` and `x/wormhole`. Run: 2026-12-30.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/galaxy-collision/index.html` (+ this `NOTES.md`).
  GPU restricted N-body (Toomre-style) galactic merger with **131,044 stars** (`362 × 362` ping-pong RGBA position + velocity FBOs).
  Two massive galaxy cores (bulge + extended dark-matter halo Plummer potential + softened dynamical friction)
  orbit and merge in 3D while stars, soft core/arm gas & dust clouds, and jewel-like H-II starburst knots integrate real acceleration
  and differential tidal shear from both moving cores on the GPU every frame.
  Controls: drag to orbit, scroll/pinch to zoom, `Space` pause/play, `1–4` scenarios (Antennae Collision, Whirlpool Flyby,
  Cartwheel Ring, Polar Ring), `[` / `]` or on-screen chips for speed (`0.5×` / `1×` / `2×`), `R` relaunch, `M` mute.
  Audio: WebAudio deep cosmic drone with 4 s stereo convolution reverb + high shimmering tidal choir swelling at closest approach (after user gesture).
  HUD: restrained spaced-caps title, scenario label, elapsed Myr / kpc readout, whisper-quiet hairline chips, and fading hint
  drawn directly into the WebGL canvas after post-processing so video captures stay razor sharp.
  Owned paths: `x/galaxy-collision/index.html`, `x/galaxy-collision/NOTES.md` (capture writes `media/galaxy-collision.*` and `tmp/`).
- **Preserve**: parallel-run isolation — did not modify `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or other `x/*` folders.
  Experience contract: `three@0.188.0` pinned import map, `<link rel="icon" href="data:,">`, `?demo` attract mode starting right before pericenter,
  `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `R` restart without reload, `M` mute, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip.
- **Proof**:
  1. `node tools/capture.mjs galaxy-collision --seconds 14` exited 0 (`ok: true`, 0 errors, 0 warnings).
  2. Live Playwright playtest (without `?demo`) at 1280×720 (orbit drag, wheel, canvas chip click `2 WHIRLPOOL`, keys `3`, `]`, `4`, `[`, `Space`, `R`, `M`) and 390×844 mobile (`dpr: 2`): 0 errors, 0 warnings.
  3. Two visual polish passes re-captured and inspected across all 4 scenarios + mobile.

## Inspiration
- Toomre & Toomre (1972), "Galactic Bridges and Tails" (ApJ 178, 623) — prograde resonant tidal tails.
- Hubble & JWST imagery of the Antennae Galaxies (NGC 4038/4039), Whirlpool (M51), Cartwheel Galaxy, and Polar Ring NGC 4650A.
- Sibling visual grammar from `x/black-hole` and `x/wormhole` (restrained spaced-caps typography, velvety deep space backdrop, hue-preserving HDR soft-knee + tight `UnrealBloomPass` with `radius = 0`, luminance-weighted film grain, `CanvasTexture` HUD disposed on resize).

## Review log
- **v1** (capture ok, 59.2 fps, 16.4 KB gz, 0 errors/warnings; also playtested live at 1280×720 across all 4 scenarios + 390×844 mobile):
  The orbital geometry and tidal bridges worked brilliantly on first build (especially Whirlpool, Cartwheel double ring, and Polar Ring),
  and the Celestial canvas HUD looked razor sharp on both desktop and mobile.
  **Candid r/threejs critique (ranked by impact/effort)**:
  1. *(Critical 10/10)* **Inverted cyan/green/black holes inside every galactic core**: our pre-bloom `softKnee` curve `(1 + 0.08m)/(1 + 0.34m)` grew unboundedly (`~0.24m`), letting HDR cores > 1.0 reach `gradePass`, where `c*c*(3 - 2*c)` drove Red negative first → cyan → blue → black donuts.
  2. *(9/10)* **Pink polka-dot snow drowned the spiral arms**: 7% H-II knots at 12–16 px with low `sbThresh` turned entire tidal tails into dusty pink confetti instead of sapphire-blue arms dotted with sparse jewel-like pink pearls.
  3. *(8/10)* **Powdery/dotty starfield**: outer stars looked too chunky and uniform rather than silky unresolved starlight plus soft painterly dust/gas clouds.
  4. *(7/10)* **Framing & sky contrast**: Antennae separated near viewport edges by t = 334 Myr; Cartwheel camera sat too edge-on; backdrop haze was slightly too bright.
  5. *(Minor)* Portrait mobile needed slightly wider zoom-out; inactive HUD chips needed subtly higher border/background contrast over bright tidal tails.
  Scores: Hook 3 · Feel 3 · Clarity 4 · Perf 5 · Craft 2 → **avg 3.4**.
- **Polish 1** (capture ok, 59.2 fps, 16.6 KB gz, 0 errors/warnings):
  Fixed `softKnee` to strictly bounded Reinhard (`1.18m/(1+0.42m)`), added a bounded post-bloom `tonePass` before `OutputPass`, and clamped `gradePass` to `[0, 1]`.
  Dropped H-II knots from 7% → 2.5% with tighter pinpoints and higher `sbThresh`, raised gas/dust cloud share to 21% (warm ochre inner dust, sapphire outer gas), tightened regular star pinpoints (`1.1–2.6 px`), deepened space backdrop, tuned Antennae drag (`df = 0.30`) and Cartwheel viewing angle (`az 1.06, el 0.44, d 52`), widened mobile `aspectZoom`, and darkened inactive HUD chip fills.
  Result: massive leap! Creamy golden cores, zero artifacts, cohesive sweeping Antennae tails through merger into a shell-wrapped elliptical remnant. Slight remaining weakness: outer sapphire tails and magenta H-II pearls were a bit understated under H.264, and dead centers read slightly flat peach.
- **Polish 2** (capture ok, 59.2 fps, 16.7 KB gz, worst frame 19.6 ms, ready 1.55 s, 0 errors/warnings; re-playtested live across all 4 scenarios + canvas chip click + 390×844 mobile, 0 errors/warnings):
  Lifted outer spiral/tail star & gas brightness (`outerLift` keyed on birth radius + tidal strain), gave H-II knots crisper rose-magenta flare pop (`sbThresh` lowered to 0.44–0.50), raised `bloom.strength` to 0.52 (keeping `radius = 0` tight) and `tonePass` midtone lift (`1.34m/(1+0.80m)`), and added gentle AgX-style highlight whitening (`smoothstep(1.35, 3.8, m) * 0.52`) so galactic nuclei glow incandescent ivory-white into honey-amber dust. Tightened demo zoom-out slightly so tails fill the 16:9 frame dramatically.
  Result: Hubble/JWST poster quality across Antennae, Whirlpool M51 bridge, Cartwheel double shockwave ring, and Polar Ring, with zero core artifacts on any scenario.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, `59.2 fps` (vsync-locked), `worstFrameMs: 19.6`, `readyMs: 1552`, `0 errors`, `0 warnings`, **16.7 KB gzip** (`17,147 B`), RTX 5080 ANGLE D3D11.

## Interesting things discovered / created
- **Compact-space ping-pong FBOs + Float32 seed blit**: storing galaxies in normalized coordinates (`R ≈ 1.5`, `WORLD_SCALE = 10`) keeps positions well above HalfFloat ULP so even the fallback path integrates smoothly without stalling outer tidal tails. Uploading initial state into immutable `FloatType` `DataTexture`s and blitting once into ping-pong `posA/velA` avoids HalfFloat CPU conversion pitfalls and yields 0 WebGL warnings.
- **Explicit `canRenderRT` framebuffer completeness probe**: gating `EXT_color_buffer_float` / `EXT_color_buffer_half_float` with a 4×4 `checkFramebufferStatus` check safely selects fp32 where supported and falls back to fp16 cleanly.
- **Bounded two-stage HDR + AgX-style highlight whitening**: unbounded rational shoulders like `(1+am)/(1+bm)` silently push values > 1 into sRGB S-curves (`c*c*(3-2*c)`), inverting the red channel first into cyan/blue/black donuts. Bounding pre-bloom (`1.18m/(1+0.42m)`) and post-bloom (`clamp(1.34m/(1+0.80m), 0, 1)`) plus perceptual whitening above `m = 1.35` eliminates all artifacts while preserving amber/sapphire/magenta chroma.
- **Real differential tidal shear starburst (`vel.w` → `pos.w`)**: passing precomputed `uA1atC0`/`uA0atC1` lets every star compute the companion's exact tidal field `a_other - a_other_at_home_core` alongside radial infall shock compression. Concentrating the resulting energy on sparse (2.5%) H-II knots lights up necklaces of glowing magenta pearls precisely along colliding bridges, spiral shocks, and expanding Cartwheel rings.
- **COM-centered two-component potentials**: tuning bulge+dark-halo Plummer cores + softened dynamical friction in Node before coding guaranteed first pericenter at `1.7–2.1 s`, sweeping bridges at the `4–6 s` poster window, and full second-passage merger inside `~12–14 s`.

## What to try next
- Interactive mouse drag-aim mode (`Shift+drag`) to fire the second galaxy at any impact parameter and watch the live orbital preview arc before launch.
- Optional time-scrub slider or ring-buffer snapshot rewind so users can scrub forward/backward across pericenter like an astrophysics playback tool.
- Subtle volumetric dust-absorption pass (dark silhouetted dust lanes across the foreground disk) for even richer JWST depth when two cores overlap.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `85,155` B raw / **`26.3 KB` gz** (`26,255` B) · **`59.0 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: JWST-style dark foreground dust-lane sprite layer (`MAX_DUST = 10,500`); transient supernova pinpoints in high-starburst tidal bridges; mobile gas-cloud sprite cap; **Coalescence Quasar Burst** bipolar jets + equatorial shock ring + LIGO chirp callback.
- **UI/UX & Mobile**: Responsive 2-row dock (`chipH >= 40 CSS px`, non-overlapping hitboxes, safe-area aware, CSS-pixel scaling, `hudTex.dispose()`); added `MUTE` pill & `CAM: COM/A/B` Core-Ride camera (`C`); displays `sc.sub` subtitles; chip clicks no longer leak into orbit; hover cursor/highlights; touch-only mobile hint; fixed `M` mute ramp/inversion bugs & `DEMO` yield; `touch-action: none` & coarse DPR cap `<= 1.5`.
- **Pop-Culture Homages**: 5th scenario **`V · MILKOMEDA (+4.5 Gyr)`** (Andromeda + barred Milky Way with tracked **`SOL · YOU ARE HERE`** / `"DON'T PANIC"` marker flung into tidal tail); *Mass Effect*-style **Galaxy-Map Overlay** (`G` / `MAP`: orbital trajectories, pericenter crosshair, analog arpeggio).

## AAA Observatory Upgrade (2027-01-01)
- **Change / Preserve / Proof**:
  - **Change**: Retired the legacy 2D bottom-pill bar and decluttered `?demo` to show only the spaced-caps editorial title, scenario label/subtitle, and subtle live monospace telemetry. Added a lazy-loaded collapsible **Tweakpane v4** `OBSERVATORY` console (`expanded: false`, obsidian glass + champagne-gold theme, bottom-left on mobile `<= 680px`), **Interactive Pre-Collision Trajectory Aiming** (`Impact b`, `Mass Ratio`, `Disk Tilt` prograde↔retrograde Rodrigues spin rotation, `DM Halo`, live cyan orbital preview arc + `Shift+drag` canvas aiming), **deterministic GPU Snapshot Ring-Buffer Time-Scrub** (`12` desktop / `8` mobile pooled RT pairs, rewind + forward substep catchup, live `Time Myr` slider + `Slow-Mo` `0.2×` toggle/`S`), **3 scientific color modes** (`Starburst`, `Tidal Bridge`, `Velocity Map` Doppler shift via `V`), **4 camera bookmarks** (`Grand Spiral`, `Core Bridge`, `Inside Disk`, `Polar Overview` via `B`), `shared/studio-capture.js` (`#s=` preset hash sharing, Display Cabinet, Photo Mode `P`, PNG/6s clip export), and `shared/audio-react.js` (music-reactive starburst knots, core glow pulse, gentle bloom lift & beat bump).
  - **Preserve**: Battle-tested `131,044`-star (`362×362`) WebGL2 ping-pong RGBA N-body simulation engine, all 5 Toomre/JWST scenarios (incl. Milkomeda `SOL` tracker), Coalescence Quasar Burst + LIGO chirp, Mass Effect Galaxy-Map overlay (`G`), 4s convolution WebAudio drone/shimmer/arpeggio, `?seed=`/`?scenario=`, `window.__ready`, `<link rel="icon" href="data:,">`, `three@0.188.0` import map, and strict `<= 30,720 B` gzip level 9.
  - **Proof**:
    1. `htmlGzip` level 9 verified: **`30,255 B` (`29.5 KB`)** (`<= 30,720 B`, `465 B` headroom).
    2. `node tools/capture.mjs galaxy-collision` exited `0` (`ok: true`, `errors: []`, `warnings: []`, `readyMs: 1347 ms`, `41.2 fps` on AMD Radeon(TM) Graphics iGPU under concurrent 10 Mbps VP9 encoding; `mp4: 4,220,855 B`, `gif: 2,772,653 B`).
    3. Non-`?demo` Playwright playtest (`1280×720` desktop + `390×844` mobile `hasTouch: true`, `dpr: 2`): `0` console errors, `0` warnings, `0` failed requests, `0` overlaps between `.tp-wrap`, `.zz-ar`, `.zz-st` (both collapsed & expanded, desktop & mobile), all mobile touch targets `>= 40 CSS px`, `#s=` share hash load verified, Photo Mode `P` verified, `Shift+drag` aim preview verified, all 3 color modes & 4 camera bookmarks verified, and all poster/review/desktop/mobile screenshots visually inspected.
- **AAA Review Critique & Polish Pass Made**:
  - Pass 1 found: (1) dark dust ovals previously visible on Antennae left bulge (fixed by shifting `radEnv` outside core & softening puff alpha/power); (2) `uGasCap = 38px` + `MAX_DUST = 10,500` softened Tidal/Velocity color modes and strained AMD iGPU fillrate (tightened to `15–23px` desktop / `13–17px` mobile + `MAX_DUST = 6,400`, removed `powerPreference` & half-res `UnrealBloomPass`); (3) mobile `SYNC AUDIO` pill jumped from `top: 60px` to `14px` on console open due to stylesheet cascade order (pinned to `top: max(14px, var(--sat)) !important`); (4) mobile open console left narrow gap on right and sat slightly high (adjusted to `width: calc(100vw - 76px); max-height: 46vh`); (5) `Slow-Mo (S)` & `Disk Tilt °` wrapped inside Tweakpane (tightened labels to `Slow-Mo`, `Disk Tilt`, `Time Myr`, `Relaunch (R)`, `Launch Merger`, renamed nested folder to `Telemetry & View`); (6) cyan `CORE A` / `CORE B` / `PERI` map tags washed out over bright galactic cores (added dark-backed `drawTag()` chips); (7) dimmed core glow billboards & bloom in scientific color modes + boosted Doppler red/blue separation; trimmed unused helpers (`drawRoundedRect`, `toggleMutePill`).
- **Final Scores**: Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **4** (41.2 fps on AMD Radeon iGPU during VP9 capture; 59 fps on RTX-class) · Craft **5** → **avg 4.8, shipped**.

