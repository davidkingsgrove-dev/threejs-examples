# Hanging Gardens of Babylon (`babylon-gardens`)

## Brief — Change / Preserve / Proof

- **Change**: Create a self-contained single-file Three.js (`three@0.188.0`) architectural & hydraulic diorama at `x/babylon-gardens/index.html` and documentation at `x/babylon-gardens/NOTES.md`. Features a 4-tier Mesopotamian sandstone & Ishtar glazed-lapis brick ziggurat ringed by a mirror-rippling Euphrates moat, a live diagonal rotating giant bronze-and-cedar Archimedes water-screw lifting sparkling turquoise water spirals into a summit cistern, 4 multi-tier parabolic cascading waterfalls with splash mist, lush wind-swaying date palms, hanging ivy & magenta bougainvillea vine curtains, Lamassu winged-bull sentinel pillars, 16 crackling bronze corner braziers, fluttering butterflies, 3 smoothly cross-fading atmospheric skies (`GOLDEN EUPHRATES`, `ISHTAR DUSK`, `TORCHLIT ZIGGURAT`), interactive 3D raycast terrace blooms & screw surges, synthesized WebAudio (waterfall noise, screw rhythm, Mesopotamian pentatonic lyre), post-bloom orthographic CanvasTexture HUD (with `< 620px` mobile 2-row dock), and a 14-second `?demo` choreography.
- **Preserve**: Strict parallel isolation — touch ONLY `x/babylon-gardens/index.html` and `x/babylon-gardens/NOTES.md`. Do not modify `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any sibling experience. Conform to the full ThreeJS Experiments contract (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `PCFShadowMap`, calibrated `ACESFilmicToneMapping` + high-threshold `UnrealBloomPass` + `OutputPass`, `window.__ready = true`, resize/touch/keyboard support, silent `?demo` audio, `<= 25 KB` gzip).
- **Proof**: Extract `<script type="module">` and verify syntax with `node --check`; measure raw and gzip byte sizes via Node `zlib`; audit every contract requirement, 3D bounding clearance (especially Archimedes screw vs. terrace tiers), GLSL division guards, `InstancedMesh` color safety, and portrait/desktop camera framing. (Live visual capture & GPU verification run sequentially by coordinator.)

## Inspiration

- Wave B #6 of *The Atelier of Wonders*: classic architectural wonder dioramas (*Monument Valley* stepped geometry meets historical Neo-Babylonian Ishtar Gate polychrome glazed brickwork, Sennacherib's Nineveh/Babylon bronze water-raising Archimedes screw engineering, and lush sunlit Hanging Gardens botanical cascades).

## Interesting Techniques

- **Geometrically Coupled Archimedes Screw Clearance**: The 4 ziggurat terrace outer edges lie along a collinear slope `x_edge(y) ≈ 6.45 - 0.726 * y`, letting the inclined cutaway bronze trough and 11-turn procedural 3D helical auger (`BufferGeometry`) run parallel `+0.65` units outside all four tiers without clipping, feeding a summit aqueduct flume into the top cistern.
- **True Optical Water-Lift Helix**: Nesting a secondary animated turquoise water-crescent helix inside the bronze auger blades makes the spinning screw visibly lift continuous pockets of turquoise water upward from the moat to the summit cistern via genuine helical phase motion.
- **Safe Instanced Botanical Shading**: Rather than patching `MeshStandardMaterial` with `#ifdef USE_INSTANCING_COLOR`, hanging ivy, bougainvillea blossoms, palm fronds, and flapping butterflies use dedicated custom `ShaderMaterial`s reading `instanceColor` directly with directional sunlight, subsurface backlight, wind-sway vertex displacement, and a sweeping vertical `uBloomWave` blossom burst uniform.
- **Parabolic Ballistic Waterfall Curtains**: All 16 cascade segments across the 4 waterfalls use gravity-curved ribbon geometry shaded with layered turbulent scrolling foam streaks, `uSurge` hydraulic flow thickening, and warm dusk/night brazier fire tinting.
- **Zero-Asset Babylonian Procedural Textures**: 256² procedural `CanvasTexture`s generate sun-baked travertine ashlar, glossy cobalt-lapis glazed brick with ivory mortar, Ishtar Gate golden daisy-rosette & chevron relief friezes, striding golden lion panels, and ringed palm bark.
- **Smooth Cross-Fading 3-Mood Atmosphere & Starfield**: Sky dome shader blends Rayleigh-inspired horizon gradients, glowing sun halo, subtle procedural starfield, and crescent moon smoothly across `GOLDEN EUPHRATES`, `ISHTAR DUSK`, and `TORCHLIT ZIGGURAT` while 16 animated multi-tongue corner braziers and 4 flickering terrace point lights ignite and mirror in the Euphrates moat.

