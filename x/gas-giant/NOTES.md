# Gas Giant — notes

☄ Celestial series sibling of `x/black-hole`, `x/wormhole`, and `x/galaxy-collision`. Run: 2026-12-30.

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/gas-giant/index.html` (+ this `NOTES.md`).
  Analytical ray-traced oblate gas giant rendered inside Three.js `EffectComposer` (`HalfFloatType` HDR target with `checkFramebufferStatus` probe, tight `UnrealBloomPass` with `radius = 0`, bounded extended-Reinhard tone curve + luminance-weighted film grain, post-composer `CanvasTexture` HUD).
  Features:
  - Oblate spheroid planet with **two-phase variance-preserving flow-advected counter-rotating zonal jet streams** (zero shear wind-up), **Kelvin-Helmholtz curls & festoons**, swirling **Great Red Spot** / **Great Dark Spot** anticyclone with deflected belts & Karman wake, white oval pearls, **north-polar hexagonal vortex**, **cloud relief bump lighting** along the terminator, soft circular nightside storm lightning, and irregular magnetic polar auroral ribbons.
  - Volumetric analytical **Rayleigh/methane atmospheric limb scattering** with grazing sunset-amber terminator glow and planet-shadowed nightside limb.
  - Multi-band translucent **ice & dust rings** (C/crepe, B/dense, Cassini Division, A/spiral density waves, Encke Gap with shepherd-moon Daphnis Lindblad wake ripples, Keeler Gap, braided F ring; plus faint Jovian halo/main rings & Neptunian Le Verrier/Adams arcs) with analytical pixel-footprint ringlet anti-aliasing, dual-lobe Henyey-Greenstein Mie forward/back scattering, **analytical ring-shadow bands onto the planet clouds** (3-tap solar-disk penumbra), **crisp curved planet shadow across the nightside rings** (with subtle sunset refraction rim), planet-shine, and ring-shine.
  - **3 procedural ray-traced moons** with full mutual shadows (planet shadow, ring shadow, and moon-on-planet / moon-on-ring solar eclipse shadows): volcanic sulfur moon (Io-inspired with glowing nightside calderas & tight limb haze), cracked icy moon (Europa/Enceladus-inspired with lineae fractures & south-polar geyser), and tiny triaxial shepherd moon grazing the Encke Gap.
  - Presets: `1` **Saturnian Amber**, `2` **Jovian Storm**, `3` **Ice Giant Neptunian** (smoothly morphed).
  - Controls: drag orbit (mouse + touch), scroll/pinch zoom, `Space` pause/play orbit, `C` camera viewpoints (`HERO` / `CRESCENT` / `STORM` / `POLE`), `R` reset, `M` mute.
  - Audio: procedural WebAudio Cassini-inspired planetary radio-emission ambient drone (after gesture; 4.5s stereo convolution reverb, magnetospheric sub-bass, drifting harmonic plasma whistles, ring-plane ice dust hiss).
  - `?demo` mode: sweeping Cassini-style fly-by from backlit crescent across blazing shadowed rings to sunlit Great Red Spot & transiting moons, smoothly showcasing all 3 presets inside 12 s.
  - Owned paths: `x/gas-giant/index.html`, `x/gas-giant/NOTES.md` (capture writes `media/gas-giant.*` and `tmp/`).
- **Preserve**: parallel-run isolation — untouched: `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` folders. No git or `agentapi` commands.
  Experience contract: `three@0.188.0` pinned import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `setPixelRatio(min(dpr, 2))`, `R` reset, `M` mute, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip ideally.
- **Proof**:
  1. `node tools/capture.mjs gas-giant` exits 0 (`ok: true`, `59 fps`, `worstFrameMs: 19`, `htmlGzip: 24,036 B`, `0 errors`, `0 warnings`); visually inspected `media/gas-giant.jpg` and all 4 frames `tmp/review/gas-giant_*.jpg`.
  2. Live Playwright playtest (without `?demo`) at `1280×720` and `390×844` driving presets `1`/`2`/`3`, `C` viewpoints (`POLE` & `STORM` close-up), `Space` pause, drag orbit, wheel zoom, `R` reset, `M` mute: `0 errors`, `0 warnings`. Inspected all screenshots with `read_file` and deleted temporary scripts/images.
  3. Candid r/threejs critique across v1 → Polish 1 → Polish 2 (2 polish passes).

## Inspiration
- NASA/JPL Cassini-Huygens imagery of Saturn (backlit rings, Cassini/Encke gaps, Daphnis wake scallops, north polar hexagon, ring-shine on nightside clouds, ring shadows draped across the northern hemisphere).
- NASA Juno Perijove imagery of Jupiter (Great Red Spot eddies, festoons, Kelvin-Helmholtz billows, Io eclipse shadows, Jovian auroral ovals).
- Voyager 2 imagery of Neptune (cobalt methane cirrus streaks, Great Dark Spot + companion white clouds, narrow dusty Adams ring arcs).
- Celestial series sibling grammar from `x/black-hole`, `x/wormhole`, and `x/galaxy-collision`.

## Review log
- **v1** (`ok: true`, `59.2 fps`, `23.9 KB` gz, `0 errors`, `0 warnings`; live tested at `1280×720` and `390×844`):
  Ring shadows across the northern hemisphere, curved planet shadow on the rings, Daphnis shepherd moon in the Encke Gap, Io sulfur moon, and Neptunian Adams arcs all worked first try.
  **Candid r/threejs critique (ranked by impact/effort)**:
  1. *(Critical 10/10)* **Great Red Spot rendered as a dark charcoal pit**: `cloudNormal` compared `h0` (which included the raised GRS dome `0.98`) against `evalCloud` `h1/h2` (base clouds `~0.4`), flipping the relief normal 90° away from the sun across the entire vortex!
  2. *(Critical 9.5/10)* **Polar aurora looked like a cartoon daisy**: uniform `sin(lon * 11)` cyan petals obscured Saturn's polar hexagon.
  3. *(Critical 9/10)* **Square pixel lightning blocks** on nightside clouds from unjittered `floor(nGeo * 26)` cells.
  4. *(High 9/10)* **Backlit crescent rings blew out to solid white** (`fwd * 4.2`) with a blurry yellow solar disc.
  5. *(High 8.5/10)* **Over-sized fuzzy bokeh starfield** and thick milky limb haze / muddy yellow fog sphere around Io.
  6. *(High 8/10)* **Mobile `390×844` zoomed far too out (`r 11.22 Rp`)** with shimmering/aliased thin ringlets.
  7. *(Medium 7.5/10)* **Demo timing skipped Neptunian inside 12 s**, and edge-on ring crossing showed tiny sharp sparkles.
  Scores: Hook 3 · Feel 4 · Clarity 4 · Perf 5 · Craft 2 → **avg 3.6**.
- **Polish 1** (`ok: true`, `59.2 fps`, `24.1 KB` gz, `0 errors`, `0 warnings`):
  Decoupled `cloudNormal` to sample matching base cloud height plus a smooth analytic GRS cumulus dome tilt (zero cliff bug!); replaced daisy petals with delicate irregular fbm auroral ribbons limited to the nightside magnetic oval so Saturn's 6-sided polar hexagon shines cleanly; switched lightning to soft circular jittered cell flashes; balanced backlit Mie forward scattering (`1.55`) & tightened bloom threshold (`0.96`, `radius = 0`) + thin Rayleigh limb scale height + tight Io limb glow; added uniform-flow analytical ringlet anti-aliasing (`fw = tr * uPx / max(|rd.y|, 0.16)`) & smooth edge-on fade; tightened portrait framing (`effTanX` target `0.49`); retimed `?demo` so Crescent, Hero Saturnian, Jovian Storm, and Neptunian all appear in 12 s.
  Result: massive leap! Backlit crescent frame looks like real Cassini photography; Saturnian hero, Jovian, and Neptunian Great Dark Spot all popped dramatically.
  Remaining polish targets: stars became slightly too sparse/sub-pixel; Jovian eddies & GRS pinwheel (`sin(rotAng*3)`) could feel wilder and more photographic; Saturnian storm sat slightly behind the inner C-ring edge; sun star glare was still slightly wide.
- **Polish 2** (`ok: true`, `59.0 fps`, `24,036 B` / `23.5 KB` gz, `worstFrameMs: 19.0`, `0 errors`, `0 warnings`; live tested `POLE`, `STORM` close-up, and `390×844` mobile with `0 errors`/`0 warnings`):
  Tuned starfield to pinpoint jewel-box sweet spot (`k = 210 + fi*95`); raised Jovian turbulence (`turb: 1.56`) and replaced trigonometric GRS spokes with pure domain-warped fbm along the Rankine spiral in rich brick-vermilion; raised highlight whitening threshold (`1.45–3.8`) so ambers and reds retain warm saturation; shifted Saturnian hero storm to unobstructed sunlit latitude (`spotLat: -0.04`); tightened solar glare (`pow(sCos, 1600)`).
  Result: poster (`media/gas-giant.jpg`) is razor-crisp velvet Cassini cinema; backlit crescent keeps every ring gap legible; `POLE` cleanly shows the 6-sided hexagon; `390×844` mobile fills the width with zero ring moiré and huge touch pills.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, `59.0 fps` (vsync-locked), `worstFrameMs: 19`, `0 errors`, `0 warnings`, **`23.5 KB` gzip** (`24,036 B`, raw `65,027 B`), RTX 5080 ANGLE D3D11.

## Interesting things discovered / created
- **Unobstructed ring-shadow lighting geometry**: placing the sun slightly *below* the ring plane (`L.y = -0.32`) while viewing from slightly *above* (`el = +0.27`) drapes razor-sharp multi-band ring shadows (with bright Cassini Division & Encke Gap stripes) completely unobstructed across the northern hemisphere, while front rings cross cleanly below the sunlit equator and the curved planet shadow slices across the rear rings.
- **Heightfield base vs analytic vortex dome normals**: computing finite-difference cloud relief normals from the *base* cloud field and adding an explicit smooth analytic cumulus tilt for the Great Red Spot eliminates cliff-edge normal inversion when storms stand proud above surrounding belts.
- **Uniform-flow analytical ringlet anti-aliasing**: computing pixel footprint `fw = tRing * uPx / max(abs(rd.y), 0.16)` avoids calling `fwidth()` inside non-uniform ray/preset branches (zero D3D11 derivative warnings) and damps sub-pixel sinusoidal ringlets cleanly on portrait mobile.
- **Synchronized Daphnis Encke-Gap wake ripples**: driving the ring gap boundary distortion `wake = 0.0085 * sin(34 * dPhi - sign(r - 2.215) * 2.1) * exp(-|dPhi| * 1.15)` directly from the orbiting shepherd moon's live azimuth creates real Lindblad scalloped gap wakes as it moves.
- **Two-phase variance-preserving zonal shear**: advecting opposing latitude jets across overlapping 18 s phases divided by `sqrt(w² + (1 - w)²)` keeps counter-rotating belts & Kelvin-Helmholtz curls crisp indefinitely with zero wind-up.

## What to try next
- Replace `sign(dLat)` in the GRS belt deflection with `tanh(dLat * 12.)` to erase the faint equatorial hairline visible inside the GRS only when zoomed very close (`r ≈ 2.45 Rp`, `CAM: STORM`).
- Add subtle time-scrub or live eclipse prediction marker so viewers can jump straight to Io's solar eclipse shadow crossing the cloud deck.
- Optional moon-cam preset riding alongside the sulfur moon or the shepherd moon inside the Encke Gap.
