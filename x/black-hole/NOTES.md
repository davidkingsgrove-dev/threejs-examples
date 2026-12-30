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


## v2 quality pass (2026-12-30)
User feedback: "improve quality on those last few but i did like them". The concept, camera, controls, physics and the gold
Gargantua palette stay the same. This pass is about fidelity and feel.

### Critique (played without `?demo` at 1280×720 and 390×844, plus the capture)
Ranked by visible impact per effort:
1. **The disk looked like brushed metal.** Its density was high radial / low angular frequency fbm, pushed through a hard
   `smoothstep`. That gave concentric grooves and flat saturated plateaus, with no sense of hot turbulent gas. The ISCO
   inner edge was a soft blur.
2. **The approaching side blew out to flat white.** `D^2.6` times ACES times wide bloom made a featureless white blob that bled
   into the shadow.
3. **The shadow wasn't black.** Bloom's wide mips (the `radius` lerp brings them back even with small factors) plus uniform film
   grain on black left a grey haze inside the horizon. It was especially bad during swallow flashes, which multiplied the whole disk ×3.
4. **The spaghettification didn't read.** At 0.55–0.75 of circular speed with a 12× time scale, each star plunged in about 1.5 s
   as a round blob, so you never saw a stream. In the 4 s screenshot nothing was left at all.
5. **The sky was muddy.** A big purple fbm haze covered everything. Stars were sub-pixel, so they twinkled and aliased.
   There was no Milky Way structure and nothing to lens except point stars.
6. **No intro.** It cut straight in, and the title appeared at once.
7. **Thin sound.** A sawtooth drone plus a generic boom, and no sense of space.
8. **Small things.** The chromatic aberration put rainbow fringes on the photon ring when zoomed in. The adaptive resolution
   could only ever go down.
9. **Found while fixing.** There was a speckled ring at the disk's outer rim. Cause: `mix(exp((r-RIN)*k)*c, 1., ed)` at large r is
   `1e15 + 1·(1 − 1e15)` in fp32, which is catastrophic cancellation, so `prof` became random ±1e7 garbage. The fix is
   `exp(min(r-RIN,0.)*k)`.

### What changed
- **Disk material.** The disk is now sampled in log-polar space with a trailing log-spiral coordinate `s = a + 2.4·ln r`.
  A domain-warped low-frequency *body* shapes organic, clumpy edges. It is multiplied by a multi-scale *detail* term:
  filament fbm, ridged strands `(1-|2n-1|)^4`, and fine angular turbulence. The body only gates opacity
  (`smoothstep(.03,.5,body·profile)`) and the detail only modulates brightness, so fine noise can't leave isolated speckles at
  the thin rim. Opacity is `1-exp(-d·1.8)`, not a clamp. The physical ISCO is at r = 3 rs with a sharp inner edge, a bright rim
  `1+1.8·exp(-5|r-RIN|)`, and a faint plunging-region spill inside it.
- **Variance-preserving flow blend.** The two-phase flow-map crossfade is renormalised by `1/√(w²+(1−w)²)`, so contrast no longer
  dips mid-crossfade. That dip was part of the smeared look.
- **Hue-preserving tone curve in the march shader.** It uses extended Reinhard on the max channel (white point 6), and renderer
  tone mapping is set to `NoToneMapping`. The hot approaching side keeps its pale blue-white hue and its striations instead of
  clipping. Doppler intensity is now `D^3` (stronger and more physical), and temperature runs from 5200 K × D × redshift.
- **Bloom.** `radius 0` plus custom `bloomFactors [1,.7,.35,.12,.04]` keeps the glow tight around the photon ring and ISCO rim, with no
  wide haze over the shadow. Grain is now luminance-weighted (`.008+.06·√L`), so the horizon stays truly black. CA is reduced from
  .018 to .004. A light saturation and S-curve grade runs in the grain pass.
- **Swallow flash** is now a blue-white pulse at the ISCO (`exp(-.8|r-RIN|)`) instead of the whole disk ×3.
- **Tidal disruption.** Each star is 128 particles (NP 256, so two stars can be alive at once). It falls on a near-parabolic orbit
  (0.8 × escape speed) aimed at a pericentre of 3.3–4 rs, so it flies in, gets torn at pericentre, and wraps the hole as a stream
  that drains over about 10 s (drag .002, time scale 9). Each particle renders as a **motion-streak capsule**: ray-segment versus
  particle-segment distance, with partitioning by the streak midpoint, so the stream reads as filaments. Particles brighten as the star
  stretches and heat from gold to blue-white with radius. Particle data moved from uniform arrays to a 256×3 float `DataTexture`
  (`texelFetch`), which avoids mobile uniform limits. A `uPR` radius shell skips the particle loop for rays far outside the debris.
