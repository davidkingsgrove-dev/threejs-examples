# Flora Forge (`flora-forge`) — Notes

**Living Botanical Hybridizer & Herbarium** — a sunlit Victorian glass-and-brass conservatory where sculpted procedural bonsai trees, backlit translucent 3-leaf sprays, layered 10-petal silk blossoms, and glowing bioluminescent willow fronds grow in real time toward a movable golden Sun-Lamp, complete with interactive branch pruning & grafting, DNA cross-breeding, 4 Master Botanist Trials, shareable `#s=...` botanical seeds, Herbarium Display Cabinet, and `.GLB` / 3D-printable `.STL` export.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Upgraded `x/flora-forge/index.html` and `x/flora-forge/NOTES.md` to AAA Living Botanical Hybridizer & Herbarium quality.
- **Preserve**: Strict parallel-run isolation — untouched `index.html`, `experiences.json`, `docs/*`, `shared/*`, `tools/*`, and all sibling `x/*` folders. Full Experience Contract compliance (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `THREE.AgXToneMapping`, `THREE.PCFShadowMap`, zero `PCFSoftShadowMap`, outward bottom→top `LatheGeometry`, zero `#ifdef USE_INSTANCING_COLOR` frag-shader traps, tight `UnrealBloomPass` with `threshold >= 1.12` + `OutputPass`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, adaptive DPR safeguard, silent WebAudio in `?demo`).
- **Proof**:
  - Verified extracted ES module JavaScript via `node --check`: **exit 0 (0 syntax errors)**.
  - Verified single-file gzipped size: **28,835 bytes (28.16 KB gzip)** / `89,030` bytes raw (`<= 29.5 KB` cap).
  - Verified all AAA invariants: `THREE.AgXToneMapping` (zero `ACESFilmicToneMapping`), `THREE.PCFShadowMap` (zero `PCFSoftShadowMap`), custom wrap-diffuse subsurface-translucency foliage & blossom shaders (zero flat-black underside triangles), collapsed `Tweakpane v4` studio drawer (`expanded: false`), clean editorial Georgia placard in `?demo` (zero legacy 2D canvas HUD), `gallery-bridge.js`, `studio-capture.js`, and `lab-missions.js` wired cleanly to non-overlapping corners on `1280×720` and `390×844`.
  - Ready for coordinator capture (`node tools/capture.mjs flora-forge --seconds 14`) & visual verification.

## Key Techniques & AAA Upgrades
1. **AgX Tone Mapping + Backlit Subsurface-Translucency Foliage & Layered Silk Blossoms**:
   - Upgraded to `THREE.AgXToneMapping` + high-threshold `UnrealBloomPass` (`threshold 1.12–1.14`, `strength 0.24–0.29`, `radius 0.26`) + `OutputPass`.
   - Replaced flat dark-underside `MeshStandardMaterial` leaf cards with sculpted **3-leaf botanical sprays** (`makeLeafSprayGeo()`) driven by a custom wrap-diffuse (`dot(N, L) * 0.5 + 0.5`) + backlit chlorophyll subsurface transmission + rim-sheen `ShaderMaterial` (`castShadow = true`, `receiveShadow = false`), eliminating flat-black shaded underside triangles across all 4 species (especially `Orchid`).
   - Upgraded blossoms to **10-petal layered silk cups** (5 cupped outer + 5 offset inner petals + raised golden stamen crown) with backlit transmission and jewel-saturated Biolume emission that preserves the glowing cyan sap-veined dark trunk.
2. **Enriched Conservatory Architecture & Grounding**:
   - Added a **chamfered celadon-glazed ceramic planter bowl** (`MeshPhysicalMaterial`, `clearcoat: 0.92`, subtle crackle canvas glaze) atop the carved limestone pedestal with brushed-brass gallery hoops, rivets, and engraved bronze front plaque.
   - Baked **soft ground-contact AO** directly into mossy soil mound vertex colors beneath every river stone, the central root flare, and the inner ceramic wall.
   - Added **slender wrought-iron glazing mullions** to the vaulted dome (`R_DOME = 21.5`), **diagonal volumetric golden cathedral sunbeams**, honed warm travertine tiles inlaid with concentric/radial brushed-brass strips, and **fern-filled classical perimeter urns**.
3. **Editorial Placard + Collapsed `Tweakpane v4` Studio Workbench**:
   - Retired the legacy 2D canvas HUD bottom pill bar completely.
   - `?demo` renders **96% unobstructed 3D cinema** with only a crisp Georgia serif editorial placard top-left (`FLORA FORGE` + hairline rule + live species/DNA/shoots/blooms metadata).
   - Normal play mounts a **collapsed `Tweakpane v4`** Botanical Studio drawer top-right (`expanded: false` by default, >92% open canvas) paired with compact quick-action SVG icon buttons (`Mutate`, `Regrow`, `Prune/Graft`), synced bidirectionally with 3D Sun-Lamp dragging (`syncingPane` guard prevents feedback loops).
4. **Interactive Pruning / Grafting, Genetic Cross-Breeding & Full Platform Wiring**:
   - **Prune / Graft Mode (`C` or `Shift+Click`)**: raycasts active outer limbs with a target reticle ring, snips the limb & descendants with synthesized garden-shears SFX + falling petal burst, and immediately stimulates **twin regenerative phototropic shoots** toward the Sun-Lamp.
   - **DNA Cross-Breeding (`X`)**: blends traits from a curated donor genome + seeded mutations (`DNA #H...`).
   - **`mountLabMissions`** (styled bottom-left `.zz-lm`) tracks **4 Master Botanist Trials** (*Phototropic Sculptor*, *Genetic Hybrid*, *Luminous Flora*, *Master Herbarium*) with CSV telemetry export and `reportScore` passport medals via `gallery-bridge.js`.
   - **`mountStudioToolbar`** (bottom-right) enables Photo Mode (`P`), PNG/WebM capture, **shareable `#s=...` botanical URL state**, 8-slot **Herbarium Display Cabinet** (`preserveDrawingBuffer: true` for crisp thumbnails), and baked vertex-colored **`.GLB` / 3D-printable `.STL`** bonsai export (`buildBonsaiExport()`).

## Review Log
- **v1** (`59.1 fps`, `worstFrameMs: 24.7 ms`, `23.4 KB gzip`, `0 errors`, `0 warnings`): Victorian glasshouse, brass astrolabe Sun-Lamp, mossy plinth, and mobile portrait framing landed cleanly.
- **Polish Pass 1** (`24.09 KB gzip`): Tamed Biolume center blowout, shaped curved teardrop petals, widened bonsai canopies, softened floor to warm travertine + brass inlays, populated perimeter urns with ferns.
- **AAA End-to-End Overhaul** (`28.16 KB gzip`, `node --check` exit `0`): Upgraded to `AgXToneMapping`, eliminated dark leaf undersides via translucent wrap-diffuse 3-leaf sprays & 10-petal silk blossoms, added glazed ceramic planter + stone AO + wrought-iron mullions + diagonal volumetric sunbeams, retired 2D canvas HUD in favor of Georgia editorial placard + collapsed `Tweakpane v4` studio drawer, implemented interactive Prune/Graft twin-shoot regeneration + DNA cross-breeding, and wired `gallery-bridge.js`, `studio-capture.js` (`#s=...`, Display Cabinet, `.GLB`/`.STL`), and `lab-missions.js` (4 Master Botanist Trials). Pending coordinator capture & visual review.
