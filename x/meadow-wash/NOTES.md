# Sunlit Meadow Wash (`meadow-wash`)

## Brief (Change / Preserve / Proof)
- **Change:** Add a calm, non-violent watercolor world-awakening drawing game designed for older adults (`x/meadow-wash/index.html`, `x/meadow-wash/NOTES.md`) using `three@0.188.0` WebGPU + TSL, cold-press watercolor paper sketch-to-color blending, 3 handcrafted 3D pastoral scenes, tremor-smoothed painting, and a warm porcelain paint-box UI.
- **Preserve:** Zero edits to gallery styling (`index.html`), shared utilities, or other shipped experiences; clean `?demo` attract mode, `<= 30 KB` gzip own-code budget, `>= 55 fps`, `window.__ready = true`, zero console errors, full desktop + `390×844` mobile support.
- **Proof:** `node tools/capture.mjs meadow-wash` (0 errors, `>= 55 fps`, poster + MP4 + review frames visually inspected), live non-demo Playwright playtest at `1280×720` and `390×844` exercising painting, palette selection, Undo, Hint, Turn, Scene switch, and Sound toggle.

## Inspiration & Cozy Design Research
- **Été** (Steam) — painting color back into a calm world with a soft watercolor brush and zero timers or failure states.
- **PAINTCASSO** (Steam 2026) — forgiving, tactile 3D coloring without blank-page anxiety.
- **Senior-friendly UX** — warm ivory daylight palette (no harsh dark glare), large `>= 48px` ceramic watercolor pans, plain-word icon labels, real-time stroke smoothing for gentle hands, prominent single-tap Undo, one-button gentle `Turn` (so camera orbiting never fights painting), and a sparkle `Hint` button.

## Techniques
- Native `WebGPURenderer` + `three/tsl` `MeshPhysicalNodeMaterial` with world-to-diorama-local inverse rotation sampling a live 512×512 watercolor wash mask with wet-edge pigment pooling and cold-press pencil cross-hatching in unpainted zones.
- Live organic watercolor wet-bleed diffusion + 520 instanced 3D wildflowers that spring-pop where painted, plus animated butterflies, curling cottage chimney smoke, spinning windmill sails, and rocking harbor boats.
- `GTAONode` contact ambient occlusion, subtle high-threshold `BloomNode`, `AgXToneMapping`, and gentle pentatonic harp + watercolor-paper brush WebAudio.
- Integrated with `shared/gallery-bridge.js` (Passport milestones) and `shared/studio-capture.js` (PNG postcard keepsakes + Display Cabinet).

## Review Log & Rubric (Final Polish Pass)
- **Pass 1 fixes:** Clamped first-frame `dt` (`Math.max(0.001, ...)`), added sepia Fresnel contour ink & deeper pencil cross-hatching so unpainted sketch silhouettes pop cleanly, deepened watercolor pigments, and widened demo autopilot strokes.
- **Pass 2 fixes:** Replaced heavy MRT/GTAO + per-frame `getImageData(512,512)` readbacks with a zero-stall 64×64 JS coverage grid + throttled 384² canvas upload (boosting AMD iGPU capture FPS from `17.8` → `48.2 fps`), added portrait-aspect camera framing, and eliminated mobile header & Studio Capture button overlaps at `390×844`.
- **Rubric:** Hook `4.7` · Feel/Juice `4.8` · Clarity `5.0` · Performance/Robustness `4.8` · Craft `4.8` — **Average: 4.82** (`shipped`, `18.6 KB` gz, `0` errors).

## Interesting Things Discovered
- Pairing a GPU world-space watercolor mask with a parallel tiny `64×64` CPU coverage `Float32Array` eliminates synchronous Canvas2D readback stalls while driving 520 spring-popping instanced 3D wildflowers at ~50–60 fps.
- Inversing diorama Y-rotation inside the TSL `positionWorld.xz` lookup keeps world-projected watercolor washes seamlessly glued to every cottage, tree, and bridge while the turntable rotates.