- **Sky.** There's a Milky-Way band with a warm core, fbm dust lanes, and a dimmer, more structured purple/blue nebula. Stars come in
  3 layers sized to about 1 px, with a power-law brightness distribution (`.08 + o^8·7`), blackbody colours from 2600 to 14600 K,
  more density in the band, and a windowed Gaussian so there are no cell-edge clips. There are **two procedural spiral galaxies**
  (log-spiral arms plus a bulge, inclined). One sits behind the hole along the demo orbit, so it gets smeared into a lensed arc
  as the camera passes.
- **Cinematic intro.** It fades from black (0.5 s in demo, 1.8 s live) with an eased cubic push-in from about 43 rs. It swings down onto
  the disk plane over 2.6 s / 5 s. The HUD title fades and rises in via CSS. In demo, the first star drops at 0.3 s, so the
  disruption is underway by the 3–4 s mark.
- **Sound.** There's a generated 4 s stereo convolution reverb (decaying noise IR). The pad is a detuned A-minor stack of 12 voices,
  each with its own slow tremolo LFO, through a resonant lowpass that opens as you approach and on flashes. Sub-bass and accretion hiss
  both follow camera distance. A dropped star gives a stereo-panned whoosh plus a descending glide. Each swallow gives a
  **LIGO-style chirp**: frequency and amplitude sweep up from 40 to 320 Hz, then there's a fast ringdown, followed by a sub boom.
- **Adaptive render scale.** It starts at `min(dpr, 2)` (1.5 on coarse pointers). It drops ×0.8 when fps < 45 and climbs back ×1.15,
  at most twice, when fps > 58. It doesn't evaluate during the first 3 s.
- Mobile HUD sizing, and the hint now stays up for 8 s.

### Result
Capture ok: 59.1 fps (vsync-bound), 0 errors, **9.5 KB gzip** (was 7.2 KB, +31%), RTX 5080. Play-testing at 1280×720 and 390×844
held 61 fps both with live debris streams and without, with 0 errors.

Scores (v1 → v2): Hook 5 → 5 · Feel/juice 4 → 5 · Clarity 4 → 4 · Perf/robustness 4 → 4 · Craft 4 → 5. **Avg 4.2 → 4.6.**

### Interesting techniques
- **Body × detail split for procedural gas.** Low frequencies decide *where* gas is (opacity, edges). High frequencies only
  modulate *how bright* it is. This kills the speckle and flat-plateau problems you get from thresholding a single fbm sum.
- **Log-spiral polar noise** `(cos s, sin s, k·ln r)` with `s = a + c·ln r`. It is seamless in angle, gives scale-invariant detail
  from ISCO to rim, and makes trailing spiral filaments for free.
- **fp32 cancellation in `mix()`.** `mix(huge, 1, 1)` isn't 1 on GPUs that evaluate `a + t·(b−a)`. Clamp exponent arguments.
- **UnrealBloomPass radius lerp.** Even with tiny `bloomFactors`, `radius > 0` re-weights mips with `1.2 − factor`. Set radius 0 and
  shape the falloff with the factors.
- **Lensed motion-streak capsules.** Each particle is a segment along its velocity, matched against the curved ray's segments, so a
  tidal stream appears as continuous, gravitationally lensed arcs.

### What to try next
- Kerr spin (D-shaped shadow, frame dragging), a faint volumetric corona, and a half-res march with depth-aware upscale for low-end GPUs.
- Render more debris particles (or a ribbon via neighbour links) so the stream reads as one continuous filament even when it is
  foreshortened along the line of sight. It still shows some beading there.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `58,548` B raw / **`20.0 KB` gz** (`20,012` B) · **`59.0 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: `HalfFloatType` `EffectComposer` + tight `UnrealBloomPass` HDR bloom; flared volumetric accretion disk corona (`el ≈ 0` thickness); `NP = 384` (3 simultaneous stars) with smooth slot-reuse fade-out; 3 morphed presets (`1` **Gargantua**, `2` **M87* EHT** + sapphire relativistic polar jet, `3` **Cygnus X-1 / Quasar** + UV beams).
- **UI/UX & Mobile**: Migrated DOM HUD to post-composer `CanvasTexture` (`hudTex.dispose()` on resize, CSS-pixel scaling, `>= 40–42 CSS px` pills, safe-area inset); portrait FOV/pullback framing; `touch-action: none` & coarse DPR cap `<= 1.1`; pinch-zoom `d > 4` guard + 2-finger midpoint orbit; intro camera yields immediately on drag; `DEMO` yields on input; fixed `M` mute `cancelScheduledValues` + cold-press burst + click inversion.
- **Pop-Culture Homages**: *Interstellar* Miller's Planet + pipe-organ drawbar swell + 1.25 s metronome tick + `1 hr = 7 yrs Earth` readout; **Binary Star Drop** (`B` / chip) with twin lensed ribbons + double LIGO chirp; spinning *Endurance* 12-pod ring silhouette across the lensed arch.
