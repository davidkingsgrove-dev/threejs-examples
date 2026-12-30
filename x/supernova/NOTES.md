# Supernova — notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained Celestial-series experience `x/supernova/index.html` (+ this `NOTES.md`). Interactive multi-stage **Type II Supernova** evolution across continuous normalized age `t ∈ [0.0, 1.0]`:
  1. **Pre-collapse Red Supergiant** (`t = 0.00–0.16`): raymarched boiling convective envelope with displaced limb plumes, chromosphere glow, darkening core instability, pre-collapse dust mass-loss halo, and faint SN 1987A-style circumstellar ring.
  2. **Core Collapse & Shock Breakout** (`t = 0.16–0.29`): violent implosion crunch → blinding blue-white HDR breakout flash with JWST-style 6-point diffraction spikes, expanding neutrino/gamma shockwave ring, camera shake, and shock-refraction shimmer.
  3. **Expanding Volumetric Blast Shell** (`t = 0.29–0.62`): jittered Beer-Lambert raymarched volumetric shell with sculpted Rayleigh-Taylor fingers, incandescent inner cavities, cool absorbing dust caps, rippled cyan forward shock bubble, sequentially igniting SN 1987A pearl ring, and 1,100 velocity-stretched 3D radial ejecta spark streaks.
  4. **Crab-like Pulsar Wind Nebula Remnant** (`t = 0.62–1.00`): raymarched synchrotron interior mist + 100 silky curved 3D ribbon filaments (64 outer cage + 36 inner tendrils), tilted Chandra-style double-ring equatorial pulsar wind torus, polar synchrotron wisps, and a blazing tiny spinning neutron star with sweeping twin lighthouse beams.
  - Controls: click/tap (or `Space`) to **Detonate / Replay**, interactive CanvasTexture **time-scrub bar** (`0%–100%`), `P` pause/play, `1–3` remnant palettes (`Crab Synchrotron`, `Cassiopeia A`, `Veil Oxygen/H-α`), drag orbit, scroll/pinch zoom, `R` reset, `M` mute audio, `?seed=` deterministic layout variation.
  - Procedural WebAudio (gesture-gated, silent in `?demo`): convective rumble → rising collapse sub-bass & vacuum drop → thunderous lowpass detonation shockwave → roaring ejecta wind → shimmering crystalline remnant choir + subtle pulsar tick synced to beam half-turns.
- **Preserve**: strict parallel-run isolation — only `x/supernova/*` is authored (plus capture writes `media/supernova.*` and `tmp/`). Root `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` folders stay untouched. Contract: `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready`, CanvasTexture post-composer HUD, mouse/keyboard/touch, resize-safe, `M` mute, `R` reset, 0 console/WebGL errors, ≥ 55 fps at 1280×720.
- **Proof**: `node tools/capture.mjs supernova --seconds 14` exits 0; inspect `tmp/supernova.capture.json`, `tmp/review/supernova_*.jpg`, and `media/supernova.jpg`; throwaway Playwright live test (without `?demo`) at `1280×720` and `390×844` verifying real pointer/scrub/key controls and inspecting screenshots; candid r/threejs critique, rubric scoring, 2 polish passes.

## Inspiration
- Sibling visual language from `x/black-hole` (restrained spaced-caps title, deep velvet space backdrop with Milky Way dust lanes & Planck blackbody stars, `HalfFloatType` `EffectComposer` + tight `UnrealBloomPass`, hue-preserving extended Reinhard curve, luminance-weighted film grain, post-composer `CanvasTexture` HUD).
- Real Type II astrophysics & imagery: Betelgeuse ALMA boiling convection cells, SN 1987A expanding pearl ring, Chandra X-ray + Hubble Space Telescope Crab Nebula (double-ring equatorial pulsar wind torus, jets, synchrotron mist, lacy H-α/O-III cage), Cassiopeia A silicon/sulfur knots, and the Veil Nebula.

## Review log
- **v1** (capture ok, `58.9 fps`, `worstFrameMs 18`, `25.0 KB` gz, 0 errors/warnings; played live at `1280×720` and `390×844`):
  - Critique (top ranked issues):
    1. **Hard circular clipping disc** around the Red Supergiant chromosphere/dust halo (`outerR = 1.48 * sR` clipped before halo reached zero).
    2. **Milky grey deep-space backdrop** from a constant linear `vec3(.004, .005, .012)` sky offset (sRGB-lifted to ~28/255!) plus a `flashWash = 0.48` breakout haze.
    3. **Severe overexposure / blown-out white center** in `media/supernova.jpg`, `supernova_2.jpg`, and especially `supernova_3.jpg` (raymarch emission + 1,400 additive ejecta streaks stacked together; fat pulsar lighthouse blotch hid the neutron star).
    4. **Mobile scrub-bar label collision** at `390×844` (`SUPERGIANT` overlapped `COLLAPSE`).
    5. **Faceted ribbon kinks** at `segs = 28` and slightly cropped remnant camera framing (`d = 12.6`).
  - v1 scores: Hook 3 · Feel 4 · Clarity 4 · Perf 5 · Craft 2 → avg **3.6**.
