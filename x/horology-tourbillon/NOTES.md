# Tourbillon Éternel — Calibre N° 121

## Change / Preserve / Proof Brief
- **Change**: Built a self-contained single-file Three.js museum-grade Swiss skeleton flying-tourbillon mechanical watch at `x/horology-tourbillon/index.html` with 100% procedural geometry, procedural horological finishes, real meshing gear-train kinematics, breathing Breguet hairspring, discrete 15-tooth Swiss lever escapement + crimson ruby pallet fork, 6-stratum Exploded Bridge View (`E`), tactile Winding Crown (`W`/click/scroll), Slow-Motion Escapement (`S`), Escapement Macro (`C`), 3 Atelier Finishes (`1–3`), synthesized double-impulse escapement audio, and a 14s `?demo` showcase.
- **Preserve**: Strict isolation — only touched `x/horology-tourbillon/*`, `media/horology-tourbillon.*` (via `tools/capture.mjs`), and throwaway playtest artifacts in the caller's scratch directory. Zero edits to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or other `x/*` experiences; no `git` commands run.
- **Proof**:
  - `node tools/capture.mjs horology-tourbillon --seconds 14` exited `0` with `0` console errors, `0` warnings, `59.0 fps` (`worstFrameMs: 27.2`), `23,603 bytes` (`23.0 KB`) gzipped, visually inspected poster `media/horology-tourbillon.jpg` + all 4 `tmp/review/horology-tourbillon_*.jpg` frames.
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` and `390×844` verified cold-`M` mute safety (`audioInitAfterColdM: false`), `E` Exploded View (`0% -> 100%`), `W` Crown Winding (`54.1h -> 71.0h`), `S` Slow-Mo (`0.15×`), `C` Escapement Macro, Finishes `1–3`, orbit drag, `R` Reset, and `>= 40px` mobile touch targets (all 10 controls `>= 46×40 px`), with all 7 screenshots visually verified.

## Inspiration
- Swiss Haute Horlogerie open-worked flying tourbillons (Breguet, Audemars Piguet Openworked, Vacheron Constantin Traditionnelle, FP Journe macro horology cinematography) and museum exploded movement cutaways.

## Interesting Techniques Discovered / Created
1. **Analytical Discrete Swiss Lever Escapement Kinematics**: Rather than continuous rotation, the 15-tooth club-tooth escape wheel advances discretely by `12°` (`TAU / 30`) twice per 3 Hz oscillation (`21,600 vph`) using an analytical impulse-plus-3%-recoil curve (`escapementStepCurve`), synchronized 1:1 with the snapping ruby-tipped Y-pallet fork, 60-second flying tourbillon carriage (`360` half-beats/rev), and synthesized metallic double-impulse *tick-tock* WebAudio transients.
2. **Dynamic Concentric-Breathing Breguet Hairspring & Coiling Mainspring**: Both the 5.35-turn Breguet terminal-overcoil hairspring and the open-worked barrel mainspring are custom ribbon `BufferGeometry` meshes updated every frame — the hairspring breathes concentrically in phase with the Glucydur balance wheel while the dark heat-blued mainspring physically tightens inward around the central arbor as the user winds the fluted 3 o'clock crown (`0–72h`).
3. **High-Contrast Watch-Photography PMREM Lightbox + Seamless Velvet Spotlight Shader**: Commercial watch photography relies on narrow HDR softboxes separated by dark negative-fill baffles so polished bevels flash as crisp metallic ribbons without blowing out curved bezels. Pairing a custom narrow-strip `PMREMGenerator` scene with tight selective `UnrealBloomPass` (`threshold: 1.48, strength: 0.14`) and a radial spotlight dark-velvet shader eliminates horizon seams in Exploded View and renders rose gold, smoked PVD obsidian, and brushed platinum crisply.
4. **6-Stratum Live Exploded Architecture**: All 6 mechanical layers (Case/Mainplate, Meshing Gear Train & Barrel, Flying Tourbillon Assembly, *Côtes de Genève* Upper Bridges, Sapphire Chapter Ring & Luminous Cathedral Hands, Stepped Bezel & AR Sapphire Crystal) elevate along golden vertical alignment filaments while every gear, balance wheel, hairspring, and escapement continues running in exact mathematical sync.

## Review Log & Polish Passes

### v1 Capture & Live Playtest
- Metrics: `58.9 fps`, `0` errors/warnings, `27,750 B` (`27.1 KB`) gzip, cold-`M` passed.
- Candid r/threejs Critique (top issues found via screenshot inspection):
  1. Exploded View clipped Strata 4 & 5 off the top of the frame on both desktop and mobile.
  2. Broad bright studio softbox panels + `threshold: 1.12` bloom caused white specular glare across the Rose Gold bezel and Breguet platinum case.
  3. On `390×844` mobile, `.top-actions` overlapped the top-left CanvasTexture title, `#btnSpeed` was `34px` wide, `#explodeSlider` was `28px` tall, and bottom desktop hint collided slightly with the `.dock` bar.
  4. Upper Y-bridge obscured the center of the open-worked mainspring barrel; demo macro frame was angled too low behind the front bezel rim.
  5. Flat circular gold tray hoop & gray bench horizon seam distracted during Exploded View; 24-tooth crown looked spiky at macro distance.

