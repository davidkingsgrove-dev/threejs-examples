# Abyssal Medusae (`biolum-jellyfish`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file 3D bioluminescent jellyfish cathedral at `x/biolum-jellyfish/index.html` (+ this `NOTES.md`).
  - **Hero Smack of 7 Distinct Sculpted Jellyfish**: 1 grand centerpiece *Chrysaora / Pelagia* bell + 6 varied satellite jellyfish across depths, scales, lobe counts, and pulse phases.
  - **Custom Anatomy & Two-Phase Propulsion**: procedural sculpted scalloped umbrella bells with radial ribs, deep smoked subumbrella canal linings, glowing **rhopalia** sensory margin pearls, organic pinched teardrop **cloverleaf horseshoe gonads**, softly dissolving **fluted manubrium chalice** + internal mesoglea heart orb, and vertex-shader two-phase contraction propulsion (snappy power-squeeze wave → languid recovery flare) synced directly with JS forward surge velocity and Verlet root pins.
  - **Silky Verlet Oral Arms & Marginal Tentacles**: merged per-jellyfish 3-column ruffled silk chiffon oral-arm ribbons (with shader ruffle waves) and camera-facing soft Gaussian marginal tentacle ribbons driven by zero-allocation flat `Float32Array` Verlet chains with bell-dome exclusion, Laplacian bending softener, 4 constraint iterations, and **2× Catmull-Rom midpoint subdivision** reacting to bell pinches, abyssal helical drift currents, laminar cursor wakes, and synchronized pulse whips.
  - **Pelagic Atmosphere & Post-Processing**: abyssal Snell's-window caustic gradient sky dome, broad dappled slanted volumetric god-rays, 420 round radial `CanvasTexture` marine-snow & wake-reactive dinoflagellate plankton motes, concentric delicate caustic pulse-ripple rings, tight calibrated `UnrealBloomPass` (`threshold: 1.08`) + ACES filmic tone mapping + vignette/tint/grain pass, and crisp post-bloom `CanvasTexture` HUD (visible in capture MP4).
  - **3 Bioluminescent Species Palettes (`1–3`)**: `MOONLIGHT` (ice-cyan/sapphire + rose-gold heart), `CORAL` (tangerine-peach & electric-magenta *Chrysaora* nettle), `ABYSS` (obsidian-indigo *Atolla* lit by neon chartreuse/violet burglar-alarm strobe wave), morphing along a unified vivid HSL hue arc.
  - **Controls & Audio**: pointer hover/touch drag stirs laminar currents & ignites dinoflagellates; click/tap or `Space` emits a synchronized Bioluminescent Pulse Wave + hydrophone glass-bell/whale-song WebAudio swell (unlocked after user gesture); drag / Arrow keys / WASD orbit; scroll / pinch zoom; `1–3` species; `R` reset; `M` mute.
  - **`?demo` attract mode**: pre-warmed sinuous tentacles at frame 0, rising hero jelly framed under sapphire god-rays, synchronized Bioluminescent Pulse Wave at `t = 3.2s`, simulated gentle wake sweep at `t = 5.0–8.2s`, and smooth unified orchid-violet morph toward `CORAL` at `t = 8.6s`.
