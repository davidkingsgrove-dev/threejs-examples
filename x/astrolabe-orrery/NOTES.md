# Celestial Orrery (`astrolabe-orrery`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Build v1 of **Celestial Orrery** (`x/astrolabe-orrery/index.html` and `x/astrolabe-orrery/NOTES.md`) — Part 6 of *The Atelier of Wonders* collection: a candlelit Renaissance Florentine Observatory housing a monumental geared gilded-brass & cobalt-enamel Astronomical Orrery + articulated Meridian Armillary Sphere with 6 sculpted clockwork planets, Earth-Moon sub-geared epicycle, Jupiter's Galilean moons, tilted gold-enamel Cassini-ringed Saturn, luminous 3D **Venus-Earth 5-Petal Pentagram Spirograph Rose**, interactive brass **Zodiac Time-Crank**, and dramatic **Grand Syzygy / Total Solar Eclipse** alignment.
- **Owned paths**: `x/astrolabe-orrery/index.html`, `x/astrolabe-orrery/NOTES.md`.
- **Preserve**: Leave `experiences.json`, root `index.html`, `docs/*`, `tools/*`, and all sibling experiences (`x/brass-orrery`, `x/antikythera-orrery`, etc.) completely untouched. Satisfy every requirement of the `AGENTS.md` Experience Contract (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` 12-second attract choreography, `window.__ready = true` after first frame, post-bloom `CanvasTexture` HUD rendered with `toneMapped: false`, mouse + keyboard + touch + pinch, resize-safe `fitDist()` for `1280×720` and `390×844`, `M` mute post-gesture audio silent in `?demo`, `R` reset, adaptive DPR `<= 2`, zero per-frame allocations, strictly `<= 22 KB` gzip).
- **Proof**:
  - `node --input-type=module --check` syntax verification on extracted `<script type="module">`.
  - Automated static GLSL audit across all 8 custom shaders (`GradeShader`, `domeMat`, `starMat`, `sunMat`, `sunHaloMat`, `roseMat`, `beamMat`, `umbraMat`): exact VS↔FS varying parity, exact JS↔GLSL uniform parity, zero `.z`/`.w` on `vec2`, zero `texture2D` in loops or after `discard`/`return`, safe non-negative `pow(...)` bases, single-return helpers, and balanced braces/parens.
  - Exact level-9 gzip measurement confirming `<= 22 KB`.
  - Ready for parent agent's live capture (`tools/capture.mjs`) and visual/Playwright playtest at `1280×720` and `390×844`.

## Inspiration
- 17th-century Florentine & English Grand Orreries (Galileo's Medici court instruments at Museo Galileo, Thomas Tompion & George Graham's brass planetaria, and Eise Eisinga's planetarium), paired with Johannes Kepler's *Harmonices Mundi* (`8:13` Venus-Earth 5-petal pentagram synodic resonance) and museum-lit horological brass photography.

## Key Techniques (v1)
1. **360° Renaissance Observatory Alcove & Negative-Fill Museum PMREM**:
   - Seamless indigo-obsidian domed observatory (`#05070e`) shader with architectural dome ribs, warm candlelit horizon glow, twinkling upper starfield, and 280 parallax 3D starlight & warm candlelit dust motes.
   - Circular inlaid burl-walnut & veined dark marble pedestal table (`r = 12`) with a 1024² procedural engraved satin-brass 16-point mariner's compass rose & radial parquet seams so orbiting from any azimuth shows zero abrupt wall cutoffs.
   - Bespoke `PMREMGenerator` environment combining narrow warm candlelight & cool moonlight grazing highlight strips with large overhead/front matte-obsidian negative-fill flags so gilded brass, copper, blued steel, and cobalt lapis enamel gleam with deep museum contrast (zero flat white glare).
2. **Mathematically Meshed 6-Tier Planetary Clockwork & Zodiac Horizon Ring**:
   - Extruded bevelled involute spur gears (`makeGearGeo`) with curved spoked cutouts across 6 staggered tiers (`18T–44T` central wheels paired with `12T–18T` radial idlers via exact pitch-circle `meshAngle`), with non-intersecting cantilevered brass bridge cocks & crimson ruby bearing caps on the upper tiers so no vertical shaft ever intersects lower gears.
   - 1024² procedural brass & lapis-lazuli enamel Zodiac Horizon Ring featuring 360 degree ticks, 12 custom vector `Path2D` Renaissance Zodiac glyphs (zero OS emoji fallback), sign inscriptions, Latin month bands, 4 scrolled cabriole legs, and 4 cardinal brass outrigger hinge consoles (`alphaTest: 0.5` for clean depth sorting).
   - Interactive brass & ebony **Zodiac Time-Crank** mounted on the mahogany drum flank: drag/tap the crank or hold `←`/`→` to scrub centuries smoothly forward/backward through AD/BC epochs with tactile escapement ticks.
3. **Sculpted Solar Lantern, 6 Artisan-Mineral Planets & Articulated Armillary**:
   - Custom gyroid granulation photosphere & Fresnel corona shader (`sunMat`, HDR capped around `1.26` for tight `UnrealBloomPass(0.18, 0.18, 1.15)` glint without whiteout) inside a rotating pierced brass meridian cage.
   - Six bespoke procedural mineral planets: hammered copper Mercury, alabaster swirling Venus, royal lapis & 24K gold-leaf cartographic Earth with a miniature brass sub-geared silver Moon epicycle (`14T:10T`), carnelian agate Mars, tiger-eye agate Jupiter with Great Red Eye & 2 orbiting brass Galilean moons, and honeyed marble Saturn with tilted translucent concentric gold-enamel Cassini rings.
   - 4 exact circular meridian brass ribs (`R = 5.02`, anchored dead-on at the cardinal outrigger hinges and clearing Saturn's outer ring by `0.16` units) + tilted lapis-lined ecliptic band + rotating sighting alidade that smoothly unlatch and fold cleanly away (`A` / `ARMILLARY`).
4. **Venus-Earth 5-Petal Pentagram Rose (`V` / Mode 2) & Grand Syzygy Eclipse (`Space` / Mode 3)**:
   - Exact `8:13` synodic chord loom (`260` zero-allocation `LineSegments` chords in gold-to-cyan animated reveal shader + `320`-segment golden epitrochoid silk ribbon mesh for H.264 clarity) dynamically anchored to live Venus & Earth orbital phases.
   - Grand Syzygy smoothly drives all 6 planets & Earth's silver Moon into alignment along the golden meridian ray, igniting a dual-plane volumetric meridian light beam, projecting a dark copper-rimmed lunar eclipse umbra cone + eclipse spot onto Earth's sunward hemisphere with a glowing diamond-ring corona around the Moon, and swelling a resonant *Harmonices Mundi* WebAudio glass-bell chord.
5. **Post-Bloom Crisp `CanvasTexture` HUD & 12s `?demo` Choreography**:
   - `HalfFloatType` `EffectComposer` (`RenderPass → UnrealBloomPass(0.18, 0.18, 1.15) → GradeShader → OutputPass`) followed by `renderer.clearDepth(); renderer.render(hudScene, hudCam)` (`toneMapped: false`).
   - Dark obsidian glass title/epoch/planet telemetry card, top-right brass status pill (auto-docked below card on `390×844`), 1-row desktop / 2-row centered mobile pill bar (`SYZYGY`, `VENUS ROSE`, `SPEED`, `ARMILLARY`, `AUDIO`, `RESET`), and fading hint.
   - 12s `?demo` loop: `0–3s` 3/4 gleaming brass orrery & spinning gears → `3–7s` open armillary + radiant 5-petal Venus-Earth Rose (peaks right on the `4.8s` poster frame!) → `7–12s` rapid gear wind-up into Grand Syzygy & Total Solar Eclipse.

## Static Verification (Pre-Capture)
- **JS Syntax**: `node --input-type=module --check` → PASS (0 errors).
- **GLSL Static Audit**: 8/8 custom shaders (`GradeShader`, `domeMat`, `starMat`, `sunMat`, `sunHaloMat`, `roseMat`, `beamMat`, `umbraMat`) → PASS (0 varying/uniform/swizzle/pow/balance/texture errors).
- **Size**: `21.66 KB` gzip (`22,178 B`, level 9; `64,798 B` raw — strictly `<= 22 KB`).
- **Status**: v1 ready for parent capture (`tools/capture.mjs astrolabe-orrery`) and live visual inspection.

## Review Log & Final Verdict
- **v1 capture & playtest (final — approved without needing polish)**: `ok: true`, **59.1 fps** (`worstFrameMs: 40.6 ms`), **21.7 KB gzip** (`22,178 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.
- Visual inspection of `media/astrolabe-orrery.jpg`, all 4 review frames, and both live desktop/mobile screenshots confirmed museum-grade framing, crisp engraved brass & lapis Zodiac glyphs, visible interlocking clockwork gears, radiant 5-petal Venus-Earth spirograph rose, dramatic Grand Syzygy alignment, and spotless non-overlapping mobile HUD.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Gilded Renaissance armillary sphere, lapis-enamel Zodiac horizon ring, interlocking spur gears, 5-petal Venus-Earth spirograph rose, and Grand Syzygy alignment.
- **Feel / juice**: 5/5 — Interactive brass Zodiac Time-Crank, click-to-inspect planets, animated opening armillary cage, Grand Syzygy eclipse cone, and *Harmonices Mundi* glass-bell WebAudio.
- **Clarity**: 5/5 — Crisp obsidian title/telemetry capsules and responsive 1-row desktop / 2-row mobile dock (`390×844` zero overlap).
- **Performance / robustness**: 5/5 — 59.1 fps, zero-alloc orbital loops, 0 errors/warnings.
- **Craft**: 5/5 — Custom vector `Path2D` Zodiac glyphs, exact pitch-circle gear train, Cassini-ringed Saturn & Earth-Moon epicycle in 21.7 KB.

### What to Try Next
- Implemented in the AAA Upgrade below!

---

## AAA Upgrade — Florentine Museo Galileo Interactive Observatory (2027-01-01)

### Brief (Change / Preserve / Proof)
- **Change**: Elevate **Celestial Orrery** (`x/astrolabe-orrery/index.html` + `NOTES.md`) to the `docs/QUALITY_UPGRADE_GUIDE.md` & `docs/VERIFIED_TECH_PLAYBOOK.md` AAA standard: retire the bottom-pill 2D canvas HUD in favor of an Editorial Florentine Museum Placard + built-in `Cmd/Ctrl+K` Astronomical Command Palette + Collapsible Brass Ephemeris Drawer (`>= 94%` unobstructed viewport on load), add a live **Ptolemaic Geocentric Retrograde Epicycle** comparison mode (`G`), 5 real J2000-anchored historical/future astronomical epochs, 4 cinema camera presets, a live bottom-left Planet Dossier Card, local ephemeris bookmarks, 5 Royal Astronomer Trials (`zz_passport_v1`), Studio Photo Mode (`P`), PNG Snapshot, lazy `GLTFExporter` `.glb` 3D export, `#s=` shareable epoch URLs, and `THREE.AgXToneMapping` color science.
- **Preserve**: All v1 5.0/5.0 procedural geometry, 6-tier exact-meshing involute spur gear train, 1024² `Path2D` Zodiac Horizon Ring, interactive brass Time-Crank, 6 artisan-mineral planets + Earth-Moon `14T:10T` epicycle + Jupiter moons + Saturn Cassini rings, opening meridian Armillary cage, Venus-Earth 5-Petal Pentagram Rose, Grand Syzygy Total Solar Eclipse cone/beam, 12-second `?demo` choreography, zero external repo dependencies (100% self-contained single HTML), and all sibling experiences/gallery files completely untouched.
- **Proof**:
  - `node --input-type=module --check` syntax verification on `<script type="module">` → PASS (`0` errors).
  - Automated static GLSL audit across all **9** custom shaders (`GradeShader`, `domeMat`, `starMat`, `sunMat`, `sunHaloMat`, `roseMat`, `mkEpiLine`, `beamMat`, `umbraMat`) → PASS (`0` varying/uniform/swizzle/pow/balance/texture errors).
  - 14/14 AAA contract checks (`three@0.188.0`, `data:,` favicon, `DEMO`, `window.__ready`, `AgXToneMapping`, `HalfFloatType`, `UnrealBloomPass(0.18, 0.18, 1.15)`, `OutputPass`, `toneMapped: false`, `zz_passport_v1`, lazy `GLTFExporter`, `#s=` share, `Cmd+K` palette, `updateEpicycles`) → PASS.
  - Level-9 gzip size strictly `<= 29 KB` (exact verified measurement below).

### AAA Enhancements Implemented
1. **Editorial Florentine Museum UI & Clean `?demo` Canvas Placard**:
   - **In `?demo` mode**: All interactive HTML panels are completely omitted (`mountUI()` exits immediately); only a refined top-left **editorial Florentine title placard** (`C E L E S T I A L   O R R E R Y` + vertical gold bar + gradient hairline rule + live epoch & mode readout) is drawn into the post-bloom canvas (`toneMapped: false`) so the MP4 capture and poster frame have zero bottom button clutter.
   - **In live interactive mode (`!DEMO`)**: Top-left editorial HTML museum placard (`Museo Galileo · Florentine Observatory`), paired with just **2 sleek `44px` tap-safe top-right corner chips** (`⌘K Ephemeris` + brass Tools icon) keeping `>= 94%` of the viewport unobstructed on load. Mobile `390×844` layout uses `max-width: calc(100vw - 122px)` on the placard, auto-collapses the drawer when focusing a planet, and enables vertical touch scrolling (`touch-action: pan-y`) inside drawers/lists while locking canvas orbit/pinch gestures.
2. **Built-in `Cmd/Ctrl+K` Astronomical Command Palette & 5 Real Historical/Future Epochs**:
   - Instant searchable keyboard-navigable palette (`↑`/`↓`/`Enter`/`Esc`, input-safe shortcut guard) jumping to 5 J2000-anchored mean-longitude epochs:
     - *1610 Jan 07 — Galileo Discovers Jovian Moons* (auto-focuses Jupiter & opens its dossier)
     - *1687 Jul 05 — Newton's Principia Published*
     - *1982 Mar 10 — Grand Planetary Alignment* (real planetary clustering within ~46° sector)
     - *2027 Jan 01 — Today's Observatory Sky*
     - *2027 Aug 02 — Next Great Total Solar Eclipse* (ignites Grand Syzygy eclipse sightline)
   - Plus cosmology mode switches, 4 cinema cameras, armillary toggle, Studio Photo Mode, PNG, `.GLB`, `#s=` share, audio mute, and observatory reset.
3. **Ptolemaic Geocentric Retrograde Epicycle Mode (`G`) & Deep Interactive Discovery**:
   - **Live Cosmology Comparison (`G` / Mode 3)**: Draws real-time 3D **Mars (amber-vermilion)** and **Venus (cyan-ivory)** geocentric epicycle traces (`mkEpiLine`, Shader #7) right over the Zodiac horizon deck alongside a live **Earth→Mars sighting ray** projecting onto a glowing Zodiac-rim bead that visibly reverses during Mars opposition retrograde.
   - **Collapsible Brass Ephemeris Drawer**: Cosmology selector, interactive Century Scrubber (`1500–2150`), Speed Selector (`PAUSE` / `0.25×` / `1×` / `4×`), Armillary Open/Close (`A`), 4 Cinema Camera Bookmarks (*Florentine 3/4 Gallery*, *Overhead Zodiac Map*, *Macro Gear Train*, *Eclipse Sightline*), persistent **Ephemeris Bookmarks** (`localStorage['astrolabe_bookmarks_v1']`), and **Live Planet Dossier Card** sliding in on bottom-left whenever any planet is clicked (live Zodiac longitude, orbital period, AU distance, moons, mineral craft note, and *Release* button).
   - **5 Royal Astronomer Trials (`localStorage['zz_passport_v1']`)**: *Witness the 5-Petal Venus Rose*, *Align a Grand Syzygy Solar Eclipse*, *Inspect Galileo's Jupiter*, *Trace Mars Retrograde Epicycle*, and *Scrub Across a Century via Time-Crank* — with non-blocking toast notifications & harmonic bell chimes.
   - **Studio Photo Mode (`P`), PNG, `.GLB` & `#s=` Share**: `P` hides all HUD overlays (`#pbar` discreet exit/PNG control); PNG renders a clean buffer frame; `.GLB` lazily imports `three/addons/exporters/GLTFExporter.js` (temporarily swapping `sunOrb`'s shader material to an emissive PBR stand-in and hiding shader-only overlays, restoring cleanly in `finally`); `#s=` encodes `{y, m, a, c}` into the URL hash and restores it on load.
4. **Museum Color Science (`AgXToneMapping`) & Lapis Deck Refinement**:
   - Upgraded renderer to **`THREE.AgXToneMapping`** (`toneMappingExposure = 1.04`) with refined warm/shadow balance in `GradeShader`.
   - Split central gear-well deck enamel into dedicated `mats.deckLapis` (`roughness: 0.29`, `clearcoat: 0.48`, `clearcoatRoughness: 0.28`) to soften the specular sun reflection directly beneath the central Solar Lantern so the interlocking gears and royal lapis read even more crisply.

### Static Verification (AAA Upgrade — Pre-Capture)
- **JS Syntax**: `node --input-type=module --check` → **PASS** (`0` errors).
- **GLSL Static Audit**: **9/9** custom shaders (`GradeShader`, `domeMat`, `starMat`, `sunMat`, `sunHaloMat`, `roseMat`, `mkEpiLine`, `beamMat`, `umbraMat`) → **PASS** (`0` issues).
- **AAA Contract Checks**: **14/14** → **PASS**.
- **Size**: **`27.26 KB` gzip** (`27,912 B`, level 9; `74,835 B` raw — strictly `<= 29 KB`).
- **Status**: AAA Upgrade complete and statically verified; ready for parent capture (`tools/capture.mjs astrolabe-orrery`) and desktop/mobile playtest.
