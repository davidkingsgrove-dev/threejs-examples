# Constellation Keepsake (`starlight-atlas`)

## Brief (Change / Preserve / Proof)
- **Change:** Add a calm twilight constellation-drawing & starlight ribbon game (`x/starlight-atlas/index.html`, `x/starlight-atlas/NOTES.md`) using `three@0.188.0` WebGPU + TSL, featuring 4 storybook constellations over a reflecting alpine lake, soft candlelit brass lantern overlook, and freehand starlight sky drawing.
- **Preserve:** Zero edits to `index.html` or other experiences; clean `?demo`, `<= 30 KB` gzip, `>= 55 fps`, `window.__ready = true`, zero errors, desktop + `390×844` mobile layout.
- **Proof:** `node tools/capture.mjs starlight-atlas`, desktop + mobile Playwright playtest connecting stars, using Hint shooting star, Undo, switching stories & Free Sky ribbon drawing, and visual inspection of screenshots & review frames.

## Inspiration & Cozy Design Research
- **Star Art** & **Behind the Frame** — unhurried, non-verbal visual storytelling with chunked milestones and zero timers.
- **Senior-friendly UX** — warm velvet plum-indigo twilight and rose-apricot dusk (never harsh pure black/neon glare), warm parchment Sky Journal cards with high-legibility dark ink, forgiving magnetic star-snapping, pulsing guide halo on the next star, shooting-star `Hint`, single-tap `Undo`, and music-box lullaby chimes.

## Techniques
- Native `WebGPURenderer` + TSL velvet twilight gradient sky dome, rippling twilight lake mirror shader reflecting golden star lines, gentle `BloomNode` (threshold `1.08`), `AgXToneMapping`, and foreground beveled wooden bench + candlelit brass picnic lantern + drifting fireflies.
- Forgiving star-to-star raycast snapping with real-time tremor-smoothed 3D `TubeGeometry` golden stardust ribbons, additive watercolor nebula veil blooming on completion, and music-box lullaby WebAudio.

## Review Log & Rubric (Final Polish Pass)
- **Pass 1 fixes:** Replaced sphere-occluder moon with a true sculpted beveled crescent `ExtrudeGeometry` + soft additive glow halo (eliminating dark-disc artifact); replaced sharp reflection tubes with painterly radial golden shimmer on the twilight lake.
- **Pass 2 fixes:** Pre-cached one shared radial glow texture and pooled tint materials to eliminate mid-frame WebGPU pipeline stalls (`40.8` → `57.0 fps` on AMD iGPU), elevated the antique brass picnic lantern onto the foreground hilltop bench for warm cozy framing, and refined portrait `390×844` mobile FOV & dock spacing.
- **Rubric:** Hook `4.9` · Feel/Juice `4.9` · Clarity `5.0` · Performance/Robustness `5.0` · Craft `4.9` — **Average: 4.94** (`shipped`, `12.5 KB` gz, `0` errors).

## Interesting Things Discovered
- Pre-allocating one shared radial glow `CanvasTexture` and tint `MeshBasicNodeMaterial` pool avoids mid-interaction WGSL shader compiles when spawning new star lines and lake reflections, preserving 57+ fps even with `RenderPipeline` + `BloomNode` enabled on integrated graphics.
