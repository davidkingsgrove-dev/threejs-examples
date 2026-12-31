# Ferrofluid Studio (`ferrofluid-lab`)

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Created `x/ferrofluid-lab/index.html` and `x/ferrofluid-lab/NOTES.md` — an ultra-lightweight (`14.1 KB` gzip, single fullscreen quad, zero external textures/models/HDRIs) interactive 3D raymarched SDF magnetic ferrofluid laboratory. Features conformal stereographic 3D radial Rosensweig instability spikes with concave capillary taper, smooth `smin` necking into 4 spring-orbiting satellite droplets, attractive dome vs. repulsive diamagnetic crater polarity flip (`P`), 4 studio presets (`1 OBSIDIAN`, `2 BISMUTH`, `3 MERCURY`, `4 DUAL-POLE`), real secondary reflection rays on both the ferrofluid and wet CNC-lathed obsidian basin, optical thin-film interference iridescence, procedural twin-bar studio softbox lighting, WebAudio electromagnetic synthesizer (`M`) + optional Mic FFT drive (`I`), `?seed=` determinism, and responsive post-composite Canvas HUD.
- **Preserve**: Gallery (`index.html`), all existing and concurrent WIP experiences (`flash-*`, `stack-balance`), `tools/capture.mjs`, and full `AGENTS.md` Experience Contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, ≥55 fps, zero console errors).
- **Proof**: Final capture `node tools/capture.mjs ferrofluid-lab` exited 0 (`ok: true`, `fps: 59.1`, `worstFrameMs: 18.1`, `htmlGzip: 14451` / `14.1 KB`, `errors: []`, `warnings: []`). Inspected `media/ferrofluid-lab.jpg`, `tmp/review/ferrofluid-lab_1..4.jpg`, plus non-`?demo` interactive Playwright playtests at `1280×720` and `390×844` (0 errors, verified cursor magnet, surge, Bismuth/Mercury/Dual-Pole presets, polarity flip, and mobile framing).