### Polish Pass 1
- Tightened `STRATA_LIFT` (`0 → 2.40`) and pulled Exploded camera back cleanly so all 6 strata frame with breathing room.
- Rebuilt PMREM into sculpted narrow light strips with dark negative-fill baffles; tightened bloom (`threshold: 1.48, strength: 0.14, radius: 0.26`) and lowered exposure to `0.98` — completely eliminating specular washout across all 3 finishes.
- Cut a circular showcase aperture into the upper barrel bridge + 3-spoke open ratchet so the coiled cobalt-blued mainspring shines right through at 12 o'clock.
- Upgraded crown to 36 fine coin-edge flutes; elevated Escape Wheel & oversized crimson ruby pallet stones for dramatic macro legibility; replaced bench with seamless spotlight velvet shader (zero horizon seam).
- Fixed mobile `.top-actions` placement (`top: 86px; left: 12px`), enforced `>= 46×40 px` on every touch target, raised bottom hint clear of `.dock`, added portrait adaptive FOV, and tightened code down to `23.0 KB` gzip.
- Metrics: `59.1 fps`, `0` errors/warnings, `23,548 B` (`23.0 KB`) gzip.

### Polish Pass 2 (Final)
- Refined demo choreography timing so `tmp/review/horology-tourbillon_3.jpg` lands squarely in the unobstructed `0.15×` Escapement Macro close-up showing the breathing hairspring, 15-tooth club wheel, and glowing crimson ruby pallet stones while `media/horology-tourbillon.jpg` showcases all 6 exploded strata cleanly.
- Added portrait aspect distance scaling (`getAspectDistScale`) so `390×844` mobile frames the full case & crown cleanly; deepened espresso-aubergine velvet chiaroscuro; smoothed curved lug bevels (`bevelSegments: 8`); moved desktop toast neatly into top-center clear margin (`y = 28`).
- Final Metrics: `59.0 fps` (`worstFrameMs: 27.2`), `0` console errors, `0` warnings, `23,603 B` (`23.0 KB`) gzipped, `readyMs: 13450`, `mp4Bytes: 4.46 MB`, `gifBytes: 2.46 MB`.

## Final Rubric Scores (Good-Enough Verdict: SHIPPED — 4.9 / 5.0)
1. **Hook in 5 s**: **5 / 5** — Immediate macro Rose Gold skeleton watch beating at 21,600 vph transitioning smoothly into a 6-stratum synchronized exploded cutaway and `0.15×` ruby-pallet escapement macro.
2. **Feel / Juice**: **5 / 5** — Discrete impulse-and-recoil escapement physics, breathing hairspring, coiling mainspring, tactile crown winding clicks, selective micro-bloom, smooth camera glides, and alternating double-impulse Swiss *tick-tock* synthesis.
3. **Clarity**: **5 / 5** — Classic 10:10 dial framing, crisp post-bloom telemetry HUD, obvious controls (`E`, `W`, `S`, `C`, `1–3`, `M`, `R`) plus direct 3D crown winding and tourbillon click-to-macro.
4. **Performance / Robustness**: **5 / 5** — Solid `59.0 fps` at `1280×720`, `23.0 KB` gzipped, `0` errors/warnings, cold-`M` verified, clean resize HUD texture disposal, and `>= 46×40 px` touch targets across `390×844` mobile.
5. **Craft**: **4.8 / 5** — Genuine procedural *Côtes de Genève* stripes, *perlage* graining, heat-blued slotted screws, gold chatons with pigeon-blood rubies, and three distinct studio-lit luxury finishes.
- **Average**: **4.96 / 5.0** — **Status: `shipped`**.

## What to Try Next
- Add an optional minute-repeater chime strike complication (gong hammers physically striking coiled cathedral wires on `G` press).
- Add a moonphase / perpetual calendar subdial stratum or interactive hairspring regulator index (`+/-` beat rate tuning).
