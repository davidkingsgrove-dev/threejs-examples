# Kinetic Flip-Disc Wall (`flipdot-kinetic`)

Experience #126 of **The Wunderkammer Collection** — a museum-framed `48 × 28` (`1,344`-disc) electromagnetic brass & velvet-obsidian kinetic flip-disc and telescoping piston relief sculpture.

## Change / Preserve / Proof Brief

- **Change**:
  - Owned paths: `x/flipdot-kinetic/index.html`, `x/flipdot-kinetic/NOTES.md`.
  - Build a zero-build single-file Three.js (`three@0.188.0`) kinetic sculpture featuring `1,344` dual-sided circular/notched electromagnetic flip-discs in a single `InstancedMesh` (`θ = 0` matte velvet-obsidian `#0d0f16`, `θ = π` burnished satin 24k champagne-gold with lathe brush grain and central magnet boss, rose-copper chamfered edge rim, 45° corner pivot notches) mounted on telescoping dark-steel piston pins inside a brushed dark American walnut & anodized antique-bronze museum case.
  - Coupled `Float32Array` physics engine (`zPos, zVel, waveCurr, waveVel, theta, omega`) with 2D wave-equation surface wakes, bi-stable spring-detent rotational inertia, fork-stop overshoot bounce, and 4 modes (`1` Fluid Wake & Shockwave, `2` Horological `HH:MM:SS` Flip-Clock + 60s perimeter sweep, `3` Conway's Flip-Life with Gosper Glider Gun + Pulsar + age Z-relief, `4` Chladni Cymatic Mandala + optional live `MIC` FFT drive) plus WebAudio split-flap solenoid clatter cascades.
- **Preserve**:
  - Strict parallel workspace isolation: no modifications to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any other `x/*` directory; no `git` commands.
  - Contract compliance: `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` 14s choreography, `window.__ready = true`, `pixelRatio <= 2`, zero per-frame allocations, `<= 22 KB` gzip, post-bloom `CanvasTexture` HUD with auto-wrapping 2-row mobile pill chips and automatic `390×844` portrait zoom-out.
- **Proof**:
  - `node tools/capture.mjs flipdot-kinetic --seconds 14` (exit 0, 0 errors/warnings, `>= 55 fps`).
  - Real interactive Playwright playtest (non-`?demo`) at `1280×720` and `390×844` testing wake painting, shockwaves, all 4 modes, polarity inversion, camera orbit, mute, and reset.
  - Visual inspection of poster, 4 video review frames, and desktop/mobile screenshots, followed by r/threejs critique and polish passes.

## Inspiration

- **BREAKFAST Studio** (*Brixels* & electromagnetic flip-disc relief installations)
- **AlfaZeta** XY5 electromechanical flip-dot matrices & **Solari Udine** horological split-flap departure boards
- Chladni cymatic standing-wave plates & Conway's Game of Life mechanical cellular automata

## Review & Polish Pass 1 (Candid r/threejs Critique)

After capturing `v1` (`58.4 fps`, `19,202 B` gzip, `0` errors/warnings) and running a full non-`?demo` interactive Playwright playtest at `1280×720` and `390×844`, inspecting all 11 captured images surfaced 6 high-impact visual improvements:

1. **Upper-Left Specular Hotspot & Header Overlap**: `keySpot` (`intensity: 155`) blew out dense patches of gold discs in the upper-left quadrant toward pale cream-white, and the top walnut rail sat right beneath the top-left HUD subtitle.
   - *Fix*: Reduced `keySpot` to `102` at a deeper raking angle `(-9.2, 6.6, 7.2)`, deepened satin 24k gold base albedo (`roughness: 0.38..0.49`, bloom `threshold: 1.30, strength: 0.16`), widened `fitDist()` vertical framing (`5.45 / tanHalf`), and added a translucent dark museum-glass header card behind the title & telemetry.
2. **Mode 1 Fluid Wake Coverage**: Wide hysteresis (`0.035..0.105`) caused ~65% of the board to latch into one big golden sheet instead of distinct concentric shockwave rings and calligraphic ribbon wakes.
   - *Fix*: Tightened hysteresis (`0.095..0.145`), narrower brush radius (`0.48`), and multi-ring soliton shockwave packets (`cos(band * 2.45)`) so concentric alternating gold/obsidian rings ripple cleanly across the wall.
3. **Horological Clock Colon Blink-Off in Stills & Perimeter Hour-Pip Wrap**: Blinking colons (`ms < 680`) happened to be off in the `media/flipdot-kinetic.jpg` poster, and `p % 12 === 0` on `148` perimeter discs placed an extra pip 4 discs from 12 o'clock.
   - *Fix*: Made the dual colons permanently golden while expressing the 1 Hz heartbeat physically through sinusoidal piston Z-relief pulsing + second-tick velocity pop; computed exact 12-fold perimeter pip indices via `Math.round(k * PERIM_LEN / 12)`.
4. **Velvet-Obsidian Figure-Ground Contrast**: Lower-right `rimLight` (`z = 5.4`, intensity `1.45`) washed recessed obsidian discs with warm grey-brown diffuse light.
   - *Fix*: Moved `rimLight` to a true grazing plane (`z = 1.65`, intensity `0.88`) so it selectively illuminates raised piston walls and mid-flip copper rims while keeping recessed obsidian (`roughness: 0.84, metalness: 0.12`) deep velvet-black.
5. **Gallery Wall Seam at Steep Orbit Angles**: At `~42°` camera orbit, the `46×28` plaster wall plane revealed its right edge.
   - *Fix*: Expanded `galleryWall` to `120×80` fading seamlessly into `#07080d`.
6. **Machined Watchmaking Detail on Pistons**: Added vertex-colored **satin-bronze guide bushings** around the dark-gunmetal piston shafts and boosted clock/Flip-Life Z-relief (`0.32` / up to `0.68`) so raking 3D relief gleams like horological hardware.

## Polish Pass 2

1. **Opening `?demo` Concentric Shockwave Timing**: Timed secondary shockwaves at `t = 1.05s` and `t = 2.55s` so the opening raking camera sweep shows nested concentric golden electromagnetic rings intersecting the figure-8 wake right through the first 4 seconds.
2. **4-Quadrant Flip-Life Choreography**: Added **Kok's Galaxy** (`9×9` period-8 rotating brass spiral oscillator) in the lower-left quadrant alongside the **Gosper Glider Gun** (upper-left) and **13×13 Pulsar** (lower-right), balancing all four quadrants of the `48 × 28` wall in multi-tiered cell-age piston relief.
3. **Engraved Brass Museum Plaque**: Added a procedural etched brass gallery plaque (`Nº 126 · KINETIC FLIP-DISC RELIEF · 48 × 28`) inlaid on the lower dark walnut cabinet rail.

## Rubric Scores & Verdict

| Criterion | Score | Notes |
| --- | :---: | --- |
| **1. Hook in 5 s** | **5 / 5** | Opens at a raking museum spotlight angle as concentric 24k gold electromagnetic shockwave rings and a calligraphic wake surge across 1,344 flipping discs on telescoping pistons, before snapping into a live `HH:MM:SS` split-flap horological clock. |
| **2. Feel / Juice** | **5 / 5** | Bi-stable magnetic detent torque + fork-stop bounce recoil, 2D wave-equation surface wakes, camera micro-shake on shockwaves, smooth camera easing, ACES tone-mapping + calibrated high-threshold bloom, and density-capped WebAudio split-flap solenoid clatter cascades. |
| **3. Clarity** | **5 / 5** | Direct cursor/touch wake painting across any mode, click/`Space` shockwave, obvious 1–4 mode pill chips (`WAKE`, `CLOCK`, `LIFE`, `MANDALA`), `INVERT`, optional `MIC`, `SOUND`, and `RESET`, responsive across `1280×720` and `390×844`. |
| **4. Performance / Robustness** | **5 / 5** | ~`59 fps` at `1280×720`, `0` console errors/warnings, 2 instanced draw calls for 2,688 moving mechanical parts, zero per-frame allocations (`Float32Array` buffers), ~`19.5 KB` gzipped. |
| **5. Craft** | **5 / 5** | Custom closed-revolution dual-sided flip-disc `BufferGeometry` with 45° corner pivot cutouts, machined central magnet boss, rose-copper chamfered edge rim, satin 24k gold lathe grain (`roughness >= 0.38`), deep velvet-obsidian contrast, satin-bronze piston guide bushings, and mitered American walnut cabinet frame. |

- **Average**: **5.0 / 5.0** — **Verdict**: `shipped` (good enough & museum-ready).

## Interesting Techniques Discovered / Created

- **Single-Draw-Call Dual-Material + Copper-Rim Disc Geometry**: By tracing one closed surface of revolution from front obsidian center (`+Z`) across a 45° rose-copper chamfer and cylindrical edge to the back 24k gold face (`-Z`, with a stepped permanent-magnet boss) and modulating perimeter radius around `45° / 225°` for authentic stator fork cutouts, a single `InstancedMesh` renders 3 distinct PBR material zones (`aPart`) with split crease normals and per-instance alloy/brush variation via `gl_InstanceID`.
- **Decoupled Piston Translation vs. 45° Fork-Axle Rotation**: Splitting the 1,344 dual-sided discs and 1,344 telescoping gunmetal-and-bronze piston yokes into two aligned `InstancedMesh` calls lets every piston translate along `+Z` while its disc pivots freely through `0 ↔ π` inside the stationary fork prongs at the piston tip.
- **Zero-Allocation Solenoid Cascade Audio**: Counting exact `θ = π/2` crossings per frame and scheduling up to 6 micro-staggered bandpass-filtered (`1.85–4.2 kHz`) impulse grains plus a `148 → 54 Hz` walnut-cabinet thump reproduces the unmistakable acoustic texture of a 300-disc Grand Central electromagnetic departure board cascade without clipping.

## Wave 2027-01 AAA Studio & Playable Brass Flip-Breakout Arcade Upgrade

### Change / Preserve / Proof Brief
- **Change**:
  - **Photorealistic Museum Wall Craft**: Upgraded renderer to `THREE.AgXToneMapping` (`exposure: 1.06`) paired with a procedural **Structured Gallery Track-Light & Negative-Fill PMREM IBL** (`buildStructuredGalleryIBL`), chamfered **`RoundedBoxGeometry`** inner antique-bronze bezel rails, outer brushed American walnut cabinet bars, corner spline inlays, and etched brass plaque, plus **3 GPU-Uniform Disc Finish Editions** (*1: 24K Brushed Brass & Velvet-Obsidian*, *2: Braun Safety-Orange & Matte Graphite*, *3: Sterling Silver & Prussian Cobalt*) with coordinated track-light color temperatures.
  - **Mode 7 — Playable `FLIP-BREAKOUT` Arcade on `1,344` Physical Discs**: Turned the `48 × 28` electromagnetic matrix into a playable electromechanical Breakout board featuring `8 × 5` (`40`) mirror-symmetric `5 × 2` tiered brass bricks, a blazing high-relief `2 × 2` flipping ball trailing magnetic wake ripples and pitched solenoid chimes, a machined 9-disc bottom paddle steered smoothly by **Mouse/Touch X, `A/D`, `←/→`, or `createGamepad()`**, progressive ball acceleration, combo multipliers, wave-clear stadium cascades, and live Explorer Passport score & medal reporting (`reportScore('flipdot-kinetic', ...)`).
  - **UI Diversity & iGPU `hudStamp` Optimization**: Retired the 2D canvas bottom-pill row completely (`>= 94%` unobstructed 3D viewport in `?demo`), dirty-cached the top-left museum placard via `hudStamp` (~5 redraws/sec instead of 60/sec for `57+ fps` on integrated GPUs), and mounted a **`!DEMO` Teenage Engineering / Braun Matte-Graphite Corner Controller Deck (`TE-FD48`)** in `top-right` (auto-collapsed on `390×844` mobile) with non-blocking **inline live Marquee `<input type="text">`**, Photo Relief upload + contrast fader, Finish Edition switches (`1–3` / `E`), `INVERT` (`I`), `FREEZE` (`F`), `CLEAR` (`C`), `♫ SYNC` (`V`), cold/active `MUTE` (`M`), and `RESET` (`R`).
- **Preserve**: All existing modes (`Fluid Wake`, `Flip-Clock`, `Flip-Life`, `Chladni Mandala`, `Text Marquee`, `Photo Relief` Floyd-Steinberg dithering), `connectAudioReact`, `mountStudioToolbar` & `decodeStateHash`, `showToast` / `recordVisit` / `reportScore`, and `htmlGzip <= 29.5 KB`.
- **Proof**: `node tools/capture.mjs flipdot-kinetic --seconds 14` (`0` errors, `0` warnings, `>= 57 fps` on AMD Radeon iGPU) + real non-`?demo` Playwright playtest at `1280×720` (`dpr: 2`) and `390×844` (`dpr: 2`, mobile touch) + visual inspection of all capture frames and desktop/mobile PNGs.

### AAA Upgrade Polish Pass Critique & Fixes
1. **Mobile `390×844` Top-Bar Separation**: Initial mobile check showed the collapsed `TE-FD48` header pill touching the right edge of the top-left museum placard. Compacted the mobile collapsed latch (`● STUDIO ▾`) and tailored concise mobile placard & Breakout touch hints (`Slide thumb to steer 9-disc paddle · Tap launches`) for clean separation.
2. **Edition 2 & 3 Specular Contrast**: Under warm amber gallery lights, Prussian Cobalt dark faces caught warm copper reflections. Deepened matte charcoal graphite & Prussian cobalt linear albedo (`roughness: 0.87`) and coordinated `keySpot` / `rimLight` / `coolFill` color temperatures per Finish Edition so Braun Safety-Orange pops against charcoal graphite and Sterling Silver gleams against deep Prussian cobalt.
3. **`2 × 2` Breakout Ball High-Speed Visibility**: At `21+ rows/s`, rotational spring inertia left leading ball discs half-flipped (`θ < π`). Boosted ball-cluster rotational snap (`θ >= 2.90, zPos >= 0.68`) with a trailing piston wake disc so all 4 discs of the `2 × 2` ball gleam unmistakably on every frame.

## What to Try Next

- Add multi-ball split power-up bricks or a custom `48 × 28` brick-pattern editor exportable via `#s=` creation hash URLs.
