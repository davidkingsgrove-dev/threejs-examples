# Aegean Astrolabe: Brass Orrery (`aegean-astrolabe`)

## Change / Preserve / Proof Brief
- **Change**: Built a self-contained single-file Three.js experience in `x/aegean-astrolabe/index.html` (+ `x/aegean-astrolabe/NOTES.md`) recreating an ancient Hellenistic geared bronze astrolabe & astronomical calculator mounted on a fluted Pentelic marble pedestal on a honed basalt compass-rose observatory table under a starlit Aegean sky.
- **Inspiration**: The 2,100-year-old Antikythera Mechanism (National Archaeological Museum of Athens), Michael Wright / Tony Freeth's mechanical reconstructions (pin-and-slot Hipparchic lunar anomaly, 5-turn Metonic 235-month spiral, 4-turn Saros 223-month eclipse predictor, physically rotating half-silver/half-obsidian Moon phase orb), and the *Wunderkammer: Cabinet of Curiosities* aesthetic.
- **Owned paths**: `x/aegean-astrolabe/index.html`, `x/aegean-astrolabe/NOTES.md` (capture outputs `media/aegean-astrolabe.mp4`, `media/aegean-astrolabe.jpg`, `media/aegean-astrolabe.gif`, `tmp/aegean-astrolabe.capture.json`, `tmp/review/aegean-astrolabe_*.jpg`).
- **Preserve**: Strict isolation — left `x/antikythera-orrery/`, `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` folders untouched. Full contract compliance (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, in-canvas HUD after `EffectComposer` + `OutputPass`, touch + mouse + keyboard, resize-safe, `M` mute, `R` reset, `0` console errors, ≤ 26 KB gzip, ≥ 55 fps).
- **Proof**:
  - `node tools/capture.mjs aegean-astrolabe --seconds 14` → `ok: true`, `htmlGzip: 26341` (`25.7 KB`), `fps: 59.0`, `worstFrameMs: 39.6`, `errors: []`, `warnings: []`.
  - Visual inspection of all 4 `tmp/review/aegean-astrolabe_*.jpg` frames + `media/aegean-astrolabe.jpg` across v1, Polish Pass 1, and Polish Pass 2.
  - Real interactive Playwright playtest without `?demo` at `1280×720` and `390×844` (`aa_playtest.mjs` in scratch) exercising Drive (`Space`), Speed (`[`/`]`), Exploded 3D Gear Train (`X`), Flip Rear (`F`), Patina (`P`), Jump Eclipse (`E`), direct hand-crank & scrubber drag, orbit drag, Reset (`R`), and Mute (`M`) — `ok: true`, `0` errors, `0` warnings.

## Review & Polish Log
### v1 Critique (from capture + live 1280×720 & 390×844 playtest)
- v1 landed cleanly (`58.9 fps`, `0 errors`, `27.1 KB` gzip) with crisp engraved front Zodiac/Egyptian bronze dial, 17 interlocking triangular-toothed gears, rotating half-silver/half-obsidian Moon orb, dramatic Aegean Verdigris patina, and rear Metonic/Saros spiral dials.
- Ranked issues found in v1 screenshots:
  1. **Inverted Full Moon icon in HUD**: 2D canvas ellipse formula rendered `FULL MOON 100%` as an all-dark circle during Lunar Eclipse alignment.
  2. **Missing Unicode Zodiac symbols (`♈–♓`)**: headless Windows Chrome skipped/swallowed symbol font glyphs inside the 12 front dial medallions.
  3. **Size slightly over 26 KB target**: `27.1 KB` gzip (`91.5 KB` raw).
  4. **Tight desktop/mobile framing**: top golden suspension bail ring kissed top edge on 720p desktop; mobile exploded view slightly clipped the far-left pointer ring.
  5. **Rear Metonic & Saros bezel spacing**: upper and lower rear spiral bezels touched at center, crowding the Saros title; plus observatory table left rim showed a bright specular wedge.

### Polish Pass 1
- Replaced Unicode font Zodiac glyphs with a dedicated procedural **Canvas2D vector gold-inlay renderer** for all 12 classical astronomical Zodiac glyphs (`♈–♓`) inside dark rimmed medallions.
- Replaced the HUD lunar phase icon with an exact two-step terminator algorithm (`New 0%` dark → `Quarter 50%` → `Full 100%` bright silver).
- Replaced plain shiny table cylinder with a procedural `512×512` **honed basalt Greek compass-rose table** (`ΒΟΡΕΑΣ`, `ΑΠΗΛΙΩΤΗΣ`, `ΝΟΤΟΣ`, `ΖΕΦΥΡΟΣ`, roughness `0.82`) eliminating the left specular glare.
- Separated rear Metonic (`cy = 268`) & Saros (`cy = 760`) spiral dials with framed engraved dark-bronze title cartouches.
- Tightened bloom (`strength: 0.15`, `threshold: 1.0`) and bronze specular roughness so every gear tooth stays razor-sharp; factored geometry/material builders bringing gzip down to `25.6 KB` (`59.0 fps`, `0 errors`).

