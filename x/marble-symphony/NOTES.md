# Orpheus Contraption (`marble-symphony`) — Notes

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**:
  - `x/marble-symphony/index.html` — AAA Kinetic Polyrhythm Instrument & Sequencer Studio (`three@0.188.0`). Upgraded with `AgXToneMapping` + structured conservatory softbox/negative-fill PMREM IBL, chamfered `RoundedBoxGeometry` hand-lacquered Honduran rosewood & satin-silver resonator bars, graduated suspended triple-pipe brass acoustic resonator tubes with spinning vibraphone butterfly dampers, paired brass nodal-cord pins, radiant caustic floor glow rings, velvet-lined brass return catch-cups, playable 3D pointer/touch glissando sweeps + computer keyboard (`A–K` / `Q–I`), Multi-Bounce Harmonic Echo (`E`) fifth + octave ricochets, a Teenage Engineering / OP-1 matte graphite 16-step × 4-voice Euclidean polyrhythm corner deck (`!DEMO`, collapsible on mobile `390×844`) with 4 Named Compositions (*1. Kyoto Raindrop*, *2. Steve Reich Phase*, *3. Clockwork Waltz (3/4)*, *4. Celestial Cascade*), and shared platform ecosystem bridges (`recordVisit`, `connectAudioReact`, `mountLabMissions`, `mountStudioToolbar` `#s=` shareable compositions).
  - `x/marble-symphony/NOTES.md` — Change/Preserve/Proof brief, candid visual critique, polish log, rubric scores, and technical discoveries.
  - Capture outputs: `media/marble-symphony.mp4`, `media/marble-symphony.jpg`, `media/marble-symphony.gif` (local), `tmp/marble-symphony.capture.json`, `tmp/review/marble-symphony_*.jpg`.
- **Preserve**:
  - Strict owned scope: zero edits to `experiences.json`, `docs/*`, `shared/*`, root `index.html`, or other `x/*` experiences.
  - Full `AGENTS.md` contract: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` self-playing attract mode (`>= 93%` unobstructed viewport, zero bottom pill rows), `window.__ready = true` after first rendered frame, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `R` reset, cold & active `M` mute (WebAudio unlocked only after user gesture), 0 console errors/warnings, `>= 55 fps` at `1280×720`, `<= 25 KB` gzipped.
- **Proof**:
  - `node tools/capture.mjs marble-symphony --seconds 14` exits 0 (`ok: true`, 0 errors, 0 warnings, `>= 55 fps`).
  - Live non-`?demo` Playwright playtest at `1280×720` (`dpr: 2`) and `390×844` (`dpr: 2`, mobile touch) testing 3D bar glissando sweeps, keyboard glissando notes, OP-1 16×4 Sequencer step edits & Euclidean `E(k)` cyclers, Named Song presets, BPM slider (`80–168`), Multi-Bounce Echo (`E`), Scale switches (`1–4`), all 4 Acoustic Lab Missions (`4/4`), Reset (`R`), and cold/active Mute (`M`).
  - Visual inspection of `media/marble-symphony.jpg`, all 4 frames in `tmp/review/marble-symphony_*.jpg`, and desktop/mobile PNGs.

## Inspiration & Trend Synthesis
- *Wintergatan Marble Machine X*, *Adams Concert Marimba / Vibraphone Luthier Craft*, & *Teenage Engineering OP-1 Field*: Tactile anodized graphite hardware sequencing paired with physical rosewood, brushed brass, graduated organ-pipe resonators, and glowing Murano-glass marble trajectories.
- **Euclidean Polyrhythms + Minimalist Phasing**: Instant $E(k, 16)$ rhythm generation alongside structured compositions (*Kyoto Raindrop*, *Steve Reich Phase*, *Clockwork Waltz (3/4)*, *Celestial Cascade*) and 3-strike Multi-Bounce Harmonic Echo cascades (root → fifth → octave → velvet catch-cup).

## Review Log
- **v2 Initial Build** (`58.1 fps`, `19.3 KB` gzip, `0` errors, `0` warnings; playtested live at `1280×720` `92.6%` open & `390×844` `96.4%` open, `4/4` Lab Missions verified):
  - **Candid r/threejs critique (ranked by visible impact / effort)**:
    1. *(9.5/10)* **Linear-space conservatory sky dome lifted mid-purple under AgX**: Pre-`OutputPass` linear RGB values (`0.042`) rendered as mid-purple (`~24%` sRGB), softening contrast behind the HDR Murano-glass marble light-ribbons.
    2. *(9/10)* **Rosewood bar grain depth & struck vibraphone bar highlight clipping**: Inner marimba bars looked slightly light-tan without dark cathedral wood-grain albedo stripes, and struck outer satin-silver bars (`hitGlow * 1.65`) clipped to bright white rectangles.
    3. *(8.5/10)* **Outer catch-cup grounding & resonator silhouette**: Outer brass velvet catch-cups needed solid `DoubleSide` brass walls, turned floor flanges, and radial return pipes to close the mechanical loop visually, while flanking secondary harmonic brass resonator tubes amplify the concert marimba silhouette.
    4. *(8/10)* **Mobile toast & load-hint vertical spacing**: On `390×844`, `.zz-toast` overlapped the top placard/radar at `top: 18px`, and the load hint lingered beneath action toasts.
  - v2 pre-polish rubric: Hook 4.8 · Feel 4.9 · Clarity 4.8 · Perf 5.0 · Craft 4.5 → **avg 4.80**.
- **v2 Polish Pass 1** (re-captured & re-playtested at `1280×720` and `390×844`):
  - Recalibrated linear conservatory dome (`0.0012..0.011`) for deep velvet twilight contrast, added procedural `SRGBColorSpace` dark Honduran rosewood cathedral grain `woodColorTex` (`clearcoat: 0.52`), balanced bar strike emissive (`0.52`) while boosting floor caustic ripple rings (`0.95`), added twin flanking harmonic overtone brass resonator pipes + grounded catch-cup floor flanges & return pipes, and separated mobile `.zz-toast` (`top: 96px`) and auto-dismissed load hints on interaction.
  - **Final scores**: Hook **5.0** · Feel/juice **5.0** · Clarity **4.9** · Perf/robustness **5.0** · Craft **5.0** → **avg 4.98, shipped**.

## Interesting Techniques Discovered / Created
- **3-Hop Backwards-Solved Harmonic Echo Ballistics**: Extending closed-form $\mathbf{v}_0 = (\mathbf{B} - \mathbf{A})/\Delta T - \frac{1}{2}\mathbf{g}\Delta T$ across `Turret → Root Bar → Harmonic Fifth Bar → Octave Shimmer Bar → Velvet Catch-Cup` creates physically plausible multi-bounce ricochet chords with sub-millisecond beat sync and zero rigid-body drift.
- **Context-Aware Glissando vs. Studio Hotkey Window**: Tracking inter-keystroke timing (`< 320 ms`) allows home-row/top-row sweeps (`A–K` / `Q–I`) to play uninterrupted 8-bar keyboard glissandos across `G`, `E`, and `R`, while standalone presses of `E`, `G`, and `R` trigger Multi-Bounce Echo, Euclidean Improvise, and Reset cleanly.
- **Structured Negative-Fill Luthier PMREM + AgX**: Combining warm parchment overhead softboxes with near-black negative-fill studio walls under `THREE.AgXToneMapping` gives chamfered `RoundedBoxGeometry` rosewood, satin-silver bars, and graduated brass resonator tubes authentic metallic contrast without floor glare blowout.