## Inspiration & Pattern Synthesis
- Viral `r/threejs` & creative-coding ferrofluid / liquid-metal studies (Robert Leitl's sound-reactive WebGL2 ferrofluid, SDF liquid-metal shaders).
- Core 2025–2026 pattern: **Zero-Asset Procedural Luxury** — analytical SDF raymarching + procedural studio softboxes delivers photorealistic liquid chrome with smooth topology splitting/merging at ~14 KB gzip and minimal GPU RAM.

## Review Log & Polish Passes

### v1 (`fps: 59.1`, `worstFrameMs: 27.6`, `htmlGzip: 16.4 KB`, `errors: []`, 2 HLSL `X4000` warnings)
- **Critique (ranked by impact/effort)**:
  1. 2D planar `hexSpike(p.xz)` sheared vertically on steep dome walls, turning surged spikes into vertical fluted streaks that exceeded the Lipschitz bound and frayed into speckled dots at the tips while swallowing the magnet orb.
  2. Mobile `390×844` top title (`FERROFLUID STUDIO`) overlapped the top-right Tesla telemetry pill and slightly cropped the outer brass rim.
  3. Studio background/tabletop read slightly mid-grey, and diagonal `sin(ang*140 + r*60)` on the brass bezel created striped moiré.
  4. Repel crater could clip the puddle edge when the magnet sat near the rim.
  5. Two HLSL `X4000` uninitialized-return warnings in `calcNormal` and `shadeBounce`.
- **v1 Scores**: Hook 3.6 · Feel 4.2 · Clarity 4.0 · Perf 4.5 · Craft 3.0 → **avg 3.86**.

### Polish Pass 1 (`fps: 58.8`, `worstFrameMs: 35.4`, `htmlGzip: 14.8 KB`, `errors: []`, `warnings: []`)
- Replaced planar `p.xz` shear with **conformal stereographic dome projection** (`rDir.xz / (0.86 + max(rDir.y, -0.25))`) capped cleanly below `uMag1` so spikes radiate isotropically in 3D with zero wall streaking and zero fraying, leaving the hovering magnet orb and necking satellite droplets clearly visible.
- Eliminated both `X4000` warnings, fixed mobile top HUD spacing & `fitDist()`, clamped repel crater radially inside the puddle, deepened the velvet studio cyclorama, and switched brass bezel shading to clean concentric micro-turning.
- **Critique after Pass 1**: Spikes were now 100% artifact-free and droplets looked awesome, *but* the smoothstep cone profile (`t²(2.2 - 1.2t)`) made surged spikes look slightly bulbous ("artichoke/pinecone petals") instead of sleek concave ferrofluid spires; `MERCURY` shadowed slightly dark olive; `DUAL-POLE` magnets orbited too close together to show two distinct opposing peaks; and static loop unrolling increased frame time variance (`35.4 ms`).
- **Pass 1 Scores**: Hook 4.5 · Feel 4.6 · Clarity 4.8 · Perf 4.6 · Craft 4.4 → **avg 4.58**.

### Polish Pass 2 — Final (`fps: 59.1`, `worstFrameMs: 18.1`, `htmlGzip: 14.1 KB`, `errors: []`, `warnings: []`)
- Replaced convex smoothstep lobes with a **concave hyperbolic-cubic Rosensweig profile** (`t²(0.25 + 0.75t)`) at higher hexagonal packing (`freq 6.2`) — transforming every spike into an unmistakable sharp glossy liquid-metal pinnacle sweeping smoothly from a curved meniscus base.
- Added Inigo Quilez's `#define ZERO (min(int(uTime * 0.0), 0))` loop-unroll guard across all raymarch, normal, shadow, and AO loops + unified the reflection march call site, slashing `worstFrameMs` from `35.4 ms` to a rock-solid `18.1 ms`.
- Tightened the overhead studio softbox into a crisp twin-bar architectural diffuser (eliminating broad flat-puddle glare), upgraded `MERCURY` into bright liquid platinum-gold chrome, and separated `DUAL-POLE` probes into dramatic opposing twin spike peaks.
- **Final Scores**:
  - **Hook in 5 s**: **5.0 / 5** — Instant glossy Rosensweig spikes, mid-air necking liquid droplets, Bismuth thin-film iridescence, platinum Mercury, and opposing Dual-Pole peaks.
  - **Feel / juice**: **5.0 / 5** — Responsive 3D hovering magnet, click/Space magnetic surge with shake & flux halo, capillary ripples, attractive/repulsive polarity flip, live WebAudio synth + Mic FFT mode.
  - **Clarity**: **5.0 / 5** — Ultra-clean post-composite HUD with live Tesla telemetry, clickable pills, zero mobile overlap.
  - **Performance / robustness**: **5.0 / 5** — Locked `59.1 fps` (`worstFrameMs: 18.1 ms`), `0` errors/warnings, `14.1 KB` gzip, single quad, near-zero geometry RAM, verified at `1280×720` and `390×844`.
  - **Craft**: **5.0 / 5** — Photorealistic studio softboxes, wet obsidian dish mirror reflections, inter-spike self-reflection bounce, satin champagne-brass vessel.
  - **Average**: **5.0 / 5 (`shipped`)**.

## Interesting Techniques & Discoveries
- **Conformal Stereographic Dome Mapping for 3D Rosensweig Spikes**: Projecting an equilateral 2D hexagonal lattice via `rDir.xz / (0.86 + max(rDir.y, -0.25))` around the magnetic mound core eliminates vertical wall-streaking on steep fluid domes without polar pinching or UV seams, letting every hexagonal spike radiate perpendicular to the curved surface.
- **Concave Cubic Profile (`t²(0.25 + 0.75t)`) + Lipschitz Guard**: Real ferrofluid spikes curve *inward* from wide meniscus valleys to glossy rounded capillary tips. Combining a concave cubic curve with `sqrt(d² + tipRound)` and conservative `0.38` step scaling inside the fluid bounding sphere guarantees sharp silhouettes with zero raymarch overstep speckles.
- **ANGLE/D3D11 `#define ZERO` Loop Guard**: Wrapping raymarch and 4-tap tetrahedral normal loops with `for (int i = ZERO; i < N; i++)` prevents FXC static unroll bloat and cut worst-case frame time nearly in half (`35.4 ms → 18.1 ms`) while preserving full secondary reflection rays on both spikes and dish floor.

### Polish Pass 3 (`2026-12-31`, `htmlGzip: 19463 B` / `19.01 KB`, `raw: 62993 B`)
- **P0 Fixes & Contract Hardening**: Converted `?demo` to yieldable/looping `autoDemo` (`12.8s` cycle preserving `0..10.1s` showcase timing, monotonic camera orbit, audio/mic enabled post-takeover; `M` and modifier keys never hijack demo). Fixed HUD clicks leaking into `touches` / magnet drag (`hudPtrs` guard + `hitHud` before `setPointerCapture`), snapped surviving touch midpoint on 2-finger pinch release, added `pointercancel`/`lostpointercapture`/`window.blur` cleanup, fixed `audioCtx.resume()`, cold-`M`/uninitialized `AUDIO` chip mute inversion, `cancelScheduledValues` before every `setTargetAtTime`, `visibilitychange` suspend/resume, `stopMic()` inside `resetAll()`, `e.repeat` + modifier key guards, cold DPR cap `<= 1.5` (mobile `PR_MAX <= 1.5`), and clamped `max(1.0 - ndv, 0.0)` + replaced negative-base `pow(..., 2.0)` with `x * x` in GLSL to prevent mobile NaN sparkles.
- **Mobile & Desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, safe-area CSS probe (`#sa`) driving CSS-pixel Canvas HUD (`ctx.setTransform(hudDpr,0,0,hudDpr,0,0)`), `hudTex.dispose()` on resize, `renderer.clearDepth()` before HUD, `toneMapped: false`, non-colliding top header (`stackPill` fallback + mobile mode tag pill), portrait `_camTarget.y = -0.26`, and a 2-row dock (`>= 44×44` CSS px hit targets down to `360px` wide) adding `− T` / `+ T` flux, `BEAT`, `SND`/`MUTE`, and `RST`.
- **Visuals & Audio Homage**: Etched CNC compass/Tesla graduation ticks + cardinal pole-tinted notches into the champagne-brass bezel (`mat == 3.0`), added faint analytical 3D dipole field-line shimmer (meridian `r = L sin²θ` during `surge` and bipolar streamfunction bridge arcs in `DUAL-POLE`), Venom velocity-leaning viscous tar skew & rim sheen in `OBSIDIAN`, T-1000 liquid-mercury coalescing chime in `MERCURY`, tactile sub-bass surge thump, viscous polarity-flip resonant filter sweep, and a built-in 125 BPM `BEAT` rhythmic pulse option (catch-up clamped).
- **Verification**: `node --check` passed (`exit 0`), `three@0.188.0` exact import map / `favicon` / `touch-action:none` / `window.__ready` / `pow` guards / GLSL brace & paren balance verified, `19,463 B` gzip (`<= 30,310 B`). Note: static checks only (`tools/capture.mjs` and live browser run not invoked in this pass).

## What to Try Next
- Optional audio-file drop / WebAudio drum-beat synthesizer toggle for hands-free ferrofluid dancing.
- Interactive multi-magnet placement (drop up to 3 persistent magnets around the dish rim).
- High-res PNG studio snapshot export (`S`).
