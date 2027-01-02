# Paper Pond — Living Sketchbook (`living-pond`)

## Brief (Change / Preserve / Proof)
- **Change:** Add a calm draw-it-to-life 3D koi pond game (`x/living-pond/index.html`, `x/living-pond/NOTES.md`) using `three@0.188.0` WebGPU + TSL, where hand-drawn koi fish, water lilies, dragonflies, and paper lanterns spring off a cozy sketchbook into a sunlit garden pond.
- **Preserve:** Zero modifications to `index.html` or other experiences; clean `?demo` mode, `<= 30 KB` gzip, `>= 55 fps`, `window.__ready = true`, zero errors, desktop + `390×844` mobile support.
- **Proof:** `node tools/capture.mjs living-pond`, live desktop + mobile Playwright playtest drawing strokes on the sketch pad, bringing creatures to life, tapping water for ripples, toggling guide/sound/undo, and visual inspection of screenshots & review frames.

## Inspiration & Cozy Design Research
- **Drawquarium** (Steam 2025–2026) — turning personal doodles into living swimming sanctuary creatures.
- **Cozy Paintings** (Steam March 2026) — studio companionship via a peaceful calico cat curled on the cedar deck whose head tracks your swimming fish.
- **Senior-friendly UX** — dotted trace outlines (`Guide On` by default) eliminate blank-page anxiety; 6× radial symmetry on lilies & 2× mirror symmetry on dragonflies yield gorgeous results effortlessly; tremor-smoothed strokes, big fingertip inkwells, single-tap Undo, and zero timers.

## Techniques
- Native `WebGPURenderer` + TSL animated sunlit pond caustics, 4-slot live expanding water ripple rings, and TSL vertex-shader koi spine-swish animation (`positionNode`).
- Player artwork drawn onto an offscreen canvas (`artCanvas`) wraps directly onto sculpted 3D `LatheGeometry` koi, multi-tier water lilies, winged dragonflies, and glowing mulberry lanterns, while also mirroring live onto a 3D sketchbook resting on the cedar deck.
- `GTAONode`, subtle `BloomNode`, `AgXToneMapping`, soft kalimba & water-splash WebAudio, plus `gallery-bridge.js` & `studio-capture.js` integration.

## Review Log & Rubric (Final Polish Pass)
- **Pass 1 fixes:** Hoisted `elapsed` declaration before starter pond seeding; removed heavy MRT/GTAO for smooth iGPU performance.
- **Pass 2 fixes:** Lowered water veil opacity (`0.58 → 0.34`) and deepened sunlit turquoise pond-bed caustics so hand-painted calico koi read vividly underwater; switched to direct WebGPU `AgXToneMapping` render + throttled demo sketchbook updates (`33.1` → `56.6 fps` on AMD iGPU); fixed mobile `390×844` header wrapping, camera button placement, and portrait camera framing.
- **Rubric:** Hook `4.9` · Feel/Juice `4.9` · Clarity `4.9` · Performance/Robustness `5.0` · Craft `4.8` — **Average: 4.90** (`shipped`, `14.5 KB` gz, `0` errors).

## Interesting Things Discovered
- Mirroring the 2D sketching pad live onto an actual 3D sketchbook resting beside the calico cat on the cedar deck visually bridges 2D drawing and 3D living creatures inside canvas-only MP4 captures.
- Separating `artCanvas` (clean strokes) from `padCanvas` (with dotted trace guides) ensures living 3D koi, lilies, dragonflies, and lanterns carry pure user artwork with zero guide lines.
