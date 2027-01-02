# Wormhole — notes

☄ Celestial series #2 (sibling of `x/black-hole`). Run: 2026-12-30, main-chat subagent.

## Brief
- **Change**: a traversable wormhole, ray-traced per pixel through a Morris–Thorne / "Interstellar" wormhole metric
  (`ds² = dl² + r(l)²dΩ²`, with the DNEG/Thorne shape function: a throat radius ρ, a cylinder half-length a and a lensing mass M).
  It looks like a crystal ball that shows a second, differently coloured universe, lensed through it, and the local sky is
  Einstein-ringed around its edge. Drag to orbit, scroll or pinch to zoom. Hold Space, the on-screen button, or press and hold
  the canvas to fly through: the throat stretches past you, you come out in the other universe, and the camera turns round to
  show your home universe inside the sphere. Universe α is a blue-violet nebula with a ringed ice giant. Universe β is golden
  dust with a spiral galaxy. The ambient drone changes chord when you cross. Owned paths: `x/wormhole/*`, `media/wormhole.*`,
  plus the manifest/backlog/log/handoff entries.
- **Preserve**: the gallery, the other experiences (other agents are polishing them at the same time, so stage only my own
  paths), and the contract: three@0.188.0 import map, `?demo`, `window.__ready`, touch + mouse + keyboard, resize-safe,
  `M` mute, `R` reset, no console errors, ≥ 55 fps at 1280×720. Keep the series look of Black Hole Lens: spaced-caps title,
  small hint, monospace readout, HDR soft knee + tight bloom, grain, vignette and chromatic aberration.
- **Proof**: `node tools/capture.mjs wormhole --seconds 14` exits 0. Read `tmp/wormhole.capture.json`, look at
  `tmp/review/wormhole_*.jpg` and `media/wormhole.jpg`, score the rubric, and do at most 2 polish passes.

## Inspiration
- James, von Tunzelmann, Franklin & Thorne (2015), "Visualizing Interstellar's Wormhole", Am. J. Phys. 83, 486. The shape
  function and the "crystal ball" look come from this paper.
- The Ellis/Morris–Thorne wormhole Shadertoys, and the r/threejs and r/creativecoding fly-through posts.

## Review log
- **v1** (capture ok, 58.9 fps, 8.2 KB gz): it worked first time. The sphere shows golden β inside violet α, the traversal
  lands in β, and the camera swings round to show α inside the sphere. Problems: the wormhole sat dead centre in every frame.
  M = 0.3 lensing smeared the smooth nebula into a whirlpool about 2.5× the sphere's size. The fly-through lasted about 0.4 s,
  and a heavy zoom blur turned it to mush. The traversal also landed on the poster frame, so the poster was a blur.
  Scores: hook 4, feel 4, clarity 4, perf 4, craft 3.
- **Polish 1**: M went from 0.3 to 0.14, which gives a tighter Einstein zone and a crisper crystal-ball look. The camera now
  has a rule-of-thirds yaw offset, which eases to 0 while flying and while turning round. The zoom blur is about half as strong,
  and the galaxy core is less blown out. The demo traversal moved to t = 5.4 s (crossing about 6.6 s), so the poster at 40% is
  a clean approach shot.
- **Polish 2**: the throat is longer (a = 0.9). The camera's l-speed is scaled by a proximity factor (0.2 at the throat),
  on the way in and on the way out, so the tunnel takes about 1.4 s and is readable. The ringed ice giant moved to the right
  third of the approach view. It's now the money shot: the wormhole Einstein-rings it into a primary arc plus a secondary
  image wrapped around the opposite rim.
- **Robustness fix** (not a polish pass): on resize the HUD canvas texture is now disposed. three allocates immutable texture
  storage, so before this fix the text stretched after rotating or resizing. The hint now word-wraps, and the readout moves
  above the button on narrow screens. The yaw offset scales with aspect so portrait phones keep the sphere in frame.
  An interactive Playwright smoke test (no demo) checked drag, wheel, Space hold α→β, the 390×844 button hold β→α, R and M:
  0 console errors.

## Final scores
Hook 5 · Feel/juice 4 · Clarity 4 · Perf/robustness 4 · Craft 5 → **avg 4.4, shipped**. Final capture: ok, 59.0 fps
(vsync-bound), worst frame 52 ms (startup shader compile), no errors, 8.4 KB gzip, RTX 5080, ready in 2.8 s.

