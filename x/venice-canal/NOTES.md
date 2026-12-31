# Venetian Twilight (`venice-canal`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/venice-canal/index.html` and `x/venice-canal/NOTES.md` — an interactive Canaletto-perspective Grand Canal diorama featuring sunlit ochre, terracotta, and ivory Venetian Gothic palazzi with arched windows, balconies, and bell chimney pots, a sculpted curved Istrian-stone Rialto footbridge with wrought-iron crown lanterns, candy-striped *pali da casada* mooring poles, a distant Basilica Santa Maria della Salute & Campanile lagoon skyline, drifting Carnival water lanterns, a click-to-steer black gondola with silver *ferro* prow leaving real expanding concentric wakes on a golden-reflection canal water shader, 3 moods (`Golden Sunset`, `Carnival Twilight`, `Canaletto Noon`), and Venetian mandolin WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs venice-canal --seconds 14` exits 0 (`ok: true`, `59.0 fps`, `11.5 KB` gzip, `0` errors/warnings); live Playwright playtest at `1280×720` and `390×844` (`11.5 MB` desktop / `13.5 MB` mobile JS heap, `0` errors/warnings); visual inspection across passes.

## Review Log & Polish Passes
- **v1**: Caught and fixed a 2-character GLSL vector swizzle (`p.z → p.y`) on `vec2 p = vW.xz`; initial camera angle (`camAz = 0.26`) was partially occluded by the right-front palazzo.
- **Pass 1 (`59.0 fps`, `11.1 KB` gz, `12.1 MB` desk / `13.7 MB` mob heap, 0 errors)**: Opened the front palazzo entrance and aligned the camera down the dramatic Canaletto central canal corridor — gondola, wakes, striped poles, and lanterns sang immediately; spotted thin bridge spandrels and slightly over-bloomed twilight windows.
- **Pass 2 (`59.0 fps`, `11.5 KB` gz, `11.5 MB` desk / `13.5 MB` mob heap, 0 errors/warnings)**: Built a solid sculpted Istrian-stone arched bridge with curved stone parapets, tightened twilight bloom (`threshold: 1.12`, `winGlow: 1.52`), and grounded a distant Basilica della Salute & San Marco Campanile skyline across the misty lagoon.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Iconic Venetian canal vista: glowing palazzi, curved Rialto bridge, striped poles, lanterns, and gliding gondola wake. |
| 2. Feel / juice | 4.9 | Click-to-steer gondola with smooth heading turns, expanding wake rings, golden window reflections, mandolin audio. |
| 3. Clarity | 5.0 | Crisp frosted HUD, intuitive click-canal steering, `T MOOD / LANTERNS / GLIDE` pills. |
| 4. Performance / robustness | 5.0 | `59.0 fps` @ `1280×720`, `11.5 KB` gzip, `11.5–13.5 MB` heap, 0 errors/warnings. |
| 5. Craft | 4.9 | Hand-crafted procedural stucco/lagoon patina, scalloped roof tiles, Istrian stonework, and balanced twilight lighting. |
| **Average** | **4.96** | **Good enough — SHIPPED** |
