# Aether Cathedral (`aether-cathedral`) — Notes

A zero-polygon, pure-math **GLSL Raymarched Non-Euclidean Fractal Gothic Cathedral & Interactive Harmonic Light Sanctuary** (**18.22 KB gzipped**): linear HDR `THREE.AgXToneMapping` pipeline (`HalfFloatType` composer + `1.24` threshold crisp bloom), infinite fluted Gothic colonnades, pointed ogival vault ribs with glowing keystone runes, recursive Menger-carved stonework & Cook-Torrance GGX hammered-gold filigree, IGN-dithered crepuscular volumetric god-rays with sparkling incense motes, 1-bounce raymarched inlaid marble reflections, up to **8 bouncing resonant light orbs** casting dynamic colored light bounces and weaving analytic **glowing harmonic resonance arcs**, audio-reactive vault resonance (`connectAudioReact`), **Editorial Museum Placard + `ninja-keys` (`⌘K`)** command palette, **4 Sanctuary Trials** (`mountLabMissions`), **Studio Capture + Sanctuary Snapshot Cabinet** (`mountStudioToolbar`), and synthesized WebAudio Cathedral Pipe-Organ + 3.4s Convolution Reverb.

## Brief (Change / Preserve / Proof)
- **Change (owned paths — strict parallel isolation)**: Upgraded `x/aether-cathedral/index.html` and `x/aether-cathedral/NOTES.md` to AAA quality.
  1. **Rendering & Raymarched Shader Craft (`AgXToneMapping` + Volumetric Dust Shafts + GGX Fresnel Depth + 8 Orbs + Harmonic Arcs + Audio Reactivity)**:
     - Upgraded from `NoToneMapping`/manual Reinhard to true linear HDR `WebGLRenderTarget(HalfFloatType)` → `UnrealBloomPass` (threshold `1.24`, strength `0.24`) → `OutputPass` with **`THREE.AgXToneMapping`** (`exposure: 1.00`), recalibrating all 4 Sacred Realms (`OBSIDIAN GOLD`, `SOLAR NAVE`, `JADE SANCTUM`, `AETHER CRYSTAL`) in true linear radiance for deep jewel chiaroscuro without orange/amber haze washout.
     - Added energy-conserving Cook-Torrance GGX microfacet specular (`ggxSpec`) + Schlick Fresnel + procedural surface micro-relief bump on stone, hammered gold, and marble veins.
     - Expanded to **8 active bouncing resonant light orbs** (with pointed-arch vault ceiling envelope and colonnade pier ricochet physics) casting real colored light bounces + soft multi-orb compression, plus **4 analytic ray-to-segment glowing harmonic arcs** connecting nearby chained orbs.
     - Enriched crepuscular volumetric god-rays with Mie forward-scattering phase and sparkling incense dust motes, plus audio-reactive traveling gold filigree & stained-glass rose mandala resonance (`uAudioPulse`, `uAudioBass`, `uAudioWave`).
     - Added critically-damped spring look camera + subtle FOV breathing on orb casts, harmonic chain links, and audio beats.
  2. **Editorial Museum Placard + `ninja-keys@1.2.2` (`⌘K`) Command Palette**:
     - Completely removed the legacy 2D canvas bottom-pill HUD (`hudCanvas`/`hudCtx`/`hudBtns`).
     - **`?demo` mode**: 97% unobstructed SDF cinema with ONLY the Georgia serif top-left placard (`AETHER CATHEDRAL` + hairline rule + active realm subtitle; zero buttons).
     - **Normal play**: sleek top-right `⌘K Commands` chip opening `ninja-keys@1.2.2` with commands for all 4 Sacred Realms, Cast Harmonic Orb Burst (`Space`), Toggle Auto-Flight / Free Drift (`F`), Focal Length presets (`28mm Wide`, `42mm Cathedral`, `65mm Telephoto`), Toggle Pipe Organ Audio (`M`), Photo Mode (`P`), and Reset (`R`), plus an auto-fading bottom hint and subtle top-right Choir Resonance readout.
  3. **AAA Gameplay Depth — Harmonic Orb Resonance Chaining & Sanctuary Trials**:
     - Orbs ricocheting off the floor, pointed vault arches, and fluted piers trigger tuned D-Dorian pipe-organ & crystalline bell intervals; nearby orbs form glowing harmonic arcs, build chain multipliers (up to `×8 CHAIN`), accrue Choir Resonance Score reported to `gallery-bridge.js` (`reportScore` with Bronze–Platinum medals), and drive **4 Sanctuary Trials** via `mountLabMissions` styled cleanly at bottom-left:
       - *First Resonance* (cast 3 bouncing light orbs into the nave)
       - *Cathedral Choir* (sustain 6+ active glowing orbs simultaneously)
       - *Pilgrim of Four Realms* (morph through all 4 sacred architectural realms)
       - *Deep Nave Passage* (glide 60+ meters through the infinite fractal vaults)
  4. **Full Platform Integration (`shared/*`)**:
     - `../../shared/gallery-bridge.js` (`reportScore` + automatic passport visit tracking).
     - `../../shared/audio-react.js` (`connectAudioReact` positioned cleanly under top-left placard with `.zz-ar-menu { left: 0 !important }` so dropdown opens inward; beat-synced filigree waves, rose mandala halo pulses, and polite organ drone ducking when external music is active).
     - `../../shared/studio-capture.js` (`mountStudioToolbar` at `bottom-right` + `decodeStateHash` `#s=` shareable state URLs, live `FOV` via proxy `PerspectiveCamera` driving `uFocal`, live `EXP` via `renderer.toneMappingExposure`, Photo Mode `P`, PNG/WebM capture, and **Sanctuary Snapshot Cabinet** calling `composer.render()` pre-thumbnail for crisp non-black saved view cards).
  5. **14s `?demo` Polish**:
     - Choreographed unobstructed 14s architectural fly-through morphing smoothly `OBSIDIAN GOLD` → `JADE SANCTUM` → `AETHER CRYSTAL` with live bouncing orbs and harmonic arcs visible from frame 1.
