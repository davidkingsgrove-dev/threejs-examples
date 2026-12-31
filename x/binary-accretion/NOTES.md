# Binary Mass Transfer — notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained ☄ Celestial series experience `x/binary-accretion/index.html` (+ this `NOTES.md`). Dramatic close **cataclysmic variable binary star system** orbiting its shared center of mass:
  1. **Teardrop Roche-Lobe Filling Donor Star**: sphere analytically deformed onto the exact dimensionless Roche equipotential `Ω(x,y,z) = Ω_L1` with exact `-∇Ω` gravitational normals, boiling two-layer convective plasma granulation, limb darkening, outward-feathered soft chromosphere corona, donor-side disk-shadowed irradiation, subtle L2 spiral outflow tail, and **von Zeipel gravity darkening** near the L1 Lagrange throat.
  2. **Ballistic Coriolis-Deflected Gas Stream & Impact Hot Spot**: RK4-integrated restricted three-body trajectory launched from the L1 nozzle (deflection coefficient tuned to `3.8` for unmistakable close-gap curvature while slamming flush onto the disk rim across all 3 classes), rendered with nested core/sheath turbulent plasma tubes + 900 flowing & hot-spot-splattering spark particles igniting a blazing white-blue **Impact Hot Spot** and downstream bow-shock arc.
  3. **White Dwarf & Viscous Spiral Accretion Disk**: compact blazing blue-white degenerate star (or pitch-black Schwarzschild horizon + photon ring + relativistic bipolar jets in *Black-Hole X-Ray Binary*) encircled by a **raymarched flared 3D volumetric accretion disk** with two-phase variance-preserving log-spiral flow maps, `m=2` tidal spiral arms, Planck blackbody temperature gradient, Doppler beaming shimmer, and real mass-accumulation / outburst thickening.
  4. **Thermonuclear Classical Nova Eruption**: accumulating **Nova Charge meter (`0% → 100%`)** drives a blinding HDR flash, camera shake, expanding aspherical bipolar hourglass volumetric **nova ejecta shell** (RS Ophiuchi / Nova Cygni H-α crimson + O-III cyan Rayleigh-Taylor wisps), equatorial shockwave ring, and 1,600 velocity-stretched 3D ejecta spark needles before cycling smoothly back.
  - Controls: click/tap or `Space` to **Surge Mass Transfer / Trigger Nova**, drag orbit, scroll/pinch zoom, `1–3` binary classes (*Classical Nova*, *Dwarf Nova*, *Black-Hole X-Ray Binary*), `P` pause/play orbit, `R` reset, `M` mute audio (procedural orbital hum + sizzling accretion stream + rising tension shimmer + thunderous swelling nova detonation chime, gesture-gated, silent in `?demo`).
  - Post-composer `CanvasTexture` HUD (matching Celestial series): restrained spaced-caps title, class label, live mass-transfer rate `Ṁ`, hairline Nova Charge meter, `SURGE / NOVA` + class/control pills (`≥ 40–42 CSS px`), and fading 1-line hint.
- **Preserve**: strict parallel-run isolation — only `x/binary-accretion/*` is authored (plus capture outputs `media/binary-accretion.*` and `tmp/`). Root `index.html`, `experiences.json`, `docs/*`, `tools/*`, and sibling `x/*` folders stay untouched; no git/agentapi commands. Contract: `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready`, mouse/keyboard/touch, resize-safe, `M` mute, `R` reset, 0 console/WebGL errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip.
- **Proof**: `node tools/capture.mjs binary-accretion --seconds 12` exited 0; inspected `tmp/binary-accretion.capture.json`, `tmp/review/binary-accretion_*.jpg`, and `media/binary-accretion.jpg`; live Playwright playtest (without `?demo`) at `1280×720` and `390×844` passed with `0` errors across all 3 binary classes, surge, pause, mute, reset, and orbit drag.

## Inspiration
- Sibling visual language from `x/black-hole` and `x/supernova`: deep OLED velvet space backdrop (zero linear sky floor), Planck blackbody starfield & Milky Way dust lanes, `HalfFloatType` `EffectComposer` + tight `UnrealBloomPass` with custom `bloomFactors`, hue-preserving extended Reinhard curve, luminance-weighted film grain, and post-composer `CanvasTexture` HUD.
- Astrophysics references: Lubow & Shu (1975) Roche-lobe overflow stream trajectories, von Zeipel gravity darkening near the L1 cusp, Shakura–Sunyaev flared viscous accretion disks, Dwarf Nova thermal-viscous outbursts (SS Cygni), Classical Nova bipolar hourglass ejecta shells (RS Ophiuchi / Nova Cygni), and High-Mass X-Ray Binary Cygnus X-1.

## Review log
- **v1** (capture exit 1 caught `modelMatrix` used in fragment shaders of `diskMat`/`novaMat`; fixed cleanly by computing `vRo = cameraPosition - modelMatrix[3].xyz` in vertex shaders → capture ok, `58.8 fps`, `26.8 KB` gz, 0 errors/warnings; played live at `1280×720` & `390×844`):
  - Critique (ranked):
    1. **Nova eruption whiteout & murky grey fade**: additive emission + alpha opacity smoked the screen white at `T+1.8s` and dark soot grey at `T+4.7s`.
    2. **Hard "soap-bubble" donor rim outline**: `BackSide` `smoothstep(0,.18,d)` peaked at outer silhouette instead of feathering out.
    3. **Doughnut-lip disk & muted spirals**: thick muddy orange collar around a flat grey inner trough with ring aliasing.
    4. **Oversized twin white blob hot spot**: stacked sprite + disk flare blew out the gap between stream and disk.
    5. **Weak donor contrast & gravity darkening** + flat matte blue supergiant in Preset 3.
    6. **Mobile right-edge donor clipping** at `390×844`.
    7. **Slightly bright purple sky haze & distracting orbit guide rings**.
    8. **Dwarf Nova palette too close to Classical Nova** & Nova camera too tight.
  - v1 scores: Hook 4 · Feel 3 · Clarity 4 · Perf 5 · Craft 2 → avg **3.6**.
