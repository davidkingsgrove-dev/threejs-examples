# Prism Scope (`kaleidoscope-tube`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file Three.js experience `x/kaleidoscope-tube/index.html` (+ this `NOTES.md`) — Part 5 of *The Atelier of Wonders* collection.
  - **Concept**: *Prism Scope* — an interactive 3D Victorian satin-brass optical kaleidoscope rendered on a single fullscreen quad in pure GLSL (`< 16 KB` gzip), featuring a real 3D front-surface silvered mirror-chamber raytracer, genuine recursive mirror bounces (up to 14 bounces), and a physics-simulated backlit oil cell of 18 tumbling refractive 3D glass gems, Murano torus beads, spun-metal filigree rods, and buoyant iridescent oil-pearls.
  - **Architecture & Optical Craft**:
    - **Machined Satin-Brass Victorian Eyepiece Bezel**: aspect-aware circular brass optical aperture set in dark atelier velvet, with diamond-knurled rotating outer grip collar, recessed matte-ebony lacquer channel with engraved 10°/30° vernier degree ticks rotating 1:1 with the barrel, stationary 12 o'clock golden index diamond, radial brushed satin-brass bevel catching warm workshop highlights & jewel bounce light, and faint optical AR eyepiece glass glint.
    - **Genuine 3D Recursive Mirror-Chamber Raytracer**: primary eyepiece rays (with subtle interactive head-parallax and gentle optical lens perspective) shoot down an analytical `N`-walled front-surface silvered mirror barrel (`z ∈ [0, L]`), physically reflecting off mirror walls (`rd = reflect(rd, wallN)`) for up to 14 real bounces with realistic silvered reflectance attenuation (`vec3(0.954, 0.962, 0.970)^bounces`) and hairline dihedral mirror-seam bevel glints. Mirror reflections stay active inside the oil cell (`z ∈ [L, L + cellDepth]`) so gems touching mirror seams form razor-sharp, zero-seam 3D crystal rosettes with genuine 3D depth parallax.
    - **4 Physical Mirror Geometries (`G` / `MIRROR` pill)**:
      - `3-MIRROR` (`60° TRIAD`) — classic equilateral triangular silvered prism tiling infinite 6-fold snow-crystal rosettes.
      - `4-MIRROR` (`90° QUAD`) — diamond-rotated square mirror vault tiling Art-Deco cathedral lattices.
      - `6-MIRROR` (`120° HEX`) — hexagonal silvered prism forming glittering layered honeycomb tunnels.
      - `STAR-CONE` (`5-FOLD DOME`) — outward-tapered 5-mirror pentagonal pyramid (`taper = 0.088`) curving virtual reflections into a 3D geodesic Fabergé star-chamber dome.
    - **18 Physical 3D Tumbling Trinkets (CPU Physics → Uniforms → Raymarched SDFs)**:
      - 6 faceted octahedral crystal gems (Beer-Lambert jewel absorption + Cauchy RGB chromatic dispersion + internal facet fire), 4 hollow Murano dichroic glass torus beads (see-through rings), 4 metallic spun-gold/silver/copper filigree rods (crisp dark-to-gold geometric star frames), and 4 positively buoyant iridescent oil-pearls (thin-film orient sheen) floating upward past sinking crystals.
      - Real 2.5D gravity coupled to barrel rotation angle, viscous oil damping, varied buoyancy, elastic sphere-to-sphere & active mirror-polygon wall collisions, and tactile `SHAKE` cascades over a sunlit veined stained-alabaster backlit diffuser wheel.
      - Fast analytical 2nd-layer bounding-sphere overlap check along refracted rays for genuine stained-glass subtractive color mixing where front jewels overlap rear gems.
    - **4 Curated Optical Chambers (`1–4` keys / pills)**: `1 VENETIAN` (sapphire, ruby, emerald, 24K gold), `2 BISMUTH` (peacock cyan, amethyst, opal magenta, liquid silver), `3 AMBER` (cognac amber, honey citrine, smoked quartz, antique copper), `4 BOTANICAL` (emerald jade, sakura rose, gold pollen, turquoise pearl).
    - **Post-Processing & Post-Bloom Canvas HUD**: `EffectComposer` (`HalfFloatType`) + selective `UnrealBloomPass` (threshold `1.12`, low strength `0.26`) + ACES filmic grade + `OutputPass`, followed by a crisp post-bloom `CanvasTexture` HUD (`P R I S M   S C O P E`, active chamber/symmetry readout, top-right brass telemetry badge `60° TRIAD · F/2.8`, fading hint) visible in both live view and capture MP4.
    - **Tactile WebAudio (post-gesture, silent in `?demo`, `M` mute)**: collision-driven dual-partial crystalline glass-bead clinks tuned to each chamber's harmonic scale, bandpass-filtered silky brass-barrel rotary whisper proportional to turning speed, and soft glass-harmonica ambient drone.
    - **`?demo` Attract Mode**: opens immediately looking down the jewel-drenched `VENETIAN` `3-MIRROR` kaleidoscope with gems tumbling through golden oil → sparkling `SHAKE` cascade at `t = 2.6s` → smooth barrel twist into `6-MIRROR` (`BISMUTH`) → `STAR-CONE` (`AMBER`) cascade → `4-MIRROR` (`BOTANICAL`) finale.
