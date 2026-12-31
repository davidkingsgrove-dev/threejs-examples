# Amalfi Tide (`amalfi-tide`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/amalfi-tide/index.html` and `x/amalfi-tide/NOTES.md` — a sunlit Townscaper-inspired Mediterranean coastal cliff town builder. Clicking/tapping places and carves pastel plaster villas on a `9×9×6` grid while an instant contextual constraint solver compiles limestone foundation walls, recessed shuttered windows with sills, true curved semicircular `ExtrudeGeometry` stone alley arches, scalloped terracotta roofs, glazed cobalt-and-gold Amalfi Majolica cupolas with brass finials, rooftop cypress terraces, and catenary string lanterns — perched on faceted travertine cliffs with a stone harbor jetty, bobbing wooden lateen-sail *gozzo* boats, circling seagulls, 5-octave sunlit Tyrrhenian waves, 6 plaster swatches, 3 lighting moods (`Morning`, `Golden Hour`, `Twilight`), and surf + marimba WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences (including sibling chats' `x/wfc-cliff-town` and `x/terracotta-tide`), and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs amalfi-tide --seconds 14` exits 0 (`ok: true`, ≥ 55 fps @ `1280×720`, ≤ 30 KB gzip, 0 console errors/warnings); live Playwright playtest without `?demo` placing blocks, switching lighting moods, and testing `1280×720` + `390×844`; visual inspection of every pass.

## Inspiration
- Oskar Stålberg's *Townscaper* and Amalfi Coast / Positano cliffside architecture — reimagined as a tiny `15.4 KB` gzip, zero-asset procedural Three.js diorama with contextual arches, cupolas, and live time-of-day moods.

## Interesting Techniques Discovered / Created
1. **Zero-Asset Procedural Architectural Texture Suite + PMREM Coastal IBL**: Generates five crisp `CanvasTexture` maps on boot (hand-troweled limewash stucco, mottled travertine cliff rock, cut limestone masonry, scalloped terracotta roof tiles, diamond Majolica cobalt dome tiles, and paned window glass) paired with a procedural gradient sky `PMREMGenerator` environment so glazed domes and shadowed facades retain rich Mediterranean bounce light.
2. **Contextual Constraint-Solved Instanced Architecture**: Recompiles the `9×9×6` voxel lattice in `< 1 ms` into `InstancedMesh` batches — automatically promoting exposed ground layers to limestone foundations, narrow ground-level gaps to extruded semicircular stone arches, high alley spans to draped catenary lantern strings, sheltered corners to cypress courtyards, and isolated tall spires to Majolica cupolas with golden finials.
3. **5-Octave Non-Orthogonal Sea & Shoreline Surf Shader**: Uses five rotated wave vectors to eliminate grid banding across the Tyrrhenian Sea, paired with a dual-band animated white surf ring conforming to the organic 5-lobe cliff coastline.

## Review Log & Polish Passes
- **v1 (`59.2 fps`, `11.8 KB` gz, 0 errors)**: Core builder, arches, twilight glow, and audio worked, but visual inspection exposed 7 clear defects: open-hemisphere boat hulls were invisible from above (leaving floating red gunwale rings!), orange-only Golden Hour lighting crushed cool plaster & cobalt domes to near-black, untextured cliffs looked like brown blobs, daytime windows looked flat white with thick black borders, top-left white title washed out into bright sea glare, hover wireframe showed diagonal lines, and 2-wave sea shader showed grid banding.
- **Pass 1 (`59.1 fps`, `15.0 KB` gz, 0 errors, `15.6 MB` desk / `15.1 MB` mob heap)**:
  - Rebuilt solid closed wooden *gozzo* boats with white hulls, colored waterline stripes, teak decks, masts, and lateen sails floating cleanly in open turquoise water; added a cut-stone harbor jetty with wooden bollards.
  - Added procedural PMREM sky IBL + cool sky-blue shadow fill + 5 procedural architectural `CanvasTexture`s (stucco, limestone, scalloped terracotta tiles, diamond Majolica cobalt domes + gold finials, recessed paned windows with green louvered shutters & sills).
  - Upgraded sea to 5 non-orthogonal wave octaves + lacy organic shoreline foam; switched hover cursor to clean 12-edge `EdgesGeometry`; added a frosted dark-navy glass plate behind the top-left `AMALFI TIDE` title for 100% contrast in all 3 moods.
- **Pass 2 (`59.3 fps`, `worstFrameMs: 28.6`, `15721 B` = `15.4 KB` gz, 0 errors, 0 warnings, `14.9 MB` desk / `13.7 MB` mob heap)**:
  - Separated natural mottled travertine `rockTex` from masonry `stoneTex` so cliff boulders no longer showed brick rings, while foundations and jetty kept cut stonework.
  - Replaced deterministic scanline stipple in `plasterTex` with PRNG stipple for silky limewash walls.
  - Carved an iconic front waterfront stone archway visible right on load (`4 ARCHES · 3 DOMES`), spaced the 4 boats evenly around the turquoise harbor, and boosted Twilight window bloom (`emissiveIntensity: 2.35`, warm amber `#ffb448`) for dreamy evening radiance.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Sun-drenched pastel Positano cliff village with cobalt Majolica domes, curved stone arches, harbor jetty, lateen boats, and twilight glow. |
| 2. Feel / juice | 4.9 | Springy block pop-in, marimba plonks + gentle surf audio, circling seagulls, bobbing boats, warm twilight bloom, smooth orbit. |
| 3. Clarity | 5.0 | Crisp frosted HUD plate, 6 tactile plaster swatches, clean 12-edge hover outline, obvious BUILD/CARVE/MOOD controls. |
| 4. Performance / robustness | 5.0 | `59.3 fps` @ `1280×720`, `15.4 KB` gzip, `13.7–14.9 MB` JS heap, 0 errors/warnings, desktop & `390×844` touch verified. |
| 5. Craft | 4.9 | Hand-crafted zero-asset textures, warm/cool lighting harmony, cohesive Mediterranean palette across all 3 moods. |
| **Average** | **4.96** | **Good enough — SHIPPED** |

## What to Try Next
- Shareable `?town=` compact base64 grid URL encoding so players can share custom coastal cliff villages with a single link.
