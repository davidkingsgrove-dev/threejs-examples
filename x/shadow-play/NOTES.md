# Shadow Play — Notes

## Change / Preserve / Proof
- **Change**: Built single-file, zero-build-step Three.js spatial shadow-puzzle `x/shadow-play/index.html` inspired by *Shadowmatic* and gallery shadow-art installations. Features 7 procedural silhouettes (**Rabbit**, **Flying Bird**, **Teapot**, **Vintage Key**, **Sitting Cat**, **Rocket**, **Chess Knight**), exact spotlight-frustum extruded bevelled bronze/clay/brass sculptural blocks at randomized depth offsets, real-time soft `PCFShadowMap` shadow on silky lime-washed Venetian plaster, enclosed moody museum chamber with dynamic engraved brass exhibit plaque, toggleable chalk target silhouette outline, offscreen 64×64 live shadow-vs-target IoU matcher (`idIoU = 1.0000` across all 7 silhouettes), proximity warmth aura + WebAudio singing-bowl tension shimmer, stained-glass jewel-tone solve flood + rising bokeh embers + harmonic chime, trackball drag + 2-finger twist roll + keyboard controls (`Arrows`/`WASD`, `Q`/`E`, `H`, `O`, `R`, `N`/`Space`, `M`), deterministic `?seed=` shuffle & scramble, CanvasTexture museum HUD (visible in capture video), responsive desktop (`1280×720`) and portrait mobile (`390×844`) framing with bottom pill dock, and a 12 s `?demo` choreography solving 2 puzzles seamlessly.
- **Owned paths**: `x/shadow-play/index.html`, `x/shadow-play/NOTES.md` (capture wrote `media/shadow-play.*` and `tmp/shadow-play.*`).
- **Preserve**: Left `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, and all other `x/*` folders untouched. No git or agentapi commands run.
- **Proof**:
  - `node tools/capture.mjs shadow-play` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `fps: 59.1`, `worstFrameMs: 37.1`, `htmlGzip: 22225` bytes / `21.7 KB`, `mp4Bytes: 704504`, `gifBytes: 1035971`).
  - Inspected `media/shadow-play.jpg` and all 4 `tmp/review/shadow-play_*.jpg` frames after v1, Polish Pass 1, and Polish Pass 2.
  - Ran live Playwright verification (no `?demo`) at `1280×720` and `390×844` verifying drag, `Q`/`E`, arrows, `H`, `O`, `R`, `N`, `M`, `?seed=42` determinism (`seedMatch: true`), and exact `silAudit`:
    - `rabbit`: `startMatch 0.402`, `idIoU 1`, `flipY 0.416`, `flipX 0.359`
    - `bird`: `startMatch 0.233`, `idIoU 1`, `flipY 0.253`, `flipX 0.262`
    - `teapot`: `startMatch 0.360`, `idIoU 1`, `flipY 0.521`, `flipX 0.552`
    - `key`: `startMatch 0.224`, `idIoU 1`, `flipY 0.032`, `flipX 0.056`
    - `cat`: `startMatch 0.189`, `idIoU 1`, `flipY 0.301`, `flipX 0.305`
    - `rocket`: `startMatch 0.187`, `idIoU 1`, `flipY 0.238`, `flipX 0.233`
    - `knight`: `startMatch 0.300`, `idIoU 1`, `flipY 0.606`, `flipX 0.547`
  - Deleted temporary Playwright scripts and screenshots from `$env:TEMP` after inspection.

## Inspiration
- *Shadowmatic* (Triada Studio) — tactile suspended sculpture rotating under a single moody lamp until chaos snaps into an iconic shadow.
- Tim Noble & Sue Webster / Kumi Yamashita museum shadow installations — warm smoked plaster, raking spotlight beam, negative-space reveal surprise.

## Review Log

### v1 Critique (candid r/threejs pass)
1. **Poster double-shadow bug (Critical)**: `media/shadow-play.jpg` (captured at 4.8 s) caught transition Phase 0 shrinking the dark Rabbit shadow inside a still-bright glowing outline.
2. **Hover-bob IoU drift bug (Critical)**: `sculptRoot.position.y` breathing shifted the live offscreen mask by ~1–2 px, pulling `idIoU` below `0.885` on thin silhouettes (`key: 0.710`, `rabbit: 0.856`, `teapot: 0.864`, `cat: 0.883`).
3. **Milky over-bloomed solve flood (High)**: Light plaster + bright pastel flood + `bloomPass.strength = 0.54` blew out Rabbit and Bird to washed-out white and produced glaring white specular dots on bronze caps.
4. **Gallery architecture flaws (High)**: Black pilaster cut behind the floating sculpture, far-left void gap, and `ceilRail` cut straight across `SHADOW PLAY` on mobile portrait.
5. **Artificial plaster arcs (High)**: `ctx.arc(...)` trowel strokes looked like compass wire arcs.
6. **Blank dark plaque (Medium)**: Wall plaque looked like an empty black rectangle.
7. **Dust motes too snowy near floor (Medium)** & **volumetric beam subtle**.

_v1 Rubric_: Hook 3.5 · Feel 3.5 · Clarity 4.0 · Perf 4.5 · Craft 3.0 → **Avg 3.7 / 5**.

### Polish Pass 1
- Pinned `sculptRoot.position` and `scale` inside `renderSculptOnlyMask()` → **1.0000 exact `idIoU` across all 7 silhouettes**.
- Rebuilt gallery as an enclosed warm smoked-taupe Venetian plaster chamber (removed bisecting pilaster and mobile-crossing `ceilRail`; added returning side walls).
- Replaced compass-arc plaster with multi-octave domain-warped lime-wash plaster.
- Converted wall solve flood to rich saturated stained-glass jewel tones blended directly over the dark shadow, raised bloom threshold to `0.94`, and toned down specular glare.
- Added dynamic CanvasTexture engraved brass exhibit plaque (`EXHIBIT 01` → reveals object name on solve).
- Tightened dust motes to spotlight cone and added animated volumetric shafts; tuned demo hold so Rabbit sits cleanly in glowing bloom at the 4.8 s poster timestamp, fading decal before shrinking on transition.

### Polish Pass 2
- Replaced blotchy patina texture on `SCULPT_MATS` with sleek museum linear brushed bronze & satin champagne brass (avoids mismatched `ExtrudeGeometry` cap UVs spotting).
- Nudged wall brass vertical inlay out past view edge (`x = ±7.6`).
- Balanced sculpture-only rim/key lights (`24`/`20`) so bronze bevels gleam without dark dead slabs or white glare blobs.
- Boosted volumetric cone clarity slightly (`0.23` outer / `0.17` inner), smoothed plaster contrast, and widened flanking brass rules around revealed titles (`RABBIT`, `FLYING BIRD`).

### Final Rubric (Pass 2)
1. **Hook in 5 s**: **4.8 / 5** — Instant museum drama, crisp abstract bronze sculpture → glowing amber Rabbit & cerulean Bird snaps cleanly inside the 12 s clip.
2. **Feel/juice**: **4.6 / 5** — Silky inertia trackball, 2-finger roll, breathing proximity halo & golden rim shimmer, rising bokeh embers, harmonic WebAudio singing-bowl chime & hall delay, engraved plaque reveal.
3. **Clarity**: **4.7 / 5** — Spaced museum serif HUD, hairline match bar with 88% snap tick, clean chalk toggle/hint pills, awesome portrait mobile vertical stacking (shadow above, thumb sculpture below).
4. **Performance/robustness**: **4.9 / 5** — `59.1 fps` (1280×720), `0` console errors, `0` warnings, `idIoU = 1.0000` on all 7 silhouettes, deterministic `?seed=`, graceful DPR auto-scale.
5. **Craft**: **4.6 / 5** — Moody smoked-taupe Venetian plaster, brushed foundry bronze & terracotta stoneware, stained-glass jewel reveals, engraved exhibit plaque, zero clutter.
**Average: 4.72 / 5 (`shipped`)**.

## Interesting Techniques Discovered / Created
- **Perspective-frustum ray extrusion**: Extruding 2D `THREE.Shape` silhouette parts (including real negative-space cutout holes like Teapot handle, Vintage Key bow, and Rocket porthole) and transforming each vertex `(x, y, z) → (x·k(z), y·k(z), z)` with `k(z) = (L_Z - z)/(L_Z - WALL_Z)` lets randomized-depth 3D floating blocks unite into a 100% perspective-exact cast shadow at identity while breaking into baffling abstract sculpture from off-angles (and causing `rotY = π` flips to drop sharply to `0.03–0.61` IoU!).
- **Self-baked dual-resolution offscreen mask (`512²` + `64²`)**: Rendering the sculpture once at identity with the spotlight's exact frustum `PerspectiveCamera` guarantees `1.0000` IoU agreement between shader chalk outline, stained-glass flood, and real-time `PCFShadowMap` shadow — provided idle hover bob is temporarily pinned to `(0, SCULPT_Y, SCULPT_Z)` during mask capture.
- **Shadow-preserving sculpture-only lighting**: Short-range `PointLight` fill/rim (`distance: 4.0–4.7 m`, cutting off cleanly before `WALL_Z = -4.5`) sculpts gleaming bronze facets without washing out the velvet cast shadow on the plaster wall.

## What to Try Next
- Optional multi-sculpture compound puzzles (two overlapping groups solving at different angles), subtle engraved shadow detail / inner relief patterns, or exporting a solved silhouette share card with `?seed=`.


## UI/UX, Mobile & Graphics Pass (2026-12-30)
- **Metrics**: `92,310` B raw / **`27.2 KB` gz** (`27,895` B) · **`58.5 fps`** (1280×720, RTX 5080, 0 errors).
- **Graphics**: Balanced bronze torso specular/bounce lighting; 4 gleaming museum **monofilament suspension wires** + brass ferrules; enlarged/brightened wall brass plaque; **Spotlight Gel Toggle** (`G` / `GEL`: *Warm Tungsten* / *Cool Museum* / *Film-Noir Venetian Blinds* gobo).
- **UI/UX & Mobile**: Fixed `triggerReset()` stale `100%` IoU bug; defaulted `outlineOn = false` to preserve puzzle discovery (`H`/`O` reveals chalk); unbound `Space` from Next (`Space` = gentle hint pulse, `N`/`→` Next, `P`/`←` Prev, `WASD`/wheel roll); stopped abrupt 2.8 s auto-advance (pulsing `NEXT →` CTA); throttled `readRenderTargetPixels` to every 4th frame; added fading mobile hint + **`↺`/`↻` Z-roll pills** (`>= 42–44 CSS px`, CSS-pixel HUD, `hudTex.dispose()`, safe-area inset); removed `window.__reverbBus`; fixed mute inversion; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
- **Pop-Culture Homages**: 3 bonus silhouettes (`01/10`): **The Bat-Signal**, **Forest Spirit / Totoro**, and **Origami Unicorn** (*Blade Runner*).

## AAA Upgrade Pass (2027-01-01)
- **Change / Preserve / Proof**:
  - **Change**: Replaced the legacy 2D canvas top-right pill row and bottom meter with an **Editorial Museum Placard** (top-left serif title, brass hairline rule, live match meter + snap tick, per-exhibit medal dot strip, score/best line), a **Minimal Lucide Corner Rail** (top-right, lazy-loaded `lucide@0.469.0/+esm`), a lazy-loaded **`ninja-keys@1.2.2/+esm` (`Cmd/Ctrl+K`) Exhibit Vault**, and a sleek **Custom Seeded Sculpture Workshop** popover (deterministic `totem`, `arch`, `cluster`, `mirror` styles built from chamfered `RoundedBoxGeometry` bronze blocks warped onto the spotlight frustum + `#s=` URL sharing/restore). Preserved all 10 existing silhouettes and added 3 new curated exhibits (**Wyvern Dragon**, **Grand Piano**, **Violin**) → **13 curated silhouettes** total. Upgraded rendering to `THREE.AgXToneMapping` (`exposure: 1.0`), a structured warm spotlight gallery **PMREM IBL** with dark negative-fill obsidian bands, **HalfFloatType** `EffectComposer` + half-res `UnrealBloomPass` (`threshold: 1.35`), a **carved fluted walnut `RoundedBoxGeometry` plinth** (28 instanced flutes + brass collar + nameplate strictly below the shadow ray cone), animated volumetric god-rays with Film-Noir slat bands + **240 cone-constrained dust motes** + **110 HDR rising embers**, dual golden shockwave lock-in + ascending celesta/singing-bowl hit-chime arpeggio, dynamic engraved medal rosette stamps on the wall brass plaque, and `hudTex` dispose/recreate on resize. Wired `shared/studio-capture.js` (`mountStudioToolbar` bottom-right + `decodeStateHash`/`copyShareUrl`; `P` cleanly reserved for Photo Mode, `[`/`]`/`B`/`←`/`→` for Prev/Next). `?demo` renders **only** clean minimalist canvas typography (`SHADOW PLAY` · `01 / 13` · reveal title) and choreographs **Rabbit → Wyvern Dragon**.
  - **Preserve**: Retained 100% of `shared/gallery-bridge.js`, `shared/daily-seed.js` (`bottom-left` `.zz-rp`), `shared/gamepad.js`, `window.__sp` (extended read-only with `customMode`, `customSeed`, `jumpLevel`, `buildCustom`), `window.__ready`, all 10 prior silhouettes, and all 4 run mutators. Only `x/shadow-play/index.html` and `x/shadow-play/NOTES.md` edited (capture wrote `media/shadow-play.*` and `tmp/`).
  - **Proof**:
    - Gzip level-9: **`29,731` B (`29.0 KB`)**, strictly `<= 30,720` B.
    - `node tools/capture.mjs shadow-play`: exit `0`, `ok: true`, `errors: []`, `warnings: []`, **`fps: 57.7`**, `worstFrameMs: 45.4`, `mp4Bytes: 955232`, `gifBytes: 1580736` (`AMD Radeon(TM) Graphics D3D11`).
    - Non-`?demo` Playwright playtest (`1280×720` + `390×844` touch): `0` console errors, `0` warnings, `0` failed requests, `lucideSvgs: 7`, `overlapsD: []`, `overlapsM: []`, `minTouch: 40`, `hashRestoreOk: true` (`#s=` roundtrip), drag/chalk/gel/mute/reset all verified.
    - Mathematical IoU audit (`idIoU === 1.0000` on all **13** curated exhibits + all **4** custom workshop styles):
      - `rabbit`: start `0.3091`, id `1`, flipY `0.4166`, flipX `0.3595`
      - `bird`: start `0.2323`, id `1`, flipY `0.2525`, flipX `0.261`
      - `teapot`: start `0.4031`, id `1`, flipY `0.5197`, flipX `0.5552`
      - `key`: start `0.225`, id `1`, flipY `0.0315`, flipX `0.0557`
      - `cat`: start `0.1704`, id `1`, flipY `0.3004`, flipX `0.3043`
      - `rocket`: start `0.2477`, id `1`, flipY `0.2409`, flipX `0.2342`
      - `knight`: start `0.3129`, id `1`, flipY `0.6079`, flipX `0.5468`
      - `dragon`: start `0.2415`, id `1`, flipY `0.3296`, flipX `0.2522`
      - `piano`: start `0.2113`, id `1`, flipY `0.3234`, flipX `0.3724`
      - `violin`: start `0.1642`, id `1`, flipY `0.3506`, flipX `0.3146`
      - `bat`: start `0.1792`, id `1`, flipY `0.7653`, flipX `0.6815`
      - `totoro`: start `0.3291`, id `1`, flipY `0.3639`, flipX `0.3102`
      - `unicorn`: start `0.2108`, id `1`, flipY `0.2289`, flipX `0.2522`
      - Custom `VERIFY-42` (`totem`/`arch`/`cluster`/`mirror`): id `1.0000`, start `0.1674–0.3418`, flipY `0.256–0.4544`.

- **AAA Review Critique & Polish Fixes**:
  - **v1 → Pass 1**: Fixed blinding white hotspot on the plinth deck caused by `bncL` sitting 0.11 m above clearcoat walnut (raised `bncL` + dimmed to `3.4`, matte dark bronze deck); eliminated cool blue PMREM skylight glare across the espresso oak floor (`floor` roughness `0.92`, `envMapIntensity: 0.02`, softer skylight panel); deepened `uT1` jewel saturation under `AgXToneMapping`; refined Wyvern Dragon's secondary wing, snout curve, and splayed talons; fixed duplicate `⌘⌘K` label in rail; guarded `ninja-keys` `pointer-events` when closed; moved `UnrealBloomPass` to half-res and dust motes to `240` (`bevelSegments: 2`).
  - **Pass 1 → Pass 2**: Fixed `ninja-keys` `focusSearch` crash by awaiting `customElements.whenDefined('ninja-keys')` + `updateComplete` + two RAFs before `open()`; removed clearcoat spike stars on flat bronze edges (`rimL: 9.5`, `keyL: 7.5`, `bncL: 2.4`, `bloomPass.threshold: 1.35`, rim HDR `1.92×`); toggled `#rT` reveal banner immediately on solve while hiding `#hb` during solved state so `— WYVERN DRAGON —` / `— GRAND PIANO —` / `— VIOLIN —` + `NEXT EXHIBIT →` frame cleanly. Capture FPS jumped **`40.2 → 57.7 fps`**!

- **Final AAA Rubric**:
  1. **Hook in 5 s**: **4.9 / 5** — Clean museum `?demo`, carved fluted walnut plinth, volumetric dust beam, Rabbit & Wyvern Dragon snaps look gallery-ready immediately.
  2. **Feel/juice**: **4.8 / 5** — Inertia trackball + Z-roll, dual golden shockwave ring, HDR gilded rim bloom, 110 rising embers, ascending celesta/singing-bowl arpeggio, engraved plaque medal rosette.
  3. **Clarity**: **4.8 / 5** — Editorial placard + Lucide corner rail + `⌘K` Vault + zero-overlap mobile dock (`>= 40px` targets) + workshop `#s=` share links.
  4. **Performance/robustness**: **4.9 / 5** — `57.7 fps` capture / `0` errors / `0` warnings / `idIoU = 1.0000` on all 17 tested geometries / `29.0 KB` gz9.
  5. **Craft**: **4.8 / 5** — `AgXToneMapping`, structured negative-fill PMREM IBL, satin brushed foundry bronze, fluted walnut plinth, velvety espresso oak floor, unmistakable Dragon, Grand Piano & Violin silhouettes.
  - **Average: 4.84 / 5 (`shipped`)**.
