# Chromatic Glass Loom (`crystal-chime`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js experience `x/crystal-chime/index.html` (+ this `NOTES.md`).
  Sunlit architectural optical-glass xylophone & harmonic marble loom featuring 12 chamfered borosilicate dispersion-glass chime bars across 3 sculptural looms (`1` Helical Harp, `2` Pendulum Arch, `3` Cathedral Ring) suspended over a warm honed travertine limestone gallery floor that catches grounded glass shadows and **real-time expanding RGB prismatic caustic blooms** directly beneath each struck plate.
  Luminous refractive crystal marbles cascade along exact parabolic trajectories from bar to bar, vibrating struck bars on spring dampers, shooting chromatic refraction waves along their beveled TIR edges, emitting circular bokeh crystal sparks, and triggering stereo-panned WebAudio modal borosilicate glass-bell synthesis across 3 musical scales (`S`: Lydian Glass, Kyoto Pentatonic, Cosmic Minor). Click any bar to chime or click sky to drop marbles, `Space` chord burst, `A` Auto Loom, `M` mute, `R` reset.
  Owned paths: `x/crystal-chime/index.html`, `x/crystal-chime/NOTES.md`.
- **Preserve**: Gallery, other experiences (including concurrent WIPs), tools, and experience contract musts preserved.
- **Proof**:
  - `node tools/capture.mjs crystal-chime --seconds 12`: `ok: true`, **59.1 fps** (`worstFrameMs: 29.7`) at native `1280×720`, `htmlGzip: 14248` (**13.9 KB**), `errors: []`, `warnings: []`.
  - Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (`61.0 fps`, 0 errors) and mobile portrait `390×844` (`61.1 fps`, 0 errors).
  - Visual inspection of `media/crystal-chime.jpg`, all 4 `tmp/review/crystal-chime_*.jpg` frames, and live desktop/mobile screenshots across v1 + Polish Pass 1.

## Inspiration & Research Pattern
- Maxime Heckel's chromatic dispersion glass shaders, Codrops glass xylophone studies, and Milan Design Week kinetic sound sculptures.

## Review Log
- **v1** (`59.2 fps`, `13.7 KB gz`, 0 errors; live playtest `61.2` / `60.9 fps`):
  Exact parabolic marble cascades, beveled glass bars, floor rainbow caustics, and modal crystal bell audio worked immediately, but visual inspection exposed 4 issues:
  1. Struck glass bars blew out into bright white glow-sticks against the pale ivory travertine floor (`bloomPass` threshold `1.04`).
  2. Impact sparks used `PointsMaterial`, rendering visible square pixels.
  3. Central brass mast looked slightly flat tan; top finial cropped at the upper frame edge.
  4. Overlapping floor caustics clipped toward white.
  Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 3 → **avg 4.2**.
- **Polish Pass 1** (`59.1 fps`, `13.9 KB gz`, `worstFrameMs: 29.7`, 0 errors; live playtest `61.0` desktop / `61.1` mobile):
  Shaded glass bars with deep jewel Beer-Lambert interior absorption + dark Total-Internal-Reflection (TIR) bevel contrast + raised bloom threshold (`1.18`, strength `0.16`); deepened honed limestone floor & sky contrast with soft chromatic caustic roll-off; replaced square spark pixels with circular bokeh `ShaderMaterial` points; upgraded brass to rich antique brushed bronze reflections; pulled camera back (`camDist = 16.4`, `camTarget.y = 4.1`) framing the full finial-to-base sculpture cleanly.
  Result: Milan Design Biennale photographic quality across all 3 looms & mobile — 5.0/5!

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **59.1 fps** at `1280×720`, **13.9 KB gzip**, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **Analytical Parabolic Loom Guidance**: Computing the exact closed-form ballistic launch velocity `v = (dx/T, (dy - 0.5*g*T²)/T, dz/T)` on each oriented bounding-box impact guarantees graceful multi-bar musical marble cascades across helical, pendulum, and circular 3D layouts with zero jitter or physics misses.
- **Dark-TIR Chamfer Contrast on Light Backgrounds**: Unlike dark-mode glass, optical crystal over bright sunlit stone reads unmistakably glassy only when beveled faces darken via TIR (`mix(jewelCore, tirDark, bevelMask)`) while chromatic dispersion and pinpoint white speculars trace the edges.

## What to Try Next
- Interactive bar-pitch tuning (drag a glass bar's length longer/shorter to retune its note live).
- Optional WebAudio Karplus-Strong plucked-string accompaniment synced to the bottom bass bars.
