# Polder Windmill (`dutch-windmill`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/dutch-windmill/index.html` and `x/dutch-windmill/NOTES.md` — a Golden-Age Dutch polder diorama featuring an octagonal red-brick & golden-thatch smock windmill with wrap-around *stelling* gallery, Zaanse-green clapboards, turning canvas lattice sails (`CALM / BREEZE / GALE` + furl/unfurl toggle `S`), an animated wooden scooping waterwheel tossing splash droplets into a shimmering canal, a white Dutch *ophaalbrug* drawbridge, a walnut-and-teak skiff, 720 instanced swaying tulips in 6 color stripes, drifting cumulus clouds, 3 Vermeer/Rembrandt sky moods (`Delft Morning`, `Golden Hour`, `North Sea Squall`), and dynamic breeze + wood-clack WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs dutch-windmill --seconds 14` exits 0 (`ok: true`, `59.1 fps`, `12561 B` = `12.3 KB` gzip, `0` errors/warnings); live Playwright playtest at `1280×720` and `390×844` (`13.1 MB` desktop / `13.0 MB` mobile JS heap, `0` errors/warnings); visual inspection across all passes.

## Review Log & Polish Passes
- **v1 (`59.2 fps`, `12.2 KB` gz, 0 errors)**: Charming windmill, drawbridge, waterwheel, and 720 tulips, but the top-left title spilled past its frosted plate and the upper sail tips clipped the top viewport edge.
- **Pass 1 (`59.1 fps`, `12.3 KB` gz, 0 errors)**: Sized the frosted plate dynamically from `max(titleW, subW)`, pulled desktop (`18.8`) and mobile (`25.5`) cameras back for full sail clearance, and darkened the canal skiff deck to warm teak. Mobile inspection revealed a low cumulus cloud (`r = 16`) clipping the left edge of the pulled-back portrait camera.
- **Pass 2 (`59.1 fps`, `worstFrameMs: 28.5`, `12561 B` = `12.3 KB` gz, `13.1 MB` desk / `13.0 MB` mob heap, 0 errors/warnings)**: Elevated cloud orbits (`r = 30`, `y = 11.2`) so both desktop and `390×844` mobile views frame cleanly with zero foreground clipping.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 4.9 | Iconic spinning Dutch windmill sails, wooden waterwheel splash, white drawbridge, and 720 swaying tulips. |
| 2. Feel / juice | 4.9 | Dynamic sail torque inertia, furl/unfurl animation, splashing water droplets, swaying flowers, wind WebAudio. |
| 3. Clarity | 5.0 | Crisp frosted HUD plate, obvious `CALM / BREEZE / GALE / SAILS / T MOOD` controls. |
| 4. Performance / robustness | 5.0 | `59.1 fps` @ `1280×720`, `12.3 KB` gzip, `13.0–13.1 MB` heap, 0 errors/warnings. |
| 5. Craft | 4.9 | Procedural brickwork, woven reed thatch, Zaanse-green clapboards, Vermeer lighting harmony. |
| **Average** | **4.94** | **Good enough — SHIPPED** |
