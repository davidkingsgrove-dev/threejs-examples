# Harbor Sweep — Solar Skiff Ocean Cleanup & Otter Cove Restoration

## Change / Preserve / Proof
- **Change:** Create `x/harbor-sweep/index.html` and `x/harbor-sweep/NOTES.md` — a tranquil non-violent ocean cleanup and bay restoration game built in `three@0.188.0` WebGPU + TSL (`AgXToneMapping`, `GTAONode`, soft `BloomNode`).
- **Preserve:** Zero changes to `index.html`, `tools/capture.mjs`, `shared/*`, or other experiences. Follows single-file zero-build contract (`<= 30 KB` gz, `window.__ready`, `?demo` autopilot, WASD + click/touch steering, `R` reset, `M` mute, `P` photo mode, `shared/gallery-bridge.js` Explorer Passport).
- **Proof:** `node tools/capture.mjs harbor-sweep`, inspect `media/harbor-sweep.jpg` + `tmp/review/harbor-sweep_*.jpg`, then live Playwright non-demo playtest at `1280×720` and `390×844` verifying boat steering, scooping, water-hose spray, pier recycling, boat upgrades, otter return, mood toggle, and zero console errors.

## Inspiration & Cozy Research
- Inspired by *Spilled!* (2025 Steam breakout cozy hit), *Loddlenaut*, *Naiad*, and *Cast n Chill*.
- **Cozy mechanics integrated:** Tactile solar-skiff steering with front brass scoop & sparkling water-spray nozzle; real-time oil-slick dissolution into shimmering turquoise water via a live cleanliness map; timber recycling pier auto-unloading recyclables into Eco Pearls for peaceful boat upgrades (Wide Scoop, Solar Sail, Blossom Spray); and living ecological healing where blooming water-lilies, brighter corals, glowing pier lanterns, and playful **Sea Otters & Sea Turtles** return as the bay heals.
- **UI Archetype:** Frosted sea-glass circular restoration compass + floating pearl badge + minimal top-right icon buttons (`>= 94%` open turquoise water; cleanly hidden in `?demo`).

## Review & Polish Log
- **Pass 1 (Visual & Physics):** Fixed skiff clipping into Timber Pier by adding an exact Pier Deck AABB bumper & removing coastal boulders from the north pier sector; lowered camera to a scenic 3/4 coastal horizon angle framing the lighthouse, blossom cove, clouds & wheeling seabirds; enriched turquoise/oil contrast and cut milky fog.
- **Pass 2 (Geometry, Zero-Alloc WebGPU & Mobile 390×844):** Caught inverted `LatheGeometry` island beach/crown winding (top-to-bottom points flipped normals inside-out) and reversed bottom-to-top for solid sunlit beaches & grassy hills; replaced per-frame `foamMat.clone()` with a zero-allocation ring buffer of 36 pooled stern foam puffs + 28 pooled water droplets; stacked mobile top-right buttons cleanly below the circular compass at `390×844`.
- **Verification:** `node tools/capture.mjs harbor-sweep` exit 0 (`16.8 KB` gz, `27.1 fps` on AMD Radeon iGPU + VP9 capture, 0 errors/warnings). Live non-demo Playwright playtest verified click-to-sail, blossom water hose dissolving oil (`4%`), bell chime, desktop & mobile `390×844` layout (`0` errors/warnings).
- **Rubric:** Hook 4.8 · Feel/Juice 4.8 · Clarity 4.9 · Performance/Robustness 4.3 · Craft 4.7 — **Avg 4.7 (shipped)**.
- **Interesting Discoveries:** Combining a 128×128 `DataTexture` (R = live oil slick density, G = precomputed island shoreline SDF mask) inside a single TSL ocean shader lets both boat scoop & water hose dissolve oil seamlessly in real time with zero extra draw calls.
