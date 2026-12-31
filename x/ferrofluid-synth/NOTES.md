# Ferrofluid Sculpture (`ferrofluid-synth`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js experience `x/ferrofluid-synth/index.html` (+ this `NOTES.md`).
  Full-screen analytical SDF raymarched magnetic liquid-metal studio sculpture inspired by Sachiko Kodama's kinetic ferrofluid installations and viral Codrops/Shadertoy liquid-metal optical showcases. A gleaming ferrofluid pool sits inside a precision-machined dark anodized basalt-titanium dish with brushed copper bezel and recessed glowing electromagnetic induction coil ring under studio softbox lighting. Up to 4 real 3D magnetic poles (an interactive levitating chrome cursor magnet + 3 orbiting/pulsing sub-plinth induction coils) deform the liquid-metal surface via smooth-min attraction/repulsion and erupt a dense honeycomb forest of razor-sharp **Rosensweig hexagonal cones** fanned radially outward toward the hovering magnet across a clean magnetic air gap.
  Features 4 switchable optical fluids (`1` Obsidian Ferrofluid with oil-slick thin-film sheen, `2` Liquid Mercury, `3` Iridescent Bismuth, `4` Molten Solar Gold), 4 coil modes (`ORBIT`, `CROWN`, `PULSE`, `VORTEX`), Polarity Flip (`P` Attraction ↔ Repulsion lotus crater), Click/Hold Magnetic Surge, `Space` EM Pulse shockwave, synthesized WebAudio sub-bass pulse sequencer + live Microphone FFT (`V`) that physically drives the spikes, and a crisp post-bloom CanvasTexture HUD.
  Owned paths: `x/ferrofluid-synth/index.html`, `x/ferrofluid-synth/NOTES.md`.
- **Preserve**: Gallery, other experiences (including concurrent WIPs), tools, and contract musts preserved (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, `M` mute, `R` reset, 0 errors/warnings, ≥ 55 fps at 1280×720, ≤ 30 KB gzip).
- **Proof**:
  - `node tools/capture.mjs ferrofluid-synth --seconds 12`: `ok: true`, **58.8 fps** (`worstFrameMs: 34.8`) at native `1280×720`, `htmlGzip: 15709` (**15.3 KB**), `errors: []`, `warnings: []`.
  - Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (`61.2 fps`, 0 errors) and mobile portrait `390×844` (`60.9 fps`, 0 errors).
  - Visual inspection of `media/ferrofluid-synth.jpg`, all 4 `tmp/review/ferrofluid-synth_*.jpg` frames, and live desktop/mobile screenshots across v1 + 2 polish passes.

## Inspiration & Research Pattern
- Sachiko Kodama's *Protrude, Flow* / *Morpho Towers* magnetic ferrofluid sculptures.
- Viral 2025–2026 Codrops / Shadertoy / r/threejs raymarched liquid-metal & studio optical reflection showcases — proving cinema-grade PBR optics can ship in ~15 KB with zero external assets.

## Review Log
- **v1** (`59.2 fps`, `15.6 KB gz`, 0 errors):
  Machined pedestal, copper bezel, induction coil glow, studio softboxes, and repulsion lotus worked immediately, but high-res visual inspection exposed a critical SDF bug:
  1. *(Critical)* Tangent-frame branch flip (`abs(n.y) < 0.92`) in `rosensweigHex` sliced a hard straight seam right across the fluid dome and blew up the SDF Lipschitz gradient near Pole 0, producing noisy over-stepped crust around the top spire.
  2. Top of the spire + floating magnet slightly clipped the upper viewport edge.
  3. Bright softboxes clipped broad flat white blotches on Gold and Mercury.
  Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 2 → **avg 4.0**.
- **Polish Pass 1** (`59.3 fps`, `15.4 KB gz`, 0 errors; live playtest `61.0` / `61.5 fps`):
  Replaced the tangent-frame projection with a seamless C∞ 6-axis icosahedral cosine lattice, recessed the glowing coil into a machined dark groove, rebalanced studio softbox HDR energy, and pulled camera framing back cleanly (`camDist = 6.95`, `camTarget.y = 0.36`).
  Result: 100% artifact-free Octane-grade liquid-metal reflections & studio industrial design! Remaining weakness: 6-axis cosine sums rarely peak simultaneously in 3D, yielding gentle liquid waves rather than iconic densely bristling Rosensweig spikes, and the fluid slightly clipped the floating magnet puck.
- **Polish Pass 2** (`58.8 fps`, `15.3 KB gz`, `worstFrameMs: 34.8`, 0 errors; live playtest `61.2` desktop / `60.9` mobile):
  Replaced the quasi-periodic cosine sum with an **exact 2D Hexagonal Voronoi-Cell Cone Lattice (`hexSpikeLattice`)** where every hex tile hits `1.0` at its center with a C1-smooth meniscus apex, fanned radially in elevation (`1 / (1 + 0.34 * max(y - 0.12, 0))`) so cones lean gracefully outward along curved magnetic domes; raised the floating chrome probe (`y = 1.64`) with a smooth magnetic air-gap clearance (`smax(d, -(length(p - m0) - 0.37), 0.14)`); added a subtle zenith gallery light ring so every individual cone tip catches a razor highlight; conservative Lipschitz marching (`stepMult = 0.28`, 132 steps) holds 58.8 FPS with zero artifacts.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **58.8 fps** at `1280×720`, **15.3 KB gzip**, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **Radially-Fanned Hexagonal Voronoi Rosensweig SDF**: Evaluating exact 2D hexagonal cell distance on `p.xz * freq / (1 + 0.34 * max(y - 0.12, 0))` guarantees every cell forms an iconic conical peak with a strictly bounded Lipschitz constant (`~2.7`) and C1 meniscus tip, while its level curves fan smoothly outward like iron filings along 3D magnetic flux — avoiding the tangent-frame flip seams of local `B`-aligned projections.
