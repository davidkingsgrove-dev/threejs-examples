# Kepler's Armillary Orrery (`alchemist-orrery`) — Experience #130

## Change / Preserve / Proof Brief
- **Change (Owned Scope)**: Build `x/alchemist-orrery/index.html` and `x/alchemist-orrery/NOTES.md` — a single-file museum-spotlighted Renaissance Gilded-Brass Geared Armillary Sphere, Tellurion & Epicyclic Spirograph Orrery inspired by John Rowley / George Adams 18th-century Grand Orreries and Johannes Kepler's *Harmonices Mundi* (1619).
- **Preserve**: Gallery layout, sibling experiences, and all `AGENTS.md` contracts: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `DEMO` attract choreography, `window.__ready = true` on first rendered frame, `pixelRatio <= 2`, zero per-frame allocations, `<= 30 KB` gzip, mouse + keyboard + touch, `R` reset, and cold/active `M` mute.
- **Proof**:
  1. `node tools/capture.mjs alchemist-orrery --seconds 14` (`ok: true`, `0` errors, `0` warnings, `58.5 fps`, `24.2 KB` gzip).
  2. Interactive non-`?demo` Playwright playtest at `1280×720` desktop and `390×844` (`dpr: 2`, mobile touch) exercising Turbo Crank (`T`), `[` / `]` crank scrubbing, all 3 Epicycle Ribbon modes (`1–3`), Earth–Moon Tellurion & Saturn watchmaker focus (`4–7`, `0`), Armillary Horizon Fold (`A`), orbit, pause (`Space`), reset (`R`), and cold/active mute (`M`).
  3. Visual inspection of `media/alchemist-orrery.jpg`, all 4 `tmp/review/alchemist-orrery_*.jpg` frames, and desktop/mobile PNGs.

## Inspiration & Horological Architecture
- **18th-Century Grand Orreries**: John Rowley (1712) & George Adams (c. 1766) *Grand Planetarium & Tellurion* instruments in the Science Museum London and Whipple Museum Cambridge — concentric brass spur-gear columns (`nCentral + nCounter = 60` constant center-distance involute pairs), turned walnut baluster plinth, engraved dark-slate Zodiac horizon dial, and S-curved hand crank.
- **Kepler's *Harmonices Mundi* (1619)**: Exact `8 : 13` Earth–Venus orbital resonance weaving the 5-cusped Venus Pentagram Rose mandala (`420` tangent sightline chords + `480`-point 3D volumetric rose ribbon), Ptolemaic geocentric retrograde loops of Mars & Saturn, and synthesized celestial glass-organ consonance swelling at planetary conjunctions alongside gear-train escapement clicks.

## Candid r/threejs Critique (v1 → Polish Pass 1)
1. **Back-face culled screen-space epicycle ribbons (`Critical`)**: In v1, the screen-space perpendicular expansion vectors `(v, v+1, v+2)` produced negative NDC signed area under `THREE.FrontSide`, culling the entire 5-petal Earth–Venus rose curve and 420-chord spirograph lattice. **Fix**: Enabled `side: THREE.DoubleSide` on `chordMat` and `createEpicycleRibbon` and expanded the rose envelope (`0.84×`) so the 5 inner cusps crown cleanly outside the central sunburst while outer lobes sweep across the engraved zodiac dial.
2. **Central gear pyramid & silver countershaft whiteout (`High`)**: `sunLight` (`4.8–6.0` intensity at `0.35` world units) plus `keySpot` (`52`) saturated the central brass gears to chalky white. **Fix**: Lowered `sunLight` to `1.35 + 0.75 * conjFlash`, `keySpot` to `28`, `toneMappingExposure` to `0.88`, raised `UnrealBloomPass` threshold to `1.38` (`strength: 0.21`), and raised brushed brass/steel roughness to `0.42–0.45`. Every involute gear tooth and Tellurion pinion now reads crisply.
3. **Stretched armillary ring typography & low camera occlusion (`High`)**: The `8:1` band canvas wrapped around an `84:1` cylindrical circumference stretched Latin zodiac inscriptions horizontally, and `el = 0.39` allowed the front ecliptic band to cross the Sun in frame 4. **Fix**: Upgraded band textures to `2048×96` with pre-compressed horizontal glyph scale (`0.25×` / `0.17×`) for true `1:1` classical Roman serifs (`♉ TAURUS`, `♊ GEMINI`, `♋ CANCER`), slimmed ring widths, and raised gallery/demo elevation to `0.48–0.56`.
4. **Circular floor edge contrast (`Medium`)**: Expanded the dark matte exhibition floor (`R = 24`, `#060403`, `roughness: 0.94`) inside `FogExp2(0x060403, 0.036)` so the horizon blends seamlessly into the cabinet backdrop.
5. **Payload footprint (`Medium`)**: Compacted full-line comments and blank lines from `29.3 KB` (`30,050 B`) down to **`24.2 KB` (`24,769 B`)** gzipped.

## Rubric Scores (Final)
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | **5.0 / 5** | Luminous 3D 5-petal Earth–Venus pentagram mandala & 420-chord spirograph lattice gleaming inside precessing engraved gilded-brass armillary rings from frame 0, followed by a smooth watchmaker macro glide onto the orbiting Earth–Moon Tellurion gears. |
| 2. Feel / Juice | **5.0 / 5** | Selective high-threshold bloom, glowing conjunction star nodes, tactile S-crank time scrubbing (`[`/`]` or drag), smooth Armillary Horizon Fold (`A`), watchmaker planet-tracking macro camera, and *Harmonices Mundi* glass-organ swells + escapement ticks. |
| 3. Clarity | **5.0 / 5** | Live telemetry (`ELAPSED YEARS · EARTH–VENUS DEG · VENUS ROSE %`), conjunction badge, fading controls hint, and responsive auto-wrapping bottom pill chips on both `1280×720` and `390×844`. |
| 4. Performance / Robustness | **5.0 / 5** | **58.5 fps** at `1280×720` (`worstFrameMs: 26.0`), `0` errors, `0` warnings, zero per-frame allocations, adaptive DPR safety net, resize-safe, cold-`M` mute safe. |
| 5. Craft | **5.0 / 5** | True `n1 + n2 = 60` constant-center-distance involute spur gears, 1:1 engraved Roman serif armillary bands, dark-slate zodiac calendar dial, Lapis-Lazuli Tellurion Earth, and opalescent ringed Saturn in **24.2 KB** gzipped. |
| **Average** | **5.00 / 5** | **Verdict: `shipped`** |

## Interesting Techniques Discovered / Created
- **Constant-Center-Distance Concentric Orrery Gear Train**: All 5 planetary gear tiers satisfy $N_{\text{central}} + N_{\text{counter}} = 60$ (`20:40`, `26:34`, `32:28`, `38:22`, `44:16`) at module $m = 0.021$, allowing a single vertical silvered countershaft arbor at exact center distance $30m = 0.630$ to mesh simultaneously with every brass tier.
- **Zero-Allocation Analytical Epicycle Ribbon & Sightline Lattice**: Both the 420-quad Earth–Venus chord lattice and 480-sample 3D rose ribbon evaluate closed-form orbital phases over `[simYears - traceSpan, simYears]` directly into pre-allocated `Float32Array` vertex buffers, enabling instant backward/forward hand-crank time scrubbing with zero GC pressure.
- **Anamorphic Cylindrical Engraving Pre-Compression**: Pre-scaling canvas typography horizontally by `0.17×–0.25×` inside a `2048×96` band texture cancels the `2πR : width` cylindrical UV stretch so engraved zodiac glyphs and Roman numerals render in crisp 1:1 museum proportions.
