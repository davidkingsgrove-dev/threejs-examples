# Camper Nook — Vintage Camper-Van Unpacking & Cozy Harmony Decorating

## Change / Preserve / Proof
- **Change:** Create `x/camper-nook/index.html` and `x/camper-nook/NOTES.md` — a calm, non-violent tactile miniature camper-van unpacking and interior decorating game built in `three@0.188.0` WebGPU + TSL (`AgXToneMapping`, `GTAONode`, soft `BloomNode`).
- **Preserve:** Zero changes to `index.html`, `tools/capture.mjs`, `shared/*`, or other experiences. Follows single-file zero-build contract (`<= 30 KB` gz, `window.__ready`, `?demo` autopilot, desktop + touch, `R` reset, `M` mute, `P` photo mode, `shared/gallery-bridge.js` Explorer Passport).
- **Proof:** `node tools/capture.mjs camper-nook`, inspect `media/camper-nook.jpg` + `tmp/review/camper-nook_*.jpg`, then live Playwright non-demo playtest at `1280×720` and `390×844` verifying crate unpacking, multi-surface magnetic snapping (floor/counter/bunk/shelf/windowsill), rotation, harmony stars, live lamp/record-player/sleeping-cat interaction, scenic window vistas, and zero console errors.

## Inspiration & Cozy Research
- Inspired by *Camper Van: Make It Home* (2025 Steam), *Unpacking*, *MakeRoom* (2025 Steam), and *A Little to the Left*.
- **Cozy mechanics integrated:** Tactile unpacking of 16 handcrafted miniature belongings from a woven crate with magnetic multi-surface snapping, 45°/90° rotation, juicy squash-and-stretch placement *thock*, zero-fail free placement with gentle golden **Harmony Stars** for thoughtful cozy arrangements, interactive placed items (toggleable brass lamp, clickable lo-fi vinyl record player, pettable breathing sleeping tabby cat), and 3 live 3D window vistas outside the camper (Alpine Lake, Lavender Sunset, Starry Campfire).
- **UI Archetype:** Pastel mint-and-cream sticker-book unpacking badge + floating crate pill + compact corner rotate/vista/audio icons (`>= 93%` unobstructed; cleanly hidden in `?demo`).

## Review & Polish Log
- **Pass 1 (Craft & Composition):** Recessed whitewall wheels cleanly on underbody axles below the mint chassis skirt (zero clipping); added framed botanical wall prints on the left interior wall, brass cabinet knobs, wooden entry step, snow-capped alpine peaks beyond the turquoise lake, ginger tabby stripes + rosy nose on the sleeping cat, and repositioned the acoustic guitar neatly by the left wall away from the windowsill.
- **Pass 2 (Zero-Alloc WebGPU & Mobile 390×844):** Pooled 18 harmony star sparkle meshes sharing pre-compiled gold/pink materials (no per-spark WGSL allocation) and added aspect-aware portrait camera framing for narrow mobile viewports.
- **Verification:** `node tools/capture.mjs camper-nook` exit 0 (`13.3 KB` gz, `18.9 fps` on AMD Radeon iGPU + VP9 capture, 0 errors/warnings). Live non-demo Playwright playtest verified crate unpacking, 45° rotation, surface placement, desktop & mobile `390×844` layout (`0` errors/warnings).
- **Rubric:** Hook 4.9 · Feel/Juice 4.8 · Clarity 4.9 · Performance/Robustness 4.4 · Craft 4.9 — **Avg 4.8 (shipped)**.
- **Interesting Discoveries:** Multi-surface raycast snapping across named interior bounding zones (floor, bunk, kitchenette counter, wall shelf, panoramic windowsill) allows frictionless zero-fail decorating while still rewarding thoughtful cozy placements with Harmony Stars.
