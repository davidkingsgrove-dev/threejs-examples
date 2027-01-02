# Murano: Molten Glassblower (`glass-blower`)

## Brief — Change / Preserve / Proof (AAA Venetian Glasshouse Elevation — 2027-01-01)

- **Change (owned paths ONLY: `x/glass-blower/index.html`, `x/glass-blower/NOTES.md`, plus capture outputs `media/glass-blower.mp4`, `media/glass-blower.jpg`)**:
  - **Venetian Furnace & Crystal Craft (`THREE.AgXToneMapping`)**:
    - Upgraded renderer to **`THREE.AgXToneMapping`** (`exposure = 0.90`) with an AgX-calibrated fiery blackbody ramp (deep cherry-crimson limbs → blazing molten Venetian tangerine → incandescent honey-gold core) and dark-field Murano crystal optics (Cauchy RGB dispersive refraction, Beer-Lambert absorption, pinpoint micro-star 24k gold aventurine flecks, and deep jewel sapphire/ruby/emerald/ivory/*reticello* canes).
    - Upgraded hero workshop hard-surface geometry (oak workbench top/apron/legs, steel marver slab, furnace sill, cast-iron baffle doors, blowpipe yoke base, and brass jack blades/collars) to chamfered `RoundedBoxGeometry` paired with procedural firebrick & Venetian oak bump maps so firelight rakes realistically across mortar joints, wood grain, and metal bevels.
    - Added rising translucent **heat-shimmer convection motes** alongside drifting glowing furnace embers near the glory hole, deepened the crimson velvet plinth (`MeshPhysicalMaterial` velvet sheen) with **5-band prismatic spectral caustics**, and added a toggleable translucent holographic **Target Commission Ghost Silhouette** aligned directly to the blowpipe.
  - **Full Interactive Venetian Glassblowing Craft Loop**:
    - **Live Thermocouple Physics (`550°C` rigid crystal ↔ `1150°C` molten honey)**: Natural radiative cooling governs malleability; attempting to sculpt rigid crystal clinks cleanly and prompts a reheat.
    - **5 Tactile Glasshouse Tools**:
      1. **Reheat in Glory Hole (`H` / hold or rail button)**: Physically slides the entire spinning blowpipe & gather straight into the fiery arched brick furnace mouth, roaring flames/audio and reheating glass smoothly toward `1150°C`.
      2. **Blow Air (`Space` / hold or rail button)**: Inflates the molten parison with lung-whoosh + resonant pipe foley and a pulsing internal air-bubble glow.
      3. **Brass Shaping Jacks (`J` / direct drag on spinning glass)**: Projects the exact 3D pipe centerline to screen space for intuitive radial pinching/flaring and axial stretching at your exact contact station, with animated 3D brushed-brass jacks, hot contact glow ring, sizzle foley, and golden sparks.
      4. **Twist *Zanfirico* Canes (`T` / rail button / 4 clickable 3D frit trays)**: Spirals helical *filigrana* ribbons across **4 Artisanal Cane Palettes** (*Murano Cobalt & Gold*, *Venetian Ruby & Ivory*, *Lagoon Emerald & Gold*, *Clear Crystal Lattice* crossed *reticello* mesh) encoded in a live `48×3` RGBA `DataTexture`.
      5. **Anneal & Present on Plinth (`A`)**: Cracks the vessel off the blowpipe onto the crimson velvet pedestal, cooling smoothly into jewel-like crystal casting rainbow spectral caustics.
    - **4 Collector Commissions (`1–4`)**: *Venetian Amphora*, *Fluted Chalice*, *Swirl Decanter*, and *Freeform Studio* with live **Silhouette Match `%`**, **`localStorage` Masterpiece Star badges** (`murano_masterpieces_v2`, awarded at `≥ 85%` on anneal), and an **Auto-Craft Commission** director.
    - **1-Click Studio Photo PNG (`P`)** (clean HUD-free studio render download + shutter flash/SFX), **Audio Mute (`M`)**, and **Fresh Gather Reset (`R`)**.
  - **AAA UI Archetype (Krea / Runway Minimal Floating `Lucide` Rail — Bottom Pills Retired!)**:
    - Completely retired the legacy dark bottom-pill bar!
    - Loaded **`lucide@0.469.0/+esm`** for crisp SVG icons across a slender smoked-bronze left vertical **Glasshouse Tool Rail**, minimal top-left serif `M U R A N O` editorial lockup + fading whisper hint, compact top-right **Pyrometer `°C` + Match `%` hairline** chip, and a **collapsed-by-default Studio & Commissions glass popover** (`[hidden] { display: none !important; }`) leaving **`93.1%` desktop / `93.5%` mobile unobstructed** on load.
    - **`?demo` Mode (`body.demo .ui-shell { display: none !important; }`)**: Hides all HTML controls cleanly; renders only a refined top-left editorial `M U R A N O` title + live phase/temperature hairline in the post-bloom canvas overlay across a 14s cinematic cycle (immediate glowing inflation → Cobalt & 24k Gold twist → angled brass-jacks amphora sculpting right at the 5.6s poster → annealed crystal on crimson velvet plinth with rainbow caustics).
- **Preserve**:
  - Zero edits outside `x/glass-blower/index.html` and `x/glass-blower/NOTES.md` (no `experiences.json`, `docs/*`, root `index.html`, `shared/*`, `tools/*`, or other `x/*` changes; zero `git` or `agentapi` calls).
  - Full `AGENTS.md` contract: single zero-build `index.html`, pinned `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true`, `THREE.PCFShadowMap`, `performance.now()`, constant light counts, `renderer.compile(scene, camera)` at boot, gesture-gated WebAudio (silent in `?demo`), responsive desktop + `390×844` mobile, `htmlGzip ≤ 30.0 KB`, `0` errors/warnings.
- **Proof**:
  - `node tools/capture.mjs glass-blower --seconds 14` (exit 0; inspected `tmp/glass-blower.capture.json`, `media/glass-blower.jpg`, and all 4 `tmp/review/glass-blower_*.jpg`).
  - Live non-`?demo` Playwright playtest (`aaa_glass_playtest.mjs`, `channel: 'chrome'`) across `1280×720` desktop and `390×844` mobile driving Space blow, Brass Jacks drag-shaping, H glory-hole reheat slide, T cane twist, Studio popover open, Commission & Palette switching, Auto-Craft → Anneal Masterpiece Star persistence (`{"chalice":98}`), Photo PNG download (`P`), Mute (`M`), Freeform (`4`), and Reset (`R`) — visually inspected all desktop & mobile screenshots with `0` errors and `0` warnings.

## Inspiration

- Venetian Murano *fornace* glassblowing ateliers, traditional *zanfirico* / *reticello* *filigrana* cane work, and dark-field museum glass photography.
- Krea / Runway minimal canvas-first floating smoked-bronze studio UI paired with physical thermocouple & silhouette-matching craftsmanship.

## Review Log (AAA Upgrade Passes)

### AAA Build v1 (Capture + Live Desktop/Mobile Playtest)
- Metrics: `ok: true`, `fps: 52.7`, `worstFrameMs: 71.3 ms`, `htmlGzip: 32,417 B (31.7 KB)`, `0 errors / 0 warnings`, `unobstructed: 93.1% desktop / 92.0% mobile`, `storage: {"chalice":98}`.
- Candid r/threejs critique:
  1. **Critical — `AgXToneMapping` pastel washout**: Default `exposure = 1.06` + bright RGB values caused AgX's inset desaturation matrix to push molten glass toward pale peach, annealed crystal canes toward dusty lavender/buttercream, and velvet caustics toward flat white.
  2. **Critical — `htmlGzip` slightly over cap (`31.7 KB > 30.0 KB`)** and `powerPreference: 'high-performance'` omitted on `WebGLRenderer`, leaving FPS at `52.7`.
  3. **High — Mobile `390×844` top header subtitle collision**: `VENETIAN GLASSHOUSE · CHALICE` clipped under the left edge of the top-right Pyrometer chip.
  4. **Medium — Parked brass jacks clipping right-hand frit trays** during annealed orbit, and early demo frame (`t ~ 1.8s`) over-inflating into a pale balloon before canes swirled.

### AAA Polish Pass 1 (Capture + Live Desktop/Mobile Playtest)
- Metrics: `ok: true`, `fps: 59.1`, `worstFrameMs: 25.5 ms`, `htmlGzip: 29,786 B (29.1 KB)`, `0 errors / 0 warnings`, `unobstructed: 93.1% desktop / 93.5% mobile`.
- Fixes verified visually across all 5 capture frames + 6 desktop/mobile screenshots:
  - Calibrated `THREE.AgXToneMapping` at `exposure = 0.90`, deepened crimson velvet plinth (`0x26040a` + sheen), sharpened 5-band chromatic rainbow caustics without whiteout, and drove saturated jewel crystal pigments — annealed crystal & velvet caustics transformed into museum-grade clarity!
  - Fixed mobile `390×844` header cleanly (`MURANO / CHALICE` with generous separation from Pyrometer), parked resting brass jacks cleanly behind right trays (`[2.98, -1.45, -0.92]`), restored `powerPreference: 'high-performance'` (`59.1 fps`, `0` warnings), and tightened code cleanly below `30 KB` gzip.
- Remaining eagle-eyed polish catches:
  1. **High — Slight coral-salmon cast on hot molten glass**: High red-to-green blackbody ratio + additive blue cane bleed while molten (`1062°C`) shifted hot orange-blue overlaps toward salmon-peach.
  2. **Medium — Blocky square 24k gold aventurine grid cells** visible along diagonal gold ribbons on close-up.

### AAA Polish Pass 2 (Final Capture + Live Desktop/Mobile Playtest)
- Metrics: **`ok: true`**, **`fps: 59.1`**, **`worstFrameMs: 28.1 ms`**, **`htmlGzip: 29,824 B (29.1 KB)`**, **`mp4Bytes: 2.43 MB`**, **`gifBytes: 2.51 MB`**, **`0 errors / 0 warnings`**, **`unobstructed: 93.1% desktop / 93.5% mobile`**, **`storage: {"chalice":98}`**, **`photoDownload: murano-chalice-255C.png`**.
- Surgical fixes verified visually:
  - Re-tuned `blackbody()` green ratios & glory-hole core for `AgXToneMapping` and switched molten-state pigment interaction to physical optical absorption (`mSurf * (0.20 + vec3(r*0.72, g*0.68, b*0.38))`) — yielding blazing liquid honey-gold & Venetian tangerine glass framed by glossy dark sapphire ribbons with zero salmon cast!
  - Replaced square `floor()` gold cells with radial micro-star pinpoint diamond sparkle noise (`smoothstep(0.34, 0.04, length(fract(gP) - 0.5))`).
- **Final Rubric Scores**:
  - **Hook in 5 s**: **5.0 / 5** — Instant Venetian glassworks cinema: fiery glory-hole furnace with drifting embers & heat shimmer, spinning `1085°C` glowing gather inflating & twisting Cobalt/24k-Gold canes in the first 2 seconds, angled brass jacks pinching a fluted Amphora with sparks right at the 5.6s poster, annealing into jewel-clear crystal with rainbow velvet caustics.
  - **Feel / juice**: **4.9 / 5** — Physical blowpipe slide into the roaring glory hole (`H`), internal breath-glow inflation (`Space`), exact centerline-projected direct brass-jacks sculpting (`J`/drag), 4 artisanal *zanfirico* palettes (`T`/3D trays), holographic Commission ghost guide + Auto-Craft + Masterpiece Star celebrations, 1-click Photo PNG (`P`), and multi-layer procedural WebAudio.
  - **Clarity**: **4.9 / 5** — Krea/Runway smoked-bronze `Lucide` vertical tool rail with hover keycap tooltips, compact corner Pyrometer `°C` + Match `%` hairline, collapsed Studio & Commissions popover (`>93%` unobstructed on desktop and `390×844` mobile), and pure clutter-free `?demo` editorial title overlay.
  - **Performance / robustness**: **4.9 / 5** — `59.1 fps`, `28.1 ms` worst frame even on integrated AMD Radeon GPU, `29.1 KB` gzip (`<= 30 KB`), zero per-frame allocations on the `4,802`-vertex double-walled mesh, `0` console/WebGL errors or warnings across desktop & mobile playtests.
  - **Craft**: **5.0 / 5** — AgX-calibrated molten honey-gold blackbody, pinpoint 24k gold aventurine flecks, chamfered `RoundedBoxGeometry` + bump-mapped firebrick/oak workbench, true *reticello* crystal lattice & *lattimo* ivory canes, deep royal crimson velvet plinth with vivid prismatic spectral caustics.
  - **Average**: **4.94 / 5** — Status: **`shipped`**.

## Interesting Things Discovered / Created

1. **Calibrating Blackbody & Jewel Pigments for `THREE.AgXToneMapping`**: Because AgX applies a high-luminance inset desaturation matrix, red-heavy blackbody peaks (`R >> G`) shift toward coral-peach and bright additive RGB caustics wash to white. Lowering exposure to `0.90`, elevating the blackbody green ratio (`G ≈ 0.55–0.62 R` in the core), treating molten pigment canes as physical optical absorbers rather than additive layers, and clamping caustic peak luminance to `1.25` unlocks AgX's true strength: fiery liquid honey-gold cores without ugly ACES yellow clipping and ultra-deep jewel sapphire/ruby/emerald crystal refraction.
2. **3-Row `48×3` Profile `DataTexture` for Full Venetian *Filigrana* Variety**: Adding a third 192-byte texel row (`Ivory Lattimo`, `Reticello Lattice`) lets a single dual-pass crystal shader seamlessly blend *Cobalt & 24k Gold*, *Venetian Ruby & Ivory*, *Lagoon Emerald & Gold*, and *Clear Crystal Lattice* diamond *reticello* threads with zero draw-call overhead.
3. **Screen-Projected Centerline Direct Sculpting**: Projecting `PIPE_TIP_X + u * vesselLen` through the active camera matrix gives exact screen-space radial pinch/flare polarity at any orbit angle or portrait/landscape aspect ratio, making direct drag sculpting with 3D brass jacks feel immediately natural on both desktop mouse and `390×844` touchscreens.
