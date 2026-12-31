# Mariner's Relic: Ship in a Bottle (`ship-in-bottle`)

## Change / Preserve / Proof Brief
- **Change**: Built a museum-grade, single-file Three.js Wunderkammer experience at `x/ship-in-bottle/index.html` (and documented in `x/ship-in-bottle/NOTES.md`). Features an antique hand-blown glass bottle resting on sculpted baroque curved brass cradles atop a mahogany plinth (`HMS AURELIA · 1784`) and procedural nautical compass-rose chart parchment, enclosing a sculpted turquoise resin ocean and an 18th-century miniature tall ship with the authentic hinged fold-to-raise rigging pull-cord mechanism, animated braced canvas sails, waxed cork stopper, bottle-rocking swell buoyancy physics, animated glass-lens chart caustics, camera-facing crystal glass cutaway mode, 3 collectible moods (Golden Brigantine, Tempest Galleon, Moonlit Ghost), and synthesized WebAudio SFX.
- **Preserve**: Left all other directories in `x/`, `experiences.json`, `docs/*`, `index.html`, and `tools/*` untouched. Adhered strictly to `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `window.__ready = true`, `THREE.PCFShadowMap`, `performance.now()`, constant light count (5 lights, `.intensity` modulated only), `renderer.compile(scene, camera)`, DPR-scaled post-bloom `CanvasTexture` HUD (`toneMapped: false`), zero errors/warnings, `htmlGzip <= 28672`, and `fps >= 55`.
- **Proof**:
  1. `node tools/capture.mjs ship-in-bottle --seconds 14` exited `0` (`ok: true`, `htmlGzip: 26751` = `26.1 KB`, `fps: 59.1`, `worstFrameMs: 30.1`, `0` errors, `0` warnings).
  2. Visually inspected `media/ship-in-bottle.jpg` and all 4 `tmp/review/ship-in-bottle_*.jpg` review frames across v1, Polish Pass 1, and Polish Pass 2.
  3. Executed real-interaction Playwright playtest (`sb_playtest.mjs`, without `?demo`) exercising `Space` rigging fold/uncork & haul/seal, `W` swell impulse, mouse orbit drag, `G` glass cutaway toggle, `1`/`2`/`3` mood switches, and `390×844` mobile portrait resize (`ok: true`, `0` errors, `0` warnings); visually inspected `sb_desktop.png`, `sb_mobile.png`, `sb_folded.png`, and `sb_cutaway.png`.

## Inspiration & Concept
Inspired by 18th-century maritime Wunderkammer curiosities and authentic sailors' folk-art ships in bottles — centered on the unforgettable historical mechanism where all three masts hinge backward flat along the deck on brass pins, slip through the bottle neck, and are hauled upright by pulling a braided hemp rigging cord before sealing the lip with a waxed cork.

## Interesting Techniques Discovered / Created
1. **Crystal-Clear Dual-Wall Optical Glass Avoiding Transmission Buffer Blindness**: Three.js `MeshPhysicalMaterial` with `transmission > 0` renders only opaque geometry into its refraction pass, turning translucent ocean resin, spray particles, and gossamer Ghost sails invisible. Writing a dual-shell (`BackSide` inner + `FrontSide` outer) Fresnel + Beer-Lambert rim absorption + hand-blown vertical striation glass shader with a sleek upper-crown specular highlight band capped below the bloom threshold keeps the miniature ship 100% razor sharp while delivering rich sea-glass rim depth and a camera-facing **Crystal Cutaway (`G`)** window.
2. **Exact Analytical Inner-Bottle Conformance (`bottleOuterR(x)` / `bottleInnerR(x)`)**: Sharing one analytical profile function across the hand-blown punt-to-lip `LatheGeometry`, the baroque extruded brass cradles & velvet saddle tubes, the multi-wave ocean surface mesh, the curved submerged resin belly (with matched top-row slosh displacement to prevent cutaway edge seams), and bounded spray particles ensures flush zero-clipping craftsmanship from every angle.
3. **Authentic Staggered Hinged-Mast & Pull-Cord Kinematics**: Foremast, Mainmast, and Mizzenmast hinge backward to `+77°` on brass deck pins and haul upright in staggered S-curves (`0.00–0.72`, `0.08–0.82`, `0.16–0.88`), simultaneously unfurling braced (`25°` windward) stitched canvas square sails, re-triangulating `6×6` curved triangular fore-jibs, tightening 200+ pre-allocated zero-GC hemp shrouds/ratlines/stays, hauling a braided pull-cord and brass toggle through the neck, and seating the porous wine-stained cork behind a dripped red wax seal.
4. **Live Refracted Chart Caustics & Damped Cradle Buoyancy**: Tapping the bottle or pressing `W` excites a damped-harmonic bottle roll (`bottleRoll`) coupled with phase-lagged ship pitch/roll/heave, sloshing ocean waves, pocket-compass needle sway, and animated additive caustic arcs gliding across a 1024² procedural compass-rose parchment.

## Review & Polish Log

### v1 Build & Live Playtest
- **Telemetry**: `htmlGzip: 33693` (over 28.7 KB budget), `fps: 59.0`, `worstFrameMs: 31.1`, `0` errors, `0` warnings.
- **Candid r/threejs Critique**:
  1. *(Critical)* Two burgundy velvet cradle `TorusGeometry` arcs had mis-oriented Euler rotations, standing vertically across the front glass wall.
  2. *(Critical)* Front glass specular bar exceeded bloom threshold (`1.08`), creating a milky white haze across the sails.
  3. *(Critical)* `BOTTLE_Y = 1.62` sank the bottle underside `0.10` units into the walnut plinth (`y = 0.30`), hiding the sculpted brass cradles; plinth wood albedo was too dark.
  4. *(Critical)* `390×844` mobile portrait framing cropped the left punt and right cork.
  5. *(High)* Ocean surface whitecap thresholds made the water too snowy/opaque rather than translucent jewel-like turquoise resin.
  6. *(High)* Unbraced broadside sails appeared thin edge-on; `2`-triangle jibs showed a seam; `htmlGzip` needed compaction under `28,672`.
  7. *(Medium)* Cutaway rim glow was too bright; poster at `t = 5.6s` landed inside cutaway instead of full gleaming bottle.

### Polish Pass 1
- **Fixes Applied**:
  - Replaced velvet `TorusGeometry` with exact bottom-arc `TubeGeometry` hugging the brass cradle saddle; elevated `BOTTLE_Y = 1.98` so proud sculpted brass cradles gleam cleanly above warm sunlit mahogany plinth (`color: 0xc28050`).
  - Redesigned glass shader with upper-crown reflection arc capped below bloom (`<= 1.02`) and ultra-clear center (`alpha ≈ 0.032`) — zero haze over ship!
  - Braced all square yards `+25°` windward, upgraded fore-jibs to smooth `6×6` barycentric curved triangles, added red-lined open gunport lids, deck jolly-boat, bow anchor, and crisp distinct cabin window panes.
  - Deepened turquoise ocean troughs & backlit jade crests with delicate sharp lacy foam ribbons only on crest tips + bow-wave hull collar + Kelvin wake.
  - Compacted helpers & shared `GLSL_NOISE`, bringing `htmlGzip` down to `26,587` bytes (`26.0 KB`), `fps: 58.9`, `0` errors/warnings.

### Polish Pass 2 (Final)
- **Remaining Critique from Pass 1**:
  1. `media/ship-in-bottle.jpg` still snapped right at Cutaway onset because `startT` ran before `window.__ready`.
  2. `390×844` mobile still slightly clipped the right half of the cork stopper.
  3. Subtle inner/outer double-edge dashed aliasing appeared on top of the cutaway rim; tiny 1px wave-to-belly seam during cutaway close-up; faint right desk corner visible when orbiting to `-0.66`.
- **Fixes Applied**:
  - Tracked `demoT` starting after `readySet` and extended full-bottle Golden Brigantine showcase through `t = 7.2s`, locking `media/ship-in-bottle.jpg` onto the iconic gleaming complete bottle poster.
  - Upgraded mobile portrait framing (`aspectZoom = clamp(1.12 / aspect, 1.55, 2.48)` + `+0.24` X-centering) — full bottle from punt to red-waxed cork fits with crisp left/right margins at `390×844`.
  - Restricted `cutRim` exclusively to outer glass (`*(1.0 - uIn)`), added matched top-row slosh displacement to `oceanBellyMat`, enlarged mahogany desk (`40×32`) and tuned warm cabin fog (`0.036`) for seamless 360° horizons.
- **Final Telemetry**: `htmlGzip: 26751` (`26.1 KB`), `fps: 59.1`, `worstFrameMs: 30.1`, `errors: []`, `warnings: []` (both capture and live playtest).

## Final Rubric Scores
| Criterion | Score | Notes |
| --- | :---: | --- |
| **1. Hook in 5 s** | **5.0 / 5** | Immediate museum-curiosity impact: crystal-clear hand-blown bottle, gleaming brass cradles, glowing stern lanterns, animated rigging haul & cork seating within first 3 seconds. |
| **2. Feel / Juice** | **4.8 / 5** | Elastic staggered hinged masts, interactive rigging pull slider, damped bottle-rocking buoyancy, live chart caustics, subtle bloom on lanterns, 5-layer WebAudio SFX (cork pop, oak creak, dual ship's bell, surf slosh, thunder). |
| **3. Clarity** | **4.9 / 5** | Crisp museum-plaque post-bloom CanvasTexture HUD, self-explanatory brass Rigging slider + action chips (`Space`/`W`/`G`/`1–3`/`M`/`R`), clean desktop & 2-row 390×844 mobile layouts. |
| **4. Performance / Robustness** | **5.0 / 5** | Rock-solid `59.1 fps` (`30.1 ms` worst frame), `26.1 KB` gzip, `0` console errors, `0` warnings, dynamic DPR safeguard, resize-safe desktop + mobile portrait framing, mouse/keyboard/touch verified. |
| **5. Craft** | **4.9 / 5** | Hand-blown glass punt & lip, braced stitched canvas sails, 12 brass cannons with red lids, baroque stern gallery, 1024² compass-rose parchment, engraved `HMS AURELIA` plaque, 3 cohesive moods. |
| **Average** | **4.92 / 5** | **Verdict: SHIPPED (Museum-Grade)** |

## What to Try Next
- Optional clickable miniature **brass spyglass macro camera** preset that peers straight down the bottle neck bore toward the bowsprit figurehead.
- Subtle animated rain droplets trickling down the outside glass belly during Tempest Galleon mode.
