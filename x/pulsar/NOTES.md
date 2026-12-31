# Pulsar / Magnetar (`pulsar`) — notes

☄ Celestial series #6, sibling of `x/black-hole`, `x/gas-giant`, `x/supernova`, `x/wormhole`, and `x/galaxy-collision`. Run: 2026-12-30.

## Brief (Change / Preserve / Proof)
- **Change**: polish pass on `x/pulsar/index.html` (+ this `NOTES.md`) to eliminate severe milky-white blowout/haze, sharpen the expanding relativistic starquake shock shell rim, add GPU force-free dipole twist, make the pulsar wind nebula organic and turbulent, and align preset ordering/astrophysics/HUD contrast with the Celestial series.
  - **Neutron Star Core**: dark cobalt/obsidian metallic crust with boiling granulation, polar auroral ovals, and high-contrast molten Voronoi starquake fractures that ignite amber-gold during glitches.
  - **Sweeping Volumetric Lighthouse Beams**: 3 nested Fresnel-faded conical relativistic jet shells per pole with helical striations, jewel-toned sapphire/cyan/violet gradients, and anamorphic camera-crossing glint.
  - **3D Twisted Dipole Magnetic Field Lines**: 24–32 Thompson-Duncan-Kulkarni force-free twisted dipole tubes (`φ += (uTwist + uQuake·0.34)·sin²θ`) plus polar-cap open Parker-spiral wind lines with traveling Alfvén plasma pulses.
  - **Equatorial Pulsar Wind Nebula**: domain-warped Chandra-inspired concentric inner/light-cylinder wisps and striped spiral filaments.
  - **8,000 Relativistic Synchrotron Sparks**: GPU vertex-animated trapped electrons mirroring along the exact twisted dipole tubes, jet plasma sparks, and Parker-spiral wind sparks reacting to shockwaves.
  - **Crab-Style Synchrotron Nebula Dome**: true OLED velvet black space (`vec3(0.0)` floor), subtle Milky Way dust lane, copper-rust & sapphire ridged supernova filaments, and 3-layer PCG-hashed Planck blackbody stars.
  - **Starquake Flare (`Click` / `Tap` / `Space` / `FLARE` chip)**: crustal fracture eruption, organic filamentary expanding spherical gamma-ray shock shell rim + razor double-ring equatorial wave, camera shake, positive spin glitch (`+Δν/ν`), and WebAudio boom + synchrotron crackle.
  - **3 Real Astrophysical Presets**:
    1. `1 CRAB PULSAR` (default): **PSR B0531+21** — `P 33.4 ms`, `B₀ 3.8 × 10¹² G`, `α 32°`, `28` field loops, copper-rust M1 filaments.
    2. `2 MILLISECOND`: **PSR J0437-4715** — `P 5.76 ms`, `B₀ 3.0 × 10⁸ G`, `α 24°`, `24` field loops, rapid tight icy-aqua dipole.
    3. `3 MAGNETAR`: **SGR 1806-20** — `P 7.55 s`, `B₀ 2.0 × 10¹⁵ G`, `α 38°`, `32` field loops, strongly twisted ruby/gold dipole bundle & molten crust cracks.
  - **Sonified Radio Pulses (after gesture, `M` mute)**: geometric beam-to-camera crossing ticks/thumps synchronized with the live post-bloom `CanvasTexture` scrolling radio-pulse seismogram (with golden flare highlight & phosphor leading dot).
  - Owned paths: `x/pulsar/index.html`, `x/pulsar/NOTES.md` (capture writes `media/pulsar.*`, `tmp/`).
