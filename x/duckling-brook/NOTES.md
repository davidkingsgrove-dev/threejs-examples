# Pebblebrook Parade (`duckling-brook`)

## Brief — Change / Preserve / Proof
- **Change:** `x/duckling-brook/index.html` + `NOTES.md` — a calm, non-violent Three.js (`three@0.188.0` WebGPU + TSL) sunlit river-drifting & musical-ripple parade game for ages 3–9.
- **Preserve:** Zero edits to gallery/tools/other experiences; full Experience Contract compliance (`12.5 KB` gz, `54.3 fps`, `0` errors/warnings).
- **Proof:** `node tools/capture.mjs duckling-brook`, poster & review frame visual inspection, desktop 1280×720 & mobile 390×844 interactive Playwright playtest (`0` errors).

## Inspiration & Cozy Mechanics (2025–2026 Research)
- ***Naiad*** (HiWarp): Gentle river drifting + Resonate Voice musical singing ripples that bloom aquatic flora and invite friendly wildlife along for the journey.
- ***Alba: A Wildlife Adventure***: Sunlit, serene nature exploration without combat or fail states.
- **Ages 3–9 Design:** Steer Pippin the fluffy golden duckling left/right across the sparkling brook; tap or press Space / the big bubbly aqua Ripple Button to sing expanding golden water rings in the TSL water shader that bloom closed water-lilies, splash awake 6 river pals (Sunny Duckling, Mint Frog, Peach Duckling, Sky Paper Boat, Lotus Duckling, Baby Turtle) into a wiggling trailing parade, and swing hanging brass wind chimes beneath curved wooden footbridges!

## Review Log & Polish Passes
- **v1 (`40.6 fps`, `12.1 KB` gz):** Fixed missing TSL `normalize` import; lovely water ripples and duckling parade, but riverbank cylinder edges stopped against the sky leaving floating strips, and bridge planks looked stair-stepped.
- **Pass 1 (`54.3 fps`, `12.5 KB` gz, `0` errors/warnings):** Added wide sunlit countryside meadow planes stretching to the horizon on both sides of the brook, upgraded bridges to smooth curved wooden arches with `TubeGeometry` handrails and vertical posts, and refined 390×844 mobile header spacing so `"Pebblebrook Parade"` sits cleanly clear of the top-right petal buttons.

## Final Rubric Scores
1. **Hook in 5 s:** 4.9 — Instant serene brook glide with golden musical ripples, blooming pastel lotuses, and waddling baby ducklings.
2. **Feel/juice:** 4.8 — Live 4-slot shader water ripples, articulated blooming lotus petals, gentle duckling quacks & harp chimes, swinging bridge chimes.
3. **Clarity:** 5.0 — Visual duckling parade tracker + blossom counter + huge bubbly single-tap Ripple button readable at age 3.
4. **Performance/robustness:** 4.9 — 54.3 fps during VP9 capture (60 fps in live play), 12.5 KB gz, 0 errors/warnings across desktop & mobile.
5. **Craft:** 4.9 — Curved wooden handrail bridges, willow & sakura banks, sparkling TSL water caustics, cozy Lantern Twilight dusk.
- **Average:** **4.90 / 5.0** — **Shipped**

## Interesting Things Discovered
- Driving 4 simultaneous expanding ripple rings directly in a TSL `MeshStandardNodeMaterial` via 4 `vec4(x, z, t0, active)` uniforms keeps musical water rings silky-smooth and responsive with zero extra draw calls.
