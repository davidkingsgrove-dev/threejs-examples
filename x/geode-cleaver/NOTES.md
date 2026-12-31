# Geode Vault: Amethyst Split (`geode-cleaver`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/geode-cleaver/index.html`, `x/geode-cleaver/NOTES.md`.
- **Preserve**: Gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling directories under `x/`; full `AGENTS.md` contract (`three@0.188.0` on jsDelivr, `<link rel="icon" href="data:,">`, `THREE.PCFShadowMap`, `performance.now()`, constant 5-light rig + `renderer.compile`, `ACESFilmicToneMapping`, high-threshold `UnrealBloomPass` + `OutputPass`, post-bloom orthographic DPR `CanvasTexture` HUD, `?demo` attract mode, `window.__ready = true`, mouse + keyboard + touch + `?seed=`, gesture-gated WebAudio + `M`, `R` reset, `htmlGzip <= 28672`, `fps >= 55`, 0 console errors/warnings).
- **Proof**:
  1. Extracted `<script type="module">` syntax-checked with `node --check`; verified `htmlGzip = 23,260` bytes (`22.7 KB`).
  2. Captured 14s demo via `node tools/capture.mjs geode-cleaver --seconds 14` (`ok: true`, `fps: 59`, `worstFrameMs: 35.3`, `0` errors, `0` warnings) and visually inspected `media/geode-cleaver.jpg` and all 4 `tmp/review/geode-cleaver_*.jpg`.
  3. Executed real interactive Playwright playtest (`gc_playtest.mjs`, without `?demo`) at `1280×720` and `390×844` mobile, exercising real `Space` cleave, pointer jeweler-lamp sweep, `2`/`3`/`4`/`1` mineral switches, `L` lamp toggle, `N` new procedural seed + `?seed=` URL update, and `R` reset (`ok: true`, `0` errors, `0` warnings), visually inspecting sealed, desktop Amethyst, Emerald, Bismuth Opal, and mobile screenshots.

## Inspiration & Concept
Part of the **Wunderkammer** collection: a tactile mineralogist's dark-velvet specimen workbench showcasing a rough pitted volcanic basalt thunder-egg boulder with a glowing jagged equatorial fracture fissure that you **cleave open** with an animated forged-steel & antique-brass rock chisel to reveal twin hollow crystal vaults packed with **520 faceted hexagonal crystal spires**, razor-sharp concentric fortification chalcedony agate rinds, and a twinkling Voronoi druzy micro-crystal cavity.

## Interesting Techniques Discovered / Created
- **Interlocking Organic Cleavage Relief**: Both sculpted basalt hemispheres share an exact procedural `fractureX(y, z)` cleavage surface (`evalOuter` blends seamlessly onto `fractureX` at the equator while `evalInner` and `cutFace` conform identically), locking tightly when sealed (`split = 0`) and hinging symmetrically toward the viewer (`±yaw`, subtle upward `pitch`) onto twin sculpted antique-brass display cradles when cleaved.
- **Zero-Interpenetration Hexagonal Crystal Spires**: Each of the `520` instanced spires (`260` per half, bespoke 6-sided prism + asymmetric rhombohedral pyramid geometry) is oriented along the cavity's finite-difference inward surface normal with 6 hero "cathedral" mega-clusters and a dense rim tooth collar, then analytically clamped against `fractureX` so zero crystal tips poke through when sealed.
- **Scale-Invariant Knife-Edge Facet Optics**: Using `normalize(cross(dFdx(vCryWPos), dFdy(vCryWPos)))` inside `MeshPhysicalMaterial`'s `#include <emissivemap_fragment>` computes exact flat world-space gem facet normals immune to non-uniform instance scaling, driving crisp moving jeweler-lamp pinpoint fire, root-to-tip mineral zoning + cavity-depth AO, pyramid-tip subsurface glow, and cohesive thin-film dichroic interference for the Iridescent Bismuth Opal specimen.
- **Analytical Fortification Chalcedony Agate Shader**: Maps radial cross-section coordinate `vAgUv.x ∈ [0, 1]` perturbed by angular harmonic noise directly along the irregular organic boulder rim so concentric milky chalcedony, smoky mineral, and dark fortification hairline bands remain razor-sharp at extreme close-up zoom.
- **High-Contrast Dark-Box Jeweler PMREM & Dual-Scale Druzy Sparkle**: Asymmetric bright light strips over pitch-black studio walls (`0x020204`) paired with cell-hashed Voronoi micro-facet glints inside the concave bowl produce authentic sparkling gem contrast as the pointer-driven (or auto-sweeping `L`) jeweler's spotlight sweeps across both halves.
- **Gesture-Gated Mineralogical WebAudio**: Layered chisel metallic ring, resonant granite sub-bass thud, multi-tap bandpass rock fracture crack, and mineral-keyed pentatonic glass-harp unveiling harmonics plus velocity-gated crystalline facet twinkle pings.

