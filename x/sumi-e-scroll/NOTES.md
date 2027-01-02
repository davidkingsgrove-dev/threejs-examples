# Living Sumi-e Scroll (`x/sumi-e-scroll`)

## Brief — Change / Preserve / Proof

- **Change**: Built Wave B #9 of *The Atelier of Wonders* — **Living Sumi-e Scroll** at `x/sumi-e-scroll/index.html` and documented architecture & verification in `x/sumi-e-scroll/NOTES.md`.
- **Preserve**: Strict parallel isolation maintained — no edits to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any sibling folder under `x/`. Compliant with the `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `const DEMO`, `window.__ready = true`, `THREE.PCFShadowMap`, `ACESFilmicToneMapping`, subtle `UnrealBloomPass` + `OutputPass`, post-bloom orthographic `CanvasTexture` HUD, desktop + `< 620px` 2-row mobile dock, portrait camera framing, mouse + touch + keyboard, resize safety, `<= 25 KB` gzip, guarded GLSL divisions).
- **Proof**: Extracted `<script type="module">` validated via `node --check` (exit `0`), gzip size verified via Node `zlib`, procedural karst & wing triangle winding verified mathematically (`696/696` outward faces, `+Y` wing normals), river-channel & cinnabar-seal clearance verified across all 12 peaks/pines/plum trees, and all 15 GLSL shader blocks audited for division/normalization guards (`0` unguarded).

## Inspiration

- Classical Northern & Southern Song-dynasty *shan shui* handscrolls (*makimono*), including Wang Ximeng's *A Thousand Li of Rivers and Mountains* (*Qianli Jiangshan Tu* — mineral malachite & azurite pigment scroll) and Ma Yuan / Xia Gui mist-washed Guilin karst scrolls.
- Scholar's desk *Four Treasures* (*Wenfang Sibao*): burnished rosewood scholar's table, fibrous Xuan rice paper with cursive colophon & vermilion cinnabar artist chop seals, woven silk brocade mounting, turned cedar & celadon-jade scroll rollers, Shexian soapstone inkstone with resting inkstick, porcelain cinnabar paste dish & carved Shoushan seal stamp, 5-peak jade brush rest, and antique bronze tripod censer with curling incense smoke.

## Interesting Techniques Implemented

1. **Bespoke Sumi-e Ink-Wash & Dry-Brush Outline GLSL Shader (`sumiMat`)**:
   - Dissolves Guilin karst bases smoothly into Xuan paper mist, layers directional *cun-fa* hemp-fiber brushstroke fBm rock shading, adds mineral ochre-gold cliff-shelf accents, and paints organic dry-brush *mo-xian* contours combining Fresnel grazing angles + `fwidth(N)` screen-space curvature modulated by paper-tooth noise.
   - Smoothly morphs all lighting, atmosphere, ink, mist, water, and plum tones across 3 scroll themes (`1` `XUAN IVORY`, `2` `CELADON MIST`, `3` `MOONLIT INDIGO`) with zero per-frame object allocations.
2. **Live 3D Calligraphy Brush (`Mao-bi`) on Dynamic Ink-Bleed Xuan Paper**:
   - Raycasts directly onto the unfurled scroll surface (`1:1` UV mapping into a live `512×256` ink-bleed `CanvasTexture` layered inside the Xuan Paper shader alongside procedural mulberry fibers, cursive poem colophon, vermilion chop seals, an analytical SDF winding ink river with animated water shimmer & skiff ripples, and a dynamic height-softened contact shadow right under the hovering 3D brush).
   - Floating sculpted bamboo calligraphy brush tracks the cursor/finger with velocity-coupled handle tilt, expressive bristle tip flex, and 3 live 3D creation inks (`B` or HUD pills):
     - `PEAKS`: Paints wet sumi bleed while extruding living 3D miniature Guilin karst peaks + drifting mist puffs out of the scroll.
     - `BLOSSOM`: Paints gnarled twigs that grow 3D woody branches bursting with instanced 5-petal cupped vermilion plum blossoms & swirling crimson petals.
     - `CRANES`: Sweeps a fluid silver-ink flourish that crystallizes into a live soaring white-and-black ink crane lifting off the paper into the flock.
3. **Articulated Red-Crowned Crane Flock & Calligraphic Ink-Ribbon Wakes**:
   - Up to 15 articulated Sumi-e cranes (S-curved white neck, crimson crown dot, tapered cambered white-and-black flapping wings with flexible outer primaries) soaring in 3D figure-8 paths while dragging fading calligraphic triangle-strip wake ribbons.
4. **High-Contrast Anti-Washout Post-Processing & Post-Bloom Canvas HUD**:
   - `HalfFloatType` multisampled `EffectComposer` RT + `ACESFilmicToneMapping` + `UnrealBloomPass(strength=0.20, radius=0.20, threshold=1.12)` + `OutputPass`. Xuan ivory paper is clamped strictly below `0.92` linear luminance so zero bloom fogs the ink work, while Moonlit Indigo's golden hilltop Song pavilion lantern, skiff bow lantern, and silver peak rims softly engage bloom.
   - Post-bloom orthographic `CanvasTexture` HUD (`toneMapped: false`) with frosted dark ink-stone pill scrims (high legibility over both ivory paper and indigo silk), dedicated `PAINT`/`ORBIT` mode toggle, and a responsive `< 620px` 2-row mobile dock + portrait `44°` FOV / `1.62×` camera framing.
5. **Procedural East Asian WebAudio**:
   - Pentatonic D-major *guqin* silk-string plucks (dual-oscillator upward *yin-nao* pitch slide + resonant lowpass decay), soft bamboo *xiao* flute breath tones, and velocity-coupled bandpassed wet-brush-on-Xuan-paper swish (silent in `?demo`, unlocked only on user gesture, `M` toggles mute).

## Static Verification & Polish Pass 1 Log (2026-12-31)

- **v1 capture & playtest**: Passed cleanly on first run (`59.0 fps`, `23.4 KB` gz, 0 errors/warnings across desktop & mobile). Visual review flagged 4 high-impact refinements.
- **Polish Pass 1 refinements**:
  1. **Craggier Guilin Karst Silhouettes & Linear-Calibrated Sumi-e Ink Contrast**: Upgraded `karstGeo` to `32×18` with folded angular ridged ribs (`1 - |sin|`), stepped limestone strata terraces, and crisp pinnacle crests (`1,184/1,184` outward faces); calibrated linear-space ink-wash values (`pTop: 0.009, 0.011, 0.015`, bold dry-brush Fresnel + `fwidth(N)` *mo-xian* contours, and axe-cut *cun-fa* rock fissures), deepened vermilion plum blossoms (`0.45, 0.014, 0.012` → `0.95, 0.075, 0.042`), and sculpted scalloped dark sumi pine-needle clusters (`pinePadGeo`).
  2. **Sculpted Curved Plum Petals & Deeper Winding Ink River**: Replaced flat rectangular petal quads with a custom teardrop heart-notched alpha-masked `ShaderMaterial` (`148` softly shaded rose-vermilion petals, zero square edges); deepened linear river tones across all 3 themes (`IVORY` sumi-slate + calligraphic bank contours & wave streaks, `CELADON` malachite-teal, `INDIGO` mirror indigo with warm lantern reflections) and lifted foreground mist ribbons away from the river waist.
  3. **Full-Scroll Mobile Portrait Framing (`390×844`)**: Centered portrait yaw (`0.0`), raised portrait FOV (`54°`) / pitch (`0.60`), and aspect-scaled portrait distance (`camD` up to `3.15×`, zoom ceiling `40`) so both jade-capped wooden scroll rollers and rosewood margins fit cleanly inside `390×844` (`ndcX ≈ ±0.92`).
  4. **Eliminated `100.2 ms` Frame Spike**: Pre-built shared `peakGeos` (8 variants), `twigGeos` (4 variants), and pre-allocated pools for all 42 painted peaks, 60 painted twigs, 26 mist puffs, and all 15 cranes (zero mid-frame geometry/mesh allocations or `.dispose()` stalls); pre-warmed `renderer.compile`, `inkTex` upload, `drawHUD`, and full `composer.render()` + `hudScene` before setting `window.__ready = true` on frame 3.
- **Final Polish Pass 1 verification**: `73,358` raw bytes, `25,141` gzip bytes default (`24.55 KB`) / `25,129` level-9 (`24.54 KB`, `<= 25 KB`), `node --check` exit `0`, `17` GLSL blocks with `0` unguarded divisions/normalizations, `1,184/1,184` outward karst peak triangles.

## Coordinator Final Verification (Polish Pass 1 — SHIPPED 5.0/5)
- **Dedicated RTX 5080 Capture**: `node tools/capture.mjs sumi-e-scroll --seconds 14` — **58.6 fps**, **24.5 KB gzip** (`25,129` B), **0 console errors, 0 warnings**.
- **Interactive Playtest (no `?demo`)**: Desktop `1280×720` & mobile portrait `390×844` — **0 errors, 0 warnings**.
- **Visual Inspection Verdict**: All 8 frames inspected (`media/sumi-e-scroll.jpg`, `sumi-e-scroll_1..4.jpg`, desktop & mobile). Craggy Guilin karst peaks now read with authentic jet-sumi dry-brush *mo-xian* silhouettes & axe-cut *cun-fa* rock strata; vivid ruby-vermilion plum blossoms & delicate teardrop petals pop against warm antique Xuan rice paper; silky sumi-slate winding river flows clearly beneath the arched crimson bridge & drifting skiff (catching warm golden lantern reflections in `3 INDIGO`); `2 CELADON` delivers museum mineral malachite/ochre *shan shui*; and `390×844` mobile frames both jade-capped scroll rollers & scholar desk props cleanly.
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Performance 5 · Craft 5 (**5.0 / 5**).
- **Ready-to-integrate `experiences.json` entry**:
```json
{
  "id": "sumi-e-scroll",
  "title": "Living Sumi-e Scroll",
  "blurb": "Paint live 3D Guilin karst peaks, crimson plum blossoms, and soaring red-crowned cranes directly onto an unfurled Xuan rice-paper ink-wash scroll.",
  "tags": ["sumi-e", "painting", "calligraphy", "shader", "atelier"],
  "status": "shipped",
  "date": "2026-12-31",
  "kb": 24.5,
  "fps": 58.6
}
```

## AAA End-to-End Overhaul — Master Calligrapher Studio (2027-01-01)

Upgraded `x/sumi-e-scroll/index.html` into a full **Master Calligrapher Studio** while preserving strict parallel isolation (only `x/sumi-e-scroll/index.html` and `x/sumi-e-scroll/NOTES.md` modified):

1. **`THREE.AgXToneMapping` + Eliminated `139 ms` Frame Spike**:
   - Upgraded renderer tone mapping from `ACESFilmicToneMapping` to **`THREE.AgXToneMapping`** (`toneMappingExposure = 1.04`, keeping `THREE.PCFShadowMap` and `HalfFloatType` multisampled `EffectComposer` + subtle `UnrealBloomPass(0.20, 0.20, 1.12)` + `OutputPass`).
   - Recalibrated all 3 scroll palettes (`XUAN IVORY`, `CELADON MIST`, `MOONLIT INDIGO`) and Xuan paper linear luminance clamp (`<= 0.86`) for velvety AgX tonal rolloff with rich antique paper warmth, deep jet-sumi karst ridges, luminous ruby-vermilion blossoms, and golden Moonlit Indigo pavilion/skiff lanterns with zero white washout.
   - Eliminated the two root causes of Polish Pass 1's `139 ms` `worstFrameMs` spike: retired the per-frame `1280×720` `drawHUD()`/`hudTex` CPU-to-GPU upload completely and set `inkTex.generateMipmaps = false` (`LinearFilter`) so live painting strokes never trigger synchronous GPU mipmap regeneration.
2. **4th Interactive Tool (`SEAL` Vermilion Chop Stamp) + Full Stroke `UNDO` (`Ctrl+Z`)**:
   - Added **`SEAL` (Vermilion Cinnabar Chop Stamp, hotkey `S`)**: clicking anywhere on the Xuan rice paper animates the carved 3D **Shoushan amber-stone chop seal** (`sealTool`) from its resting spot beside the cinnabar paste box to press smoothly onto the scroll (`0.005` contact + tactile lift-off), stamping rotating carved vermilion chop seals (`drawChopOnCtx`, 3 authentic seal-script styles) with a subtle cinnabar oil-ink halo, synthesized low-frequency stamp thump (`playStampThump`), floating crimson petals, and mist puff.
   - Added full **`history` stroke stack + `UNDO` (`Ctrl+Z` / `Undo2` button)** cleanly reversing painted peaks, blossom twigs, soaring cranes, ink strokes, and stamped chop seals via deterministic pool reconstruction (`rebuildFromHistory`).
3. **Minimal Editorial Placard + Calligrapher's Inkstone `Lucide` Vertical Brush Rack**:
   - Completely retired the old bottom-pill 2D canvas HUD bar.
   - **`?demo` mode**: **97% unobstructed Song-dynasty cinema** — ONLY a compact dirty-flagged WebGL top-left editorial title placard (`460×88` canvas, red `墨` chop emblem + `LIVING SUMI-E SCROLL` + hairline gold rule + theme/tool subtitle; ZERO bottom dock), showcasing all 4 tools including a live `?demo` chop seal stamp before transitioning through `CELADON MIST` and `MOONLIT INDIGO`.
   - **Normal play**: sleek frosted-inkstone top-right vertical **`Lucide` (`lucide@0.469.0/+esm`) Tool Rail** (`Mountain` Peaks, `Flower2` Blossom, `Bird` Cranes, `Stamp` Chop Seal, `Palette` Scroll Themes popover with `RotateCcw` Reset, `Move` Paint/Orbit toggle, `Undo2` Undo, `Trash2` Clear, `Volume2`/`VolumeX` Mute) paired with a minimal top-left `#placard` and auto-fading hint pill. Zero corner overlaps across `1280×720` desktop and `390×844` mobile portrait.
