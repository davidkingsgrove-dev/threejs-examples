# Meadow Lens — Wildlife & Birdwatching Photography Cozy Game

## Change / Preserve / Proof
- **Change:** Create `x/meadow-lens/index.html` and `x/meadow-lens/NOTES.md` — a calm, non-violent 3D wildlife & birdwatching photography cozy game set in a sunlit alpine wildflower sanctuary built in `three@0.188.0` WebGPU + TSL (`AgXToneMapping`, `GTAONode`, soft `BloomNode`).
- **Preserve:** Zero changes to `index.html`, `tools/capture.mjs`, `shared/*`, or other experiences. Follows the single-file zero-build contract (`<= 30 KB` gz, `window.__ready`, `?demo` autopilot, desktop + touch, `R` reset, `M` mute, `P` photo mode, `shared/gallery-bridge.js` Explorer Passport).
- **Proof:** `node tools/capture.mjs meadow-lens`, inspect `media/meadow-lens.jpg` + `tmp/review/meadow-lens_*.jpg`, then live Playwright non-demo playtest at `1280×720` and `390×844` verifying whistle calls, zoom, shutter snaps, Polaroid Field Journal thumbnails, mood cycling, and zero console errors.

## Inspiration & Cozy Research
- Inspired by *Lushfoil Photography Sim* (2025 Steam), *Flock Around* (2025/2026 Outersloth/Steam), *Look to the Birds*, and *Alba: A Wildlife Adventure*.
- **Cozy mechanics integrated:** Gentle wildlife behavior (sudden camera whips make shy birds flutter to another perch, while a soft flute **Whistle (`C`)** turns nearby animals toward your lens with curious poses & musical notes), tactile 35mm–135mm telephoto zoom, encouraging zero-fail composition scoring (Centering, Framing, Curious Pose, Golden Light), and a live cream-paper **Polaroid Field Journal** capturing real snapshots of all 8 woodland species across 3 lighting moods (Morning Dew, Golden Hour, Firefly Dusk).
- **UI Archetype:** Minimal cream-linen viewfinder ticks + collapsible Polaroid Field Journal drawer (`>= 93%` unobstructed viewport; completely clean in `?demo`).

## Review & Polish Log
- **Pass 1 (Visual & Stability):** Caught frame-1 negative `dt` (`now < lastT` in RAF) causing `creatures[-1]` error; clamped `dt >= 0`. Replaced detached floating flower discs with stemmed blossoms, replaced smooth sphere canopies with multi-cluster organic dodecahedron tufts, and lowered `HemisphereLight` & fog density for rich golden-hour storybook contrast.
- **Pass 2 (Craft, Zero-Alloc WebGPU & Mobile 390×844):** Removed hard-edged sunbeam cones, split green flower stems from vivid 5-petal blossom heads (2 fast draw calls), shared 6 pre-compiled tree materials, pooled whistle note particles (no per-spawn `NodeMaterial` WGSL stalls), and stacked top-right buttons cleanly below the top-left badge on `<= 600px` portrait mobile.
- **Verification:** `node tools/capture.mjs meadow-lens` exit 0 (`19.9 KB` gz, `36.7 fps` on AMD Radeon iGPU + VP9 capture, 0 errors/warnings). Live non-demo Playwright playtest verified Whistle Call, Shutter Snap, live Polaroid thumbnail in Sanctuary Field Journal (`1 / 8 species`), desktop `1280×720` & mobile `390×844` clean layout (`0` errors/warnings).
- **Rubric:** Hook 4.7 · Feel/Juice 4.8 · Clarity 4.8 · Performance/Robustness 4.4 · Craft 4.8 — **Avg 4.7 (shipped)**.
- **Interesting Discoveries:** Capturing a live cropped `toDataURL('image/jpeg')` synchronously immediately after `pipeline.render()` inside RAF populates real Polaroid thumbnails directly from WebGPU without needing `preserveDrawingBuffer`.
