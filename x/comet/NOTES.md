# Comet — notes

## Brief (Change / Preserve / Proof)
- **Change (initial + AAA Observatory Upgrade 2027-01-02)**: single-file Celestial experience `x/comet/index.html` (+ this `NOTES.md`).
  Retained the battle-tested WebGL2 Halley–Kepler comet engine, sculpted bilobed 67P rocky-ice nucleus, emerald C2 coma, sunlit sublimation jets, SDO-style boiling solar photosphere, monotonic Finson–Probstein twin tails, and `HalfFloatType` HDR `EffectComposer` + `UnrealBloomPass` + hue-preserving Reinhard film-grain pass.
  - **UI Archetype — Collapsible Tweakpane v4 Orbital Lab Console**: retired the legacy dark bottom-pill canvas dock; lazy-loaded `tweakpane@4` only when `!DEMO`, anchored bottom-left (`expanded: false` by default, `>= 40px` touch targets on coarse/mobile, zero overlap with `.zz-ar` / `.zz-st`). `?demo` renders only a crisp spaced-caps `COMET` title card + minimal live telemetry (`r`, `v`, `e`, `q`, `tail%`, and `DISCONNECTION EVENT`).
  - **Interactive Eccentricity & Perihelion Orbital Slingshot**: extended high-eccentricity Halley–Kepler solver cleanly across `e = 0.20..0.97` and perihelion `q = 0.21..1.65 AU` (Kepler 2nd & 3rd law scaling), plus `Slingshot → Perihelion (B)` and direct 3D orbital-plane dragging of both the comet and glowing perihelion reticle inside the Heliocentric Map.
  - **4 Observatory Camera Bookmarks (`1`–`4`, `V` cycle)**: `1` Rosetta Macro (`d=3.7`, sharp bilobed rocky-ice craters & fissures), `2` Sunlit Jet Horizon (`d=5.9`, backlit grazing cyan sublimation jets vs Sun), `3` Twin Tail Panorama (`d=20.6`, iconic V-fan separation), `4` Heliocentric Orbit Map (`d=108`, full ellipse + 1 AU guide + equal-area sweep wedge + draggable perihelion reticle).
  - **Solar Wind Gust / Ion-Tail Disconnection Event (`G`)**: launches an expanding 3D additive CME shockwave shell from the Sun; on impact it carves a dramatic plasma disconnection seam + violet-cyan kinked breakaway cloud racing down the ion tail, with camera micro-shake, coma flash, particle burst, and WebAudio plasma-whoosh sweep (also showcased automatically in `?demo` around `t ≈ 6.2 s`).
  - **Shared Platform Integration**: wired `shared/gallery-bridge.js` (`recordVisit` + toast cues), `shared/studio-capture.js` (`#s=` share URL hash + `hashchange` live restore + `.glb`/`.stl` nucleus export proxy + PNG snapshot `renderNow` + Display Cabinet + `P` Photo Mode), `shared/audio-react.js` (`position: 'top-right-below'`, driving Alfvén ion-tail ripples, coma shimmer & beat-triggered CME gusts), and `shared/gamepad.js` (analog orbit/zoom + face buttons for Pause/Slingshot/Gust/Bookmark/Preset/Reset).
  - **AMD iGPU & r188 Optimization**: disabled unused swapchain MSAA (`antialias: false` under `EffectComposer`), sized `UnrealBloomPass` at half-res, eliminated per-frame `Vector3.clone()` allocations in the hot loop, disposed/recreated `hudTex` on resize, and tuned adaptive DPR trigger (`t > 6s`, `fps < 36`) so transient startup jitter never downscales `1280×720`.
