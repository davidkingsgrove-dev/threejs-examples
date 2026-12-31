# Kinetic Origami (`paper-origami`)

## Brief — Change / Preserve / Proof

### Change
- **Owned paths**: `x/paper-origami/index.html` (single-file Three.js experience) and `x/paper-origami/NOTES.md`.
- **Concept**: Serene sunlit Japanese paper-craft studio desk showcasing 4 real-time mathematical rigid-fold origami sculptures folding smoothly from a flat square sheet (`0%`) to sculpted 3D forms (`100%`):
  1. **Miura-Ori Tessellation (`1`)** — exact closed-form zero-stretch spherical-trig `8×8` herringbone rigid-fold accordion (`uz = a cos α / cos θ`, `ux = √(a² − uz²)`).
  2. **Paper Crane / Orizuru (`2`)** — continuous flat-square-to-crane crease fold (exact Preliminary Square Base via `tan(αm/2) = (√2 + 1) tan(β/2)` → Bird Base → puffed diamond torso, V-folded rising neck/tail, reverse-folded head/beak, and gracefully flapping wings with secondary wingtip lag).
  3. **Waterbomb Tessellation (`3`)** — brick-shifted watertight 8-triangle waterbomb diamond grid curling smoothly from a flat sheet into a spherical-cap geodesic pavilion dome.
  4. **Origami Lotus Blossom (`4`)** — single-sheet 24-ray 3-tiered concentric star-fold lotus blooming into 8 pointed boat-cupped petals with delicate chiral twist.
- **Materials & Studio**: Dual-sided procedural *Chiyogami* washi paper shader (`onBeforeCompile` over `MeshStandardMaterial`: front artisan color + kozo mulberry silk fibers + Kanazawa gold-leaf flecks; reverse unbleached ivory; backlit subsurface paper translucency; bone-folder crease AO), 4 curated palettes (`P`: Vermilion & Ivory, Indigo & Gold-Leaf, Sakura & Cream, Matcha & Linen), warm honey-hinoki desk + millimeter architectural linen cutting mat + honey-bamboo/brass bone folder, brass paperweight & swatch stack, low raking `2048×2048` `PCFShadowMap` morning sunlight, un-tonemapped 3D Mountain/Valley crease overlay + top-right 2D Crease Pattern Blueprint (`C`), synthesized WebAudio paper-rustle & D-Yo pentatonic koto milestone chimes (`M`), and aspect-correct post-bloom interactive in-canvas `CanvasTexture` HUD (desktop 1280×720 and mobile 390×844).

### Preserve
- Untouched outside owned paths: `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` directories.
- Contract satisfied: single `index.html`, `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `window.__ready = true` after first frame, `?demo` attract mode with no start gate, mouse + keyboard + touch, resize-safe, `THREE.PCFShadowMap`, single `renderer.compile(scene, camera)` at boot, `htmlGzip ≤ 28 KB`, `0 errors`, `0 warnings`, `fps ≥ 55`.

### Proof
- Capture: `node tools/capture.mjs paper-origami --seconds 14` → `ok: true`, `htmlGzip: 21520` (**21.0 KB**), `fps: 59.1`, `worstFrameMs: 28.9`, `errors: []`, `warnings: []`.
- Live Playwright playtest (without `?demo`) at `1280×720` and `390×844` exercising all 4 models (`1–4` & mobile touch taps), fold slider dragging & `[` / `]` keys, Crease overlay (`C`), Paper palettes (`P`), Auto-Breathe (`Space`), orbit drag, and Mute (`M`) → `ok: true`, `errors: []`, `warnings: []`.
- Visual inspection of `media/paper-origami.jpg`, `tmp/review/paper-origami_1..4.jpg`, and 6 live desktop/mobile screenshots across v1, Polish Pass 1, and Polish Pass 2.

---

## Review Log & Polish Passes

### v1 Baseline (`24.0 KB` gzip, `59.3 fps`, `0 errors`, `0 warnings`)
Candid critique after inspecting poster, 4 review frames, and 6 live desktop/mobile shots:
1. **Lighting & contrast too flat**: high hemisphere/fill lights (`0.72` / `0.42`) washed out cast shadows on the pale cutting mat; desk texture showed subtle horizontal stripe banding at grazing angles.
2. **Crane silhouette & camera**: wing pockets (`MFR/MBR`) drooped too wide like awkward legs; default `?demo` yaw put the crane's right wing behind the beak instead of a clean 3/4 silhouette.
3. **Waterbomb corner ears**: un-tapered rectangular dome bend caused bottom corners to droop unevenly and pleats (`±0.22`) felt overly spiky.
4. **Lotus petal readability**: 16-ray outer ring produced wide jagged triangles rather than delicate cupped pointed lotus petals.
5. **Gold-leaf bloom hotspots & bone folder contrast**: bloom threshold `1.06` made isolated metallic gold flecks pop as white dots; white bone folder disappeared against the cream mat.
6. **Mobile HUD bugs (`390×844`)**: `CREASE MAP` title collided with `— M` legend; dark toast collided with the top-right crease card; flat Miura sheet cropped slightly at left/right edges.

### Polish Pass 1 (`21.0 KB` gzip, `58.9 fps`, `0 errors`, `0 warnings`)
- Re-lit studio with low ~$27^\circ$ raking golden morning sun (`3.45` intensity), dialed back fill/hemi (`0.44` / `0.22`) for dramatic gallery chiaroscuro shadows, replaced desk texture with organic grain-wave honey hinoki + max anisotropy, deepened cutting mat linen & grid contrast, and carved a honey-bamboo & brass bone folder.
- Raised `UnrealBloomPass` threshold to `1.38` (`strength: 0.10`) and softened gold-leaf roughness (`0.34`) to eliminate white specular bloom dots.
- Sculpted Orizuru Crane closed central belly keel (`MFR/MBR` tucked to `±0.14`) and broadened sweeping wings (`±1.86`).
- Switched Waterbomb Dome to smooth spherical-cap radial projection with calm perimeter corners and cleaner `±0.145` diamond facets.
- Upgraded Lotus Blossom to a 24-ray (8 boat-cupped petal) 3-tiered concentric origami structure.
- Moved `— M  -- V` legend to the bottom of the `CREASE PATTERN` card, repositioned mobile toast cleanly above the bottom dock, and enabled `toneMapped: false` on 3D crease lines.

### Polish Pass 2 (`21.0 KB` gzip, `59.1 fps`, `worstFrameMs: 28.9`, `0 errors`, `0 warnings`)
- Dialed Orizuru Crane hero 3/4 camera angle (`camYaw: -0.44`, `?demo` sweep `-0.62 → -0.06`) so the poster JPG and Frame 2 frame the crane's beak, diamond torso, dual-sided vermilion/ivory wings, and crisp winged shadow cleanly against warm sunlit wood.
- Refined Lotus Ring 4 outer cheek tuck (`lerp(1.0, 0.68, s2)`) so flat `0%` stays a pure exact square while folded `100%` unfurls 8 crisp pointed staggered lotus petals.
- Tuned Vermilion palette Mountain crease color to warm luminous gold-coral (`#ffc747`) with `0.011` normal lift for unmistakable readability, and increased portrait camera distance factor to `1.72` so flat sheets fit completely inside `390×844`.

