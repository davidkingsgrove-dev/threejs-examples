# Handoff

- **Owner**: automation "ThreeJS Experience Factory" (hourly 09:00–16:00 Europe/London) / main chat d1919bf6-e863-4e61-b33e-d0cccd95a3fa / chat 2d1b16fd-a9e0-4b59-a60c-1c0e837cd9a9
- **Updated**: 2026-12-31
- **State**: 129 shipped. Shipped (chat `73595485`, 2026-12-31): **Sci-Fi Showcase Wave 2A** (`alcubierre-warp`, `cyber-alley`, `dyson-swarm`, `orbital-dock`, `terra-mars` — all 10.3–11.9 KB gz, ~59 fps, ~10–12 MB heap, avg 5.0). Active WIP (chat `73595485`): **Sci-Fi Showcase Wave 2B** (`mech-vanguard`, `star-atlas`, `quantum-core`, `orbital-elevator`, `lunar-rover`). Concurrent WIP (chat `2d1b16fd`, 2026-12-31): **The Wunderkammer Collection** (#121–#130).
- **User request (2026-12-30 / 2026-12-31)**: ☄ Celestial series complete (12/12); 2026-12-31 user requested a self-chosen 10-experience themed collection ("The Wunderkammer Collection").
- **Decisions**: single-file HTML + three@0.188.0 CDN; GitHub Pages at davidkingsgrove-dev.github.io/threejs-examples; ≤ 2 polish passes; HUD drawn into canvas if it should appear in the video.
- **Learned**: RTX 5080 headless Chrome holds ~59 fps (vsync); high bloom threshold (`>= 1.08`) + 2-row responsive mobile chips keep desktop & 390×844 mobile razor sharp.
- **Next action**: finish Wunderkammer Wave 1 (#121–#125) and Wave 2 (#126–#130), audit all 10 captures, update `experiences.json` & `docs/LOG.md`, and push.