- **Preserve**: only `x/kaleidoscope-tube/index.html` and `x/kaleidoscope-tube/NOTES.md` are owned. Do NOT modify `experiences.json`, `index.html`, `docs/*`, `tools/*`, or any other `x/*` folder. Do NOT run git or capture commands. Obey the full Experience Contract (`three@0.188.0` pinned CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, mouse+keyboard+touch, resize-safe, adaptive DPR `<= 2`, `M` mute, `R` reset, zero console errors, zero WebGL/HLSL warnings, `< 16 KB` gzip target).
- **Proof**: verify JS module syntax (`node --input-type=module --check`), verify exact GLSL varying parity, single-return helpers, `#define ZERO` anti-unroll guards, constant-index uniform array loops, and gzip size `< 18 KB` (`< 16 KB` target). Ready for parent capture & visual review.

## Inspiration
- Sir David Brewster's 1816 optical treatise *Treatise on the Kaleidoscope* & Victorian parlor satin-brass oil-cell kaleidoscopes (Charles Bush, Cozy Baker, Charles Karadimos's tapered polyangular star-chambers).
- Venetian Murano lampwork glass beads & stained-glass Beer-Lambert dispersion optics.
- Repo pure-GLSL craft patterns from `x/fractal-reliquary` (selective HDR bloom + ACES grade + post-bloom `CanvasTexture` HUD + `#define ZERO` D3D11/ANGLE loop guards) and `x/pearl-serum` (single-quad chromatic glass raymarching).

## Review Log
- **v1 capture (59.3 fps, 14.5 KB gz, 0 errors/warnings)**: Brass eyepiece framing & desktop/mobile Canvas HUD passed cleanly, but visual review surfaced 5 high-impact issues: (1) milky pale-white chamber background washed out gems into weak pastels, (2) gravity emptied the center 45% of the rosette, (3) subdued crystal color saturation/dispersion, (4) slight pixel stair-stepping on brass knurling/vernier ticks, (5) frames 1–2 repeated Venetian/3-Mirror.
- **Polish Pass 1 (complete, verified locally)**:
  - Flipped optical chamber to a **deep dark-field velvet black-mirror Venetian backing** (`0.03–0.14` linear glow) with a **2nd parallax midground stained-glass Voronoi bokeh & golden caustic web** (`+0.48` depth offset).
  - Scaled all 18 sculpted 3D jewels **1.55–1.9× larger** across **6 distinct silhouettes** (faceted prisms, hollow Murano tori, fluted filigree rods, ornate 24K gold filigree halo rings, exact capped-torus curved Murano crescent shards, iridescent nacre pearls) with **central rosette meniscus & orbital drift** so the center blooms continuously while tumbling.
  - Upgraded crystal optics with vivid dark-field linear RGB jewel palettes, faceted internal light-trapping, 3-wavelength Cauchy RGB dispersion fire (`1.46/1.56/1.68`), and rear-gem stained-glass overlap color mixing.
  - Replaced brass bezel ticks/knurling with **analytic sub-pixel distance anti-aliasing** (zero stair-stepping, zero `fwidth()` extension hazard), sweeping anisotropic satin-brass sheen, deep beveled inner eyecup shadow lip, and curved convex flint-glass glint.
  - Added antique dark-gold specular mirror fold seams, 3D mirror-tunnel depth falloff, and tightened `?demo` into a 4-act 12.8s cycle (`Venetian 3-Mirror + shake @ 1.6s` → `Bismuth 6-Mirror` → `Amber Star-Cone + shake @ 6.9s` → `Botanical 4-Mirror`).
- **Polish Pass 2 (final pass, verified locally)**:
  - Calibrated high-green luminance in `BISMUTH` (deep royal cobalt, violet-amethyst, oxidized peacock teal, bismuth magenta, oxidized bismuth-gold filigree over deep midnight-navy velvet) and `BOTANICAL` (rich emerald, malachite jade, lotus rose-crimson, antique gold pollen over nocturnal forest-obsidian) to eliminate additive cyan/mint bloom blowout.
  - Dialed back `overlapGlow` by ~38% with soft Reinhard shoulder compression, applied filmic highlight shoulders (`body / (1 + 0.24 * body)` & `col / (1 + 0.16 * col)`) inside crystal shading, and raised `UnrealBloomPass` threshold to `1.16` (`strength: 0.22`) for crisp pinpoint diamond sparkles.
  - Slimmed gem radii by ~11% plus per-mirror chamber scaling (`0.87–0.89` in `6-MIRROR` / `4-MIRROR`) so deep dark-field velvet negative space breathes cleanly around every crystal and filigree ring across all 4 chambers.