- **Polish Pass 1** (capture ok, `59.2 fps`, `worstFrameMs 24.1`, `25.1 KB` gz, 0 errors/warnings):
  - Removed constant linear sky offset & crushed `flashWash` (`0.48 → 0.065`) so corners stay rich OLED-velvet space.
  - Extended `marchStar` halo bound to `2.15 * sR` with smooth squared `edgeFade`, deepened limb darkening & blackbody contrast.
  - Re-balanced Beer-Lambert self-absorption on RT blast caps, tightened `UnrealBloomPass` (`radius 0.24`, `threshold 1.05`, `bloomFactors [1, 0.58, 0.24, 0.08, 0.02]`), thinned ejecta sparks to 1,100 razor needles with core occlusion.
  - Smoothed 3D filaments (`64 × 44` outer + `36 × 28` inner tendrils), refined Chandra double-ring pulsar wind torus & narrow feathered lighthouse beams, pulled remnant camera back, reduced pearl ring dot uniformity.
  - Fixed mobile scrub-bar labels to non-overlapping `STAR | CORE | BLAST | NEBULA`.
  - Remaining critique: Red Supergiant centers still skewed slightly pale tan; RT blast felt slightly muted brown inside a smooth forward shock bubble; `t = 0.65` transition still had a dull olive-grey shell crossfade before filaments peaked.
- **Polish Pass 2** (final capture ok, `59.1 fps`, `worstFrameMs 18`, `25.1 KB` gz / `25,664` B, 0 errors/warnings; final live test at `1280×720` and `390×844` passed with `0` errors):
  - Shifted Red Supergiant blackbody to `1480–3150 K` with crimson-scarlet saturation (`vec3(1.26, 0.78, 0.42)`), turning it into a molten fiery Betelgeuse furnace.
  - Boosted incandescent RT magma fissures & dark soot contrast, added `shWarp` high-frequency rippling so the cyan forward shock breaks organically around ejecta tips instead of looking like a smooth bubble.
  - Crossfaded blast shell through vivid magenta/gold (`midCol`) while bringing 3D filaments in earlier (`smoothstep(.38, .66, uT)`) with stronger HDR brilliance (`2.32`) and pulled demo remnant distance to `23.2` so the entire prolate Crab Nebula floats cleanly framed on velvet space.
  - Note: a tiny residual pale greenish tint remains briefly around `t ≈ 0.64–0.67` where fading gold ejecta overlaps the cyan mist behind the lavender shell — easy future follow-up.

## Final scores
Hook **5** · Feel/juice **4** · Clarity **5** · Perf/robustness **5** · Craft **4** → **avg 4.6, shipped**.
Final capture: `ok: true`, **`59.1 fps`** (worst `18 ms`, RTX 5080 D3D11), **`25.1 KB` gzip** (`25,664` B, `75,582` B raw), `0` console errors, `0` warnings.
Live playtest (`1280×720` & `390×844` without `?demo`): `ok: true`, `0` errors. Verified interactive scrub bar, Space/click detonate, `1–3` palettes (`Crab`, `Cas A`, `Veil`), mouse orbit/wheel zoom, `P` pause/play, `M` mute toggle, `R` reset, and clean non-overlapping mobile scrub labels.

## Interesting things discovered / created
- **Two-group tilt isolation**: rotating `filamentGroup.rotation.y` or `pearlGroup.rotation.y` directly overwrites `quaternion.copy(axisQuat)`. Nesting child `filamentSpin` / `pearlSpin` groups preserves exact alignment with the raymarched prolate nebula axis (`uInvAxis`).
- **Linear sky floor trap in sRGB**: adding even `vec3(0.004, 0.005, 0.012)` in linear HDR space converts via `1.055 * pow(c, 1/2.4) - 0.055` to ~`28/255` slate grey across the entire canvas, killing Celestial velvet contrast. Leaving empty space at true `0.0` (only starlight + subtle dust-lane Milky Way) makes bloomed shock rims and synchrotron ribbons pop like OLED cinema.
- **Exact perspective-matched fullscreen raymarch + 3D hybrid**: extracting `uCamR/U/F` straight from `camera.matrixWorld.elements` after `camera.updateMatrixWorld()` guarantees pixel-perfect registration between the raymarched RT volumetric shell/Chandra torus and the Three.js 3D synchrotron filament cage, pearl ring, ejecta needles, and sweeping pulsar beams.
- **Merged tangent-billboard ribbon cage**: packing 100 prolate geodesic/tendril curves (`~5,000` vertices total) into a single `BufferGeometry` with screen-space perpendicular ribbon extrusion gives crisp silk-smooth H-α/O-III Crab filaments at 1 draw call.

## What to try next
- Route the `t ≈ 0.62–0.70` crossfade color through deep crimson/indigo before cyan mist brightens so the brief olive sheen at `t = 0.65` disappears entirely.
- Add optional subtle pulsar-triggered X-ray ripple wave expanding through the synchrotron torus.
- Optional camera fly-inside preset (`I`) letting viewers orbit right beside the spinning neutron star inside the filament cage.