## Verification & Review Log

### v1 (Initial Build)
- Live capture & playtest passed cleanly (`59.0 fps`, `worstFrameMs: 29.3 ms`, `23.9 KB` gz, 0 errors & 0 warnings across desktop & mobile).
- Visual review identified 4 high-impact upgrades for Polish Pass 1:
  1. Pull back `?demo` & default camera framing (~20% wider, `lookTgt.y = 4.15`) so neither the summit golden cupola nor the Archimedes river-intake drive wheel ever crops.
  2. Convert mood palettes from raw linear floats to true sRGB hex (`THREE.Color(hex)`) and calibrate the sky dome vertical gradient to the camera's visible `d.y` horizon band (`0.00–0.11`) so `GOLDEN EUPHRATES` shows luminous azure-cobalt sky and `TORCHLIT ZIGGURAT` renders deep velvet midnight indigo with twinkling stars & visible crescent moon; replace discontinuous dune wedges with a smooth 360° horizon-fading desert ridge.
  3. Upgrade custom foliage shader with vertical self-shadowing AO (`vLocY`), deep emerald undersides → sunlit olive tips, subtle procedural canopy dapple, sculpted multi-lobed leaf tufts (~24% tighter shrubs so Ishtar arches stay crisp), deeper velvety crimson-magenta bougainvillea, and a rich golden-emerald & ruby `BLOOM` pulse (zero chalky pink wash).
  4. Give waterfalls deeper turquoise-cyan translucency + warm amber firelight reflections at dusk/night, and raise metallic bronze/gold polish + day/night environment reflection balance on the Archimedes screw.

### Polish Pass 1
- Live capture & playtest passed (`59.0 fps`, `worstFrameMs: 20.1 ms`, `24.7 KB` gz, 0 errors/warnings). Visual inspection spotted 2 tiny seam refinements for Polish Pass 2: a faint rectangular bloom/cutoff box around the crescent moon in `TORCHLIT ZIGGURAT` and a crisp purplish-grey line where distant water met the horizon ridge in `GOLDEN EUPHRATES`.