## Review Log & Polish Passes

### v1 Baseline Capture & Real Playtest
- **Telemetry**: `htmlGzip = 26,281`, `fps = 59.1`, `worstFrameMs = 20.0`, `0` errors/warnings (after fixing `isSec` variable redefinition in `crystalMat` fragment shader).
- **Candid Critique**:
  1. *Critical*: Passing sRGB-intended `[r, g, b]` floats straight into `new THREE.Color(r, g, b)` treated them as linear-sRGB — turning deep museum velvet pastel lavender and washing out crystals and agate rims into blinding bloomed white snowballs.
  2. *High*: Brass placard text clipped slightly on the right edge (`URUGUAYAN AMETHYS`); demo bottom caption overlapped the 3D brass placard.
  3. *High*: Desktop bottom dock wrapped `Bismuth Opal` onto an orphan second row and covered the lower placard.
  4. *High*: Mobile `390×844` clipped the outer edges of both open geode halves; top-left HUD status lagged on `SEALED VOLCANIC NODULE` after cleaving.
  5. *Medium*: Brass cradle arcs sank inside the velvet cushion while the chisel barely peeked in from the bottom right.

### Polish Pass 1
- Converted all 4 mineral palettes and velvet colors to calibrated sRGB hex strings (`new THREE.Color(hex)` -> accurate linear-sRGB), recalibrated gallery exposure (`1.02`), high-threshold bloom (`threshold: 1.08, strength: 0.25`), focused jeweler `PointLight` decay, cavity-depth crystal AO, increased to `520` sharper hexagonal spires, auto-fitted brass placard text (`maxWidth = w - 120`), moved demo formula caption to top-right, tightened desktop dock to a sleek single row, synced live `lastOpenFlag` HUD state, sculpted visible brass cradles, and brought the chisel inside the velvet tray.
- **Telemetry**: `htmlGzip = 23,262`, `fps = 59.0`, `worstFrameMs = 19.2`, `0` errors/warnings.
- **Remaining Micro-Critique**:
  1. Curved brass cradle front tip slightly poked through the lower agate rim when open.
  2. Mobile `390×844` still grazed the outermost ~12% of the left/right basalt edges.
  3. Broad clearcoat highlight slightly softened the lower-left agate bands; desktop fading hint slightly touched the lower placard frame.

### Polish Pass 2 (Final)
- Repositioned brass cradles cleanly under the rear basalt hull (`z = -0.26`) — zero agate rim clipping.
- Tuned portrait mobile camera framing (`fov = 50`, aspect-scaled `zDist`) so 100% of both open halves, rough basalt outer shells, engraved brass placard, and chisel frame inside `390×844` with generous margins.
- Refined agate clearcoat (`0.42`, roughness `0.30`) for silky waxy chalcedony luster without broad glare, tightened cohesive thin-film dichroism on Bismuth Opal, tucked the fading desktop controls hint cleanly under the top-left title (zero placard overlap), and framed the full resting rock chisel cleanly.
- **Final Telemetry**: `htmlGzip = 23,260` bytes (`22.7 KB`), `fps = 59.0`, `worstFrameMs = 35.3`, `0` console errors, `0` warnings across both 14s capture and real desktop/mobile Playwright playtest.

## Final Rubric Scores
| Criterion | Score | Notes |
| --- | --- | --- |
| **1. Hook in 5 s** | **4.9 / 5** | Jagged glowing fissure cracks under animated chisel strike at t=1.2s, unveiling blazing twin amethyst crystal vaults with tumbling rock chips & diamond dust by t=2.0s. |
| **2. Feel / Juice** | **4.8 / 5** | Animated chisel cleave kinematics, micro-shake, fracture lightning, 48 bouncing basalt chips, 160 star-glint dust motes, interactive jeweler spotlight sweep, high-threshold bloom, and layered rock-crack + glass-harp WebAudio. |
| **3. Clarity** | **4.9 / 5** | Single-row obsidian-glass dock (`Cleave Open`, `Split` slider, 4 gem-dot mineral buttons), engraved live brass specimen placard (`SPECIMEN #NNN`), unobtrusive top-left title + fading hint, and clean `390×844` mobile layout. |
| **4. Performance / Robustness** | **4.9 / 5** | 59.0 fps at `1280×720` (`22.7 KB` gzip), `0` errors / `0` warnings across capture and full interactive desktop + mobile playtest, clean `New Geode` geometry disposal and `?seed=` URL sync. |
| **5. Craft** | **4.9 / 5** | True linear-calibrated jewel saturation across all 4 minerals (Uruguayan Amethyst, Imperial Citrine, Colombian Emerald & Quartz, Iridescent Bismuth Opal), razor-sharp fortification agate bands, Voronoi druzy sparkle, and museum velvet workbench props. |
| **Average** | **4.88 / 5** | **Good enough: PASS (museum-grade).** |