### Polish Pass 2 (Final)
- Fixed `centralArbor` poking a small steel nub through the rear Saros title banner when assembled (shifted base arbor length/Z so it stops cleanly inside the rear gear train at `explodeT = 0` and extends cleanly across all 7 strata when exploded).
- Tuned desktop framing (`fitDist = 10.25`, `fitLookY = 1.98`) so both the top golden bail ring and the Pentelic marble pedestal's `ΑΕΓΑΙΟΝ · 127 BCE` plaque read cleanly without overlapping the bottom scrubber/hint.
- Widened mobile portrait exploded zoom (`1.38×`) so the entire exploded front/rear stack fits cleanly within `390×844` margins.
- Added embossed golden spiral-groove rim highlights to the rear Metonic and Saros dials.
- Re-captured & re-playtested: **`59.0 fps`**, **`25.7 KB` gzip** (`26,341` bytes), **`0` errors**, **`0` warnings**.

## Final Rubric Scores
- **Hook in 5 s**: `5.0 / 5` — Gleaming bronze astrolabe with open-window gears, spinning hand-crank, rotating half-silver Moon phase orb, exploding into 17 interlocking gears, flaring a refined Solar Eclipse corona, morphing into turquoise Aegean Verdigris, and sweeping around to the rear Metonic & Saros spirals.
- **Feel / juice**: `4.8 / 5` — Crisp restrained bloom + filmic split-tone grade, smooth 7-stratum 3D explosion along telescoping guide rods, seamless Restored Bronze ↔ Shipwreck Verdigris shader transition, inertial crank & scrubber drag, subtle eclipse camera micro-shake, procedural bronze clockwork whir/ticks + ancient Greek Dorian *kithara*/lyre pentatonic harmonics.
- **Clarity**: `4.9 / 5` — Editorial in-canvas HUD with live 127 BCE calendar, Metonic/Saros counters, exact lunar phase vector icon, Saros eclipse countdown, tactile `CRANK / TIME` scrubber, responsive 1-row desktop / 2-row mobile pills, and fading controls hint.
- **Performance / robustness**: `5.0 / 5` — `59.0 fps` at `1280×720` (`worstFrameMs: 39.6 ms`), `25.7 KB` gzip, `0` console errors, `0` warnings across capture & live desktop/mobile playtests, constant lighting, single `renderer.compile()`, adaptive DPR fallback.
- **Craft**: `4.9 / 5` — Custom `onBeforeCompile` dual-patina shader preserving golden worn gear edges under sea-green malachite crust, procedural 60° triangular-toothed Greek gears including the real eccentric pin-and-slot Hipparchic lunar anomaly mechanism, vector-inlaid Zodiac medallions, Pentelic marble pedestal, and honed basalt compass-rose table.
- **Average**: **4.92 / 5.0** — **Good enough verdict: SHIPPED**.

## Interesting Things Discovered / Created
- **Synchronized Saros Eclipse Engine**: Precomputing exact Sun–Moon–Node syzygies across all 223 synodic months lets the exact same table drive (1) the inlaid gold/vermilion `Η`/`Σ`/`ΣΗ` eclipse glyphs painted on the rear 4-turn Archimedes spiral, (2) the Front Cosmos Dial's Sun–Moon alignment & corona glow, and (3) `JUMP ECLIPSE` fast-forward slewing.
- **Live Eccentric Pin-and-Slot Kinematics**: Solving `atan2(sin(-anom) * rPin, cos(-anom) * rPin - epOffset)` each frame lets the slotted bronze gear `k2` be visibly driven by `k1`'s offset steel pin sliding radially in and out of its machined slot in Exploded View, reproducing Hipparchus's ±6.29° first lunar anomaly mechanically.
- **Zero-Recompile Dual Patina Hook**: Sharing `{uPatina, uEclipse}` uniforms via `onBeforeCompile` across all 7 bronze/dial materials morphs albedo, metalness, and roughness smoothly between Restored Museum Bronze and Aegean Shipwreck Verdigris at 60 fps with zero texture rebuilds.
- **Vector Zodiac Fallback**: Rendering all 12 astronomical Zodiac signs via compact Canvas2D vector paths completely eliminates OS/emoji font fallback glitches and gives genuine museum gold-inlay crispness.

## What to Try Next
- Optional clickable 3D inspection tooltips naming individual gears (`b1` Great Wheel, `k1/k2` Hipparchic Pin-and-Slot, `m1` Metonic 235-month wheel, `s1` Saros 223-month wheel) when hovering in Exploded View.
- Historical date jump presets (e.g., famous ancient Mediterranean solar/lunar eclipses of 129 BCE / 78 BCE) or a shareable `?days=` URL parameter.