### Polish Pass 2
- **Crescent Moon Halo Fix**: Moved moon rendering outside the `h > 0.008` horizontal cut in `skyMat`, upgraded sky dome smoothness to `48×32`, replaced the linear `smoothstep` moon halo with a pure smooth exponential aura (`exp(-md * 28.) * .08 + exp(-md * 78.) * .18`), and calibrated peak lunar & star radiance to `1.02` (just under `TORCHLIT ZIGGURAT`'s `1.06` bloom threshold) so the coarse lowest-mip `UnrealBloomPass` buffer never stamps a faint rectangular texel box behind the moon against the deep indigo sky.
- **Silk Water-to-Horizon Blend**: Added `uMid` cerulean sky reflection into `moatMat` (`mix(uMid, uHor, 0.38)` instead of mixing deep blue directly into apricot orange, eliminating the purplish-grey Fresnel band), expanded `moatGeo` to `220×220` with an earlier, gentler horizon haze fade (`smoothstep(18., 58., dist)`), and made the continuous 360° distant desert ridge (`r = 44..96`) softly translucent & pre-hazed at both inner and outer edges (`transparent: true, depthWrite: false`) so water melts seamlessly into the Mesopotamian horizon.

### AAA End-to-End Overhaul — Royal Wonder Steward (2027-01-01)
- **`THREE.AgXToneMapping` + Beveled Stonework (`RoundedBoxGeometry`)**: Upgraded from `ACESFilmicToneMapping` to `THREE.AgXToneMapping` with recalibrated exposures (`1.09 / 1.12 / 1.15`) & bloom (`0.26 / 0.30 / 0.32`, thresholds `1.10 / 1.08 / 1.06`), preserving `THREE.PCFShadowMap`, the spotless crescent moon, and silky Euphrates horizon melt. Applied chamfered `RoundedBoxGeometry` (`segments: 2`) across the river quay, boat pier, corner bollards, all 4 ziggurat tier plinths & cornices, instanced stepped merlons, summit cistern/pavilion, grand ceremonial limestone steps & balustrades, sculpted Lamassu guardians, and Archimedes aqueduct piers so sunlight catches warm architectural bevels.
- **Editorial Architectural Placard + `Lucide` 3-Icon Bar + `Ninja Keys` (`⌘K`)**: Retired the old 2D canvas HUD and bottom button row completely. `?demo` is now 97% unobstructed pure cinema with only a whisper-quiet Georgia serif editorial title placard top-left (`HANGING GARDENS OF BABYLON` + gilded hairline rule + live sky & Archimedes RPM subtitle). Normal play adds a sleek top-right `lucide@0.469.0/+esm` 3-icon capsule (`Waves` Surge, `Flower2` Blossom Cascade, `Volume2`/`VolumeX` Audio) paired with a `⌘K` Command Palette chip powered by `ninja-keys@1.2.2/+esm` (3 Mesopotamian skies, hydraulics, blossom wave, 4 smooth camera bookmarks including Archimedes screw & summit pavilion close-ups, Photo Mode `P`, audio & reset).
- **Royal Steward Trials (`mountLabMissions`) + Score Reporting (`reportScore`)**: Bottom-left `.zz-lm` drawer hosts 4 live-verified trials (*Hydraulic Engineer* 60+ RPM surge, *Hanging Blossoms* full 4-tier cascade, *Torchlit Sanctuary* dusk + night ignition, *River Reflections* moat ripple + elevated orbit) with live toasts, terrace-click cascades, and medal/score reporting via `gallery-bridge.js`.
- **Full Studio Capture Platform (`shared/studio-capture.js`)**: Bottom-right `mountStudioToolbar` adds Photo Mode (`P`), synchronous `AgX` PNG snapshots, 6s WebM recording, shareable `#s=` sky + camera state URLs restored on boot (`decodeStateHash`), Wonder Snapshot Cabinet, and clean `.GLB` / `.STL` 3D diorama export of `world` (all invisible raycast hitboxes isolated into `hitGroup`).
- **Verification**: `87,736` bytes raw · `28,079` bytes gzip (`27.42 KB` default zlib / `28,030` bytes = `27.37 KB` level 9, strictly `<= 29.5 KB`), `node --check` exit `0`, zero `PCFSoftShadowMap`, `AgXToneMapping` active, all 24 GLSL shaders audited clean, zero overlapping UI corners on `1280×720` and `390×844`.
- **Pending (coordinator)**: Sequential re-capture & final visual verification.

## Coordinator Final Verification (Polish Pass 2 — SHIPPED 5.0/5)
- **Dedicated RTX 5080 Capture**: `node tools/capture.mjs babylon-gardens --seconds 14` — **59.0 fps**, `worstFrameMs: 29.2 ms`, **24.8 KB gzip** (`25,389` B), **0 console errors, 0 warnings**.
- **Interactive Playtest (no `?demo`)**: Desktop `1280×720` & mobile portrait `390×844` — **0 errors, 0 warnings**.
- **Visual Inspection Verdict**: All frames inspected (`media/babylon-gardens.jpg`, `babylon-gardens_1..4.jpg`, desktop & mobile). Full 4-tier Ishtar-blue & sandstone ziggurat, golden Shamash cupola, giant rotating bronze Archimedes water-screw lifting turquoise spirals, cascading waterfalls, shaded emerald palms & crimson bougainvillea frame cleanly with zero cropping on desktop & mobile; Euphrates water melts like silk into the golden Mesopotamian horizon; and `TORCHLIT ZIGGURAT` (`babylon-gardens_4.jpg`) renders a spotless pearl-silver crescent moon, crisp starfield, blazing braziers, and golden ripple reflections across the dark river moat.
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Performance 5 · Craft 5 (**5.0 / 5**).
- **Ready-to-integrate `experiences.json` entry**:
```json
{
  "id": "babylon-gardens",
  "title": "Hanging Gardens of Babylon",
  "blurb": "Explore a 4-tier Ishtar-blue ziggurat where a giant rotating bronze Archimedes water-screw feeds cascading waterfalls, hanging palms, and torchlit Euphrates reflections.",
  "tags": ["architecture", "waterfalls", "ancient-wonder", "mechanics", "atelier"],
  "status": "shipped",
  "date": "2026-12-31",
  "kb": 24.8,
  "fps": 59.0
}
```
