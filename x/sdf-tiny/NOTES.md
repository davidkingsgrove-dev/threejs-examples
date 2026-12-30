# Tiny SDF Demo (≤2 KB) — Notes

## Change / Preserve / Proof
- **Change**: Built a strict golfed (`<= 2.0 KB` gzipped) single-file Three.js SDF raymarching showpiece at `x/sdf-tiny/index.html` and documented it in `x/sdf-tiny/NOTES.md`. Renders an infinite curving domain-repeated Gothic-futuristic vaulted cathedral with square arch ribs, flush haunch frieze beams, an overhead keystone ridge spine, smooth-unioned (`smin`) flared plinths, floating seamless Mobius-twisted tori smoothly unioned with antipodal orbiting spheres, luminous volumetric core orbs, IQ k-soft penumbra shadows, 5-tap ambient occlusion, vibrant IQ cosine iridescence, twilight sapphire-to-magenta sky & depth fog, and an ACES filmic tone curve with vignette.
- **Preserve**: Left `experiences.json`, `docs/*`, gallery `index.html`, `tools/*`, and all sibling `x/*` folders untouched. Satisfied every Experience Contract requirement (`three@0.188.0` static import map, `<link rel="icon" href="data:,">`, `touch-action: none`, `DEMO` URL flag with smooth attract glide yielding on interaction, `window.__ready = !0`, mouse/touch drag orbit & warp, wheel zoom, `R` reset without reload, resize-safe, DPR cap `<= 2` / `<= 1.25` on mobile `< 600px`, zero console/page/network errors, `>= 55 fps`, and strict `htmlGzip <= 2048` bytes).
- **Proof**:
  - Final `tmp/sdf-tiny.capture.json`: `ok: true`, `bytes: 3521`, `htmlGzip: 2040` (**1.99 KB**, `<= 2048` B), `fps: 59.3`, `worstFrameMs: 17.5`, `errors: []`, `warnings: []`.
  - Final interactive Playwright play-test (`play_check_any.mjs sdf-tiny`, desktop `1280x720` + mobile `390x844`, without `?demo`): `ok: true`, `errors: []`.
  - Visual inspection of `media/sdf-tiny.jpg`, `tmp/review/sdf-tiny_1..4.jpg`, `sdf-tiny_desk.jpg`, and `sdf-tiny_mob.jpg` after every build & polish pass.

## Inspiration
- Classic 1K/4K demoscene & Shadertoy SDF cathedral showcases — Inigo Quilez's k-soft penumbra shadows, polynomial smooth-min (`smin`), cosine palettes, and domain repetition — paired with *Monument Valley* / *Blade Runner 2049* brutalist-Gothic monumental proportions in a Three.js `ShaderMaterial`.

## Review Log

### v1 (`2032 B` gzip, `59.1 fps`, `0` errors)
- **Critique**: Camera flew at `y = -0.1` right on the same centerline as the floating tori, causing periodic head-on clipping into blurry blobs and blinding core-glow washout. Sinusoidal column flutes looked lumpy/worm-like, outer cutout walls looked paper-thin, and `performance.now()` offset hid the controls hint on frame 1 because CDN load took ~10 s.
- **Scores**: Hook 2.5 · Feel 3.5 · Clarity 3.5 · Perf 5.0 · Craft 2.5 (avg **3.4**).

### Polish Pass 1 (`2030 B` gzip, `59.3 fps`, `0` errors)
- **Fixes**: Lowered eye height to `ro.y -= .7` looking gently up (`-.15 rad`) while lifting the floating Mobius tori to `y = +.4` (guaranteed zero-collision clearance across every frame); anchored `t0` on first render so the `Drag / Wheel / R` hint stays crisp for 6 s and opening framing starts 3 units from the hero arch; replaced lumpy sine pillars with crisp beveled square Gothic ribs; tightened volumetric glow cap (`min(gw*.2, .6)`) and introduced metallic dichroic specular/rim (`mix(al, S, .5)`).
- **Remaining issues spotted visually**: Far 3rd/4th twisted tori had slight raymarch stippling from `*.7` Lipschitz overstep; horizontal side cylinders looked like handrails; floor grazing Fresnel washed out shadow contrast to pale beige; sky gradient felt muted dusty plum.
- **Scores**: Hook 4.0 · Feel 4.2 · Clarity 4.5 · Perf 5.0 · Craft 3.8 (avg **4.3**).

