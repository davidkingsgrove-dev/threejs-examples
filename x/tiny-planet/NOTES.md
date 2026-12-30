# Tiny Planet Walker (`tiny-planet`)

## Brief — Change / Preserve / Proof
- **Change**: Single-file, zero-asset procedural Three.js browser game at `x/tiny-planet/index.html` plus this `x/tiny-planet/NOTES.md`. Features a Mario-Galaxy / Little-Prince style spherical-gravity miniature planet floating in a velvet twilight cosmos with sculpted terraced emerald hills, swaying instanced pines & interactive parting grass, a glowing striped lighthouse with tilted ethereal rotating volumetric beams, a warm honey-stone arched bridge over a crystal Voronoi-caustic pond with lotus lily pads, a cozy smoking cottage, a Little Prince rose under a glass cloche, an articulated lantern-carrying explorer with true 360° quaternion local-up alignment & smooth parallel-transported follow camera, 36 collectible starlight motes, 6 Star Shrines that launch soaring golden comets weaving 6 real constellations overhead (Orion, Cassiopeia, Lyra, Cygnus, Draco, Ursa), procedural pentatonic harp WebAudio chimes, and a crisp post-bloom CanvasTexture HUD.
- **Preserve**: Strictly isolated edits to `x/tiny-planet/` (plus capture outputs written by `tools/capture.mjs` in `media/` and `tmp/`). Left `experiences.json`, `docs/*`, `index.html`, `tools/*`, and all sibling `x/*` experiences untouched. Met every contract requirement (`three@0.188.0` CDN import map, `?demo` attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD with `hudTex.dispose()` on resize, desktop + mobile 390×844 touch controls, `R` restart without reload, `M` mute with gesture-gated audio, <= 30 KB gzip, >= 55 fps, zero console/network errors).
- **Proof**:
  - Final `node tools/capture.mjs tiny-planet`: `ok: true`, `errors: []`, `warnings: []`, `fps: 59.3`, `worstFrameMs: 23.3`, `htmlGzip: 27976` (**27.3 KB**).
  - Final interactive play-test (`play_check_any.mjs tiny-planet`, no `?demo`, desktop 1280×720 + mobile 390×844): `{"id":"tiny-planet","ok":true,"errors":[]}`.
  - Visually verified `media/tiny-planet.jpg`, `tmp/review/tiny-planet_1..4.jpg`, `tiny-planet_desk.jpg`, and `tiny-planet_mob.jpg`.

## Inspiration
- *Super Mario Galaxy* (intimate curved-horizon planetoids with joyful 360° spherical gravity and buoyant jump feel)
- *The Little Prince* (miniature twilight world, starry velvet cosmos, rose beneath a glass cloche)
- *A Short Hike* & *Tiny Glade* (warm storybook lighting, glowing lanterns, terraced meadows, cozy exploration)

## Review Log

### v1 Capture & Visual Critique (59.3 fps, 31.4 KB gz — over 30 KB cap)
- **Play-test**: Passed desktop & mobile with zero errors (`{"id":"tiny-planet","ok":true,"errors":[]}`), but `PCFSoftShadowMap` emitted a deprecation warning and `htmlGzip` was `31,455` bytes (735 B over limit).
- **Top visual findings from `media/tiny-planet.jpg`, `tmp/review/tiny-planet_1..4.jpg`, `tiny-planet_desk.jpg`, `tiny-planet_mob.jpg`**:
  1. **Lighthouse volumetric beam** (`len=11.5, op=0.24`) formed a thick opaque beige sheet slicing across the globe on frame 4.
  2. **Awakened constellations & comets**: Comet Bezier control point shot radially off the top of the screen, and `?demo` sprinted too quickly (`5/6` shrines in 12s) so the 4.8s poster missed the bridge & lighthouse.
  3. **Blown-out shrine shockwave & comet trail**: Thick white shockwave donut and large clumpy comet particles clipped to flat white.
  4. **Sparse mint grass triangles & hard atmospheric halo edge**: 3-blade wide grass tufts looked spiky; `BackSide` atmosphere sphere showed a sharp outer cutoff ring.
  5. **Explorer lantern halo**: Positioned slightly behind the head from rear camera angle.
- **v1 Scores**: Hook 3.0 · Feel 3.5 · Clarity 4.0 · Perf/Robustness 3.5 · Craft 3.0 (**Avg 3.4**).

