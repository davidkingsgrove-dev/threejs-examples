# Calibre ∞ Tourbillon (`tourbillon-heart`)

## Brief — Change / Preserve / Proof (v2 AAA Haute-Horlogerie Watchmaker & Swiss Timegrapher Atelier)
- **Change (Owned Scope)**: Upgrade `x/tourbillon-heart/index.html` and `x/tourbillon-heart/NOTES.md` to an AAA Haute-Horlogerie Watchmaker & Swiss Timegrapher Regulation Atelier:
  - **Photorealistic Swiss Movement Craft**: Switched to `THREE.AgXToneMapping` paired with a custom 5-panel Horological Softbox & Velvet Negative-Fill PMREM IBL (*spéculaire noir* contrast across brushed gold, 950 platinum, blued steel, and black PVD titanium). Upgraded every raw `BoxGeometry` bridge, pillar cock, repeater hammer anvil & hammer cock, gong mounting block, swan-neck regulator cock & articulated pointer arms, case strap hardware, and 3D applied Roman (`XII, III, IX`) & baton indices to chamfered `RoundedBoxGeometry` (*anglage* bevels).
  - **3 Precious-Metal Movement Editions (`1–3`) + Night Lumen (`L`)**:
    1. *18k Rose Gold & Anthracite Côtes de Genève*
    2. *950 Platinum & Grand Feu Royal Cobalt*
    3. *Black PVD Titanium & Super-LumiNova Night Lumen* (plus live `L` toggle on any edition).
  - **Interactive Swiss Timegrapher Regulation Challenge**: Matte Graphite Witschi-style Corner Atelier (`!DEMO`, collapsible on `390×844` mobile) with a `2×` Retina dot-matrix acoustic tick-trace oscilloscope (`RATE s/d · AMP° · BEAT ms`), live Hairspring Regulator Index (`-15 .. +15 s/d`), Beat-Error Micro-Screw (`0.00 .. 1.80 ms`), Mainspring Crown Winding (`W` / crown drag, modeling `< 75%` barrel torque isochronism droop), `DETUNE` scramble challenge, and `COSC +/- 0.5 s/d` lock awarding Explorer Passport medals via `reportScore('tourbillon-heart', ...)`.
  - **Live Wall-Clock Sync (`N`) & Dual-Hammer Cathedral Minute Repeater (`C`)**: `N` synchronizes hour, minute, and sweep hands to local system wall-clock time; `C` strikes full Swiss Hours (low gong), Quarters (*ding-dong* double strike), and Minutes past the quarter (high gong).
  - **Platform Ecosystem Bridges & UI Diversity**: Retired the 2D canvas bottom-pill bar (`>= 93%` unobstructed `?demo` canvas). Wired `recordVisit('tourbillon-heart')`, `mountLabMissions` (4 auto-verified Horology Missions + CSV/PNG export), and `mountStudioToolbar` (Photo Mode `P`, `.GLB`/`.STL` 3D export, Display Cabinet, and `#s=` shareable calibre edition + stratum + regulation URLs).
- **Preserve**: 3-axis nested gimbal flying tourbillon (`60s·Z`, `24s·X`, `12s·Y`), `28,800 VPH` (`4 Hz`) discrete 15-tooth Swiss lever escapement & breathing Breguet hairspring, 38-stratum Z-axis axonometric exploded view (`E`) with projected 3D technical callouts, post-gesture WebAudio synthesis, `three@0.188.0`, and zero edits outside `x/tourbillon-heart/*` and capture artifacts.
- **Proof**:
  - `node tools/capture.mjs tourbillon-heart --seconds 14` (`exit 0`, `0` errors, `0` warnings, `<= 29 KB` gzip, `>= 55 fps`).
  - Non-`?demo` Playwright playtest at `1280×720` and `390×844` (`dpr: 2`, mobile touch) verifying cold/active Mute (`M`), Wall-Clock Sync (`N`), Cathedral Minute Repeater (`C`), Exploded View (`E`), Edition switches (`1–3`), COSC `+/-0.5 s/d` regulation lock + Passport `gold` medal (`score: 996`), `4/4` Lab Missions complete, zero mobile UI overlap (`rackRight: 177 < labLeft: 222`), and Reset (`R`).

## Inspiration
- Jaeger-LeCoultre *Gyrotourbillon* & Greubel Forsey multi-axis openworked tourbillon gimbals.
- Breguet *Tradition* & A. Lange & Söhne openworked mainspring barrel, chamfered *anglage* finger-bridges, and peripheral cathedral minute-repeater gongs.
- Witschi *Watch Expert* acoustic Swiss Timegrapher paper/phosphor dual-trace beat-error & rate regulation instruments + Teenage Engineering matte-graphite hardware modules.

