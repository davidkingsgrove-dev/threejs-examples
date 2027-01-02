# Rail Meadow — Auto-Adapting Model-Train Island Diorama

## Change / Preserve / Proof
- **Change:** Create `x/rail-meadow/index.html` and `x/rail-meadow/NOTES.md` — a calm, non-violent floating island model-train sandbox & cozy station-linking game built in `three@0.188.0` WebGPU + TSL (`AgXToneMapping`, `GTAONode`, soft `BloomNode`).
- **Preserve:** Zero changes to `index.html`, `tools/capture.mjs`, `shared/*`, or other experiences. Follows single-file zero-build contract (`<= 30 KB` gz, `window.__ready`, `?demo` autopilot, desktop + touch, `R` reset, `M` mute, `P` photo mode, `shared/gallery-bridge.js` Explorer Passport).
- **Proof:** `node tools/capture.mjs rail-meadow`, inspect `media/rail-meadow.jpg` + `tmp/review/rail-meadow_*.jpg`, then live Playwright non-demo playtest at `1280×720` and `390×844` verifying track painting, auto-curved splines & stream viaducts, cottage/tree/windmill building, cab ride cam, train whistle, scenic wishes, and zero console errors.

## Inspiration & Cozy Research
- Inspired by *Islands & Trains* (2025/2026 Steam), *Locomoto* (2025 Steam), *Dorfromantik*, and *Tiny Glade*.
- **Cozy mechanics integrated:** Zero-rotation auto-adapting railway tiles (click/drag adjacent cells to automatically form smooth spline curves, switches, wooden sleepers, and arched timber viaducts across the island's winding turquoise stream), a live puffing sage-and-cream 2-car steam train delivering happy parcels between 4 storybook island stations (Bakery Mill, Blossom Orchard, Lakeside Pier, Bellflower Post), gentle zero-fail Scenic Wishes that summon a drifting Hot Air Balloon, and a switchable **Cab Ride Cam (`V`)**.
- **UI Archetype:** Warm birch-cream vertical minimal icon rail on the right edge + tiny top-left Scenic Postcard tracker (`>= 92%` open diorama; completely hidden in `?demo`).

## Review & Polish Log
- **Pass 1 (Visual & Track Polish):** Caught inverted hot-air balloon `LatheGeometry` winding and reversed bottom-to-top with colorful bands & basket rigging ropes; redesigned the demo expansion route into a tidy single-track scenic southern loop with twin river viaducts (removing adjacent parallel double-track tangles); deepened emerald grass, warm oak border, and sky contrast.
- **Pass 2 (Zero-Alloc WebGPU & Mobile 390×844):** Replaced per-puff `steamMat.clone()` with 18 pre-allocated pooled steam puffs animated smoothly via sine-scaled size (eliminating WGSL stalls); stacked mobile top controls above the Scenic Postcard with zero overlap on `390×844`.
- **Verification:** `node tools/capture.mjs rail-meadow` exit 0 (`13.7 KB` gz, `42.4 fps` on AMD Radeon iGPU + VP9 capture, 0 errors/warnings). Live non-demo Playwright playtest verified click track building, cottage placement, train whistle, desktop & mobile `390×844` layout (`0` errors/warnings).
- **Rubric:** Hook 4.9 · Feel/Juice 4.7 · Clarity 4.9 · Performance/Robustness 4.7 · Craft 4.8 — **Avg 4.8 (shipped)**.
- **Interesting Discoveries:** A quadratic Bézier curve from incoming tile edge midpoint → tile center → outgoing edge midpoint automatically produces smooth tangent-continuous railway turns, straights, switches, and river trestles across any arbitrary user-painted tile layout without storing piece orientations.