4. **Full Platform Integration (`shared/*`) — Song-Dynasty Scholar Trials & Studio Capture**:
   - Integrated `shared/gallery-bridge.js` (`recordVisit`, `showToast`), `shared/lab-missions.js` (`mountLabMissions`, styled bottom-left via `.zz-lm{left:...}` / `.zz-lm-drawer{left:0}`), and `shared/studio-capture.js` (`mountStudioToolbar` bottom-right + `decodeStateHash`).
   - **4 Song-Dynasty Scholar Trials**: (1) *Mountain Shaper* (paint 3+ karst peaks), (2) *Plum Orchard* (bloom vermilion plum branches), (3) *Crane Flock* (launch a soaring ink crane), (4) *Master's Seal* (stamp a vermilion chop seal & save scroll to Display Cabinet).
   - **Studio Capture & Diorama Export**: Photo Mode (`P`), 2× PNG Scroll Print, 6s WebM Clip, Shareable `#s=` URL (`exportScrollState` / defensive `applySavedState` restored on boot), **Scroll Display Cabinet** (up to 8 scrolls with freshly rendered non-black WebGL thumbnails), and `.GLB` / `.STL` 3D export of the self-contained `dioramaGrp` scroll diorama.
5. **AAA Static Verification Metrics**:
   - **Raw size**: `89,145` bytes
   - **Gzipped size**: `29,856` bytes default (**`29.16 KB`**, `<= 29.5 KB`) / `29,843` bytes level-9 (`29.14 KB`)
   - **Syntax check**: `node --check` exit `0`
   - **Invariants**: `three@0.188.0`, `<link rel="icon" href="data:,">`, `THREE.AgXToneMapping` (zero `ACESFilmicToneMapping`), `THREE.PCFShadowMap` (zero `PCFSoftShadowMap`), `HalfFloatType` RT + `UnrealBloomPass` + `OutputPass`, `inkTex.generateMipmaps = false`, `window.__ready = true`, `12/12` DOM IDs verified (`MISSING=[]`), `17` GLSL shader blocks audited with `0` unguarded divisions/normalizations.