- **Preserve**: strict isolation — only `x/comet/*` edited (`index.html`, `NOTES.md`); `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `shared/*`, `tools/*`, and sibling experiences untouched. No `git` commands run. Contract: `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `R` reset, `M` mute, audio only after gesture, `0` errors/warnings, `>= 55 fps` @ `1280×720`, `<= 30.0 KB` gzip level 9.
- **Proof**: `htmlGzip = 26,444 B` (`25.8 KB`); `node tools/capture.mjs comet` exited 0 (`ok: true`, `1280×720`, `58.5 fps`, `0` errors, `0` warnings); real non-`?demo` Playwright playtest at `1280×720` and `390×844` verified `0` console errors, `0` warnings, `0` failed requests, `0` overlaps collapsed & expanded, Tweakpane v4 mount/expand, all 4 camera bookmarks, Solar Wind Gust, Studio Capture & Photo Mode (`P`/`Esc`), and `#s=` hash restore at `e = 0.96`. Visually inspected `media/comet.jpg`, `tmp/review/comet_1..4.jpg`, and desktop/mobile playtest PNGs.

## Inspiration
- Sibling Celestial visual language: `x/black-hole` (HDR soft-knee, tight bloom, velvet space, restrained HUD).
- ESA *Rosetta* imagery of Comet 67P/Churyumov–Gerasimenko (bilobed rocky-ice nucleus, fractured cliffs, sunlit jets).
- Comet Hale-Bopp (1997), NEOWISE (2020), C/2022 E3 ZTF, and real heliophysics *disconnection events* captured by STEREO/SOHO.
- Finson–Probstein syndyne/synchrone dust tail mechanics and Keplerian orbital visualizers.

## Review log
- **v1 → Polish 2 (2026-12-30, initial ship)**: `59.2 fps` (RTX 5080), `27,365 B` gz, `avg 4.8`. Fixed negative frame-1 `dt`, hairpin-free monotonic Finson–Probstein syndynes, Sun-relative follow camera, Rosetta close-up clarity fade, fragment-shader icy fracture veins, and SDO limb granulation.
- **AAA Upgrade v1 (2027-01-02)**: `58.1 fps` (AMD Radeon iGPU), `26,271 B` gz (`-1,094 B` vs prior despite new features!), `0` errors, `0` warnings.
  **Candid r/threejs critique:**
  1. *(Critical)* `DISCONNECTION EVENT` / `PERIHELION` line-2 telemetry sat only ~2px above `.zz-ar` (`SYNC AUDIO`) pill on desktop (`top: 60px`).
  2. *(Critical)* Additive root overlap between straight cyan Ion tail and golden Dust tail blew out `y = 0..0.38` into a flat cream-white hot strip in Halley/Sungrazer/mobile.
  3. *(High)* Close-up particle sizing (`max 26 px`) created large bokeh snowballs in Rosetta Macro & Jet Horizon, and `ionSheath` projected a visible cylinder cut-off edge near the dark backside lobe.
  4. *(Medium)* Hale-Bopp aphelion slightly clipped the bottom edge of the Heliocentric Orbit Map (`d = 84`); Sun sat partially off the right edge on `390×844` mobile portrait (`dm = 29.8`).
  5. *(Medium)* Navigating to `#s=` on the same open tab didn't trigger reload restore (missing `hashchange` listener).
  6. *(Low)* Tweakpane label `Perihelion AU` wrapped to 2 lines; background pinpoint stars were slightly too dim (`k = 260`).
- **AAA Polish 1 (2027-01-02)**: `26,445 B` gz (`46.5 fps` transient downscale to `989×556` before adaptive DPR tuning). Fixed all 6 critique items:
  - Shifted `.zz-ar[data-pos="top-right-below"]` to `top: max(72px, ... + 56px)` for generous breathing room on desktop & mobile.
  - Tamed Ion & Dust root alpha/curves (`smoothstep(0.01,0.14)` + `rootTame`, `dust curve 1.06/0.68/0.38`, `0.48u + 0.72u²`) and trimmed `dustP`/`ionP` sizes with near-camera fade (`max 9.5 * uPR`), completely eliminating whiteout overlap & Macro bokeh snowballs.
  - Offset `ionGroup` `+0.34 * ionDir` with feathered `smoothstep(0.04,0.18)` + `camFade` orbit-line dimming; pulled Orbit Map (`d=108/138`, target `-0.96*a*e`) and mobile portrait Panorama (`dm=35.0`) so full ellipse and Sun frame cleanly.
  - Added `hashchange` listener for live `#s=` share links, shortened `q (AU)` label to single line, brightened pinpoint blackbody stars (`k = 192 - fi * 58`).
- **AAA Final Verification (2027-01-02)**: Raised adaptive DPR downscale trigger from `t > 3, fps < 44` to `t > 6, fps < 36` to avoid transient startup downscaling. Final capture: **`ok: true`, `1280×720`, `58.5 fps`, `worstFrameMs: 60.5 ms`, `0` errors, `0` warnings, `htmlGzip: 26,444 B` (`25.8 KB`), `85,637 B` raw, `mp4Bytes: 2,802,278`, `gifBytes: 2,447,131`**, AMD Radeon(TM) Graphics (ANGLE D3D11).

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped (AAA upgraded)**.

## Interesting things discovered / created
- **High-eccentricity Halley–Kepler solver (`e = 0.20..0.97`)**: cube-root starter + 12 clamped Halley iterations converges reliably up to `e = 0.97`, paired with safe semi-major axis clamping so aphelion stays inside the `900`-unit sky sphere and perihelion clears the solar photosphere.
- **Shader-driven ion-tail disconnection kink**: a single Gaussian gap mask + surging violet-cyan breakaway blob + vertex sinusoidal deflection driven by `uGust`/`uGustPos` turns an expanding 3D CME shell impact into an unmistakable heliophysics disconnection event at near-zero GPU cost.
- **Zero-overlap corner choreography**: retiring canvas bottom pills freed `~1 KB` gzip after adding all AAA features, placing collapsed `Tweakpane v4` bottom-left, `.zz-st` bottom-right, editorial title top-left, compact telemetry top-right, and `.zz-ar` cleanly underneath at `top: 72px`.

## What to try next
- Optional anti-tail visual alignment spike when camera crosses the orbital plane near perihelion.
- Interactive planet markers (Earth/Jupiter 1 AU & 5.2 AU orbit ticks) inside the Heliocentric Map for instant solar-system scale.
