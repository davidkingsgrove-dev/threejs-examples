# Antikythera Cosmos (`antikythera-cosmos`)

*Cabinet of Horology & Lost Inventions — #122*

## Brief (Change / Preserve / Proof)
- **Change**: Built `x/antikythera-cosmos/index.html` and `x/antikythera-cosmos/NOTES.md` — a single-file Three.js (`three@0.188.0`) museum reconstruction of the 2,100-year-old ancient Greek Antikythera Mechanism crowned by a luminous 3D Armillary Celestial Orrery.
- **Preserve**: Strict scope isolation — only touched `x/antikythera-cosmos/*`, `media/antikythera-cosmos.*` (via `tools/capture.mjs`), and throwaway playtest artifacts in the scratch directory. Zero edits to `x/antikythera-orrery/*`, `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or git.
- **Proof**:
  - `node tools/capture.mjs antikythera-cosmos --seconds 14` -> `ok: true`, `errors: []`, `warnings: []`, `fps: 58.4`, `htmlGzip: 24910` (`24.3 KB` <= `28 KB`).
  - Live Playwright playtest (`antiky_playtest.mjs`, without `?demo`) at `1280×720` and `390×844` exercising cold-`M` mute, `Space` Solar & Lunar Eclipse jumps, `X` Cutaway, finishes `1–3`, time crank slider drag, rear orbit inspection, and `R` reset — `0` console errors, `0` warnings, all mobile touch targets `40px` tall.

## Inspiration & Historical References
- The **Antikythera Mechanism** (c. 150–100 BC, National Archaeological Museum of Athens; Freeth, Jones, Steele, Bitsakis 2006–2021 reconstructions): 60° triangular-toothed epicyclic bronze gearwork, Hipparchan eccentric pin-and-slot lunar anomaly (`k1`/`k2` on `e3`), front Greek Zodiac & 365-day Egyptian calendar rings, half-silver/half-obsidian rotating Moon phase sphere, Olympiad dial, and twin Metonic (235-month) & Saros (223-month) spirals.

## Interesting Techniques Discovered / Created
1. **Exact Pitch-Circle Invariant Interlocking Gear Phase**: Every gear pair across all 3 depth layers (`15` gears total including the 90° bevel hand crank) uses a uniform tooth module (`m = 0.056`) and invariant phase offset `θ_B = α·(1 + Z_A/Z_B) + π·(1 - 1/Z_B) - (Z_A/Z_B)·θ_A` so 60° equilateral triangular teeth genuinely interlock tooth-in-valley with zero collision.
2. **True Pin-and-Slot Epicyclic Lunar Kinematics**: Gear `k2` sits offset by `PIN_ECC = 0.115` with a gleaming ruby-tipped brass pin riding physically inside a milled radial slot cut into silvered wheel `k1`, solving `θ_slot = atan2(R·sin M, R·cos M + e)` to visibly accelerate/decelerate the Moon between perigee and apogee.
3. **1:1 Synchronized Mathematical Saros Spiral**: The 223-synodic-month Archimedes spiral texture plots golden `Η` (Helios/Solar) and crimson `Σ` (Selene/Lunar) glyphs from the exact same `draconicNode` + `synodicPhase` eclipse finder used by `Space` Jump-to-Eclipse, with world rotation `PI/2 - sarosFrac * 4 * TAU` so the sliding ruby needle lands dead-center on `Η` or `Σ` at every eclipse lock-in.
4. **Camera-Offset Totality Corona Billboard**: Offsetting the custom GLSL Solar Corona + Diamond Ring plane `+0.26` along the local camera direction in front of the eclipsed `sunMesh` (while darkening `sunOrbMat` during peak totality) reveals a razor-sharp obsidian occulted Moon silhouette ringed by a golden chromosphere and pinpoint 4-spike Diamond Ring instead of a white additive bloom blob.
5. **Dual-Material Aegean Verdigris Contrast**: Splitting structural frame/dial bronze (`matBronze`) from internal gear bronze (`matGearBronze`) lets `2 RELIC` showcase warm oxidized antique bronze/copper gears meshing inside a 2,000-year turquoise-malachite verdigris chassis.
6. **Zero-Horizon Seamless Museum Floor & Vector HUD Icons**: A radially fading custom floor shader with subtle inlaid compass rings eliminates horizon-disc cliffs, while canvas-drawn vector Sun/Moon & Zodiac glyphs avoid headless font-fallback glitches.

## Review Log & Polish Passes
- **v1 Initial Build** (`x/antikythera-cosmos/`): Baked in `PCFShadowMap` (0 Three.js warnings), unmirrored Zodiac ring UVs, clockwise-synced Saros spiral arm, seamless fading floor shader, and vector HUD icons right out of the gate (`58.6 fps`, `27.2 KB` gzip, `0` errors/warnings).
- **Live Playtest + Polish Pass 1** (10 screenshots inspected across `1280×720` & `390×844`):
  - Caught & fixed right-side shroud clipping across the cantilevered Saros dial in Cutaway mode (shrouds now retract gently along `-Z` and turn translucent via `matShroudCedar`).
  - Caught & fixed rear gears `gR2`/`gR3` poking teeth through the dark-cedar frame rails; carved pierced Corinthian brass balustrade inspection windows into the front & rear rails and added rear fill lighting for the Twin-Spiral Metonic/Saros Backplate.
  - Upgraded Total Solar Eclipse billboard with camera-vector `+0.26` offset + darkened totality core so the black eclipsed Moon, golden chromosphere, and Diamond Ring read unmistakably.
  - Upgraded `2 RELIC` with warm oxidized bronze gears (`matGearBronze`) contrasting the malachite-verdigris housing, and added clean mobile vertical spacing beneath the `SAROS` gauge.
- **Polish Pass 2** (`58.4 fps`, `24.3 KB` gzip, `0` errors, `0` warnings):
  - Refined desktop camera distance (`13.4`, `lookY = 0.22`) so 100% of the Armillary Zenith Spear-Point Finial sits cleanly inside the `1280×720` viewport with balanced bottom breathing room, softened Cutaway `gearLight` (`4.4`) to eliminate lower-rivet glare, and trimmed redundant comment banners to secure `3.7 KB` gzip headroom under `28 KB`.

## Final Rubric & Verdict
- **Hook in 5 s**: `5.0 / 5` — gleaming gilded bronze gears, orbiting ringed Saturn/banded Jupiter, rotating silver/obsidian Moon, and dramatic Total Solar Eclipse corona lock-in within seconds.
- **Feel / Juice**: `4.9 / 5` — tactile drag-to-crank handle + slider, quintic eclipse seek with gear-tooth click acceleration, bronze temple gong + Lydian harmonic chord, camera micro-impulse, translucent Cutaway reveal, and 3 distinct lighting/material moods.
- **Clarity**: `4.9 / 5` — crisp Greek/Saros museum plaque, live lunar phase + corona Saros dial gauge, clear pills & fading controls hint, and `40px` mobile touch targets.
- **Performance / Robustness**: `5.0 / 5` — `58.4 fps` at `1280×720`, `24.3 KB` gzipped, `0` console errors, `0` warnings, cold-`M` safe audio, clean `hudTex.dispose()` on resize, responsive desktop + mobile verified.
- **Craft**: `5.0 / 5` — authentic pitch-meshed triangular teeth, physical pin-and-slot kinematics, unmirrored Greek engravings, warm-vs-verdigris relic contrast, and NASA-grade solar eclipse corona without metallic bloom washout.
- **Average**: **4.96 / 5.0** — **Status: `shipped` (Good Enough — Passed)**.

## What to Try Next
- Optional clickable 3D inspection callouts for individual gears (`b1`, `k1/k2`, `e3`, `Saros`) with a brief one-line historical note on hover/tap.
- Historical date jump presets (e.g. Battle of Pydna 168 BC Lunar Eclipse, 129 BC Hipparchus Solar Eclipse).