---

## Final Rubric Scores (Good Enough Verdict: **PASS — Shipped Quality**)
| Criterion | Score | Notes |
|---|---|---|
| 1. **Hook in 5 s** | **5 / 5** | Instant sunlit architectural studio look; 8×8 Miura-Ori accordion & 2D/3D crease diagram open immediately, transitioning to an unmistakable flapping Orizuru Crane poster shot. |
| 2. **Feel / Juice** | **4.5 / 5** | Real-time smooth damped fold scrubbing, articulated wing flapping with tip lag, subtle bloom & backlit paper translucency, tactile velocity-mapped WebAudio paper rustle + D-Yo koto milestone chimes, smooth model/camera easing. |
| 3. **Clarity** | **5 / 5** | Tactile `FLAT ↔ 100%` fold scrubber, live fold % & dihedral angle telemetry, labeled model/action pills, auto-fading controls hint, and synchronized 2D/3D Mountain/Valley crease map. |
| 4. **Performance / Robustness** | **5 / 5** | `59.1 fps` (worst frame `28.9 ms`), `21.0 KB` gzip, `0 errors`, `0 warnings`, clean desktop `1280×720` and touch mobile `390×844` layout & hit-testing, resize-safe. |
| 5. **Craft** | **4.5 / 5** | Museum photography lighting, dual-sided procedural kozo-fiber + gold-leaf washi shader, zero-stretch Miura-Ori & Preliminary Base trig, crafted studio desk props. |

**Average**: **4.8 / 5.0** (all must-haves pass, every score ≥ 4.5).

## Interesting Things Discovered / Created
- **Closed-form Preliminary vs. Waterbomb Base duality**: solving `cos αm cos β + √2 sin αm sin β = 1` via half-angle tangent substitution yields `tan(αm/2) = (√2 ± 1) tan(β/2)`, where the `−` branch is the exact 1-DOF Waterbomb umbrella fold and the `+` branch is the exact 1-DOF Preliminary Square Base fold of the Japanese Crane.
- **Automatic Mountain/Valley crease classification**: evaluating the dot product `n0·(p1 − mid) + n1·(p0 − mid)` on shared non-coplanar edges at a canonical folded state automatically filters out flat quad triangulation diagonals (like Miura-Ori parallelogram splits) and guarantees 100% consistent Mountain vs. Valley coloring across both the 3D `LineSegments` overlay and the 2D `CREASE PATTERN` blueprint.
- **Packed 3-channel procedural washi shader**: packing paper tooth (`R`), organic curved kozo mulberry fibers (`G`), and irregular Kanazawa gold-leaf flecks (`B`) into one `256×256` procedural canvas texture allows instant zero-allocation theme switching across all 4 Chiyogami palettes with metallic gold specular modulation and reverse-side ivory backlit translucency.

## What to Try Next
- Interactive crease-pattern painter / custom fold-angle wave propagation across Miura-Ori sheets (ripple fold wave from cursor click).
- Soft ambient contact-shadow plane or subtle floating dust motes in the raking morning light beam.