- **Preserve**: strict scope isolation — only `x/biolum-jellyfish/index.html` and `x/biolum-jellyfish/NOTES.md` created/edited (`experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` untouched; no git commands). Full Experience contract: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2` (`<= 1.5` coarse), fading controls hint, `M` mute, `R` reset, `0` console errors/warnings, `>= 55 fps` at `1280×720`, `<= 25 KB` gzip.
- **Proof**:
  - Final `node tools/capture.mjs biolum-jellyfish --seconds 14` exited 0: `ok: true`, `bytes: 75542`, `htmlGzip: 22626` (**22.1 KB gz**), `fps: 59.4`, `worstFrameMs: 26.5`, `readyMs: 7524`, `errors: []`, `warnings: []`, `mp4Bytes: 2886184`, `gifBytes: 2889000`.
  - Final non-`?demo` headless Chrome playtest (`playtest_jelly.mjs`, D3D11 GPU flags) at `1280×720` (hover wake sweep, `Space` pulse wave, `2` `CORAL`, `3` `ABYSS` + drag orbit) and `390×844` (`dpr: 2`, touch tap pulse + `CORAL`): `ok: true`, `errors: []`, `warnings: []`.
  - Visually inspected poster JPG, all 4 review frames, and all 7 desktop/mobile playtest PNGs via `read_file` after each pass.

## Inspiration
- Monterey Bay Aquarium (*MBARI*) dark-field macro photography of *Chrysaora fuscescens*, *Pelagia noctiluca*, and *Atolla wyvillei* burglar-alarm bioluminescent waves.
- High-contrast silhouette + bounded bloom discipline from `x/boids-murmuration/NOTES.md`.

## Review log
- **v1** (capture ok, `59.4 fps`, `worstFrameMs: 30.4 ms`, `21,895 B` gz, `0` errors/warnings; desktop + mobile playtest `0` errors/warnings):
  - **Candid r/threejs critique (ranked by visible impact/effort)**:
    1. Flat-topped blunt-cylinder manubrium and open-ended `TubeGeometry` horseshoe gonads read like glowing plumber T-pipes / neon pretzels inside every bell.
    2. Violent un-damped cursor wake + missing bell-dome exclusion + only 2 constraint iterations produced sharp polygonal elbows and blew oral arms upward through the dome (`02_cursor_wake.png`, `03_pulse_wave.png`).
    3. Four overlapping additive oral arms clipped into a bright white pillar with blocky ends (`01`, `03`, `06`, `07`).
    4. Thick hazy `pulseRing` donut + overly bright `ABYSS` background washed out the *Atolla* strobe wave and softened top-left HUD subtitle contrast (`05_abyss_orbit.png`).
    5. Linear RGB lerp between `MOONLIGHT` cyan and `CORAL` orange crossed dusty lilac-grey mid-transition (`tmp/review/biolum-jellyfish_3.jpg`).
    6. Two satellite jellies drifted directly behind the hero's gonad core, confusing silhouette readability; bell lappets looked slightly pointy.
  - Scores v1: Hook **3.4** · Feel/juice **3.6** · Clarity **4.2** · Perf/robustness **5.0** · Craft **2.7** → **avg 3.78**.
- **Polish Pass 1** (capture ok, `59.4 fps`, `worstFrameMs: 22.6 ms`, `22,380 B` gz, `0` errors/warnings; fixed transient missing `/build/` typo in import map immediately on first re-run):
  - Rebuilt internal anatomy as 4 pinched tapered crescent gonad sacs with cellular marbling + softly fading fluted `manubrium` chalice + internal soft heart orb + lappet-tip **rhopalia** glowing pearls.
  - Added laminar capped wake solver, bell-dome interior exclusion transform, Laplacian bending softener, 4 constraint iterations, and **2× Catmull-Rom midpoint subdivision** for all oral arms and tentacles.
  - Converted oral arms to sheer lace-chiffon ribbons (`alpha <= 0.68`) preventing additive whiteout; darkened `ABYSS` to smoked obsidian-indigo with crisp chartreuse strobe ring; thinned `pulseRing` into delicate concentric caustic wisps; rounded velvet scallops; spaced all 7 jellies cleanly clear of the hero core; switched mobile pill label to `AUDIO`.
  - Playtest visual catches remaining: (a) top-left HUD radial gradient wash clipped horizontally at `y = 140 px`, leaving a faint seam across god-rays; (b) `fy = -2.20` pulled tentacles slightly too vertical/straight like harp strings; (c) independent shortest-arc HSL lerps split `canalCol` (green) from `bellRim` (violet) mid-morph.
- **Polish Pass 2** (final capture ok, `59.4 fps`, `worstFrameMs: 26.5 ms`, `22,626 B` gz / **22.1 KB gz**, `0` errors/warnings; desktop + mobile playtest `0` errors/warnings):
  - Expanded top-left corner wash clip box cleanly past full gradient radius (`washR = 390` desktop / `280` mobile) — zero horizontal seam on desktop or retina mobile.
  - Lowered gravity (`fy: -1.42 / -1.16`), raised traveling helical abyssal drift (`sway: 0.46 / 0.62`), softened chalice bottom fade (`smoothstep(1.0, 0.52, vUv.y)`), and boosted laminar tangential wake swirl (`wakeR: 3.8 / 4.3`, `push: 2.45 / 3.55`).
  - Locked all bioluminescent pigments to one unified `forceDir` hue arc derived from `bellRim` so `MOONLIGHT → CORAL` sweeps cleanly through unified electric orchid-violet (`biolum-jellyfish_3.jpg`).
  - Re-captured & inspected all 12 final PNG/JPG renders: zero seams, zero elbows, zero whiteout, razor-sharp typography across desktop & mobile, and vivid museum-grade color separation across all 3 species.

## Final scores
Hook **4.8** · Feel/juice **4.6** · Clarity **4.7** · Perf/robustness **5.0** · Craft **4.8** → **avg 4.78, shipped-ready**.
Final metrics: `ok: true`, `bytes: 75542`, `htmlGzip: 22626` (22.1 KB gz), `fps: 59.4`, `worstFrameMs: 26.5`, `readyMs: 7524`, `errors: []`, `warnings: []` (RTX 5080 ANGLE D3D11).

## Interesting things discovered / created
- **2× Catmull-Rom subdivision over low-node Verlet chains**: running 4 constraint iterations + bell-dome exclusion + light Laplacian straightening on `16–20` Verlet nodes and subdividing `2×` into the camera-facing ribbon mesh eliminates sharp polygonal elbows even during brisk cursor wakes while keeping frame times rock-solid (`26.5 ms` worst frame across 7 multi-layered jellyfish!).
- **Unified-sign HSL hue-arc morphing**: interpolating each pigment independently via shortest HSL arc splits complementary species palettes (`cyan`→`gold` goes via green while `cyan-blue`→`orange` goes via purple!). Locking every pigment to the hero `bellRim` signed arc produces a breathtaking, cohesive royal orchid-violet transition.
- **Additive blowout restraint for translucent anatomy**: capping oral-arm chiffon alpha (`<= 0.68`) with pleated high-frequency edge frills, giving internal gonads closed pinched tips fading smoothly by `pow(ndv, 2.0)`, and setting `UnrealBloomPass` threshold to `1.08` keeps glass bells crisp against dark pelagic god-rays without turning overlapping organs into solid white blobs.
- **Exact radial gradient bounds on CanvasTexture HUD**: clipping `fillRect` shorter than the radial gradient outer radius stamps an invisible-until-god-rays horizontal band across transparent sky overlays — matching `fillRect` height beyond `washR` eliminates it completely.

## What to try next
- Optional trailing vortex-ring micro-bubble puffs shed downward behind the hero bell right at the end of each Phase 1 power squeeze.
- Optional **4th species** (*Cassiopea* upside-down pulsing lagoon jelly or *Mnemiopsis* rainbow comb-jelly ciliary wave).
- Subtle procedural kelp/thermal-vent distant sea-floor silhouette when orbiting steeply upward from below.
