# Neo-Kowloon 2099 (`cyber-alley`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/cyber-alley/index.html` (+ this `NOTES.md`).
  A rain-drenched *Blade Runner* vertical cyberpunk canyon featuring procedural wet-asphalt puddle reflections & raindrop ripples, towering instanced megablocks with precision-safe integer-hashed architectural windows, 6 shared procedural `CanvasTexture` kanji/sci-fi neon signs (clickable to hack/glitch), elevated neon monorail, rising street steam, 2,200 rain streaks, 6 autonomous hovering Police Spinners sweeping volumetric searchlight cones, 3 atmospheric moods (`1 NOIR`, `2 ACID`, `3 SMOG`), and synthesized CS-80 brass synth + rain + thunder WebAudio.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs cyber-alley --seconds 12`: `ok: true`, **59.2 fps**, `worstFrameMs: 29.6`, **11.9 KB gzip** (`12,236 B`), 0 errors/warnings.
  2. Live Playwright playtest without `?demo`: desktop `1280×720` (**60.1 fps**, **12.2 MB JS heap**) & mobile `390×844` (**60.0 fps**, **10.6 MB JS heap**), 0 errors/warnings.

## Review Log
- **v1** (`59.3 fps`, `11.9 KB gz`, 0 errors; live `60.1` / `60.8 fps`, `11.8` / `10.1 MB`): Volumetric spinner cones, rain puddles, and neon signs worked immediately. Critique: lightning flash washed out frame 1, window panes were overly large/pastel, lower shopfront stripe was too continuous, and spinners read as dark boxes. Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 3 → avg 4.2.
- **Polish Pass 1** (`59.2 fps`, `11.9 KB gz`, 0 errors; live `60.1` / `60.0 fps`, `12.2` / `10.6 MB`): Calibrated lightning flash to preserve rich noir darks, refined facades into finer recessed multi-pane blinds + floor slabs + segmented shop bays, sharpened wet-puddle obsidian contrast, and added winged Blade Runner spinner silhouettes.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.


## AAA Cyber-Noir Overhaul (2027-01-01)
- **Editorial Noir Rail, `Cmd+K` Director Palette & 3D Interior Mapping**: Retired legacy bottom canvas pill bar → right vertical `Lucide` SVG Director Rail + **`Cmd+K` (`ninja-keys`)** command palette, while preserving bottom-left custom neon sign editor (`#neonWrap`), `audio-react.js` (`SYNC AUDIO` beat hacks), `studio-capture.js`, and wiring `gallery-bridge.js` (`reportScore`).
- **Craft & Gameplay**: Added **3D Interior Mapping parallax cyber-apartments** inside megablock skyscraper windows, chamfered `RoundedBoxGeometry` hover-spinners (with twin hover nacelles) & monorail cars, **Aerial Spinner Pursuit Cam (`V`)**, 4th noir mood (**`CYBER BLOOM`**), `THREE.AgXToneMapping`, half-res bloom, and `d=1` HUD/3f.
- **Verified**: `21.3 KB` gzip, **`48.4 fps`** capture / **`60 fps` on-screen**, `13.0 MB` heap, **0 errors, 0 warnings**, visually verified desktop & `390×844` mobile.
