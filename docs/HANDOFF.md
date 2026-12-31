# Handoff

- **Owner**: automation "ThreeJS Experience Factory" (hourly 09:00–16:00 Europe/London) / main chat d1919bf6-e863-4e61-b33e-d0cccd95a3fa / chat 2d1b16fd-a9e0-4b59-a60c-1c0e837cd9a9
- **Updated**: 2026-12-31
- **State**: 140 shipped. Shipped (chat `d49e7d6a`, 2026-12-31): **The Atelier of Wonders Wave 1** (`kintsugi-wheel`, `stained-glass`, `grand-complication`, `murano-furnace`, `kaleidoscope-tube` — all 18.4–24.7 KB gz, 58.2–59.0 fps, 0 errors/warnings, avg 5.0); active WIP (chat `d49e7d6a`): **Atelier of Wonders Wave 2** (`astrolabe-orrery`, `sand-pendulum`, `music-box`, `forge-blade`, `zen-terrarium`). Concurrent sibling runs: **Sci-Fi Showcase Wave 2B** (chat `73595485`), **La Maison Gourmande** (chat `31bc103d`), and **Wunderkammer** (chat `2d1b16fd`).
- **User request (2026-12-30 / 2026-12-31)**: ☄ Celestial series complete (12/12); 2026-12-31 user requested a self-chosen 10-experience themed collection ("The Wunderkammer Collection").
- **Decisions**: single-file HTML + three@0.188.0 CDN; GitHub Pages at davidkingsgrove-dev.github.io/threejs-examples; ≤ 2 polish passes; HUD drawn into canvas if it should appear in the video.
- **Learned**: RTX 5080 headless Chrome holds ~59 fps (vsync); high bloom threshold (`>= 1.08`) + 2-row responsive mobile chips keep desktop & 390×844 mobile razor sharp.
- **Next action**: finish Wunderkammer Wave 1 (#121–#125) and Wave 2 (#126–#130), audit all 10 captures, update `experiences.json` & `docs/LOG.md`, and push.
