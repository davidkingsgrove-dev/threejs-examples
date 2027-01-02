# Tea Conservatory — Rainy Botanical Greenhouse & Tea-Blending Game

## Change / Preserve / Proof
- **Change:** Create `x/tea-conservatory/index.html` and `x/tea-conservatory/NOTES.md` — a calm, non-violent rainy botanical greenhouse & tactile glass-teapot brewing game built in `three@0.188.0` WebGPU + TSL (`AgXToneMapping`, `GTAONode`, soft `BloomNode`).
- **Preserve:** Zero changes to `index.html`, `tools/capture.mjs`, `shared/*`, or other experiences. Follows single-file zero-build contract (`<= 30 KB` gz, `window.__ready`, `?demo` autopilot, desktop + touch, `R` reset, `M` mute, `P` photo mode, `shared/gallery-bridge.js` Explorer Passport).
- **Proof:** `node tools/capture.mjs tea-conservatory`, inspect `media/tea-conservatory.jpg` + `tmp/review/tea-conservatory_*.jpg`, then live Playwright non-demo playtest at `1280×720` and `390×844` verifying 3D botanical harvesting, live color-shifting glass teapot steeping (including Butterfly Pea + Yuzu violet alchemy), parabolic tea pouring, brass watering can regrowth, weather moods, and zero console errors.

## Inspiration & Cozy Research
- Inspired by *Wanderstop* (2025 Steam/Epic), *Botany Manor*, *Coffee Talk*, and *Spirit City: Lofi Sessions*.
- **Cozy mechanics integrated:** Diegetic direct-on-3D botanical harvesting from 6 living terracotta potted plants (Chamomile, Sakura, Uji Matcha, Wild Mint, Honey Yuzu, Butterfly Pea), real-time swirling color-steeping & pH-violet alchemy inside a crystal glass teapot, smooth tilting parabolic tea pouring with warm steam curls into a hand-thrown teacup, brass watering-can flower regrowth, TSL animated raindrops gliding across arched greenhouse glass panes, and gentle storybook visitor postcards.
- **UI Archetype:** Diegetic 3D world clicks + single tiny collapsible cream Visitor Postcard note + minimal weather/audio corner icons (`>= 92%` open greenhouse; cleanly hidden in `?demo`).

## Review & Polish Log
- **Pass 1 (Craft & Alignment):** Aligned the parabolic tea pouring stream dynamically from the exact transformed glass-teapot spout tip straight into the ceramic teacup; rebuilt the brass watering can with a continuous curved tube spout, connected nozzle rose & rear handle; gave all 6 potted botanicals distinct floral silhouettes (white-petal chamomile daisies, 5-petal sakura twigs, layered glossy matcha/mint leaves, dimpled yuzu citrus, cobalt butterfly-pea trumpets); added arched iron transoms and a woven sage-trimmed linen runner.
- **Pass 2 (Zero-Alloc WebGPU & Mobile 390×844):** Replaced per-frame `TubeGeometry` & `steamM.clone()` allocations with one reusable scalable curved `pourStream` mesh plus pooled steam puffs, water drops, and shared herb materials; added aspect-aware portrait camera zoom and clean non-overlapping top controls on `390×844`.
- **Verification:** `node tools/capture.mjs tea-conservatory` exit 0 (`13.3 KB` gz, `21.8 fps` on AMD Radeon iGPU + VP9 capture, 0 errors/warnings). Live non-demo Playwright playtest verified Butterfly Pea + Yuzu violet tea alchemy, live parabolic pouring (`Pour Cup (2/3)`), desktop & mobile `390×844` layout (`0` errors/warnings).
- **Rubric:** Hook 4.9 · Feel/Juice 4.9 · Clarity 4.9 · Performance/Robustness 4.4 · Craft 4.9 — **Avg 4.8 (shipped)**.
- **Interesting Discoveries:** Pairing diegetic 3D raycast picking directly on botanicals, teapot, and watering can with TSL sliding raindrop streaks on arched glass panes makes the conservatory feel tactile and alive with near-zero HUD chrome.
