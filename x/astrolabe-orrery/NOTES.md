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
- Add a toggleable Ptolemaic geocentric epicycle view to compare Copernicus/Kepler vs Ptolemy live on the same brass deck.
