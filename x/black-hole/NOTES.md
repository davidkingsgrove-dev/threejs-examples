# Black Hole Lens — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/black-hole/index.html` (+ this NOTES.md). Full-screen raymarched Schwarzschild black hole:
  null geodesics bent around the horizon, a thin accretion disk with blackbody colours, Doppler beaming and gravitational redshift,
  photon-ring glow, a procedural starfield and nebula that get lensed, orbit/zoom camera (drag / wheel / pinch), and
  click/tap to drop a star that is tidally stretched (spaghettified) into a stream and swallowed (with flash, shake and boom).
  Juice: UnrealBloom, ACES tone mapping, film grain + vignette + slight chromatic aberration, ambient synth drone after a gesture.
- **Preserve**: gallery, other experiences, tools and docs are untouched (parallel run: only `x/black-hole/*` is edited;
  coordinator integrates manifest/docs/git). Experience contract: three@0.188.0 import map, `?demo` attract mode,
  `window.__ready`, touch + mouse + keyboard, resize-safe, `M` mute, `R` restart, no console errors, ≥ 55 fps at 1280×720.
- **Proof**: `node tools/capture.mjs black-hole` exits 0; read `tmp/black-hole.capture.json` (fps, errors, gzip size);
  look at `tmp/review/black-hole_*.jpg` and `media/black-hole.jpg`; score the rubric; ≤ 2 polish passes.

## Inspiration
- Interstellar's Gargantua (Kip Thorne / DNEG paper "Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar").
- rantonels' "Starless" raytracer and the many Shadertoy black holes (the `a = -1.5·h²·r̂/r⁴` geodesic trick).
- Recurring r/threejs and r/creativecoding black-hole shader posts (always high upvotes when the disk arches over the shadow).

## Review log
- **v1** (capture ok, 58.8 fps, 7.1 KB gz): the lensing worked first time, and the back of the disk arched over the shadow.
  Problems: the disk looked like concentric vinyl grooves (the `sin(r)` banding was too regular), everything was overexposed
  to beige-white, and the shadow was grey.
  Scores: hook 4, feel 4, clarity 4, perf 4, craft 2.
- **Polish 1**: the disk density became two fbm layers sampled in seamless polar space (`cos a, sin a, r`). There is a coarse clump
  layer plus a fine layer with high radial and low angular frequency, which gives sheared filaments. Disk gain went down, and bloom
  got a higher threshold and smaller radius. Result: it now looks like Gargantua, but the colour is still pale and the shadow still grey.
- **Polish 2**: the disk temperature was lowered (5600 K at the inner edge, Doppler exponent 2.6), so the gas reads as amber with a
  white-hot approaching side. The float star hash was swapped for an integer PCG hash, and the geodesic step is now arc-length
  normalised. The grey shadow came from two causes. (a) The photon-ring glow was summed linearly, so every captured ray picked up
  about 0.03 crossing r = 1.5, and three's ACES (`exposure/0.6`) plus sRGB lifted that to about 55/255. (b) Wide bloom mips leaked
  into the shadow. Fixes: the glow is now `ring²`, so only rays that linger near the photon sphere light up; bloom radius is 0.12;
  and HDR highlights get a soft knee before bloom. The shadow is now properly black, with a thin photon ring.

## Final scores
Hook 5 · Feel/juice 4 · Clarity 4 · Perf/robustness 4 · Craft 4 → **avg 4.2, shipped**. Final capture: ok, 58.7 fps (vsync-bound),
no errors, 7.2 KB gzip, RTX 5080.

## Interesting things discovered / created
- **Geodesics in ~3 lines**: Schwarzschild null geodesics in Cartesian form, `v += -1.5·h²·p/r⁵·dt`, with h = |p×v| held constant
  (r_s = 1). Gives the shadow, the Einstein ring, the lensed back of the disk and higher-order photon-ring images.
  The step is `clamp(0.06·r)/|v|`, so arc length scales with radius: about 100–240 steps per pixel.
- **Disk as plane crossings**: when y changes sign between steps, interpolate the hit point and composite it front-to-back. Each
  pixel can see the disk 2–3 times (direct image, the arch over the top, the thin ring under the shadow) without volumetric marching.
- **Blackbody from Planck**: evaluate B(λ, T) at λ = 0.61/0.55/0.465 µm and normalise by the max component. That gives physically
  sensible chroma in one line. Doppler D = 1/(γ(1 − β·cosθ)) shifts T by D·√(1 − 1/r) and intensity by D^2.6.
- **No shear wind-up**: differential rotation uses a two-phase flow-map crossfade (period 8 s), so the Keplerian shear never winds
  the texture into mush.
- **Lensed spaghettification**: dropped stars are 64 particles under Paczyński–Wiita pseudo-Newtonian gravity, `a = −M/(r−r_s)²`,
  which has a real ISCO and plunge. Tidal spread happens naturally. The particles are drawn *inside* the geodesic march, as Gaussian
  emitters matched against each ray segment. So the tidal stream is itself lensed: it appears as thin Einstein arcs circling the hole.
  To keep this cheap, particles are sorted by azimuth every frame and packed into 16-particle groups with bounding spheres.
  The shader rejects each group with one segment-to-sphere test.
- Swallowed particles cause a disk flash, camera shake and a sub-bass boom. The drone filter follows camera distance.

## What to try next
- Kerr spin (frame dragging gives an asymmetric, D-shaped shadow).
- A gentle volumetric corona above and below the disk.
- Particles that heat up and change colour with radius.
- Half-resolution march with upscale, for laptops. Adaptive pixel ratio is already in.
