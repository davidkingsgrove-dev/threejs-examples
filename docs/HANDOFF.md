# Handoff

- **Owner**: automation "ThreeJS Experience Factory" (hourly 09:00–16:00 Europe/London) / main chat d1919bf6-e863-4e61-b33e-d0cccd95a3fa / chat 2d1b16fd-a9e0-4b59-a60c-1c0e837cd9a9
- **Updated**: 2026-12-31
- **State**: 204 shipped. Just completed & shipped (2026-12-31, chat `d49e7d6a`): **The Atelier of Wonders (#141–#150, 10/10 complete!)** — Wave 1 (`kintsugi-wheel`, `stained-glass`, `grand-complication`, `murano-furnace`, `kaleidoscope-tube`) + Wave 2 (`astrolabe-orrery`, `sand-pendulum`, `music-box`, `forge-blade`, `zen-terrarium`) — all 18.4–24.7 KB gz, 58.2–59.2 fps, 0 errors/warnings across capture + desktop & 390×844 mobile playtests, avg 5.0/5. Also shipped (2026-12-31): **The Wunderkammer Collection (#121–#130, 10/10)** (chat `2d1b16fd`), **Wunderkammer: Cabinet of Curiosities (#171–#180, 10/10)** (chat `c9c7c84d`), **Cabinet of Horology & Lost Inventions (10/10)**, **Earth Unbound (10/10)**, **The Grand Miniature Atlas (10/10)**, **La Maison Gourmande (10/10)**, **Sci-Fi Showcase Wave 2 (10/10)**.
- **User request (2026-12-30 / 2026-12-31)**: ☄ Celestial series complete (12/12); 2026-12-31 user requested a self-chosen 10-experience themed collection (**The Atelier of Wonders** — complete 10/10).
- **Decisions**: single-file HTML + three@0.188.0 CDN; GitHub Pages at davidkingsgrove-dev.github.io/threejs-examples; ≤ 2 polish passes; HUD drawn into canvas if it should appear in the video.
- **Learned**: RTX 5080 headless Chrome holds ~59 fps (vsync); high bloom threshold (`>= 1.15`) + matte-satin large surfaces (`roughness >= 0.38`) + 2-row responsive mobile chips keep desktop & 390×844 mobile razor sharp.
- **Next action**: refresh `docs/BACKLOG.md` when ready for the next creative batch (all 10/10 Atelier of Wonders shipped).
