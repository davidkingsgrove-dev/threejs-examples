# Antikythera Brass Mechanism (`x/antikythera-orrery/`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**:
  - `x/antikythera-orrery/index.html` — single-file (`23.6 KB` gzip), zero-asset procedural Three.js (`three@0.188.0`) museum-grade 3D Antikythera astronomical computer featuring **29 mathematically meshed procedural involute-tooth brass gears** across 6 explodable axial layers, working Hipparchus pin-and-slot epicyclic lunar anomaly assembly, engraved front Zodiac/Egyptian dial with rotating 3D half-silver/half-obsidian Moon phase sphere, upright rear Metonic (exact `5/19` ratio, 5-turn spiral) and Saros (223-month eclipse, 4-turn spiral, `0.055%` accurate) dials, bronze side hand crank, 3D Exploded Blueprint Cutaway (`X`), 3 material/patina modes (`P`), Jump-to-Next-Eclipse (`E`), Flip-to-Rear (`V`), WebAudio horology, and crisp post-bloom in-canvas HUD.
  - `x/antikythera-orrery/NOTES.md` — design notes, technical discoveries, review/polish log, and verified metrics.
- **Preserve**:
  - Strict isolation maintained: zero edits to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any other `x/*` folder; no `git commit`/`git push`; throwaway playtest script kept outside the repo in scratch.
  - Full experience contract compliance: pinned `three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `?seed=`, `window.__ready = true`, `window.__metrics()`, `THREE.PCFShadowMap`, `<= 28 KB` gzip, `< 25 MB` JS heap, `>= 55 fps`, `0` errors, `0` warnings, mouse + keyboard + touch + pinch-zoom + responsive `390×844` mobile layout.
- **Proof**:
  - `node tools/capture.mjs antikythera-orrery --seconds 14` exited `0` (`errors: []`, `warnings: []`, `fps: 58.3`, `htmlGzip: 24180`).
  - Visually inspected `media/antikythera-orrery.jpg` and all 4 `tmp/review/antikythera-orrery_*.jpg` frames across v1, Polish Pass 1, and Polish Pass 2.
  - Live interactive Playwright playtest (without `?demo`) exercised `X`, `E`, `V`, `P` (all 3 modes), `R`, orbit drag, and viewport resize `1280×720 ↔ 390×844`, verified via screenshots and `window.__metrics()`.

## Inspiration & Historical Reference
- National Archaeological Museum of Athens Fragments A–G and Freeth et al. (*Nature* 2006 / *Scientific Reports* 2021) X-ray CT reconstructions of the Hellenistic astronomical calculator (c. 124 BCE).
- Museum vitrine lighting: warm tungsten key softbox + dedicated warm rear gallery key + cool skylight rim + brushed Corinthian bronze vs. Aegean shipwreck verdigris patina vs. CT-tomography holographic blueprint X-ray.

## Interesting Techniques Discovered & Created
1. **Guaranteed Tooth-Locked Procedural Involute Gear Tree (`addMeshedGear` / `addBridgeMeshedGear`)**:
   - Every procedural gear (`makeGearGeo`) places tooth #0 centered at angle `0` (`+X`) with crisp 6-point triangular-involute flank geometry (`addendum = 0.84m`, `dedendum = 1.08m`), beveled edges (`ExtrudeGeometry` bevel catching specular highlights), and hollowed arched clockwork spokes.
   - Adjacent meshing gears satisfy `d = m * (Z1 + Z2) / 2`, `ratio2 = -ratio1 * (Z1 / Z2)`, and the exact phase invariant `phase0_2 = α + π + (Z1/Z2)*(α - phase0_1) - π/Z2`, guaranteeing `u1(θ) + u2(θ) ≡ 0.5 (mod 1)` for all angles `θ` and all center angles `α` — zero clipping across all 29 gears.
   - Compound bridge shafts compute `m = 2 * dist / (Z1 + Z2)` to connect the central main arbor cleanly to the Rear Upper Metonic dial (`(0, +0.95)`) at the **exact historical Metonic ratio `20/38 × 24/48 = 5/19`** (5 spiral turns per 19 solar years) and to the Rear Lower Saros dial (`(0, -0.95)`) at **`20/34 × 20/53 = 0.22198`** vs. true astronomical `4/18.0299 = 0.22185` (`0.055%` error).
2. **Physical Hipparchus Pin-and-Slot Epicyclic Lunar Anomaly**:
   - Mounted directly on the front face of rotating Apogee Precession Carrier Wheel `e3` (`Z=52`), planetary gears `k1` (`Z=20`) and `k3` (`Z=20`) stay tooth-locked with central sidereal gear `k0` (`Z=15`) at exact distance `0.024*(15+20)/2 = 0.420`.
   - A silver drive pin on `k1` (`r = 0.145`) visibly rides inside a machined radial slot cut through eccentric wheel `k2` (`offset = +0.045`), driving `φ_k2 = atan2(r·sin φ_k1 - ecc, r·cos φ_k1)` so viewers literally watch the pin slide back and forth as lunar angular velocity accelerates at perigee and slows at apogee (`±5.1°` anomaly driving the front Moon pointer and live HUD `Δv` telemetry).
3. **Ultra-Low-Memory Draw-Call & Texture Hygiene**:
   - All 29 contrasting raised brass gear collars and 29 steel arbor pins are rendered via just **2 `InstancedMesh` objects** synced from gear world matrices each frame (zero per-frame heap allocations), slashing `sceneCalls` from `239` → **`135`**.
   - Engraved dial & plate textures (`512²` Zodiac, `512²` Metonic, `512²` Saros, `256²` bronze plate) redraw in-place on Patina changes while binding a tiny `4×4` neutral white texture (`whiteTex`) in non-patina states + boot-time `renderer.compile()` pre-warm of Blueprint X-Ray shaders — eliminating runtime shader-compile hitches and keeping JS heap at **`18.1–23.2 MB`** (`< 25 MB`).
   - Proper `hudTex` disposal & reallocation inside `resizeAll()` eliminates `glCopySubTextureCHROMIUM` WebGL resize warnings across `1280×720 ↔ 390×844` transitions.

## Review & Polish Log

### v1 Critique (Rubric avg: 3.78/5)
- **Captured**: `htmlGzip: 27014`, `fps: 58.6`, `0` capture errors, **16 WebGL warnings** on live resize (`glCopySubTextureCHROMIUM`), `sceneCalls: 239`, `jsHeapMB: 20.2–27.6 MB`.
- **Issues identified**:
  1. Mobile `390×844` HUD was stretched & emitted 16 WebGL warnings because `hudTex` was not recreated after `hudCanvas` resize.
  2. 2D HUD Moon Phase disc inverted New Moon to solid white.
  3. Rear Aegean Patina view was too dark to read the Metonic & Saros spirals clearly.
  4. OS rendered Unicode zodiac glyphs as purple emoji squares.
  5. Specular fill + bloom slightly blew out white glare during Eclipse alignment.
  6. Flat dark bronze plates lacked ancient Greek inscription craft; desktop framing slightly hid the museum nameplate behind the bottom dock.
  7. Draw calls (`239`) and Blueprint JS heap (`27.6 MB`) exceeded our lean target.

### Polish Pass 1
- Disposed & reallocated `hudTex` on canvas dimension change (**0 warnings** on resize; crisp native `390×844` 2×4 mobile dock!).
- Replaced 2D Moon phase renderer with an exact waxing/waning semicircle + crescent/gibbous terminator painter.
- Eliminated all emoji-prone glyphs in favor of classical Roman/Greek inscriptions and vector-drawn Sun/Crescent HUD icons.
- Added engraved Greek parapet bronze plate texture (`ΠΑΡΑΠΗΓΜΑ · ΚΥΚΛΟΣ ΜΕΤΩΝΟΣ · ΚΥΚΛΟΣ ΣΑΡΟΥ`), dedicated warm rear museum showcase key light (`rearKeyLight`), and refined selective bloom (`threshold: 1.26, strength: 0.18`).
- Collapsed 58 gear hubs/pins into 2 `InstancedMesh` calls (`sceneCalls: 239 → 133`) and switched dial textures to single in-place redrawn canvases (`jsHeapMB: 17.9–20.6 MB`, `htmlGzip: 23.8 KB`).

### Polish Pass 2 (Final)
- Fixed mobile `390×844` top-left title overlap (`ANTIKYTHERA ORRERY` cleanly clears `ASTRO` card) and widened mobile exploded `aspectPad` so the entire exploded cutaway fits inside `390×844` with zero clipping.
- Fixed mirrored rear bronze plate UVs (`rearPlateMesh.rotation.y = Math.PI`) and switched rear spiral dial faces to upright `CircleGeometry` so `ΜΕΤΩΝ` & `ΣΑΡΟΣ` read horizontally upright.
- Upgraded `AEGEAN PATINA` with mottled Mediterranean oxidized verdigris crusts over exposed warm antique bronze.
- Bound neutral `whiteTex` + boot-time `renderer.compile()` pre-warm of X-Ray shaders, slashing `worstFrameMs` from `408.8 ms` → **`199 ms`** and raising demo fps to **`58.3 fps`**.

## Final Verified Metrics
- **Size**: `24,180` bytes gzip (`23.6 KB`, well under `28 KB`)
- **Capture (`?demo`, 14s, 1280×720)**: `58.3 fps`, `worstFrameMs: 199`, `0` errors, `0` warnings
- **Live Playtest (`1280×720` & `390×844`)**: `60.0 fps` steady, `29` meshed gears, `sceneCalls: 133–142` (175 in X-Ray), `sceneTriangles: ~103k`, `jsHeapMB: 18.1–23.2 MB` (`< 25 MB`), `0` errors, `0` warnings

## Final Rubric Scores
1. **Hook in 5s**: **5 / 5** — Museum-lit gleaming brass dial, side hand crank, and jaw-dropping 3D Exploded Cutaway with glowing coaxial blueprint axes immediately grab attention.
2. **Feel/juice**: **4.8 / 5** — Damped spring 3D explode, tactile crank & keyboard scrub, automatic Eclipse syzygy seek + corona pulse, 3 dramatic patina/CT modes, procedural WebAudio brass ticks & temple bell.
3. **Clarity**: **4.8 / 5** — Zero-emoji classical typography, accurate live 2D+3D Moon phases, clear astronomical telemetry card, clean desktop dock & non-overlapping `390×844` mobile layout.
4. **Performance/robustness**: **4.9 / 5** — `58.3–60 fps`, `23.6 KB` gzip, `18.1–23.2 MB` JS heap, `135` draw calls, `0` errors, `0` warnings across resize & all interactive modes.
5. **Craft**: **4.9 / 5** — Authentic 29-gear involute meshing, real working Hipparchus pin-and-slot anomaly, upright Metonic/Saros Archimedean spirals, mottled Aegean patina, and holographic CT-scan Blueprint mode.
- **Final Average**: **4.88 / 5.0** — **Verdict: SHIPPED (Flagship Grade)**

## What to Try Next
- Optional interactive planetary epicycles (Venus/Mercury/Mars pointers from Freeth 2021 front cosmos reconstruction) on an additional front sub-layer.
- Interactive hover/click gear inspector tooltip naming each ancient Greek gear (`b1`, `e3`, `k1/k2`, `m1`, `f1`) and its exact tooth count & ratio.
