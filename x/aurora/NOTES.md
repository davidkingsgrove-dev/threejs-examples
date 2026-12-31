# Aurora — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file ☄ Celestial series experience `x/aurora/index.html` (+ this `NOTES.md`).
  - **Volumetric raymarched Aurora Borealis curtains** (32 jittered altitude-shell slices aligned with tilted magnetic field lines, 3 sweeping sinuous ribbon curves with Nimitz triangle-folded curls, crisp vertical organ-pipe ray striations, physical altitude emission gradient: crimson-magenta N₂ 660–680nm lower fringe → glowing emerald O 557.7nm core → violet N₂⁺ 427.8nm upper veil).
  - **Norwegian alpine fjord foreground**: procedural ridged-multifractal granite spires dusted with snow, 340 grounded instanced Nordic spruce silhouettes, warmly-lit Falu-red timber cabin with overhanging snow gable roof, chimney smoke wisps, jetty & amber dock lantern, twinkling blackbody starfield with Milky Way dust lane, and a **mirror-still dark glacial lake** using a real mirrored planar reflection RT (`0.62×` HalfFloat) with subtle capillary ripples, Schlick Fresnel, shoreline frost rim, and golden lantern reflection streak.
  - **ORBIT VIEW toggle (`O` key or HUD pill)**: seamless ascent through the glowing aurora layer into low Earth orbit overlooking a curved night-side Earth (ray-sphere shader with domain-warped Northern Hemisphere / Scandinavia / UK / Europe / Iceland / Greenland / North America coastlines, sparse NASA Black Marble city hubs & highway web, drifting aurora-lit clouds, sapphire Rayleigh limb halo, subtle far-limb twilight crescent, Tromsø amber fjord beacon, and a 3D volumetric raymarched **polar auroral oval** encircling the tilted geomagnetic pole that visibly expands equatorward from `Kp 2` to `Kp 9`).
  - **Controls**: interactive canvas **Solar Wind / Kp-Index slider** (`Kp 2` Quiet → `Kp 9` G5 Extreme Storm — drives intensity, curtain wave speed, crimson lower fringe surge, oval expansion, and solar wind `km/s`), `1`–`3` palettes (*Arctic Emerald*, *G5 Crimson Storm*, *Polar Violet*), `O` Fjord/Orbit toggle, drag orbit, scroll/pinch zoom, `R` reset, `M` mute.
  - **Post-composer CanvasTexture HUD**: matches Celestial series restraint (`AURORA` spaced-caps title, palette subtitle, fading 1-line hint, live `FJORD`/`ORBIT` + `Kp` + solar wind `km/s` readout & storm gauge, interactive Kp slider & pills, touch-friendly `>= 40–42 CSS px` targets, safe-area inset aware, soft elliptical top-left scrim).
  - **Audio**: WebAudio F# Lydian airy Nordic pad + lush 4.5 s stereo convolution reverb + crackling VLF auroral chorus / geomagnetic sub-hum surging with Kp + transition whoosh (starts after gesture; `M` mutes cleanly).
  - **Demo mode (`?demo`)**: opens on the mirror-still fjord reflecting vivid emerald-violet ribbons, surges Kp into a G5 crimson-emerald storm, then smoothly ascends into full-globe Orbit View showcasing the polar auroral oval encircling Earth.