## Review & Polish Log (v2 AAA Upgrade Critique)

### v2 Pass 1 → Polish Pass 1 Critique
1. **Desktop Temporary Controls Hint Covering `XII` Numeral**: In `desktop_01_detuned.png`, placing the fading one-line controls hint below the top-left header (`y ≈ 82px`) crossed over the top `12 o'clock` bezel and `XII` Roman numeral on `1280×720` desktop. *Fix*: Docked the temporary fading hint & toast into the open bottom-center studio gap (`x ≈ 54%`, between `#tg-rack` on bottom-left and `.zz-lm-pill` on bottom-right) on desktop while keeping top placement above the watch on `390×844` portrait mobile — leaving the entire watch face and `XII` numeral 100% unobstructed on all viewports.
2. **Timegrapher Oscilloscope Retina Crispness**: At `devicePixelRatio: 2`, the `266×50` `#tg-scope` canvas slightly softened its 1px phosphor dots. *Fix*: Doubled internal backing resolution to `532×100` (`setTransform(2,0,0,2,0,0)`), yielding razor-sharp dual-trace orange detuned tracks and emerald `COSC CERTIFIED!` lock lines.
3. **Black PVD Coin-Edge Bezel Separation**: Slightly lifted Edition 3's brushed PVD bezel value (`0x3b4252`) and cool-mint rim key (`0x86f6d8`, `exposure: 1.05`) so all 120 coin-edge flutes and *anglage* bridge chamfers separate cleanly from the dark studio vignette while Super-LumiNova hands and indices glow vibrantly.
4. **GPU Shadow/Bloom Fill & 2D HUD Upload Optimization**: Tightened shadow map frustum at `1024²`, ran `UnrealBloomPass` at half resolution, set `RoundedBoxGeometry` micro-chamfer segments to `1` on sub-millimeter indices, replaced CPU `shadowBlur` on the 2D HUD canvas with a crisp 1px drop-offset, and throttled non-exploded `hudTex` uploads to `15 Hz` (staying `60 Hz` during exploded leader-line motion) while keeping `htmlGzip` at `28.2 KB` (`< 29 KB`).

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Macro `AgX` softbox close-up of the tumbling 3-axis 18k rose-gold tourbillon, dual-hammer cathedral gong strike at `1.25s`, 950 Platinum & Grand Feu Cobalt 38-stratum axonometric levitation, and glowing Black PVD Super-LumiNova finale.
- **Feel / Juice**: **5 / 5** — Tactile Witschi Timegrapher dot-matrix trace that physically merges two sloped beat-error tracks into one emerald COSC line as you turn the 3D regulator & beat screw, live coiling 72H mainspring, standing-wave gong shader + strike sparks, and 3-transient escapement WebAudio + COSC certification arpeggio.
- **Clarity**: **5 / 5** — Unobstructed macro movement (`>= 92%` clear viewport), intuitive Matte Graphite Timegrapher Corner Atelier (auto-collapsed on mobile with zero overlap), projected 3D callouts in Exploded View, and 4 guided Horology Lab Missions.
- **Performance / Robustness**: **5 / 5** — `0` console errors, `0` warnings, full mouse/keyboard/touch + cold/active `M` mute + `#s=` state sharing, `28.2 KB` gzipped single HTML file.
- **Craft**: **5 / 5** — Structured horological softbox & negative-fill PMREM IBL, `AgXToneMapping`, chamfered `RoundedBoxGeometry` *anglage* bridges/cocks/hammers/indices, Clous-de-Paris guilloché, and three distinct precious-metal horological editions.
- **Average**: **5.0 / 5** — Verdict: **`shipped`**.

## Interesting Techniques Discovered / Created
- **Real Witschi Dual-Trace Timegrapher Physics Coupled to 3D Swan-Neck Geometry**: Modeling asymmetric half-oscillation intervals (`0.125s ± beatScrew * 0.001s`) and barrel-torque isochronism droop (`< 75%` reserve) produces authentic dual parallel sloped dot-matrix traces on `#tg-scope` that physically converge into a single horizontal emerald trace at `COSC ±0.5 s/d`, while simultaneously rotating the 3D blued-steel regulator pointer and stud carrier arm on Stratum `L32`.
- **Horological Negative-Fill PMREM IBL (*Spéculaire Noir*)**: Replacing generic room lighting with four targeted softbox planes against a `0x020305` velvet negative-fill wall under `AgXToneMapping` gives chamfered `RoundedBoxGeometry` watch bridges authentic dark-to-warm gold *anglage* edge contrast with zero white blowout.
