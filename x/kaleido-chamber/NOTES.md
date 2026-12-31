# Brewster's Kaleidoscope (`kaleido-chamber`)

## Brief — Change / Preserve / Proof
- **Change**: Build Experience #128 of The Wunderkammer Collection in `x/kaleido-chamber/index.html` and `x/kaleido-chamber/NOTES.md` — an interactive 3D optical simulation of Sir David Brewster's 1816 brass kaleidoscope with dual-perspective framing (`EYEPIECE IMMERSION` down a reeded-brass & V-mirror prism barrel, and `3D BRASS INSTRUMENT STAND` revealing the mahogany-and-brass telescope rotating on its trunnion stand), true 3D dihedral mirror instancing (`D_6` 12×, `D_8` 16×, `D_12` 24×) with exact planar sector clipping and handedness-corrected reflection meshes, 42 physical 3D faceted jewels tumbling in viscous silicone oil (`Float32Array`, zero per-frame allocations), 3 jewel-box palettes, modal WebAudio Murano glass-bead clinks + glass-harmonica drone, and a responsive post-bloom `CanvasTexture` HUD.
- **Preserve**: Strictly isolated to `x/kaleido-chamber/*` (with temporary playtest files in scratch). No modifications to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or sibling `x/*` experiences.
- **Proof**:
  - `node tools/capture.mjs kaleido-chamber --seconds 14` -> `ok: true`, `errors: []`, `warnings: []`, `fps: 58.6`, `htmlGzip: 21553` (`21.0 KB` <= 23 KB).
  - Real non-`?demo` Playwright playtest at `1280×720` desktop and `390×844` mobile verifying barrel drag-spin, `Space` Shake, `F` Fold cycle (`6/8/12`), `1–3` Jewel Box palettes, `V` Eyepiece/Stand view toggle, `R` Reset, and `M` Mute with zero errors or warnings.

## Inspiration
- Sir David Brewster's *A Treatise on the Kaleidoscope* (Edinburgh, 1817–1819), specifically his eccentric oil-cell object-box geometry that keeps tumbling glass jewels continuously covering the V-mirror apex while providing upper oil headspace for viscous avalanches.
- Antique 19th-century brass-and-mahogany parlor kaleidoscopes on trunnion stands, Chartres & Tiffany leaded stained-glass rose windows, and Murano briolette / dichromatic gold-filigree jewel cells.

## Candid r/threejs Critique & Polish Log
### v1 Critique (from visual inspection of `capture.mjs` & `1280×720` / `390×844` playtest screenshots)
1. **Inverted Prism Tunnel Frustum (`rotation.x = -PI/2`)**: Placed the narrow `0.54` opening at `z = 0` instead of the ocular end, hiding 85% of the mandala behind an internal aperture and extending a flared cone out the back of the mahogany telescope in `STAND` view.
2. **Bright Milk-Glass Diffuser Desaturating Gems**: A high-luminance cream diffuser behind the jewels reduced figure-ground contrast and made gaps brighter than deep sapphires/rubies.
3. **Foreground Ocular Point-Light Hotspot & Mobile Chip Wrapping**: A close fill point light at `z = 5.2` caused specular bloom blowout on the mobile ocular rim, and the 7 bottom pills barely fit in 1 tight row on `390×844` when `STAND [V]` was active.
4. **`OctahedronGeometry.toNonIndexed()` Warning**: `OctahedronGeometry(r, 1)` is already non-indexed in Three@0.188.0, logging a console warning.
5. **`aGem` Instance Color Stride Mismatch on `D_6` / `D_8`**: `updateGemColors()` wrote `aGem` with stride `MAX_FOLD (12)` while `syncInstances()` wrote matrices with stride `N (6 or 8)`, breaking color symmetry across left/right halves in 6-fold and 8-fold modes.
6. **Procedural Leather & Knurl Patterning**: Sinusoidal cross-hatch on the outer leather shroud read like a repeating plaid grid, and jewels needed deeper Beer-Lambert spectral absorption under ACES tone mapping so rubies/emeralds stayed rich crimson/viridian rather than pastel.

