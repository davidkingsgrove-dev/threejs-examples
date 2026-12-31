# Handoff

- **Owner**: automation "ThreeJS Experience Factory" (hourly 09:00–16:00 Europe/London) / main chat d1919bf6-e863-4e61-b33e-d0cccd95a3fa / chat 2d1b16fd-a9e0-4b59-a60c-1c0e837cd9a9
- **Updated**: 2026-12-31
- **State**: 189 shipped. Just completed & shipped (2026-12-31, chat `c9c7c84d`): **Wunderkammer: Cabinet of Curiosities (#171–#180, 10/10 complete!)** — `tourbillon-watch`, `kintsugi-bowl`, `glass-blower`, `aegean-astrolabe`, `theremin-field`, `ship-in-bottle`, `geode-cleaver`, `zoetrope-carousel`, `fresnel-lens`, `wax-seal` (all 22.7–26.7 KB gz, 58.5–59.2 fps, 0 errors/warnings, avg 4.84–5.00). Also shipped (2026-12-31): **Cabinet of Horology & Lost Inventions (10/10)**, **Earth Unbound (10/10)**, **The Grand Miniature Atlas (10/10)**, **La Maison Gourmande (10/10)**, **Sci-Fi Showcase Wave 2 (10/10)**. Concurrent sibling runs: **Atelier of Wonders Wave 2** (chat `d49e7d6a`) and **Wunderkammer** (chat `2d1b16fd`).
- **User request (2026-12-30 / 2026-12-31)**: ☄ Celestial series complete (12/12); 2026-12-31 user requested a self-chosen 10-experience themed collection ("The Wunderkammer Collection").
- **Decisions**: single-file HTML + three@0.188.0 CDN; GitHub Pages at davidkingsgrove-dev.github.io/threejs-examples; ≤ 2 polish passes; HUD drawn into canvas if it should appear in the video.
- **Learned**: RTX 5080 headless Chrome holds ~59 fps (vsync); high bloom threshold (`>= 1.08`) + 2-row responsive mobile chips keep desktop & 390×844 mobile razor sharp.
- **Next action**: finish Wunderkammer Wave 1 (#121–#125) and Wave 2 (#126–#130), audit all 10 captures, update `experiences.json` & `docs/LOG.md`, and push.
