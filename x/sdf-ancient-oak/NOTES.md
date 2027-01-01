# Ancient Wind Oak (`sdf-ancient-oak`) — notes

Flagship `2026-12-31` quality-standard showpiece from `docs/BACKLOG.md` (`#186`): **native `three@0.188.0` `WebGPURenderer` + `TSL` (`three/tsl`)**, **Surface-Nets SDF gnarled trunk & buttress root flare with analytical gradient normals & baked SDF vertex AO**, **variable-section spline-lofted twisting limbs**, **1-draw-call instanced backlit translucent botanical leaf canopy (zero lollipop spheres)**, **mossy stone lantern shrine**, **`AgXToneMapping`**, and a **collapsible `Tweakpane v4` studio drawer** (collapsed by default, hidden in `?demo`).

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/sdf-ancient-oak/index.html` (+ this `NOTES.md`, capture writes `media/sdf-ancient-oak.*`).
  - **Surface-Nets SDF Hero Trunk & Flared Buttress Roots**: evaluated on a `48 × 56 × 48` grid with smooth-min (`smin`) unions of sinuous twisting trunk, 6 sweeping flared roots anchoring organically into the woodland knoll, hollow moss clefts, and flanking mossy boulders; vertex positions Newton-projected onto the zero-isosurface, exact analytical gradient normals, and multi-tap SDF ambient occlusion baked directly into vertex colors (`color` attribute) at boot.
  - **Variable-Section Spline-Lofted Canopy Limbs**: 9 sweeping gnarled primary limbs + 20 tapering secondary boughs with elliptical fluted cross-sections and twisting bark ridges.
  - **1-Draw-Call Instanced Backlit Leaf Canopy**: ~3,400 sculpted V-folded multi-lobe oak-leaf cluster twigs driven by TSL diagonal wind-gust vertex displacement + warm golden subsurface translucency + 4 seasonal palettes (`Spring`, `Summer`, `Autumn`, `Frost`).
  - **Zero-VRAM 4-Channel TSL PBR Materials (`MeshPhysicalNodeMaterial`)**: world-space furrowed bark + moss crevice coating driven by baked SDF AO & `normalWorld.y`, forest knoll humus/moss ground, and weathered granite shrine lantern with warm flickering candle light.
  - **UI Archetype**: Editorial title placard + **collapsible `Tweakpane v4` seasonal studio drawer** (collapsed into a crisp top-right toggle on load so `>= 95%` unobstructed viewport; hidden in `?demo` with a clean canvas title card).
- **Preserve**: strict parallel-run isolation — do not edit `index.html`, `experiences.json`, `docs/*`, `tools/*`, `shared/*`, `x/neural-reef/`, or any other agent's folders. Full `AGENTS.md` contract (`three@0.188.0` WebGPU/TSL import map with automatic WebGL2 fallback via `await renderer.init()`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `R` reset, `M` mute, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip own code).
- **Proof**: `node tools/capture.mjs sdf-ancient-oak --seconds 14` exits 0 (`ok: true`, 0 errors/warnings); inspect `media/sdf-ancient-oak.jpg` and 4 review frames; run live Playwright playtest without `?demo` at `1280×720` and `390×844` exercising the collapsed `Tweakpane v4` drawer, seasons, sun angle, wind, mute, reset, and orbit; ≤ 2 polish passes targeting avg ≥ 4.8.

## Inspiration
- `docs/QUALITY_UPGRADE_GUIDE.md` — Surface-Nets SDF + baked vertex AO + variable-section spline lofts + 1-draw-call backlit instanced foliage + WebGPU/TSL `MeshPhysicalNodeMaterial` + `AgXToneMapping` + `Tweakpane v4`.
- Japanese giant ancient *keyaki* / *camphor* shrine oaks (*shimenawa* forest sanctuaries) & *Ghost of Tsushima* golden-hour drifting wind canopies.

## Review log
- **v1** (`ok: true`, 59.2 fps, `worstFrameMs: 51.2`, 13.3 KB gz, 0 errors, 2 warnings):
  Native `WebGPURenderer` + `TSL` + `Surface-Nets SDF` + `Tweakpane v4` worked first shot! **Candid r/threejs critique**:
  1. Heavy beige `FogExp2(0.022)` + dim foliage lighting turned canopy leaves muddy dark brown/grey.
  2. Hard-edged straight `CylinderGeometry` rays overlapped the trunk with visible seam edges.
  3. Falling leaves were raw rectangles (`PlaneGeometry`), grass blades looked like sparse dark cone spikes.
  4. Mobile `Tweakpane` bar (`top: 14px`) overlapped `"ANCIENT WIND OAK"`.
  5. Warnings: `PCFSoftShadowMap` removed in WebGPU r188 (use `PCFShadowMap`), `powerPreference` ignored on Windows.
  Scores: Hook 3 · Feel/juice 3 · Clarity 4 · Perf/robustness 4 · Craft 2 → **avg 3.2**.
- **Polish 1** (`ok: true`, 58.7 fps, `worstFrameMs: 64.6`, 13.4 KB gz, 0 errors, 2 deprecation warnings):
  - Switched to **verified `three@0.188.0` `RenderPipeline` + `GTAONode` (half-res) + `BloomNode` + `AgXToneMapping`**!
  - Replaced `instanceColor` path with explicit `aLeafCol` `InstancedBufferAttribute` + backlit subsurface emissive TSL node + 900 fallen leaf ground carpet + sculpted single oak-leaf geometry for falling leaves + 3-blade multi-tuft wind meadow grass.
  - Added soft Fresnel edge-faded volumetric sunbeams, 3/4 warm key light, clearer seasonal fog (`0.008–0.0135`), mobile `Studio` drawer anchored cleanly to `bottom: 14px`, and `tpPane?.refresh()` live sync on keys `1–4`.
  - Result: massive leap! Rich crimson/amber Autumn, fresh green/sakura Spring, silver-sage Frost, solid sculpted flared SDF trunk & warm shrine lantern!
- **Polish 2** (`ok: true`, **58.9 fps**, `worstFrameMs: 58.7`, **13.7 KB gz** / `13,995 B`, `readyMs: 3008`, **0 errors, 0 warnings** across capture + desktop & mobile playtests):
  - Updated deprecated TSL helpers (`directionToColor → packNormalToRGB`, `colorToDirection → unpackRGBToNormal`) → **zero warnings**!
  - Replaced striped ground sine pattern with domain-warped organic moss patch FBM, gave flanking SDF boulders their own weathered mossy granite TSL material (`boulderMat`), and pulled desktop camera slightly back (`dist: 25.8`, `camTarget.y: 4.9`) to frame the full oak canopy.

## Final scores
Hook **5** · Feel/juice **4** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 4.8, shipped** (ready for integration; left untracked for parallel-run isolation alongside concurrent chats).
Final capture: `ok: true`, `58.9 fps`, `worstFrameMs: 58.7`, `readyMs: 3008`, `0 errors`, `0 warnings`, **`13.7 KB` gzip** (`13,995 B`), 1 HTML file, 0 external models/textures.

## Interesting things discovered / created
- **Compact Surface-Nets SDF with baked 5-tap AO & outward winding guard**: checking `(b-a)×(c-a)·nrm[a] >= 0` guarantees 100% outward-facing quads across arbitrary organic SDF unions (`trunk + 6 flared roots + burl + branch collars`) in ~70 lines of JS, with zero runtime GPU AO cost.
- **Explicit `InstancedBufferAttribute('aLeafCol', 3)` in WebGPU/TSL**: feeding per-instance seasonal colors explicitly through a TSL `attribute('aLeafCol', 'vec3')` works identically across WebGPU and WebGL2 fallback and composes cleanly with backlit subsurface `emissiveNode`.
- **r188 WebGPU hygiene**: `PCFShadowMap` (not `PCFSoftShadowMap`), omit `powerPreference`, and use `packNormalToRGB` / `unpackRGBToNormal` in MRT `RenderPipeline` setups for **0 errors & 0 warnings**.
- **`Tweakpane v4` progressive disclosure**: `expanded: false` keeps `>= 95%` of the viewport unobstructed on load while `tpPane?.refresh()` keeps keyboard shortcuts (`1–4`, `M`) synced with the UI.

## What to try next
- Optional `SSSNode` screen-space contact shadows under the stone lantern plinth and fallen leaves.
- Replace primary/secondary lofted limbs with `@dgreenheck/ez-tree` (`esm.sh?external=three`) or an interactive wind-gust burst on pointer swipe.
- Add `RenderPipeline` `TRAANode` if pushing dense thin twigs on high-DPI displays.