- **Preserve**: Strict parallel isolation — touched ONLY `x/aether-cathedral/index.html` and `x/aether-cathedral/NOTES.md`. Did not touch `experiences.json`, `docs/*`, `shared/*`, `tools/*`, or any sibling folder, and ran neither `tools/capture.mjs` nor `git`. Preserved zero-polygon pure-math compactness (`18.22 KB <= 25 KB` gzip), zero `PCFSoftShadowMap`, guarded GLSL divisions (`max(..., 1e-5)`), `<link rel="icon" href="data:,">`, `window.__ready = true`, mouse + keyboard + touch + pinch + resize safety.
- **Proof**:
  - `node --check` on extracted `<script type="module">`: **exit 0 (`OK`)**.
  - Own-code size: **18.22 KB gzipped** (`18,655 B` gzip / `52,462 B` raw) — well under the `25 KB` budget.
  - Static invariant audit: `PCFSoftShadowMap: false`, `AgXToneMapping: true`, `hudCanvas: false`, `ninja-keys@1.2.2: true`, all 4 `shared/*` modules wired, every non-constant GLSL division guarded with `max(..., 1e-5)` / `max(..., 1.0)` / `max(..., 0.2)`.
  - Live headless Chrome Playwright playtest (`?demo 1280×720`, interactive play `1280×720`, mobile portrait `390×844`):
    - **0 console errors, 0 page errors** across all 3 sessions.
    - Mathematical bounding-box audit: **0 overlaps, 0 clipped elements** on `?demo` (`1280×720`), normal play (`1280×720`), and mobile portrait (`390×844`).
    - Verified visually across 2 polish passes: `OBSIDIAN GOLD`, `SOLAR NAVE`, `JADE SANCTUM`, `AETHER CRYSTAL`, glowing harmonic orb arcs, `ninja-keys` modal, `SANCTUARY TRIALS` drawer (`3/4 PASSED` auto-verified live), `STUDIO CAPTURE` popover (`FOV`, `EXP`, `Copy Share Link`, live saved Display Cabinet thumbnail `200×112` / `9,847 B` JPEG), `Photo Mode (P)` toggle, and `Sync Audio` live Test Beat (`data-active="1"`).

## Review Log — AAA Overhaul (2027-01-01)

### Overhaul Pass 1 — Visual Catch (Critical Linear HDR / GGX Calibration)
- Initial linear HDR conversion into `OutputPass` (`AgXToneMapping` + sRGB lift) paired with raw un-normalized `D_GGX` caused severe highlight spikes (`>200` linear) that blew `UnrealBloomPass` across the nave on `SOLAR NAVE` and multi-orb bursts, while self-emissive Menger edge lines read flat in shadow.
- **Fixes Applied**:
  1. Replaced raw `D_GGX` with full energy-conserving Cook-Torrance microfacet specular (`D * G / max(4 * ndv * ndl, 1e-4)` capped at `10.0`, `a >= 0.045`).
  2. Recalibrated all 4 realms to true linear-space albedos (`stone 0.022–0.165`, `fog 0.002–0.0075`), set `exposure = 1.00`, raised bloom threshold to `1.24` (`strength = 0.24`), and added soft multi-orb compression (`orbSum * 1.15 / (1 + orbSum * 0.28)`).
  3. Made carved Menger gold filigree physically metallic (`emis` subtle & reactive on audio/orb waves) and sharpened the distant stained-glass Gothic Rose Mandala + volumetric dust shafts.
  4. Capped displayed/scored harmonic chain count to `min(pairs.length, 7)` (`×2`..`×8 CHAIN`) for readable, balanced feedback.