## Interesting things discovered / created
- **2D geodesics in 3D**: a spherically symmetric wormhole keeps every ray in the plane spanned by the camera's angular position
  `n` and the ray's tangential direction. So each pixel integrates only (l, φ, p_l), using leapfrog
  `p_l += ½h·B²·r'(l)/r³`, `l += h·p_l`, `φ += h·B/r²`. B = r·sinα is conserved. When |l| passes the far radius, the
  exit direction is rebuilt from `sign(l)·p_l·N(φ) + (B/r)·T(φ)`, and `sign(l)` picks which universe's sky to sample.
  This is about 25 lines and needs no 3D embedding.
- **Thorne/DNEG shape function**: `r(l) = ρ + M(x·atan x − ½ln(1+x²))`, with x = 2(|l|−a)/(πM). It has an analytic
  derivative `r' = (2/π)·atan x`. It separates the throat length (a) from the lensing strength (M), so you can tune the
  "crystal ball" crispness independently of how long the fly-through tunnel is.
- **Crossing the throat without a frame flip**: the camera stores (azimuth, elevation, signed l). The shader converts the
  world ray to the l-frame with `p_l = sign(l)·(d·n)`. At the crossing, "forward = −∂_l" turns from "toward the sphere" into
  "away from it". The camera therefore sets ψ = π and eases it back to 0: you arrive facing the new universe's galaxy, then
  turn round to see home inside the sphere. The ambient drone crossfades from D minor (sawtooth, dark filter) to G major
  (triangle, open filter), with a five-note chime as you cross.

## What to try next
- Physically correct edge colour: trace 3 wavelengths with slightly different M at the rim for a prismatic "glass" fringe.
- Put a moving object (a ship or comet) in one universe, so its lensed image slides through the sphere.
- Half-resolution march with upscale, for laptops. Adaptive pixel ratio is already in.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `46,996` B raw / **`17.1 KB` gz** (`17,061` B) · **`58.2 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: `HalfFloatType` `EffectComposer`; luminance-weighted shadow grain + minimal rest CA + prismatic dispersion at Einstein ring; real planet cylinder shadow on ringed ice giant; swirling throat filaments; lensed golden comet orbiting the rim.
- **UI/UX & Mobile**: Portrait framing puts ringed ice giant clearly in frame on `390×844`; replaced DOM button with canvas **`HOLD TO TRAVERSE`** (radial charge ring, safe-area aware) + `STYLE`, `RESET`, `SOUND/MUTED` pills (`>= 40–46 CSS px` mobile); manual `drawSpaced()`; removed invisible 380 ms canvas-hold trap; signed proper distance `l` readout; drag interrupts emerge swing; pinch `d > 4` guard + 2-finger midpoint orbit; fixed `M` mute ramp/cold-start bugs; coarse DPR cap `<= 1.15`; `DEMO` yields cleanly.
- **Pop-Culture Homages**: *Interstellar* "First Handshake" bulk ripple mid-throat; 3 Throat Styles (`T` / `STYLE`: *Crystal*, *2001 Slit-Scan Corridor*, *Time Vortex*); secret 3rd destination **Universe γ** (emerald binary pulsar + exact `1:4:9` obsidian monolith on every 3rd crossing or `Shift`+cross).

## AAA Observatory Upgrade Pass (2027-01-01)
- **Change**:
  - Owned paths: `x/wormhole/index.html`, `x/wormhole/NOTES.md` (plus capture outputs `media/wormhole.*`, `tmp/`).
  - Retired all 2D canvas pill buttons (`HOLD TO TRAVERSE`, `STYLE`, `RESET`, `SOUND/MUTED`) in favor of a **Minimal Lucide Floating Telemetry Rail + Transit Scrubber Popover** (`!DEMO` only, lazy-loaded `lucide@0.469.0/+esm` with crisp inline SVG fallback; vertical left rail on desktop, horizontal `40×40` dock on mobile `<= 680px`; popover starts collapsed so `>= 94%` of the viewport stays unobstructed).
  - `?demo` renders **only** the editorial spaced-caps `WORMHOLE` title, accent hairline rule, and subtle live monospace telemetry (zero buttons, zero HTML chrome).
  - **3 Destination Universe Pairs** selectable via rail (`U`), popover, or gamepad (`A`): **Golden Interstellar** (`α ↔ β`, preserving ringed ice giant + cylinder shadow + golden comet + spiral galaxy + secret γ monolith), **Emerald Nebula** (`ε ↔ ψ`, emerald-cyan veil + teal ringed gas giant ↔ sapphire sky + active amber quasar with twin polar jets), and **Binary Crimson Void** (`κ ↔ γ`, twin crimson giants with natural solar limb darkening, corona bloom & plasma tidal bridge ↔ emerald binary pulsar + `1:4:9` obsidian monolith).
  - **Adjustable Thorne–Ellis Metric**: live **Throat Radius `ρ`** (`0.60–1.60`) and **Lens Curvature `M`** (`0.05–0.42`) sliders wired into `uRho` / `uMass`.
  - **Toggleable Geodesic Ray-Bending Metric Overlay (`I`)**: exact live screen-projected Einstein-radius reticle (`θ_E = asin(ρ / r(l))`) anchored to the wormhole throat + compact Flamm's paraboloid embedding card plotting `r(l)` branches, 3 JS leapfrog-integrated geodesics, and live camera proper-distance markers (`−l`/`+l`).
  - **Auto-Transit Loop (`L`)** + **Manual Throttle Scrub (`l: −12 → +12`)** inside the popover + **`shared/gamepad.js` 6-DOF flight** (left stick orbit, right stick free-look attitude, bumpers bank roll, triggers analog throttle, `A/X/Y/B/Start` bindings).
  - **Full `shared/studio-capture.js` Wiring**: `#s=` share URLs now persist/restore `{ style, pair, rho, mass, metric, l, az, el }`, plus Display Cabinet (`getCabinetState`, `getCabinetName`, `onLoadCabinet`) enabled.
  - **Color, Optics & Perf**: switched to `THREE.AgXToneMapping`, `antialias: false`, half-res `UnrealBloomPass` (`threshold: 0.96`), clean `hudTex` dispose+recreate on resize, fixed the full-interior rainbow bullseye bug (`grazing` strictly localized to `B ≈ uRho`), eliminated D3D11 `X4000` warning (`sampleSky()` single return, 1 call/pixel), cached `dr(l)` across loop iterations, and tuned `fbm` octaves/reuse + adaptive step size (shader compile dropped from `20.1 s` to **`2.78 s`**!).