### Polish Pass 1 & Pass 2 Fixes Applied
- **Pass 1**: Corrected prism barrel frustum (`rotation.x = +Math.PI/2`, `R = 2.45` at mandala tapering cleanly inside the mahogany tube to `R = 0.99` at the `z = 3.40` ocular bore, camera at `z = 5.20`), unlocking the full `76%`-viewport stained-glass mandala; switched to a dark-field gilded rose-tracery condenser plate; eliminated the close ocular point-light hotspot; forced clean 2-row centered pill wrapping on mobile (`w < 640`); guarded `toFlat()` for zero console warnings; tuned exterior stand view to a 3/4 front-side angle with 8 internal brass lifters.
- **Pass 2**: Fixed `aGem` stride in `updateGemColors()` to match exact active fold `N` (restoring 100% mathematical color & geometric symmetry across `D_6`, `D_8`, and `D_12`); deepened Beer-Lambert jewel absorption + directional facet contrast + radial-symmetric prismatic fire; replaced sinusoidal leather/knurl textures with organic multi-octave pebbled Morocco calfskin and fine straight-reeded watchmaker brass; added a dark pill scrim behind the fading controls hint.

## Interesting Techniques Discovered / Created
- **Handedness-Corrected True 3D Dihedral Instancing (`det = ±1` with Native `FrontSide` Culling)**: Reflecting a 3D mesh across a mirror plane (`det(M) = -1`) flips triangle winding to CW, which either gets culled by `FrontSide` or has its normals inverted inward by Three.js's `DoubleSide` `gl_FrontFacing` check. Pre-swapping vertices `(v1, v2)` on a non-indexed clone for the $N$ odd reflection wedges restores CCW screen winding while keeping `mat3(M) * normal` pointing 100% outward — achieving exact 3D facet lighting and half the raster cost of `DoubleSide` across all `1,008` (`42 × 24`) reflected jewel instances.
- **Exact Planar Half-Space Wedge Clipping + Contact Leading**: Passing each wedge's inward left/right mirror normals in an `InstancedBufferAttribute` (`vec4 aClip`) clips 3D polyhedra along exact mirror planes so adjacent reflected halves seal together seamlessly at sub-pixel precision, while `min(dL, dR)` supplies free Euclidean distance to the mirror glass for leaded stained-glass contact ambient occlusion.
- **Modal Euler-Bernoulli Glass-Bead Audio**: Gem-to-gem collision impulses in the `Float32Array` oil solver trigger 2-mode crystal pings (`f0` in `2.2–5.8 kHz` + `2.756 × f0` free-bar flexural overtone) over a velocity-coupled glass-harmonica drone.

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Opens peered directly inside a machined reeded-brass ocular as a razor-sharp 16-wedge 3D faceted stained-glass avalanche tumbles and glints with live eye parallax, before shaking into a 24-wedge Lapis & 24K Gold star and pulling back to reveal the entire 1816 Victorian mahogany-and-brass telescope on its trunnion stand.
- **Feel / Juice**: **5 / 5** — Tactile viscous oil inertia + internal brass lifters carrying jewels into slow avalanches, `Space` shake jolt + micro camera impulse, dual-perspective smoothstep camera glide, calibrated `1.18`-threshold facet glints, and collision-driven Murano glass clinks.
- **Clarity**: **5 / 5** — Self-explanatory drag/scroll barrel spin, clear live symmetry/barrel HUD, pill-scrimmed hint, and auto-wrapping 2-row mobile controls.
- **Performance / Robustness**: **5 / 5** — `58.6 fps` at `1280×720`, `0` errors, `0` warnings, zero per-frame allocations (`Float32Array` physics + pre-allocated matrices), `21.0 KB` gzipped.
- **Craft**: **5 / 5** — Rich dark-field Tiffany, Lapis & 24K Gold, and Opal Bioluminescence jewel saturation, authentic reeded brass, pebbled Morocco leather, and figured Honduras mahogany instrument sculpture.
- **Average**: **5.0 / 5** — Status: **`shipped`**.

## What to Try Next
- Optional tapered 3-mirror (`(2,3,6)` / `(2,4,4)` Euclidean wallpaper Honeycomb) toggle that Tile-tessellates the infinite plane beyond the circular brass bezel.
- Interactive jewel-maker drawer allowing users to drop custom-cut Murano cane slices or liquid mercury droplets into the oil drum.
