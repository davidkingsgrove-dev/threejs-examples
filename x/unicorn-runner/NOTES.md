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

## v2 quality pass (2026-12-30)
User feedback: "improve quality on those last few but i did like them". Keep the concept and character, and raise fidelity and feel.

**Brief.** Change: `x/unicorn-runner/index.html` and this file only (capture rewrote `media/unicorn-runner.*` and `tmp/`). Preserve: the contract (`?demo`, `__ready`, touch and keys, M/R, audio after a gesture), gameplay, collision boxes, autopilot and the look. Proof: a real-controls Playwright playtest (no `?demo`) at 1280×720 and 390×844 with CDP touch swipes, plus `capture.mjs` after each pass.

### Critique (v1 as shipped), ranked by visible impact per effort
1. **The camera flew through obstacles.** The shipped poster frame was a giant purple grumpy cloud slab filling the bottom half. Passed obstacles lived until z=9 and the camera sits at z≈6. Passed gems ghosted past as huge translucent diamonds. On mobile, the camera also clipped through the rainbow arch's inner bands during a side-lane jump.
2. **Washed out.** The lanes faded to near-white `#ffe6f3` in the middle and the env and hemi light were too strong. Rails at emissive 2.2, plus a wide bloom radius, put a haze over the track. There was no contrast curve, and the white unicorn sank into a white-pink road.
3. **The unicorn read as a white blob from behind.** It had a thin pale outline and no form shading. The big tail covered the hindquarters, and the camera was dead behind it, so the gallop was invisible.
4. **Gems were pastel/white-clipped:** emissive 1.5 × pastel vertex colour pushed them past 1, so they bloomed into blobs.
5. **Weak speed/impact feedback.** There were no speed lines and no FOV punch. The white crash flash was flat, and gem pickups had no HUD reaction.
6. **Contact shadows were too faint** (blob alpha .5, desaturated), so obstacles floated.
7. **HUD typography:** a loose score/best/combo stack sat straight on a busy pastel sky.
(I checked the coordinator's suggestions. The "lower camera / slight side angle" one helped. The others above are confirmed; touch swipe already worked on 390×844 and still does.)

### What changed
- **Pass-by shrink:** obstacles scale to 0 over z 1.8→3.1 and gems over 0.5→1.8, after their collision window. Then they're released. This is one line in the move loop, and nothing passes through the camera now. Arches are scaled ×1.4 so the camera never clips the inner band.
- **Grade/light:** deeper sky gradient (blue zenith, richer pink horizon, fog matched and pushed out to 70–200). Env .28→.2, hemi .75→.6 with a deeper lavender ground colour, sun 1.7→2.1 for form. Saturated lane colours with a lighter centre and a dark purple track border. Rails 2.2→1.5. Bloom .4/.45→.32/.30. The final pass gets a smoothstep S-curve (45%), a stronger lilac vignette and saturation 1.15.
- **Unicorn:** its own material with a **fresnel rim light** (pink, k .7, power 2.5) gives a glowing magical silhouette. A thicker, darker outline (`#3f1866`, .034/scale), richer gold hooves, a ~20% smaller tail, and the camera lowered (3.7→3.5, z 6.3→6.1) and offset +.55 to the side. You now see the flank and galloping legs (see the jump frame).
- **All props** get a subtle rim sheen (k .22) for a candy-gloss edge.
- **Gems:** saturated palette (`#ff2d7a`…`#8a4dff`) with emissive 1.5→1.0, so they're coloured jewels instead of white blooms.
- **Feedback:** screen-space **speed lines** in the final pass (polar hash streaks, scrolling outward from the vanishing point, strength by speed and +15% in the air). **FOV kick**: +3 on jump, −1.5 on land, +.8 per gem (capped), −8 on crash. **Pooled additive impact rings**: jump/land ground rings, a gem pickup ring, and crash rings on the ground plus a vertical one. Crash adds **chromatic aberration** (decaying), a longer hit-stop (.13 s) and stronger shake. HUD **score pop** (scale + yellow) on every gem.
- **Contact shadows:** darker, more purple blob texture with a firmer core (.8 → .5 → 0).
- **HUD:** score and best sit in a translucent purple rounded pill. Combo text grows with the combo and cycles rainbow colours.

### Results
Capture ok, 0 errors/warnings, **59.0 fps** (vsync-capped, other GPU agents running), worst frame 63 ms. Gzip 14.6 → **15.8 KB** (+8.5%). Playtest: lanes, jump, fast-fall, slide, crash → NEW BEST → R restart → M mute, and mobile tap and 3 swipe directions all work, with 0 console errors.

| Hook | Feel/juice | Clarity | Perf/robust | Craft | Avg |
|---|---|---|---|---|---|
| 4 → **5** | 4 → **5** | 4 → **4** | 4 → **4** | 4 → **5** | (v1 realistically ~4.0) → **4.6** |

### Interesting techniques
- **Pass-by shrink instead of a camera-near cull:** `scale = clamp(1-(z-z0)/1.3, .001, 1)` gives a cheap "pop away" and fixes camera-intersection on any obstacle size. It also stays correct when the crash knock-back (negative speed) pulls things back in front.
- **Rim light as a 1-line `onBeforeCompile` chain**, wrapping any existing hook (`o(s)`): `totalEmissiveRadiance += pow(1-|N·V|, p)·col·k`. The gotcha: three's default program cache key is `onBeforeCompile.toString()`, which is *identical* for closures with different captured values, so materials with different rim strengths would silently share one program. Fix: `customProgramCacheKey=()=>'rim'+col+k+p`.
- **Speed lines with no geometry:** in the final pass, `a=atan(s)/τ·120` cells → hash → keep 30% of cells, thin angular band `|fract(a)-.5|<.2`, segments from `fract(r·1.1 − t·(2.2+h))`. Masked to r>.38 so the centre stays clean.
- **Impact rings that don't move with the world.** They drift at only 12% of the scroll speed. At full scroll a vertical pickup ring flew into the camera and bloomed into a big cyan smear (seen in pass 2 review frame 4).

### What would push it further
A real (bent) shadow map is blocked by the curved-world patch, which also bends the light's depth pass. That would need a separate un-bent depth material. Other options: a Nyan-style vertical ribbon, and a dash power-up using the new FOV/speed-line hooks.
