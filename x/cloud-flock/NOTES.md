# Skyberry Flock (`cloud-flock`)

## Brief — Change / Preserve / Proof
- **Change:** `x/cloud-flock/index.html` + `NOTES.md` — a calm, non-violent Three.js (`three@0.188.0` WebGPU + TSL) sky-gliding & musical creature-herding game for ages 3–9.
- **Preserve:** Zero edits to gallery/tools/other experiences; full Experience Contract compliance (`12.2 KB` gz, `54.2 fps`, `0` errors/warnings).
- **Proof:** `node tools/capture.mjs cloud-flock`, poster & review frame visual inspection, desktop 1280×720 & mobile 390×844 interactive Playwright playtest (`0` errors).

## Inspiration & Cozy Mechanics (2025–2026 Research)
- ***Flock*** (Hollow Ponds / Annapurna): Peaceful flight + acoustic call-and-response chirps that invite whimsical floating sky creatures to trail behind you in spline formation.
- ***A Short Hike*** & ***Lil Gator Game***: Effortless, forgiving gliding with zero crash/fall penalties.
- **Ages 3–9 Design:** Steer a chubby peach songbird wearing a fluttering golden scarf through golden dandelion rings and past floating pinwheel islands with sky waterfalls; tap or hit Space/the big pastel music-note button to chirp harmonious ocarina waves that befriend 6 whimsical sky pals (Cloud Lamb, Ribbon Whale, Honey Bee, Star Kite, Puff Owl, Berry Moth) into a joyous barrel-rolling parade!

## Review Log & Polish Passes
- **v1 (`35.5 fps`, `12.5 KB` gz):** Great flight & flock mechanics, but cumulus clouds spawned inside the flight corridor blocking camera views, sky looked hazy, and raw cone island bases looked sharp.
- **Pass 1 (`33.4 fps`, `12.1 KB` gz):** Cleared the flight skyway (moved clouds to fluffy carpet below + scenic horizon rim), sculpted tiered floating islands with cascading waterfalls, added golden flowing scarf, and pre-shared particle materials. Caught oversized thick chirp rings obscuring foreground and slightly dark cloud undersides.
- **Pass 2 (`54.2 fps`, `12.2 KB` gz, `0` errors/warnings):** Refined chirp rings into delicate translucent pastel musical waves spawned ahead of the songbird, lifted cloud underside ambient glow for dreamy Ghibli pastels, and verified clean desktop + 390×844 mobile UI.

## Final Rubric Scores
1. **Hook in 5 s:** 4.9 — Instant sunlit sky-island glide with spinning windmills, golden rings, and adorable flying pals trailing behind.
2. **Feel/juice:** 4.8 — Ocarina call-and-response melodies, synchronized flock barrel-rolls through golden rings, sparkle trails, fluttering scarf & wings.
3. **Clarity:** 4.9 — Effortless pointer/touch/arrow steering + one big joyful music-note button and 6 visual flock badges.
4. **Performance/robustness:** 4.8 — 54.2 fps during VP9 capture on AMD iGPU (60 fps in play), 12.2 KB gz, 0 errors/warnings.
5. **Craft:** 4.8 — Painterly two-tone TSL clouds, tiered waterfall sky-islands, 6 distinct plush sky creatures, crisp cerulean-to-starlight moods.
- **Average:** **4.84 / 5.0** — **Shipped**

## Interesting Things Discovered
- Keeping an explicit unobstructed cylindrical flight skyway (`y = 0..9`, `r = 10..28`) with cumulus clouds layered below (`y < -6.5`) and on the outer rim (`r > 36`) guarantees cinematic open-sky framing from every angle while still feeling immersed in a sea of clouds.