### Polish Pass 1 (59.1 fps, 27.1 KB gz, 0 warnings)
- Replaced `PCFSoftShadowMap` with `PCFShadowMap` (0 warnings) and streamlined builders/helpers to bring gzip size down from 31.4 KB to 27.1 KB.
- Shortened, narrowed, and tilted the lighthouse volumetric beam upward (`+13°`) with cubic Fresnel + camera-proximity fade — completely eliminated the opaque beige band.
- Fixed `BackSide` atmospheric halo shader using `pow(dot(-vN, V), 3.8) * smoothstep(0.0, 0.36, ndv)` for a silky-smooth outer fade with zero shell cutoff.
- Upgraded to 4,200 slender 5-blade curved storybook grass tufts excluded cleanly from bridge, cobbles, lighthouse, cottage, and shrine daises; re-toned the arched bridge to warm honey limestone.
- Repositioned the explorer's wooden lantern staff out to the side with a delicate wrought-iron cage + tight golden glow; calibrated thin golden shockwave rings and sleek comet sparks.
- **Remaining findings inspected in Polish Pass 1 frames**:
  1. `IcosahedronGeometry` in Three.js is non-indexed by default, so `computeVertexNormals()` produced subtle flat triangular facets on the emerald hills.
  2. Constellations still projected `+32.5°` above screen center (above the `24°` vertical half-FOV) because `sp.skyFwd` wasn't orthogonalized into a true tangent vector before blending with `sp.dir`.
  3. Pine trees directly beside the explorer got slightly over-brightened by the custom lantern emissive term.

### Polish Pass 2 & Final Verification (59.3 fps, 23.3 ms worst frame, 27.3 KB gz, 0 errors/warnings)
- **Analytical smooth spherical terrain normals**: Computed exact tangent-plane finite-difference normals directly from `terrainRadius(dir)` on `IcosahedronGeometry(1, 5)` — completely eliminated non-indexed triangle faceting while cutting vertex count 4× and dropping worst frame time from 29.1 ms to 23.3 ms!
- **Exact tangent-plane constellation projection**: Orthogonalized `tanFwd = norm(skyFwd - (skyFwd·dir)dir)` and set `skyC = norm(0.38·dir + 0.925·tanFwd)` with a graceful in-frame comet Bezier arc + bold double-layer luminous golden constellation beams. Verified in final `media/tiny-planet.jpg` and `tmp/review/tiny-planet_1..4.jpg`: soaring comets curve gracefully inside the 16:9 viewport past the lighthouse and live-weave radiant golden constellation lines (Orion, Cassiopeia, Lyra) directly in the velvet aurora sky above the curved emerald globe!
- Toned pine lantern emissive and trimmed bridge-ramp cobbles cleanly.

## Final Rubric Scores
- **Hook in 5 s**: **4.8 / 5** — Instant storybook miniature-planet vista (striped lighthouse, honey-stone bridge over lotus pond, lantern explorer, live comet weaving golden constellations in the sky within seconds).
- **Feel/juice**: **4.8 / 5** — Zero-gimbal-lock 360° parallel-transport spherical locomotion & camera, coyote-time/buffered squash-and-stretch hops, swinging lantern & billowing scarf, interactive parting grass, water splash ripples, shockwave rings, soaring comets, and pentatonic harp WebAudio chimes.
- **Clarity**: **4.7 / 5** — Crisp post-bloom serif CanvasTexture HUD, 6 star progress icons, poetic awakening banners, guiding lantern wisps toward the nearest unlit shrine, and ergonomic desktop + 390×844 touch controls.
- **Performance/robustness**: **5.0 / 5** — 59.3 fps at 1280×720 (`worstFrameMs: 23.3`), 27.3 KB gzipped (`27,976` bytes), zero errors and zero warnings across capture + desktop/mobile interactive play-tests, leak-free `hudTex.dispose()` on resize.
- **Craft**: **4.8 / 5** — Smooth analytical-normal terraced emerald hills, seamless atmospheric limb glow, Voronoi caustic pond, ethereal lighthouse beams, cozy smoking cottage, and Little Prince rose cloche.
- **Average**: **4.8 / 5** — Verdict: **`shipped`**.

## Interesting Techniques Discovered / Created
1. **Pole-Free Parallel-Transport Spherical Kinematics & Camera**: Rotating `(posDir, velTan, fwdDir, camUp, camBack)` together by the exact great-circle quaternion `dq.setFromAxisAngle(normalize(posDir × velTan), arcAngle)` eliminates North/South pole singularities and camera flips across arbitrary 360° walks while keeping `WASD`/joystick strictly screen-relative.
2. **Exact Analytical Normals on Non-Indexed `IcosahedronGeometry`**: Because Three.js `IcosahedronGeometry` is non-indexed, `computeVertexNormals()` yields flat facets; sampling two orthonormal sphere tangents against `terrainRadius(dir)` produces Pixar-smooth vertex normals in one pass at 1/4th the triangle cost of detail-6 subdivision.
3. **Horizon-Locked Sky Constellation Projection**: Orthogonalizing each constellation's forward vector into the shrine's local tangent plane (`0.38 * dir + 0.925 * tanFwd`) places every constellation reliably at `+8°` above camera center (dead-center in the open twilight sky above the curved planet horizon and below the top HUD).
4. **Seamless `BackSide` Atmospheric Limb Glow**: Using `pow(max(dot(-vN, V), 0.0), 3.8) * smoothstep(0.0, 0.36, ndv)` guarantees the outer shell silhouette fades cleanly to zero with no hard circular halo seam.

## What to Try Next
- Add a cozy day/twilight/aurora sky mood toggle (`T`) or a telescope look-up mode (`E`) to admire all 6 woven constellations rotating slowly around the celestial pole.
- Add miniature wandering storybook sheep or firefly-chasing foxes navigating the same spherical surface gravity!