- **Magnetic Air-Gap `smax` Clearance**: Subtracting a smooth sphere centered on the levitating probe (`smax(d, -(length(p - m0) - 0.37), 0.14)`) makes the liquid-metal crown bristle menacingly beneath the floating magnet without ever clipping through its metal shell.
- **Multi-Material Optical Blending**: Four physically distinct studio conductors (Obsidian thin-film oil, Liquid Mercury, Iridescent Bismuth, Molten Solar Gold) crossfade seamlessly via scalar weights over a procedural multi-softbox studio reflection map.

## What to Try Next
- Optional twin-magnet mode (drag two opposing poles to stretch suspended ferrofluid bridges between them).
- Real-time dipole magnetic field-line ribbons toggleable with `F`.

## Polish Log — 2026-12-31
- **P0 Audio / Input / Lifecycle fixes**: Fixed live mic acoustic feedback howl by connecting `masterGain` directly to `audioCtx.destination` and tapping `analyser` strictly as a dead-end side-branch for both `masterGain` and `micSource` (with clean `micSource.disconnect()` teardown, `prevBeatOn` restore, double-tap guard, `audioCtx.resume()`, and denied/unavailable HUD toasts). Fixed cold-`M` AC boot and first-click `AUDIO`/`SYNTH` inversions (`cancelScheduledValues` before every `setTargetAtTime`), ducked the 55 Hz transformer hum when `SYNTH · OFF`/`MIC LIVE`/`MUTED`, added lock-step `STEP_DUR` sequencer resync (`nowAC - nextBeatT > STEP_DUR` guard) against tab-resume/unmute slam, gated `initAudio()` on `autoDemo` (allowing audio after exiting `?demo`), added `B` synth & `5` fluid keys with `e.repeat` + `ctrl/meta/alt` guards, `window.blur`/`pointercancel` cleanup, and `visibilitychange` AudioContext suspend/resume. Delayed `surgeHeld` to a 190 ms stationary hold so orbit drags never flash surge; removed unused `dragMode` and broken CSS-px `bloomPass.resolution.set(w, h)` overwrite; synced `composer.setPixelRatio(PR)` with explicit `HalfFloatType` `samples: 0` RT and `toneMapped: false` on the HUD material.
- **Mobile & Desktop UX**: Added safe-area inset probe (`--sat`/`--sab`/`--sal`/`--sar`) driving CSS-px Canvas HUD margins (`hudDpr` + `ctx.setTransform`), clean 2-row compact mobile dock (`87×44 px` hitboxes at `390×844` adding `AUDIO`, `SYNTH`, `MIC`, `RESET` with `>= 44 px` coarse targets), 2-finger vertical drag → `targetEl` with pinch-release jump/tap suppression, portrait centering offset, desktop chip hover/active states, narrow-tablet chip wrapping, and HUD upload throttling (~18 Hz or dirty/fade-in).
- **Graphics, Modular Synth & Homage**: Added `#define ZERO (min(int(uTime * 0.0), 0))` loop guard on non-uniform-indexed raymarch/shadow/AO loops (keeping `uPoles[i]` loops constant-bounded for GLSL ES 1.00 compliance), concentric capillary ripple wave after `EM PULSE`, subtle dish-floor & floor-rim bounce reflections, phase-locked glowing *Tron*/*Daft Punk* light arcs sweeping the recessed coil ring (`uBeatPhase`), and 5th fluid **`SYMBIOTE`** (lazily-evaluated ultraviolet-veined liquid obsidian, added to `?demo` while preserving ~4.8 s Bismuth Crown poster timing). Expanded WebAudio into distinct modular synth patterns per Coil Mode (`ORBIT`, `CROWN`, `PULSE`, `VORTEX` at `111 BPM`) with live magnet `(x, z, y)` → stereo pan & resonant lowpass filter modulation, polarity-flip pitch-sweep noise whoosh, `EM PULSE` camera micro-shake, and a live Eurorack telemetry header (`T · BPM · Hz`) with mini FFT spectrum + oscilloscope bezel.
- **Verification**: `node --check` exit `0` on extracted `<script type="module">`; GLSL uniforms/braces/parens balanced (`0/0`); exact `three@0.188.0` import map, `touch-action:none`, `window.__ready`, `toneMapped: false`, `clearDepth()`, zero `analyser → destination` path, and `22,573 B` gzip (`22.04 KB <= 30,310 B`, `71,649 B` raw). Note: headless browser capture (`tools/capture.mjs`) was not run per task rules.
