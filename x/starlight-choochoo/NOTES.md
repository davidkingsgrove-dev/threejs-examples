# Cloudberry Express (`starlight-choochoo`)

## Brief — Change / Preserve / Proof
- **Change:** `x/starlight-choochoo/index.html` + `NOTES.md` — a calm, non-violent Three.js (`three@0.188.0` WebGPU + TSL) pastel painted-wood toy train & animal gift-delivery game for ages 3–9.
- **Preserve:** Zero edits to gallery/tools/other experiences; full Experience Contract compliance (`12.6 KB` gz, `59.1 fps`, `0` errors/warnings).
- **Proof:** `node tools/capture.mjs starlight-choochoo`, poster & review frame visual inspection, desktop 1280×720 & mobile 390×844 interactive Playwright playtest (`0` errors).

## Inspiration & Cozy Mechanics (2025–2026 Research)
- ***Locomoto*** (Steam): Cozy pastel locomotive adventure — deliver handmade treats to friendly animal villagers and couple new carriages onto your growing train!
- ***Cozy Caravan*** & ***Book Nook***: Spreading kindness across storybook stops so each cottage blooms with flowers, golden stars, and happy dancing friends.
- **Ages 3–9 Design:** Tap any glowing station or pull the big coral-brass **Steam Whistle** button on the Brio-wood conductor console (`Space`) to toot a two-tone wooden train whistle, puff pastel heart-steam, launch glowing rainbow-arc treats (Cupcake, Honey Apple, Flower Bouquet, Star Lantern) to Bunny, Panda, Fox & Owl stations, and couple up to 4 colorful wooden carriages behind the locomotive! Includes 3 gentle speed puffs, **Cab-Ride View (`C`)**, and Morning / Golden Sunset / Starlight Express moods.

## Review Log & Polish Passes
- **v1 (`31.8 fps`, `12.5 KB` gz):** Caught and fixed a subtle negative first-frame `dt` wrap into `CatmullRomCurve3.getPointAt`, and pre-shared gift materials. Visual inspection showed the 5 viaduct stone piers sat in a straight line slightly offset from the curved bridge track.
- **Pass 1 (`59.1 fps`, `worstFrameMs: 38.7`, `12.6 KB` gz, `0` errors/warnings):** Positioned and rotated all 5 stone viaduct piers directly along `trackCurve.getPointAt(u)` & `getTangentAt(u)` snugly underneath the sleepers, added 3-stop sky dome gradient (`skyBot`/`skyHor`/`skyTop`), and verified crisp desktop + 390×844 mobile layout.

## Final Rubric Scores
1. **Hook in 5 s:** 5.0 — Charming red-and-buttercup wooden toy train puffing pastel steam over a curved pond viaduct past adorable waving animal cottages.
2. **Feel/juice:** 4.9 — Two-tone wooden train whistle, cotton-candy & gold heart-steam, arcing rainbow gift deliveries, coupling new pastel carriages, Cab-Ride view.
3. **Clarity:** 5.0 — Wooden ticket stamp card + chunky 3-button Brio conductor board (Speed, Cab Eye, Whistle) with zero reading required.
4. **Performance/robustness:** 5.0 — 59.1 fps (38.7ms worst frame) at 1280×720, 12.6 KB gz, 0 errors/warnings on desktop & mobile.
5. **Craft:** 4.9 — Chamfered `RoundedBoxGeometry` wooden train & cottages, instanced curved railway sleepers, curve-aligned pond viaduct, warm Starlight Express dusk.
- **Average:** **4.96 / 5.0** — **Shipped**

## Interesting Things Discovered
- In Chrome headless RAF, the first `now` timestamp can occasionally be microseconds behind a synchronous `performance.now()` capture; clamping `dt` to `[0.0001, 0.045]` and normalizing curve parameters via `((u % 1) + 1) % 1` completely eliminates negative `CatmullRomCurve3.getPointAt` crashes.