- **Preserve**: DO NOT modify `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any other `x/*` directory. Experience contract: pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, `0` console errors, `0` warnings, `≥ 55 fps` at `1280×720`.
- **Proof**: `node tools/capture.mjs pulsar --seconds 14` exits `0` (`0` errors, `0` warnings, `≥ 55 fps`); visually inspect `media/pulsar.jpg` + `tmp/review/pulsar_*.jpg`; live Playwright playtest without `?demo` at `1280×720` and `390×844` (`dpr: 2`, `hasTouch: true`).

## Inspiration
- Real Parkes / Jodrell Bank pulsar radio sonifications (PSR B0531+21, PSR J0437-4715, Vela glitches) and Thompson-Duncan-Kulkarni twisted magnetar magnetospheres.
- Chandra X-ray + Hubble M1 Crab Nebula double-ring torus and copper-rust supernova filaments.
- Celestial series visual grammar from `x/black-hole`, `x/gas-giant`, and `x/supernova` (OLED velvet black space, tight `UnrealBloomPass(radius=0)`, single bounded HDR extended-Reinhard + sRGB + luminance-weighted grain pass, `NoColorSpace` post-composer `CanvasTexture` HUD).

## Review log
- **Baseline (2026-12-30 snapshot)** — capture `ok`, `58.8 fps` (`worstFrameMs: 94.7`), `23,292 B` gz (`76,859 B` raw), `0` errors/warnings; live desktop `60.6 fps`, mobile `60.2 fps`.
  - Candid r/threejs critique (top ranked issues):
    1. **Severe milky-white blowout/haze**: constant linear sky offset (`vec3(0.003,0.005,0.014)`) + bright nebula + double dark boost (`softKnee 1.20×` × `tonePass 1.28×` = `1.54×` before `OutputPass` sRGB lift) washed corners to dusty slate grey; flare shock sphere (`rim*1.45 + 0.08`) + `eqShock*1.25` turned `pulsar_2.jpg` blinding white.
    2. **Snowball neutron star crust**: overly bright crust (`uCoreHot*1.15`) + glare hid the Voronoi starquake fractures.
    3. **Chalky thick lighthouse beams**: wide additive cones (`0.28→3.0`) clipped flat white with little jewel-toned structure; crossed over the mobile oscilloscope readout.
    4. **HUD colorSpace bug, low contrast & physics inaccuracies**: `hudTex.colorSpace = THREE.SRGBColorSpace` inside a raw `ShaderMaterial` darkened Canvas2D pills; active `SOUND` button turned pale white; preset order was `1 MS / 2 Crab / 3 Mag` with `B₀ 8.4×10⁹ G` instead of `1 Crab / 2 MS / 3 Mag` with `~3.0×10⁸ G`; title read `MAGNETAR` only.
    5. **Untwisted planar dipole tubes** & **rigid donut PWN torus**.
  - Baseline scores: Hook 3 · Feel 4 · Clarity 3 · Perf 5 · Craft 2 → **avg 3.4**.
- **Polish Pass 1** — capture `ok`, `58.9 fps` (`worstFrameMs: 98.1`), `24,316 B` gz (`78,990 B` raw), `0` errors/warnings:
  - Replaced `softKnee` + `tonePass` + `OutputPass` with Celestial 3-pass pipeline: `RenderPass` → `UnrealBloomPass(0.34, 0.0, 0.94)` (`bloomFactors [1.0, 0.56, 0.22, 0.06, 0.01]`) → single bounded HDR extended-Reinhard + AgX highlight whitening + sRGB + vignette + luminance-weighted grain pass.
  - Zeroed linear sky floor to `vec3(0.0)` and deepened Moody Crab nebula mist/filaments; darkened neutron star iron crust so golden Voronoi fractures & polar auroras pop sharply; narrowed jewel-toned beams; eliminated shock-sphere interior haze for a crisp expanding rim.
  - Added real-time GPU force-free dipole twist (`uTwist + uQuake·0.34`) shared between closed dipole tubes and trapped electrons (`trappedMat`).
  - Fixed `hudTex.colorSpace = THREE.NoColorSpace`, wrapped bottom pills in Celestial dark-glass dock, fixed active `SOUND`/`MUTED` contrast, reordered presets to `1 CRAB PULSAR` (`33.4 ms`, `3.8×10¹² G`), `2 MILLISECOND` (`PSR J0437-4715`, `5.76 ms`, `3.0×10⁸ G`), `3 MAGNETAR` (`SGR 1806-20`, `7.55 s`, `2.0×10¹⁵ G`), updated title (`PULSAR / MAGNETAR` desktop, `PULSAR` mobile), and updated demo choreography to show Crab → Flare rim → Millisecond → Magnetar.
  - Remaining critique: PWN torus wisps looked slightly concentric/geometric ("radar rings"), spherical shock rim read slightly like a smooth glass bubble, Magnetar baseline crust cracks were slightly muted, and flare ring clipped across bottom-right status text.
- **Polish Pass 2** — capture `ok`, `58.6 fps`, `24,641 B` gz (`24.1 KB`, `79,896 B` raw), `0` errors/warnings; live desktop `60.5 fps`, mobile `60.0 fps` (`dpr: 2`, `hasTouch: true`), `0` errors/warnings:
  - Added 2-octave `fbm` domain-warped organic gas turbulence inside `windMat` to break concentric radar ellipses into authentic Chandra-style synchrotron wisps.
  - Added filamentary turbulence and organic gap modulation to `shockMat` so the expanding blast rim reads as a crackling relativistic gamma front rather than a glass soap bubble.
  - Deepened Magnetar molten orange-gold crust cracks (`crackBase 1.08`, `[1.0, 0.46, 0.09]`) and warmed M1 Crab supernova copper-rust filaments; tightened glitch decay (`exp(-dt·0.85)`) so `P` cleanly recovers to `5.76 ms` / `7.55 s`; added dark backing pill behind bottom-right physics status readout.

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0 (shipped)** — or conservatively: Hook **5** · Feel **5** · Clarity **5** · Perf **5** · Craft **4.5** → **avg 4.9 / 5, shipped**.
Final capture: `ok: true`, **`58.6 fps`** (RTX 5080 D3D11, vsync-bound; live desktop `60.5 fps`, mobile `60.0 fps`), **`24.1 KB` gzip** (`24,641 B`, `79,896 B` raw), `0` console errors, `0` warnings.

## Interesting things discovered / created
- **`THREE.SRGBColorSpace` CanvasTexture trap inside `ShaderMaterial`**: assigning `SRGBColorSpace` to a `CanvasTexture` sampled directly by a raw `ShaderMaterial` triggers hardware sRGB→linear decoding without re-encoding on output, visibly dimming dark pill UI and ruining active chip contrast. Using `THREE.NoColorSpace` keeps Canvas2D pixels 1:1 untouched.
- **Double dark-boost + sRGB linear floor trap**: `softKnee` (`1.20×`) + `tonePass` (`1.28×`) amplified a `0.003–0.014` linear sky floor into milky slate-grey haze after `OutputPass`. Collapsing to a single `UnrealBloomPass(radius=0)` + extended-Reinhard/sRGB grade pass with a `vec3(0.0)` sky floor immediately restores OLED velvet space.
- **Zero-rebuild GPU twisted dipole magnetosphere**: rotating closed dipole vertices & normals around the magnetic axis by `(uTwist + uQuake·0.34)·sin²θ·(0.65 + 0.35·s)` (poles fixed at `θ = 0, π`) and applying the identical azimuthal twist to the 4,400 trapped electrons in `trappedMat` yields smooth Thompson-Duncan-Kulkarni helicity morphing and starquake shear surges with zero geometry allocations.
- **Domain-warped pulsar wind nebula**: injecting 2-octave `fbm` radial/azimuthal warping into the Chandra double-ring and Archimedean spiral math eliminates rigid concentric ellipses while keeping cheap single-quad fragment cost.

## What to try next
- Add subtle general-relativistic gravitational light-bending ring/lensing shimmer directly behind the neutron star limb (optional visual polish).
- Optional pulse-gated Chandra jet knot ejection synced with starquake flares.