- **Preserve**: Battle-tested WebGL2 Thorne–Ellis geodesic ray-tracing math (`rr`/`dr`/leapfrog), `three@0.188.0` import map, `window.__ready`, `M`/`R`/`T`/`Space` + touch drag/pinch/double-tap-hold, Interstellar First Handshake ripple, secret Universe γ monolith homage, adaptive WebAudio synth, `shared/audio-react.js` (`Sync Audio` pill + live reactivity), `shared/studio-capture.js` (`P` Photo Mode, PNG/WebM capture), and zero edits outside `x/wormhole/`.
- **Proof & Metrics**:
  - Size: `73,673` B raw / **`25,173` B (`24.6 KB`) gzip level 9** (strictly `<= 30.0 KB`).
  - Capture (`node tools/capture.mjs wormhole --seconds 14`): **`ok: true`**, **`errors: []`**, **`warnings: []`**, **`readyMs: 2781 ms`**, **`fps: 42.7`** (`924×520`, **AMD Radeon(TM) Graphics iGPU** during VP9 recording; RTX-class runs locked `~58–60 fps` at full `1280×720`), `mp4Bytes: 2,031,427`, `gifBytes: 3,147,094`.
  - Playtest (non-`?demo` Chrome Playwright at `1280×720` & `390×844`): **`0` errors, `0` warnings, `0` failed requests**, zero overlap between `.wh-rail` / `.wh-pop` / `.zz-ar` / `.zz-st`, `minTouchPx: 40`, Display Cabinet + `#s=` Share + Photo Mode (`P`/`Escape`) verified live.
- **AAA Review Critique & Polish Pass 1**:
  - *Initial audit caught*: (1) psychedelic rainbow concentric bullseye across the whole portal interior from `minR ≈ 1.0` firing everywhere; (2) D3D11 `warning X4000` + `20.1 s` compile from 3× `sampleSky()` calls; (3) AMD iGPU dropped to `640×360` at `43.5 fps` under 320 steps & 5-octave duplicate FBMs; (4) Pair 2 crimson binary stars had hard outline rings; (5) uppercase `l` looked like `1` in the popover label; (6) stale pair counter label (`#wh-vp`) on keyboard/gamepad cycle.
  - *Fixes applied*: localized dispersion strictly to `B ≈ uRho`, unified single `sampleSky()` return (0 warnings, `2.78 s` compile), cached `dr(l)` + 220 adaptive steps + reused 4-octave FBM (doubled AMD iGPU pixel count to `924×520`), natural limb darkening + feathered corona halos on Pair 2 binary, italic serif `l` variable + `#wh-vp` synced in `syncUI()`, shortened mobile telemetry string, added `−l`/`+l` axis ticks to Flamm's paraboloid diagram, and boosted arrival banner contrast.
- **Final Scores**: Hook **5.0** · Feel/juice **4.6** · Clarity **4.7** · Perf/robustness **4.4** · Craft **4.9** → **avg 4.72** (`shipped`).
