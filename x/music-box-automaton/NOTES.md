# Automaton Polyphon (`x/music-box-automaton`)

#123 in the *Cabinet of Horology & Lost Inventions* series.

## Change / Preserve / Proof

### Change
- **Goal**: Build a tactile, heirloom-grade Victorian inlaid burled-walnut & beveled-glass brass-cylinder music box with an 18-tooth graduated steel comb, live clickable 32×18 pinned cylinder composition, exposed clockwork fly-fan governor & wind-up butterfly key, hinged beveled-glass lid with acoustic low-pass muffling, and a pirouetting porcelain-and-brass songbird automaton.
- **Owned Paths**:
  - `x/music-box-automaton/index.html`
  - `x/music-box-automaton/NOTES.md`
  - `media/music-box-automaton.mp4`, `media/music-box-automaton.jpg`, `media/music-box-automaton.gif` (generated via `tools/capture.mjs`)

### Preserve
- Strict isolation respected: did not modify `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or other `x/*` directories, and ran no `git` commands.
- Verified every `AGENTS.md` Experience Contract must-have:
  - Single-file `index.html`, import map pinned to `three@0.188.0`, `<link rel="icon" href="data:,">`.
  - `DEMO` attract mode (`?demo`, 14s choreographed showcase), `window.__ready = true` on first frame.
  - Post-bloom aspect-matched `CanvasTexture` HUD (cleanly disposing & recreating `hudTex` on resize, `>= 42px` mobile touch pills, `>= 10.2 CSS px` mobile typography).
  - Mouse + keyboard + touch (`touch-action: none`), `dt <= 0.05`, cold-`M` safe WebAudio, selective `UnrealBloomPass` (`threshold = 1.28 >= 1.08`), `23.9 KB` gzipped (`<= 28 KB`), `59.1 fps` at `1280×720` (`>= 58 fps`), `0` console errors/warnings.

### Proof
- **Capture (`node tools/capture.mjs music-box-automaton --seconds 14`)**:
  - `ok: true`, `errors: []`, `warnings: []`
  - `htmlGzip`: `24,465` bytes (`23.9 KB`)
  - `fps`: `59.1`, `worstFrameMs`: `29.6` at `1280×720` on RTX 5080 D3D11
  - Inspected `media/music-box-automaton.jpg` and all 4 `tmp/review/music-box-automaton_*.jpg` frames.
- **Live Playwright Playtest (`mbox_playtest.mjs`, without `?demo`)** at `1280×720` and `390×844`:
  - `errors: []`, `warnings: []`
  - Verified all 8 live interactive checks (`coldMSafe`, `melodies14`, `clearAndClickDrum`, `windSpring`, `lidToggle`, `orbitZoom`, `reset`, `mobileTapHUD`) and inspected all desktop & mobile screenshots.

## Inspiration
- 19th-century Geneva cylinder music boxes (*Nicole Frères*, *Paillard*, *Polyphon*) combined with French singing-bird automata (*Blaise Bontems* / *Reuge*), rendered under warm heirloom candlelight and horological PBR craft.

## Interesting Techniques Discovered & Created
1. **Exact Spinning-Cylinder Raycast-to-Musical-Grid Mapping**: Clicking or hovering directly on the rotating `drumMesh` transforms `hit.point` via `drumGroup.worldToLocal()` and solves `step = round(((PLUCK_ANGLE - atan2(z, y)) / TAU) * 32) mod 32` and `note = clamp(round((x - NOTE_X0) / NOTE_SPACING), 0, 17)`. This keeps live pin composing, rotating ghost-pin preview, `InstancedMesh` brass pins, and physical steel-comb pre-bend/pluck triggers 100% locked 1:1 with zero UV seam drift even while spinning continuously.
2. **Two-Phase Cantilever Steel-Comb Physics**: Every approaching brass pin smoothly pre-bends its exact chrome-steel tooth downward (`-0.082 rad`) while inside the engagement window `[-0.15, 0]` before `PLUCK_ANGLE`, then releases into a pitch-graduated damped harmonic oscillation (`42 -> 108 rad/s`), paired with WebAudio cantilever-bar 2nd/3rd inharmonic partials (`2.756×` and `5.404×` fundamental) and a metallic pin-attack transient.
3. **Acoustic Parlor Lid-Muffle & 2-Bar Folding Stay Kinematics**: Toggling the hinged beveled-glass mahogany lid smoothly drives both an analytical 2-bar folding brass lid-stay linkage and a real-time WebAudio low-pass filter sweep (`9200 Hz` crystal open air <-> `1120 Hz` warm muffled mahogany resonance).
4. **Procedural Horological PBR Textures**: Pure-code `CanvasTexture` generators for swirled burled walnut + roughness maps, aspect-aware golden boxwood/brass marquetry scrollwork, watchmaker circular *perlage* engine-turning on the brass bedplate, crimson velvet pile sheen, lathe-turned cylinder note-track rings, and an engraved `"POLYPHON · GENÈVE · 1889"` brass maker's plaque.

## Review Log & Polish Passes

### v1 Critique (29.3 KB gzipped, 59.1 fps)
1. **Tabletop Horizon Edge**: `32×32` square plane exposed a sharp edge and cold slate-blue reflection at grazing angles.
2. **Specular/Bloom Blowout**: Threshold `1.10` + high PMREM strip multipliers caused white flare on the lower-left plinth corner, right gear cluster, and flat-white glare across the 18 steel comb teeth on mobile.
3. **Closed Glass Lid Haze**: `opacity: 0.22` + `envMapIntensity: 2.3` frosted over the brass interior when closed.
4. **Framing & Size Budget**: Right butterfly wind-up key clipped at viewport edge on desktop/mobile; `POLYPHON · GENÈVE · 1889` plaque was hidden above frame; `htmlGzip` was `30,050 B` (slightly over `28 KB`).
5. **Spark & Songbird Craft**: Pluck sparks read slightly milky/snowy; ruby eyes on the porcelain songbird looked intense close-up; front oval inlay clashed with the keyhole escutcheon.

### Polish Pass 1 (23.9 KB gzipped, 59.1 fps)
- Replaced tabletop with seamless `CircleGeometry(42)` + warm `FogExp2(0x0d0806, 0.044)` + candlelit parlor bokeh dome.
- Raised bloom threshold to `1.28` (`strength 0.19`, `radius 0.16`), toned down PMREM/key intensities, darkened steel comb teeth to brushed machined chrome (`0xb8c4d4`) and raised the movement bay `+0.06` to showcase the swept blued-steel comb spine & brass screws.
- Tuned museum glass lid to crystal clarity (`opacity: 0.11`, crisp faceted bevel strips), mounted the engraved brass maker's plaque on the rear crimson velvet wall, swapped songbird eyes to glossy jet-black enamel, refined warm amber-gold pinpoint sparks, replaced front oval inlay with aspect-aware marquetry scrollwork, and tightened mesh builders to drop size to **23.9 KB** gzipped.

### Polish Pass 2 (23.9 KB gzipped, 59.1 fps — Final)
- Adjusted engraved maker's plaque typography (`22px`, refined kerning & warm gold highlight) so margins around `POLYPHON · GENÈVE · 1889` stay crisp and unclipped.
- Softened aged-brass plinth roughness (`0.44`) & cool rim intensity (`0.76`) to tame lower-left plinth sheen.
- Widened mobile portrait camera framing (`dist 15.4–18.0`, `lookX 0.38`) so the butterfly key stays readable on `390×844` screens.
- Accelerated `?demo` beat 3 right-orbit sweep so Frame 3 frames the meshing brass gears, spinning fly-fan governor, ruby cap jewel, and cranking butterfly wind-up key dead-center.

## Final Rubric Scores (Good Enough Verdict: **SHIPPED**)
1. **Hook in 5 s**: **5 / 5** — Instant tactile magic: beveled glass lid sweeps open onto gleaming candlelight burled walnut, raised 3D brass pins physically plucking vibrating steel teeth with amber sparks, and a pirouetting porcelain songbird.
2. **Feel / Juice**: **5 / 5** — Two-phase tooth bend + damped ringing, selective bloom sparks & acoustic ripple rings, cranking wind-up key + ratchet clicks + subtle camera impulse, pirouetting/wing-fluttering singing bird, lid acoustic low-pass filter sweep, authentic steel-tine synthesis.
3. **Clarity**: **5 / 5** — Immediate visual affordances (hover ghost pin + note ring + pitch tooltip on cylinder, clickable wind key, bird, comb tines, clean horological pill dock, crisp telemetry plaque).
4. **Performance / Robustness**: **5 / 5** — `59.1 fps` (`worstFrameMs 29.6`), `23.9 KB` gzipped, `0` console errors/warnings, cold-`M` audio safe, clean `hudTex` resize disposal, full desktop + `390×844` mobile touch support (`>= 42px` pills).
5. **Craft**: **5 / 5** — Museum-grade burled walnut marquetry, guilloché bedplate, weighted bass comb slugs, ruby-jeweled fly-fan governor, Sevres porcelain songbird, crystal-clear faceted glass bevels.
- **Average**: **5.0 / 5.0** — Passes every contract must-have and quality gate cleanly.

## What to Try Next
- Optional shareable `?pins=` URL encoding for user-composed 32×18 melodies.
- Optional interchangeable brass cylinder rack swap animation on melody changes.
