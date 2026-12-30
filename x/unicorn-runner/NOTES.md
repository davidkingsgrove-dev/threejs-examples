# Rainbow Unicorn Runner — notes

## Brief (Change / Preserve / Proof)
- **Change**: new experience `unicorn-runner` — js13k-style bright 3-lane endless runner. Owned paths: `x/unicorn-runner/index.html`, `x/unicorn-runner/NOTES.md` (capture writes `media/unicorn-runner.*`, `tmp/`).
  Unicorn built from primitives (capsule body, 2-segment legs with rotary-gallop cycle, glowing spiral horn, rainbow mane/tail chains), rainbow ribbon trail mesh, candy world (sky shader with clouds/rainbow/mountains, pastel hills, lollipops, candy canes, ice-cream cones, rainbow arches), pooled obstacles (hurdle → jump, grumpy cloud → slide, cupcake/gumdrop tower → switch lane) and gems, speed ramp, score + localStorage best, WebAudio SFX + chiptune loop, autopilot demo.
- **Preserve**: gallery, other experiences, tools, manifest and docs are untouched (parallel run — coordinator integrates). Experience contract: three@0.188.0 import map, `?demo`, `window.__ready`, touch + keys, resize, title/hint fade, restart w/o reload, `M` mute, audio after gesture only, no console errors.
- **Proof**: `node tools/capture.mjs unicorn-runner` exits 0, fps ≥ 55, review frames + poster inspected by eye, rubric scored below.

## Inspiration
js13k runners (e.g. "Unicorn Rush"-style entries), Subway Surfers' curved-world look, Nyan Cat trails, r/threejs procedural character posts.

## Controls
← → / A D / swipe: lanes · ↑ W Space / tap / swipe up: jump · ↓ S / swipe down: slide (fast-fall in the air) · M mute · R restart.

## Review log
- **v1** (capture ok, 58.8 fps, 14.7 KB gz): it ran first time, but everything was blown out. Hemi light, sun and environment were too strong for pastel albedos, and bloom at threshold 0.92 hazed the whole frame. The white unicorn disappeared against the white-pink track. Lollipop pie-slice colouring read as ☢ radiation signs. Passed gems and obstacles flew huge past the camera.
- **Pass 1**: lights cut (hemi .75 with lavender ground colour, sun 1.7, env .28). Bloom threshold raised to 1.05, and only emissive parts glow (horn 1.6, gems 1.5, arches 1.1, rails 2.2). More saturated lanes and ground, saturation ×1.22 in the grade pass. **Inverted-hull toon outlines** on the unicorn, obstacles and props. Lollipops recoloured as hue-along-spiral swirls. Gems despawn at z>3. Camera pulled in. Result: the whole thing clicked.
- **Pass 2**: chibi head (×1.3) and a higher camera, so the horn and mane read from behind. Tail shortened and drooping. Bigger gems. Crash now knocks the world back with `speed=-7` (before, obstacles slid through the unicorn while it decelerated). Hills offset by their radius so they never overlap the track.
- Playtest script (non-demo, 1280×720 + 390×844 portrait): title → start → lane/jump/fast-fall/slide → idle until crash → OUCH card with NEW BEST → R restart → M mute. 0 console errors.

## Final scores
| Hook | Feel/juice | Clarity | Perf/robust | Craft | Avg |
|---|---|---|---|---|---|
| 5 | 4 | 4 | 4 | 5 | **4.4** → good enough, `shipped` |

Capture: ~59 fps (vsync-capped) at 1280×720 on RTX 5080, 0 errors/warnings, ~36 KB raw / ~15 KB gzip, worst frame ~85 ms (one-off hitch, likely first-use shader/texture upload).

## Interesting techniques / discoveries
- **Curved world in one line**: patch `THREE.ShaderChunk.project_vertex` *before any material compiles* to add `mvPosition.y -= z²·k` in view space. Every built-in material bends, including fog, outlines and the HUD (its effect there is negligible). Custom ShaderMaterials (particles, trail) get the same line. The horizon then hides spawn pop-in for free. Big planes need z-tessellation.
- **One material for the whole candy world**: every prop/obstacle is `mergeGeometries` of primitives with vertex colours painted by a function of local position. Candy stripes = `fract(y*k + atan(z,x)/τ*2)`, cupcake sprinkles = hashed position cells, lollipop swirl = hue by spiral radius. ≈1 draw call per prop with zero textures.
- **Emissive × vertex colour**: an `onBeforeCompile` one-liner (`totalEmissiveRadiance *= vColor.rgb`) lets one glow material light up multi-coloured rainbow arches, horns and gems. Only those parts exceed the bloom threshold.
- **Outline width as a per-material uniform with a shared program key** (`customProgramCacheKey=()=>'ol'`): mane/tail spheres with tiny local scale get compensated widths without new shader compiles.
- **Single Points system, two blend behaviours**: blend `ONE, ONE_MINUS_SRC_ALPHA` with premultiplied output. Alpha 0 → additive glowing sparkles, alpha 1 → opaque confetti squares. The mode is packed into `col.a + 2`.
- **HUD drawn to a CanvasTexture and rendered after the composer** so the score/title/OUCH card appear in the canvas-only capture video. It only re-uploads when a state key changes (score throttled to about 12 Hz).
- Rainbow ribbon = shifted history buffer: each frame every point's z advances by `speed·dt` and a new head is pushed. Lane changes and jumps draw arcs automatically.
- Autopilot = per-lane cost (blocks ≫ hurdles/clouds, gems negative, lane-change penalty, no passing through a blocked middle lane). It times jumps/slides from `distance / speed` against the known airtime (0.69 s) and slide window (0.62 s). Pattern generator guarantees at least one non-block lane and row gaps of `12 + 0.6·speed`.

## What to try next
- Coins/power-ups (magnet, rainbow dash invincibility with FOV punch), daily `?seed=`.
- Ribbon would look even better as a vertical Nyan-style band with a slight wave.
- Gentle lateral curve of the world (needs a uniform injected into the chunk instead of a constant).
- Quality ladder: drop outlines and MSAA on low-end devices before dropping pixel ratio.
