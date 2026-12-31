# Grand Brass Orrery (`brass-orrery`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/brass-orrery/index.html` and `x/brass-orrery/NOTES.md` — a museum-grade 18th-century horological brass & burled-walnut mechanical planetarium. Features real extruded toothed involute brass, copper, and steel spur gears turning coaxially at Keplerian orbital ratios, a 1024px procedurally engraved brass ecliptic zodiac & Roman numeral ring, a glowing molten sun globe framed by dual armillary rings, 6 mineral-stone planets (Mercury, Venus, lapis Earth with its own geared silver Moon arm, jasper Mars, banded agate Jupiter with 3 Galilean moons, and Saturn with concentric Cassini rings), an animated brass side hand-crank, clickable planet macro-focus, Grand Syzygy conjunction mode (`S`), and escapement tick-tock + chime WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs brass-orrery --seconds 14` exits 0 (`ok: true`, `58.8 fps` @ `1280×720`, `12779 B` = `12.5 KB` gzip, `0` errors/warnings); live non-`?demo` Playwright playtest at `1280×720` and `390×844` (`15.2 MB` desktop / `16.1 MB` mobile JS heap, `0` errors/warnings); visual inspection of all renders.

## Inspiration
- 18th-century George Graham & Benjamin Martin grand brass orreries, reimagined as an interactive, ultra-low-memory (`12.5 KB` gzip) real-time horological WebGL sculpture.

## Interesting Techniques Discovered / Created
1. **Procedural Toothed Involute Spur Gear Extruder (`buildGearGeo`)**: Constructs authentic toothed brass/copper/steel gears with bored axles, cut-out radial spokes, and chamfered bevels purely via `THREE.Shape` + `ExtrudeGeometry` — zero external models.
2. **1024px Procedural Engraved Ecliptic Ring + Studio Softbox PMREM**: Combines radial brushed-brass patina, 360 degree divisions, Roman numerals I–XII, and zodiac inscriptions with a 4-panel museum studio `PMREMGenerator` environment so brass teeth gleam realistically.
3. **Grand Syzygy Conjunction Mode**: Smoothly winds all six independently geared planetary armatures into a straight-line alignment while igniting an additive golden conjunction beam and brass chime chord.

## Review Log & Polish Passes
- **v1 (`59.3 fps`, `12.3 KB` gz, 0 errors)**: Meshing gears, engraved zodiac ring, and Syzygy alignment looked immediately museum-grade, but the dark workbench cylinder showed a sharp circular horizon edge, the solar point light blew out specular glare on the bedplate, Saturn's ring was flat, and the walnut plinth sat slightly low behind the bottom dock.
- **Pass 1 (`58.8 fps`, `worstFrameMs: 26.1`, `12779 B` = `12.5 KB` gz, `15.2 MB` desk / `16.1 MB` mob heap, 0 errors/warnings)**: Extended the workbench floor smoothly into fog (`r = 48`), softened sun core & point-light intensity (`18 → 12`), added a procedural banded Cassini-division ring texture to Saturn, and pulled framing back (`13.8 → 15.2` desktop, `19.6 → 20.8` mobile) so the full walnut plinth and brass crank frame cleanly.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Gleaming coaxial involute brass spur gears, zodiac ring, glowing sun lamp, and Grand Syzygy alignment. |
| 2. Feel / juice | 4.9 | Animated hand-crank, click-to-focus planet camera glide, bloom, golden dust motes, escapement ticks & chimes. |
| 3. Clarity | 5.0 | Crisp serif horological HUD, live Ephemeris Year/Day plate, obvious `1× / 10× / 50× / REV / SYZYGY` pills. |
| 4. Performance / robustness | 5.0 | `58.8 fps` @ `1280×720`, `12.5 KB` gzip, `15.2–16.1 MB` heap, 0 errors/warnings, touch & resize verified. |
| 5. Craft | 5.0 | Genuine museum-artifact finish across brass, copper, walnut, and mineral planets. |
| **Average** | **4.98** | **Good enough — SHIPPED** |
