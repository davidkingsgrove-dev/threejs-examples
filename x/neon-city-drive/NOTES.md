# Neon Infinite City Drive — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/neon-city-drive/index.html` (+ this `NOTES.md`). Endless instanced cyberpunk highway drive through a rain-slicked neon metropolis: procedural multi-tier skyscrapers with shader-lit lit/unlit window grids & vertical neon trims, floating holographic billboards, illuminated highway gantries, wet reflective asphalt shader with puddle distortion & live specular light streaks, rain particles, distant flying sky-spinners, a primitive-built hover-coupe with glowing tail-light ribbons, traffic hover-cars with near-miss combo bursts, energy boost gates, camera toggle (`C`), palette switch (`V`), `?seed=` city determinism, WebAudio synthwave pulse + engine/near-miss SFX, and canvas-rendered HUD so speed/combo/title show in captured video.
- **Preserve**: gallery (`index.html`), other shipped experiences (`black-hole`, `particle-morph`, `unicorn-runner`), `tools/capture.mjs`, and full `AGENTS.md` contract (`three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, zero console errors).
- **Proof**: `node tools/capture.mjs neon-city-drive` exits 0; inspect `tmp/neon-city-drive.capture.json` (fps, errors, gzip size) plus `tmp/review/neon-city-drive_*.jpg` and `media/neon-city-drive.jpg`; ≤ 2 polish passes before ship.

## Inspiration
- Popular r/threejs synthwave & cyberpunk infinite highway showcases (e.g. instanced night cities with shader-lit windows and wet road reflections).
- Blade Runner 2049 / Outrun / Distance arcade hover-car aesthetics and near-miss speed-chain feel.
- Procedural single-file Three.js builds where buildings, signage, vehicles, rain and synthwave audio are generated purely in code.

## Review log
*(Pending v1 capture)*
