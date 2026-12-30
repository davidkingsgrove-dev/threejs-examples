# Grass Field (`x/grass-field`)

## Brief — Change / Preserve / Proof
- **Change**: Self-contained procedural Three.js experience (`x/grass-field/index.html`, `26.6 KB` gzipped) rendering **122,000 GPU-instanced stylized prairie grass & golden wheat blades** (108,000 grass + 14,000 wheat stalks on desktop; 61,000 on coarse touch pointers) across sculpted sunlit rolling hills under a painterly golden-hour sky. Features a custom vertex/fragment shader with layered sweeping directional wind gusts (visibly brightening/darkening rolling waves across the hillside), a **256×256 `HalfFloatType` GPGPU damped-spring trail FBO** paired with immediate analytic radial parting around both the mouse/touch cursor and a controllable **floating burnished-bronze astrolabe wind-wisp orb** (mouse/drag/WASD/touch + `Space` terrain-conforming wind gust shock-ring), tip-to-root AO, translucent subsurface backlighting, instanced wild poppies & gossamer dandelion tufts, soft-core airborne dandelion seeds/fireflies, 3 lighting moods (`1` Golden Prairie, `2` Crisp Morning Dew, `3` Firefly Twilight), post-bloom canvas HUD overlay, and procedural WebAudio prairie wind swells + tactile grass rustling.
- **Preserve**: Gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` experiences left untouched. All contract must-haves satisfied (`three@0.188.0` static import map, `window.__ready`, `?demo` attract mode, `R` reset, `M` gesture-gated mute, desktop + touch + resize safety, `<= 30 KB` gzipped, `>= 55 fps`, zero console/page/network errors).
- **Proof**:
  - Final capture `node tools/capture.mjs grass-field` exited 0: `ok: true`, `errors: []`, `warnings: []`, **`fps: 58.8`**, `worstFrameMs: 17.7`, **`htmlGzip: 27254` (`26.6 KB`)**.
  - Final interactive play-test `play_check_any.mjs grass-field` (without `?demo`, exercising clicks, drags, WASD, Space, M, R on desktop 1280×720 + touch tap on mobile 390×844) exited 0: `ok: true`, `errors: []`.
  - Visually verified `media/grass-field.jpg`, all 4 `tmp/review/grass-field_*.jpg` frames, plus live desktop and mobile play screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Iconic real-time GPU-instanced prairie grass & wind-wave showcases on r/threejs (Ghost of Tsushima, Breath of the Wild, Studio Ghibli sunlit meadows, SimonDev / al-ro procedural grass shaders).
- Hybrid elastic spring-damper GPU trail simulation driven by an interactive luminous bronze wind-lantern astrolabe orb.

## Review Log

### v1 Capture & Critique (`fps: 59.2`, `28.5 KB` gz, `ok: true`)
- **Initial scores**: Hook `3.5`, Feel `4.0`, Clarity `3.8`, Perf `5.0`, Craft `3.4` -> Avg `3.94`.
- **Top issues spotted on visual review**:
  1. Golden Prairie sky & distant hills looked washed-out beige/khaki because the sky's blue gradient started above the camera's vertical FOV (`d.y > 0.32`) and fog density (`0.0115`) swallowed distant ridges.
  2. Active HUD pills (`1 GOLDEN`, `GUST`, `SFX`) and top-left title lacked contrast against the bright horizon.
  3. Foreground poppies were oversized/crowded near the lens and dandelion puffballs read as chunky opaque white polygons.
  4. The bronze wind-wisp's bright aura slightly washed out its engraved astrolabe rings; Twilight's crescent moon clipped the upper viewport edge.
  5. Grass blades blended into uniform olive instead of distinct lush emerald prairie grass contrasted against golden wheat drifts & bolder dark/bright wind waves.

### Polish Pass 1 (`fps: 58.9`, `26.3 KB` gz, `ok: true`)
- Lowered sky gradient transitions so deep cerulean-cobalt sky, billowing peach-gold cumulus banks, and sunlit horizon all frame the viewport; cut fog density in half with cool-warm aerial perspective.
- Tuned grass to deep emerald roots -> rich meadow green -> sunlit golden tips alongside distinct honey-amber wheat drifts, amplified directional wind-wave crest/trough contrast (`0.58x..1.50x`), and sharpened parted furrow contrast (`kSpring = 6.8, damp = 1.55`, wider stroke + golden rim walls).
- Scaled up the burnished antique-bronze astrolabe orb with darker copper-patina shading and tighter core aura so filigree rings stay crisp; lowered Twilight's crescent moon cleanly inside the frame.
- Refined poppies to smaller organic ruby-crimson clusters and rebuilt dandelions as airy 14-filament radial starbursts; dimmed flower ambient in Twilight so the bronze orb carves dramatic warm color pools.
- Upgraded HUD pills to high-contrast dark glass with vivid mood-accent borders and deduplicated shared GLSL helpers (`sampleTrail`, `applyAtmoFog`), reducing gzip size by `2.2 KB`.

### Polish Pass 2 (`fps: 58.8`, `worstFrameMs: 17.7 ms`, `26.6 KB` gz, `ok: true`)
- Eliminated the faint rectangular clipping seam on the top-left HUD title scrim by switching to an unclipped elliptical radial gradient.
- Upgraded the hilltop prairie oak canopy with multi-octave painterly leaf dappling, vertical crown AO, and golden sunlit crown rim.
- Lowered cerulean sky zenith slightly further for stronger blue-gold contrast on 16:9 desktop and added brushstroke meadow texture to distant rolling hills.
- Lowered & brightened warm chartreuse-gold fireflies over the foreground meadow crests in Firefly Twilight (`3`) for richer bokeh sparkle.

### Final Rubric Scores (Verdict: `shipped`)
| Axis | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | **4.8 / 5** | Pre-warmed luminous parted furrow behind the spinning bronze astrolabe orb across 122k swaying emerald-gold blades + Twilight crescent moon reveal. |
| 2. Feel / Juice | **4.8 / 5** | Real 256² GPGPU elastic spring-damper trails + analytic rim parting, terrain-conforming gust shock-ring, dandelion seed bursts, ribbon trail & WebAudio wind/rustle synth. |
| 3. Clarity | **4.8 / 5** | Zero start gate, crisp post-bloom canvas HUD on desktop & 390×844 mobile (`>= 42px` buttons), intuitive steer/orbit/mood/gust controls. |
| 4. Performance / Robustness | **5.0 / 5** | 58.8 fps (17.7 ms worst frame), 26.6 KB gz, zero errors across desktop & mobile play-tests, adaptive DPR & touch safe-area handling. |
| 5. Craft | **4.7 / 5** | Painterly cerulean-to-amber sky, circular-arc blade curvature with view-space edge thickening, tip-to-root AO, subsurface backlighting, Morning Dew glints & burnished bronze orb. |
| **Average** | **4.8 / 5** | Exceeds good-enough bar (all axes >= 4.7, avg 4.8). |

## Interesting Techniques Discovered / Created
1. **Single-Pass RGBA16F Elastic Spring-Damper Trail FBO**: Packing horizontal bend `(dispX, dispZ)` and spring velocity `(velX, velZ)` into one `256×256` `HalfFloatType` ping-pong pair (with automatic `UnsignedByteType` normalized fallback) runs a 2-substep underdamped harmonic oscillator (`k = 6.8, c = 1.55`) with capsule-segment stroke injection for both the bronze orb and cursor plus an expanding concentric wind-gust ring impulse—producing silky, elastic whip-back recovery across all 122,000 grass/wheat blades and 1,380 wildflowers in < 0.1 ms.
2. **True Circular-Arc Bending + View-Space Edge Thickening**: Bending grass blades along a circular arc (`horiz = arcR * sin(ang)`, `vert = arcR * cos(ang)`) preserves physical blade length instead of shearing, while subtly rotating edge-on blades toward the camera right vector eliminates thin-pixel aliasing and makes 122k blades read with lush, velvety volume at 59 fps with zero alpha-test discard.
3. **Pre-Warmed Opening State**: Advancing the bronze wind-wisp and GPGPU trail FBO 80 steps before Frame 0 ensures the first rendered frame (and the first 2 seconds of `?demo`) opens immediately mid-swoop with a dramatic parted golden corridor already carved across the hillside.

## What to Try Next
- Add an optional gentle summer rain / storm gust preset with dynamic rain streaks, puddles in valley hollows, and rolling thunder swells.
- Let users drop 2–3 persistent orbiting mini wind-wisps to braid interlocking elastic trails across the meadow.
- Add subtle dynamic grass-top shadow receiving from the passing volumetric cloud bank heights.