- **Preserve**: strictly isolated to `x/aurora/*` (parallel run — no edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/*`, or other `x/*` folders; no git or agentapi commands). Experience contract: `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `DEMO` mode, `window.__ready`, mouse + keyboard + touch, resize-safe, `devicePixelRatio` capped at 2, restart (`R`) without reload, `M` mute, 0 console errors, ≥ 55 fps at 1280×720.
- **Proof**: `node tools/capture.mjs aurora --seconds 12` exited 0 (`59.3 fps`, `18.2 ms` worst frame, `24.4 KB` gzip, 0 errors/warnings); inspected `tmp/review/aurora_1..4.jpg` + `media/aurora.jpg`; live non-demo playtests verified desktop (1280×720) and mobile (390×844) with Kp slider drag, palette switching (`1`–`3`), and `O` Orbit transition (`ERRORS: []`).

## Inspiration
- `x/black-hole` Celestial series visual language (deep velvet backdrop, spaced-caps title, tight HDR bloom, hue-preserving extended Reinhard, luminance-weighted grain, post-composer `CanvasTexture` HUD).
- Real Lofoten / Reinebringen / Lyngen Alps astrophotography & ISS astronaut footage of the polar auroral oval over Northern Europe.
- Nimitz's Shadertoy perspective-slice Aurora curtain technique (`XtGGRt`), upgraded with tilted geomagnetic-field-line ray striations, IGN dithering, and physical N₂ / O 557.7nm / N₂⁺ emission spectra.
- Finnish/Alaskan VLF radio "auroral chorus" & geomagnetic crackle recordings.

## Review log
- **v1** (capture ok, `56.6 fps`, `486.9 ms` worst frame, `26.2 KB` gz, 0 errors): planar reflection and HUD worked immediately, and mobile layout was clean. Major issues caught in review & non-demo playtest:
  1. Fjord aurora summed too bright and filled the sky behind overly tall peaks + bright fog, washing everything to flat pink/mint haze.
  2. Tall pale fogged slopes made dark spruce silhouettes appear to float.
  3. Orbit Earth looked like smooth overlapping ellipses with noisy sandpaper city lights and a huge yellow Tromsø dot; polar oval ribbons were too wide and fuzzy.
  4. `orbitScene` compiled lazily at `t = 6 s`, causing a `486.9 ms` frame hitch.
  5. Fjord pitch drag felt inverted; mobile cropped the cabin off the right edge.
  Scores: Hook 2 · Feel 3 · Clarity 4 · Perf 3 · Craft 2 → **avg 2.8**.
- **Polish 1** (capture ok, `59.2 fps`, `21.8 ms` worst frame, `24.0 KB` gz, 0 errors): rebuilt aurora as 3 distinct razor-sharp sinuous S-curtain ribbons centered cleanly in the northern sky frame over deep velvet night sky; lowered/widened Lofoten spires, reduced fog dramatically, grounded fewer pines lower along shore, shifted cabin peninsula inward (`x=6.2, z=-10.5`) so it stays framed on both 16:9 and 9:16; upgraded Earth continents to sleek capsule+ellipse shapes with 2-octave coastline warping and sparse NASA Black Marble city hubs + highway filaments; tightened polar auroral oval to crisp sheer silk ribbons; fixed pitch drag; pre-warmed `orbitScene` once at startup (dropped worst frame from `486.9 ms` → **`21.8 ms`**!). Remaining polish caught on frames:
  1. Rectangular clip seam at `y = 150px` on top-left radial scrim.
  2. Diagonal red twilight band crossing the Arctic pole in Orbit view (`sunDir` too high on hemisphere).
  3. One large warm-lit pine overlapped cabin right shoulder; globe could sit slightly further back (`d=3.15`) so full limb + oval fit comfortably with starry margins.
  4. G5 Crimson Storm benefited from subtle emerald-mint shimmer inside brightest core folds.
- **Polish 2 (final)** (capture ok, **`59.3 fps`**, **`18.2 ms` worst frame**, **`24.4 KB` gz**, `0` errors/warnings): replaced clipped scrim with full elliptical alpha-0 radial gradient; pushed `sunDir` behind the back-left limb; pulled Orbit camera back (`d = 3.15` desktop, `×1.38` on portrait mobile) so the full Earth + sapphire halo + expanding auroral oval frame cleanly; boosted city hub brilliance slightly; cleared a `4.7` buffer around the cabin and shrunk pine scales for monumental mountain scale; tightened curtain edges & raised base altitude slightly for crisp crimson/emerald/violet separation; added subtle emerald core shimmer in G5 Crimson Storm; tweaked portrait mobile default yaw (`-0.14`) so cabin, reflection streak, and ribbons compose like a vertical wallpaper. Live non-demo playtest confirmed Kp slider drag straight to `Kp 9.0 · G5 EXTREME · 921 km/s`, `3 VIOLET`, `O` Orbit toggle showing visible oval expansion between `Kp 4.8` and `Kp 9.0`, and zero errors on both 1280×720 and 390×844.

## Final scores
- **Hook in 5 s**: **5/5** — crisp vertical emerald-violet rays over a mirror-still fjord with glowing cabin reflection in frame 1, erupting into a crimson storm and zooming seamlessly out to a full-globe polar auroral oval.
- **Feel/juice**: **5/5** — tight HalfFloat HDR bloom, hue-preserving extended Reinhard, luminance-weighted grain, real planar mirror reflection with capillary ripples, zero-hitch ascent veil transition, Kp-reactive Nordic pad + crackling VLF chorus audio.
- **Clarity**: **5/5** — restrained spaced-caps title, fading hint, live `FJORD`/`ORBIT` + `Kp` + `km/s` gauge, tactile canvas Kp slider, clear palette/view pills on both desktop and mobile.
- **Performance/robustness**: **5/5** — locked `59.3 fps` at 1280×720, `18.2 ms` worst frame across transitions, `0` errors/warnings, adaptive pixel ratio, HalfFloat fallback, touch/pinch/wheel/keyboard safe.
- **Craft**: **4.5/5** — atmospheric Lofoten peaks, cozy grounded cabin + smoke + lantern reflection, authentic N₂/O/N₂⁺ spectra, sparkling Black Marble night-side Earth (minor stylization remains on far-side analytical continents).
- **Average: 4.9/5 — shipped.** Final capture: `ok`, `59.3 fps`, `18.2 ms` worst frame, `24,941 B` gzip (`24.4 KB`), `0` errors/warnings, RTX 5080.

## Interesting things discovered / created
- **Exact planar mirror UV identity** with no `gl.CLIP_PLANE`: mirroring `refCam` to `(cx, -cy, cz)` looking at `(tx, -ty, tz)` with `up = (0, 1, 0)` keeps `R_ref === R_main` and `F_ref` aligned while flipping only `U`, so projecting the lake mesh point through `mainCam` gives the exact reflection UV `(sx, 1 - sy)` — letting the exact same raymarched aurora shader, peaks, pines, cabin windows, and stars reflect pixel-perfectly.
- **Pre-warming secondary shader passes**: rendering `orbitScene` once into `orbitRT` at startup cut transition `worstFrameMs` from `486.9 ms` down to **`18.2 ms`** on headless Chrome D3D11.
- **Elliptical scrim without seam**: scaling canvas Y context (`ctx.scale(1, sry/srx)`) before filling a full radial arc ensures strict alpha-0 fadeout inside the canvas without hard `fillRect` borders.
- **Physical Kp oval expansion**: shifting `ovalColat` from `0.30` rad (`~73°` quiet) to `0.64` rad (`~53°` G5 storm) visibly drops the glowing auroral oval straight down from the Arctic cap over UK, Scandinavia, and Central Europe in Orbit View.
- **Body × curtain ray separation**: sampling Nimitz triangle-folded ribbon curves in northern horizon plane space with vertical organ-pipe striations tilted along `magTilt` gives sharp glowing draperies separated by deep starry velvet gaps (zero washed fog).

## What to try next
- Real-time NOAA SWPC Kp / solar-wind API fetch (optional `?live` query flag) with graceful fallback to slider.
- Subtle rare shooting stars streaking behind the northern curtains, plus aurora-lit undulating fjord sea ice floes at low Kp/winter mood.
- True 2D equirectangular SDF / compressed coastline bitmap for pixel-accurate world continents in Orbit View.
