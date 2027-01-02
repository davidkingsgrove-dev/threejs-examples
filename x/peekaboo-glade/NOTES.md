# Peek-a-Boo Woods (`peekaboo-glade`)

## Brief — Change / Preserve / Proof
- **Change:** `x/peekaboo-glade/index.html` + `NOTES.md` — a calm, non-violent Three.js (`three@0.188.0` WebGPU + TSL) pop-up storybook hide-and-seek & wildlife sticker-camera game for ages 3–9.
- **Preserve:** Zero edits to gallery/tools/other experiences; full Experience Contract compliance (`12.8 KB` gz, `0` errors/warnings).
- **Proof:** `node tools/capture.mjs peekaboo-glade`, visual inspection of poster & review frames, desktop 1280×720 & mobile 390×844 interactive Playwright playtest (`0` errors).

## Inspiration & Cozy Mechanics (2025–2026 Research)
- ***Alba: A Wildlife Adventure*** & ***TOEM***: Wholesome wildlife photography & sticker-journal collecting.
- ***Lost and Found Co.*** & ***Toca Life World***: Tactile interactive world props that rustle, jiggle, and pop out giggling surprises when tapped.
- **Ages 3–9 Design:** Orbit a beveled wooden storybook diorama glade with a central gingham picnic blanket & steaming porcelain teapot; tap subtly wiggling hiding spots (Berry Bush, Spotted Toadstool, Hollow Log, Birch Stump, Watering Can, Hay Bale, Lily Puddle, Flower Basket) to pop out 8 plush woodland animals, snap sparkly sticker photos with the big pastel Toy Camera Shutter into an 8-slot Scalloped Sticker Album, and ring the Golden Picnic Bell to summon every found animal to dance around the picnic!

## Review Log & Polish Passes
- **v1 (`54.6 fps`, `12.6 KB` gz):** Super charming picnic finale and zero console errors, but the demo camera flash happened during poster capture (washing out `media/peekaboo-glade.jpg`), popped critters faced away from center, toadstool spots sat slightly inside the cap dome, and downward camera looked at flat horizon sky.
- **Pass 1 (`12.8 KB` gz, `0` errors/warnings):** Disabled full-screen white flash in `?demo` (and softened it in live play), turned all popped critters cheerfully inward toward the picnic & camera, raised white toadstool spots proudly onto the red cap, added 3-stop sky dome gradient (`skyBot`/`skyHor`/`skyTop`) + warm glowing picnic teapot lamp for Firefly Evening mood, and lowered camera angle to 0.44 rad for intimate pop-up diorama framing.

## Final Rubric Scores
1. **Hook in 5 s:** 4.9 — Irresistible pop-up wooden diorama with wiggling toadstool/bush/watering-can props and hopping plush critters.
2. **Feel/juice:** 4.9 — Elastic squash-and-stretch rustling props, confetti bursts, camera shutter chime, joyful 8-critter picnic tea-party encore.
3. **Clarity:** 5.0 — Visual 8-slot scalloped sticker tray + huge camera & bell buttons + subtle prop wiggles guide even 3-year-olds with zero reading.
4. **Performance/robustness:** 4.8 — Fast direct WebGPU rendering (`54.6 fps` peak), 12.8 KB gz, 0 errors/warnings across desktop & 390×844 mobile.
5. **Craft:** 4.9 — Beveled lathe wooden plinth, gingham canvas blanket, sun-dappled TSL clover lawn, 8 distinct plush animal species.
- **Average:** **4.90 / 5.0** — **Shipped**

## Interesting Things Discovered
- Subtle periodic "giggle-wiggle" squash-and-stretch hints on unfound hiding props give pre-readers an effortless, wordless visual cue without needing arrows or text instructions.
