# Alpine Snowglobe (`snowglobe-alpine`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/snowglobe-alpine/index.html` and `x/snowglobe-alpine/NOTES.md` — a shakeable borosilicate crystal glass snowglobe resting on a carved burled-walnut & antique-brass music-box base with a curved engraved `MATTERHORN · 1898` plaque and turning wind-up key. Inside: a faceted snow-dusted Matterhorn peak, glowing timber Alpine chalet, frozen mirror ice pond, 16 frosted pines, a stone viaduct ring carrying an animated 3-car crimson Swiss cogwheel mountain train, 3,600 turbulent vortex snowflakes bounded cleanly inside the crystal dome, 3 moods (`Christmas Eve`, `Aurora Night`, `Alpine Morning`), and celesta music-box WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs snowglobe-alpine --seconds 14` exits 0 (`ok: true`, `58.9 fps`, `11270 B` = `11.0 KB` gzip, `0` errors/warnings); live non-`?demo` Playwright playtest at `1280×720` and `390×844` (`13.4 MB` desktop / `12.6 MB` mobile JS heap, `0` errors/warnings); visual inspection of all renders.

## Review Log & Polish Passes
- **v1 (`59.3 fps`, `11.0 KB` gz, 0 errors)**: Gorgeous glass Fresnel reflection, snowflakes, Matterhorn, Swiss train, and `MATTERHORN · 1898` mobile plaque, but desktop framing (`9.4`) kissed the top and bottom globe rim and `chaletLight` (`5.2`) slightly overexposed the snowy roof.
- **Pass 1 (`58.9 fps`, `worstFrameMs: 29.7`, `11270 B` = `11.0 KB` gz, `13.4 MB` desk / `12.6 MB` mob heap, 0 errors/warnings)**: Pulled desktop framing back (`10.6`) so the full crystal crown, brass base, plaque, and turning key frame with clean margins, and softened `chaletLight` (`2.4`) for cozy warm cabin contrast.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Crystal snowglobe with swirling 3,600-flake vortex blizzard, glowing chalet, Matterhorn, and moving Swiss cog-train. |
| 2. Feel / juice | 5.0 | Physical globe shake wobble, vortex snow physics, wind-up key rotation, aurora night shader, music-box celesta chimes. |
| 3. Clarity | 5.0 | Intuitive drag-or-Space shake, train speed toggle, mood switcher. |
| 4. Performance / robustness | 5.0 | `58.9 fps` @ `1280×720`, `11.0 KB` gzip, `12.6–13.4 MB` heap, 0 errors/warnings. |
| 5. Craft | 5.0 | Luxury display-case polish on walnut, brass plaque, Fresnel glass, and miniature diorama details. |
| **Average** | **5.00** | **Good enough — SHIPPED** |