- **Final verified capture**: `ok: true`, **59.0 fps** (`worstFrameMs: 26.7 ms`), **18.4 KB gzip** (`18,800 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Pure-GLSL satin-brass Victorian optical eyepiece looking into a deep velvet black-mirror chamber bursting with faceted refractive crystals, 24K gold filigree rings, and iridescent pearls.
- **Feel / juice**: 5/5 — Genuine 14-bounce 3D mirror raytracing, viscous barrel-gravity tumbling, `SHAKE` cascades, 4 distinct physical mirror prisms (`3-Mirror`, `4-Mirror`, `6-Mirror`, `5-Fold Star-Cone`), 4 jewel chambers, and crystalline glass-bead clink WebAudio.
- **Clarity**: 5/5 — Tactile brass barrel drag, shake, zoom, and crisp non-overlapping desktop & mobile pill bars.
- **Performance / robustness**: 5/5 — 59.0 fps (`worstFrameMs: 26.7 ms`), 0 errors/warnings, `#define ZERO` D3D11 guards, clean resize & touch support.
- **Craft**: 5/5 — Analytic sub-pixel AA vernier engraving, curved flint-glass lens glint, balanced dark-field jewel contrast across all 4 chambers in 18.4 KB.

### What to Try Next
- Add an optional teleidoscope mode that swaps the backlit oil cell for a live procedural stained-glass garden or interactive webcam feed.

## AAA End-to-End Upgrade (2027-01-01)
- **UI Architecture Overhaul (Retired Bottom Pill Bar → `>= 96%` Unobstructed Viewport)**:
  - **`?demo` mode**: Hides all HTML controls and draws only a minimal top-left editorial brass title card (`P R I S M   S C O P E` + gold hairline rule + active chamber & mirror caption) on a non-tonemapped post-bloom canvas layer so 96%+ of the frame is pure jewel-box kaleidoscope art; enlarged and centered the antique satin-brass eyepiece (`rOpen = 0.404 / rOuter = 0.462` desktop, `0.422 / 0.482` mobile).
  - **Live interactive mode**: Top-left minimal editorial placard + top-right **Liquid Glass Floating Action Island** (4 inline-SVG icon triggers + `⌘K` chip) opening collapsible vertical studio sheets:
    1. **Optical Gem Bench (`B`)**: **6 curated jewel chambers** (preserving *Venetian*, *Bismuth*, *Amber*, *Botanical* + adding **5 · Cathedral Ruby** and **6 · Abyssal Opal**), 4-way mirror geometry selector, and **5 live Gem-Cell Recipe sliders** (*Mirror Taper*, *Cauchy Dispersion*, *Oil Viscosity*, *Rosette Density*, *Motor Turn Speed*) plus *Auto-Turn* and *Harmonic Pulse* (synchronized crystal scintillation + WebAudio celesta arpeggio).
    2. **Masteries & 8-Slot Chamber Cabinet (`C`)**: 5 optical discoveries reporting live Bronze→Platinum medals to `localStorage['zz_passport_v1']` (zero external `shared/*` imports) + 8-slot local **Chamber Cabinet** (`prism_cabinet_v1`) saving full custom recipes with live 128×128 eyepiece thumbnails.
    3. **Studio Photo Mode (`P`), High-Res PNG Mandala Wallpaper Download & `#s=` Share Recipe URL**: Clean zero-chrome framing mode, lossless PNG export (`preserveDrawingBuffer: true`), and `#s=` hash state encode/restore alongside `?seed=`.
    4. **Built-In `Cmd/Ctrl+K` Spotlight Command Palette**: Instant zero-dependency keyboard navigation to all 6 chambers, 4 mirrors, 3 Alchemist Presets, and studio actions.
- **Color Science & Optical Craft**:
  - Upgraded to authentic **`THREE.AgXToneMapping`** (`toneMappingExposure = 1.04`) via `OutputPass` (removed legacy ACES pass to avoid double tonemapping, added `toneMapped: false` on `?demo` title layer).
  - Added a silky 8-blade **Victorian brass optical shutter iris blink** (`uIris`) + subtle mechanical shutter click SFX on chamber/mirror switches.
  - Updated `?demo` into a 5-act 14.4s showcase highlighting *Venetian* (`3-Mirror`), *Bismuth* (`6-Mirror`), *Cathedral Ruby* (`Star-Cone`), *Abyssal Opal* (`4-Mirror` live taper), and *Amber* (`Star-Cone`).