### Polish Pass 2 — Final (`2040 B` gzip, `59.3 fps`, `0` errors)
- **Fixes**: Tightened twisted-torus SDF step scale to `*.5` (zero stippling to infinity); replaced round side tubes with sleek square frieze beams flush on the Gothic arch haunches (`|x| = 2.4, y = .4`) plus a continuous overhead keystone ceiling ridge spine (`x = 0, y = 2.2`); cut floor Fresnel veil from `.5` to `.2` with rhythmic dark temple stone shading (`B * (2. + .5*cos(x.z))`) so diagonal arch shadows, beam cross-shadows, and floating torus ring-shadows read vividly across the floor; upgraded sky to deep twilight midnight sapphire (`B`) with glowing dusk magenta-rose horizon (`B.zxy * 2. * pow(1. - abs(rd.y), 4.)`) and golden sun halo; tuned drag sensitivity (`/400`) so interactive desktop orbits stay hero-framed.
- **Final Rubric Scores**:
  - **Hook in 5 s**: `5.0 / 5`
  - **Feel / juice**: `4.5 / 5`
  - **Clarity**: `4.5 / 5`
  - **Performance / robustness**: `5.0 / 5`
  - **Craft**: `4.5 / 5`
  - **Average**: **`4.7 / 5`** — **Good enough (`shipped`)**.

## Interesting Techniques Discovered / Created
1. **Zero-vertexShader Three.js Fullscreen Quad**: With `new THREE.Camera()` (identity projection & view matrices) and `new THREE.PlaneGeometry(2, 2)`, `THREE.ShaderMaterial`'s default `vertexShader` already renders an exact `[-1, 1]` fullscreen quad, and Three.js automatically prepends `precision highp float;` to `fragmentShader` — eliminating both boilerplate blocks for free.
2. **Sign-Encoded Demo Flag & Plain-Array Uniforms**: Passing plain JS arrays (`r=[w,h,t]`, `v=[yaw,pitch,zoom]`) directly into `ShaderMaterial` uniforms avoids `Vector2`/`Vector3` allocations, and encoding `?demo` mode in the sign of `r.z = dm * (s + .01)` eliminates an extra uniform while letting `?demo` autopilot yield smoothly on pointer input.
3. **Exact `k = 0.25` Polynomial `smin` Identity**: Setting the smooth-union radius to `0.25` collapses IQ's `h*h*e*.25` factor (`e = .25`, dividing by `e` twice) to literally `float h = max(.25 - abs(a - b), 0.); return min(a, b) - h*h;` — exact $C^1$ smooth blending in 74 characters.
4. **DEFLATE Literal Harmonization & Shared Color Vectors**: Harmonizing floating-point constants onto a small shared vocabulary (`.04, .1, .12, .15, .2, .25, .4, .5, .6, 1.2, 1.5, 2.`) and deriving twilight zenith (`B`), dusk magenta horizon (`B.zxy * 2.`), temple stone (`B * (2. + .5*cos(x.z))`), and cool sky ambient (`B * 4.`) from a single `vec3 B = vec3(.02, .04, .1)` saved hundreds of gzip bytes while enforcing strong color harmony.
5. **Tangent-Angle Corridor Tracking**: Instead of constructing a full `lookAt` orthonormal basis (`fw`, `ri`, `up` via two `cross()` calls), analytically rotating `rd.xz` by the derivative of the corridor curve (`-cos(z * .12) * .12`) tracks the winding nave cleanly in 16 characters.
6. **Seamless Continuous Mobius Cross-Section Twist**: Rotating the elliptical torus cross-section by `atan(x.z, x.x) * 1.5 + ph + p.x` guarantees a `3π` half-turn closure across `atan = ±π` for *every* real drag value `p.x`, giving dramatic real-time corkscrew warping with zero seam discontinuity.

## What to Try Next
- A 1 KB (`<= 1024 B` gzip) ultra-golfed sibling using raw WebGL2 without Three.js to compare minimal-engine vs Three.js overhead.
- Adding a compact WebAudio harmonic drone (`M` mute) in a 3 KB variant, or a second raymarch reflection bounce on a recessed central mirror canal.