### Overhaul Pass 2 — Final Polish
- Tightened close-range orb halo falloff (`exp(-d*d*215)` core, `exp(-d*6.6)*0.21` halo) so clustered burst orbs stay sharp jewel spheres instead of overlapping haze clouds.
- Strengthened multi-layer dark text-shadow under `.placard` and `#choir-hud` for crisp typography even over bright platinum/gold arches.
- Trimmed shader ALU cost (`78` primary steps, `4`-tap AO, `18`-tap soft shadow, `20`-tap IGN volumetric shafts, lighter reflection-bounce stone detail) while preserving identical visual depth.
- Confirmed live Display Cabinet snapshot thumbnail capture (`200×112` real cathedral JPEG), live `Test Beat` audio reactivity, and zero UI collisions on `1280×720` and `390×844`.

## Final Rubric Scores (AAA Overhaul)
- **Hook in 5 s**: **5 / 5** — Instant chiaroscuro obsidian-and-gold Gothic vaults under `AgXToneMapping`, razor-sharp stained-glass rose mandala, diagonal volumetric dust shafts, mirror marble reflections, and jewel orbs crackling with glowing harmonic arcs in 97% unobstructed cinema.
- **Feel/juice**: **5 / 5** — Critically-damped spring look + FOV breathing, 8 bouncing resonant orbs with pier/arch ricochets & glowing harmonic arcs, real-time 4-realm morphing, audio-reactive filigree waves, and 3.4s convolution-reverb pipe organ + harmonic chimes.
- **Clarity**: **5 / 5** — Clean Editorial Museum Placard, intuitive `⌘K` `ninja-keys` command palette, bottom-left Sanctuary Trials drawer, bottom-right Studio Capture + Cabinet, and zero corner collisions on desktop & mobile.
- **Performance/robustness**: **5 / 5** — 0 console/page errors, **18.22 KB gzip**, zero polygons, zero external assets, guarded GLSL math, adaptive DPR safeguard, full mouse/touch/pinch/keyboard support.
- **Craft**: **5 / 5** — True linear HDR Cook-Torrance GGX + `AgXToneMapping` material richness with zero orange/amber washout across all 4 realms and bespoke obsidian-gold platform integration.
- **Average**: **5.0 / 5.0** — **AAA OVERHAUL COMPLETE** (ready for capture & integration by coordinator).

## Interesting Techniques Discovered / Created
1. **Analytic Ray-to-Segment Undulating Harmonic Arcs**: Computing closest ray-to-segment distance between paired bouncing orbs in ~10 FLOPs (guarded with `max(..., 1e-5)`), modulated by `sin(u * PI)` endpoint-pinned orthogonal waves, draws crackling energy arcs occluded cleanly against the SDF depth buffer with zero extra draw calls or raymarching.
2. **Proxy `PerspectiveCamera` for Raymarch Studio FOV Sync**: Passing a lightweight `lensCam` (`PerspectiveCamera`) to `mountStudioToolbar` exposes its live `FOV` slider and syncs focal length presets (`28mm`/`42mm`/`65mm`) + spring FOV breathing directly into the raymarch `uFocal = 0.5 / tan(fov/2)` uniform and pointer-to-ray orb casting.
3. **Synchronous Pre-Snapshot Render for WebGL Display Cabinet Thumbnails**: Invoking `composer.render()` inside `getCabinetState()` guarantees crisp non-black Display Cabinet JPEG thumbnails without paying the runtime cost of `preserveDrawingBuffer: true`.
4. **Energy-Conserving Cook-Torrance GGX + Soft Multi-Orb Compression in Linear HDR**: Normalizing GGX with Smith `G / (4 * ndv * ndl)` and gently compressing stacked 8-orb irradiance keeps `AgXToneMapping` highlights jewel-sharp and saturated even during dense 8-orb Cathedral Choir bursts.