- **Polish Pass 1** (capture ok, `59.1 fps`, `26.9 KB` gz, 0 errors/warnings; live playtest passed):
  - Switched `novaMat` to pure emissive `AdditiveBlending` with thin shock rim + pulled demo camera out (`24.4`). Eliminated whiteout and murky grey soot — iconic RS Ophiuchi bipolar hourglass shell appeared immediately.
  - Eliminated soap-bubble donor outline (`pow(d, 4.6)`), deepened boiling crimson granulation & von Zeipel darkening near L1, crushed sky haze to OLED velvet black, muted orbit guide rings, fixed mobile framing (`pDist` threshold `0.88`, `target.x = 0.95`), gave *Dwarf Nova* distinct turquoise/gold identity, and turned BH event horizon pure black.
  - Remaining critique: outer disk edge still showed a faint orange sausage rim around a darker moat; donor chromosphere glow became nearly invisible; Preset 3 blue supergiant lanes skewed warm grey; gas stream looked too straight across the short gap; `nova` shell `T+1.2s` was still slightly bright/pastel inside; L2 tail started slightly detached behind the donor.
- **Polish Pass 2 + Trajectory Fix** (final capture ok, `59.1 fps`, `readyMs 6.3s`, `26.4 KB` gz / `27,071` B, 0 errors/warnings; final live test at `1280×720` & `390×844` passed with `0` errors):
  - Rebalanced disk radial opacity (`body = 0.34 + 0.56*q.x + 0.36*spiral`) and feathered `outerEd` (`pow(1 - smoothstep(0.46, 1.12), 1.42)`) — completely removed the dark moat & sausage lip, yielding silky swirling luminous spirals.
  - Softened chromosphere corona (`pow(clamp(d*1.65,0,1), 3.6) * smoothstep(0,.14,d) * 0.36`) for a seamless fiery rim hugging the donor, shifted BH blue supergiant lanes to deep electric cobalt, brightened BH photon ring (`0.36 → 0.58`, `rIn 0.76`).
  - Refined Nova shell density (`0.20 + shockRim*0.34`, `rShell` max `10.6`, `C.td 25.0`) so the binary system shines straight through the lacy cyan/crimson bipolar hourglass shell even at `T+1.2s`.
  - Fixed Pass 2 stream overshoot by solving exact RK4 impact coordinates in Node (`cor = 3.8, vz = 0, vx = -0.032, stop at r1 <= 0.88 * rDisk`): all 3 binary classes now hit DEAD flush on the front-right rim (`nova (+0.169, +0.218)`, `dwarf (+0.193, +0.245)`, `bh (+0.259, +0.202)`), and anchored the sweeping L2 outflow tail cleanly inside the donor's backside (`0.58`).

## Final scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0 (shipped)** — or conservatively Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → **avg 4.8, shipped**.
Final capture: `ok: true`, **`59.1 fps`** (worst `32.4 ms`, `readyMs 6.3 s`, RTX 5080 D3D11), **`26.4 KB` gzip** (`27,071` B, `83,657` B raw), `0` console errors, `0` warnings.
Live playtest (`1280×720` & `390×844` without `?demo`): `ok: true`, `0` errors across Classical Nova, Dwarf Nova, Black-Hole X-Ray Binary, surge, pause, mute, reset, orbit drag, and portrait layout.

## Interesting things discovered / created
- **Exact Roche equipotential teardrop with analytical `-∇Ω` normals & `aGrav`**: ray-marching each vertex outward from the donor center along `Ω(x,y,z) = Ω_L1 * 1.00055` produces a razor-sharp L1 teardrop cusp with smooth analytical normals and free local effective gravity `|∇Ω|` for authentic **von Zeipel gravity darkening** right around the throat.
- **Vertex-shader `vRo` trick for local-space raymarch boxes**: computing `vRo = cameraPosition - modelMatrix[3].xyz` avoids `inverse(modelMatrix)` in fragment shaders (which isn't declared in Three.js fragment shaders) while staying exact for translated unit-scale disk/nova bounding volumes under WebGL2 + ANGLE D3D11.
- **Verified RK4 stream impact**: verifying the restricted 3-body trajectory hit point across all 3 mass ratios via a quick Node script guaranteed the Coriolis arc curves visibly forward and terminates dead flush on the accretion disk outer rim with zero overshoot.
- **Emissive-only bipolar nova shell**: using pure `AdditiveBlending` on the raymarched Rayleigh-Taylor hourglass shell completely prevents the muddy grey/soot fade caused by Beer-Lambert opacity outliving faded emission.

## What to try next
- Interactive click-to-aim flare / shock ripple directly along the accretion disk surface.
- Subtle eclipse light-curve graph (dimming dip when the donor star transits directly in front of the white dwarf / hot spot from the viewer's angle!).
- Minor size trim (minifying comments/whitespace) to drop gzip from `26.4 KB` to `~20 KB`.
