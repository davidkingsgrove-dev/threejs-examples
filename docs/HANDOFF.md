# Handoff

- **Owner**: automation "ThreeJS Experience Factory" (hourly 09:00–16:00 Europe/London) / main chat d1919bf6-e863-4e61-b33e-d0cccd95a3fa / chat 2d1b16fd-a9e0-4b59-a60c-1c0e837cd9a9
- **Updated**: 2026-12-31
- **State**: 174 shipped. Just shipped (2026-12-31): **Earth Unbound (10/10)** (`supercell-tornado`, `magma-caldera`, `glacier-calving`, `biolum-tide`, `canyon-monsoon`, `salt-flat-mirror`, `bamboo-tempest`, `geyser-basin`, `desert-haboob`, `cenote-sinkhole` — all 17.8–25.8 KB gz, 58.7–59.4 fps, 0 errors/warnings, avg 4.60–4.96). Also shipped: **The Grand Miniature Atlas (10/10)** (chat `be6e66c2`), **Cabinet of Horology & Lost Inventions Wave 1 (5/10)** (Wave 2 WIP), **La Maison Gourmande (10/10)** (chat `31bc103d`), **Sci-Fi Showcase Wave 2 (10/10)** (chat `73595485`). Concurrent sibling runs: **Atelier of Wonders Wave 2** (chat `d49e7d6a`) and **Wunderkammer** (chat `2d1b16fd`).
- **User request (2026-12-30 / 2026-12-31)**: ☄ Celestial series complete (12/12); 2026-12-31 user requested a self-chosen 10-experience themed collection ("The Wunderkammer Collection").
- **Decisions**: single-file HTML + three@0.188.0 CDN; GitHub Pages at davidkingsgrove-dev.github.io/threejs-examples; ≤ 2 polish passes; HUD drawn into canvas if it should appear in the video.
- **Learned**: RTX 5080 headless Chrome holds ~59 fps (vsync); high bloom threshold (`>= 1.08`) + 2-row responsive mobile chips keep desktop & 390×844 mobile razor sharp.
- **Next action**: finish Wunderkammer Wave 1 (#121–#125) and Wave 2 (#126–#130), audit all 10 captures, update `experiences.json` & `docs/LOG.md`, and push.
