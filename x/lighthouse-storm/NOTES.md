# Stormwatch Cape (`lighthouse-storm`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/lighthouse-storm/index.html` and `x/lighthouse-storm/NOTES.md` — a dramatic North-Atlantic basalt sea-stack lighthouse with a red-and-white striped stone tower, glowing keeper's cottage, rotating dual volumetric Fresnel searchlight beams reflecting across 5-wave rolling Gerstner swells, a bobbing fishing trawler, slanted Atlantic rain streaks, forked storm lightning bolts, 3 sea states (`Twilight Swell`, `Atlantic Gale`, `Hurricane`), and ocean surf + thunder + deep dual-oscillator maritime brass foghorn WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs lighthouse-storm --seconds 14` exits 0 (`ok: true`, `59.0 fps`, `9997 B` = `9.8 KB` gzip, `0` errors/warnings); live Playwright playtest at `1280×720` and `390×844` (`13.7 MB` desktop / `12.3 MB` mobile JS heap, `0` errors/warnings); visual inspection of all renders.

## Review Log & Polish Passes
- **v1 (`59.2 fps`, `9.7 KB` gz, 0 errors)**: Sweeping dual Fresnel beams, jagged lightning bolt, rain, and Gerstner swells looked electric, but an inner basalt boulder partially clipped the keeper's cottage wall, the top spire finial nearly touched the top edge, and the ocean beam reflection was slightly wide.
- **Pass 1 (`59.0 fps`, `9997 B` = `9.8 KB` gz, `13.7 MB` desk / `12.3 MB` mob heap, 0 errors/warnings)**: Lowered inner rocks and lifted the keeper's cottage cleanly onto the basalt plateau, pulled camera framing back (`20.0` desktop / `25.5` mobile) for clean spire clearance, and focused the sea beacon reflection cone (`pow(..., 26.0)`).

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Iconic striped sea-stack lighthouse sweeping volumetric god-rays across stormy swells and forked lightning. |
| 2. Feel / juice | 4.9 | Interactive storm force, foghorn + lightning trigger, bobbing trawler, rain slant, dynamic wave reflections. |
| 3. Clarity | 5.0 | Clean `SWELL / GALE / HURRICANE / FOGHORN` dock, instant tactile response. |
| 4. Performance / robustness | 5.0 | `59.0 fps` @ `1280×720`, `9.8 KB` gzip, `12.3–13.7 MB` heap, 0 errors/warnings. |
| 5. Craft | 4.9 | Cohesive stormy Atlantic color grading and dramatic volumetric lighting under 10 KB gzip. |
| **Average** | **4.96** | **Good enough — SHIPPED** |
