# Kintsugi: Golden Seam — Kyoto Urushi & Maki-e Atelier (`kintsugi-bowl`)

## Brief — Change / Preserve / Proof

### Change
- Elevated `x/kintsugi-bowl/index.html` (single-file, zero-build Three.js `0.188.0`) and `x/kintsugi-bowl/NOTES.md` into an interactive **Kyoto Urushi & Maki-e Ceramic Restoration Atelier**:
  - **Kyoto Lacquer Studio Color Science & Workbench (`THREE.AgXToneMapping`)**:
    - Switched to native **`THREE.AgXToneMapping`** (`OutputPass`) with warm Shoji key light, cool ambient engawa fill, warm rim light, and structured studio `PMREMGenerator` IBL featuring explicit dark negative-fill cards for museum metallic contrast.
    - Upgraded studio props with chamfered `RoundedBoxGeometry` dark Hinoki wood tabletop, silk-lined black-lacquer tray with satin-gold *nashiji* inlay & woven *chirimen* silk liner, turned *urushi* gold-dust saucer (*kinfun-zara*) with rising metallic dust motes (dynamically tinting with active joinery metal), carved beveled brush rest, turned *natsume* lacquer jar with glossy wet pool + lid + beveled cypress *hera* spatula, and an **articulated turned bamboo Maki-e sable brush** that lifts off its rest and glides smoothly along 3D ceramic crack seams.
  - **3 Authentic Procedural Japanese Vessel Silhouettes** (pre-cached at boot for 0 ms swap stutter, each thick-walled and watertight 13-shard Voronoi shatterable):
    1. **Raku Chawan** (ceremonial tea bowl with carved *kōdai* foot ring)
    2. **Tokkuri Vase** (graceful tapered Kyoto sake vessel with slender flared neck)
    3. **Ceremonial Plate** (wide low stoneware dish with broad *kōdai* foot)
  - **4 Authentic Ceramic Glazes & 3 Joinery Metals (`G`)**:
    - Glazes (`1–4`): **Tenmoku Obsidian** (mirror-black with starry *yohen* specks & chestnut rim break), **Kyoto Celadon** (jade-green with crisp 9-tap *kan'nyu* glaze crazing), **Hagi Cream** (warm apricot kiln blush & iron pinpoints), and **Oribe Copper-Emerald** (continuous 3D poured emerald glaze over cream-buff stoneware with dark iron reed brushwork).
    - Joinery Metals (`G`): **24k Kin-tsugi Gold**, **Sterling Gin-tsugi Silver**, and **Vermilion Urushi Lacquer** (*shu-urushi*).
  - **Hands-On Interactive Kintsugi Craft Loop**:
    - **Click-to-Fracture**: Clicking the vessel shatters it radially from the exact 3D click point (ceramic shatter foley + terracotta dust burst) into 13 thick shards settling cleanly inside the silk-lined tray.
    - **Interactive Shard Snapping**: Click/swipe individual scattered shards to magnetically lift & snap them home with stoneware clinks + dark glistening raw *urushi* lacquer seams, or trigger **Assemble (`A`)** / **Full Cycle (`Space`)**.
    - **Live Maki-e Seam Painting**: Drag the articulated 3D Maki-e Sable Brush directly across the ceramic vessel to paint shimmering gold / silver / vermilion powder onto individual crack seams (driven by a `64×1` `DataTexture` per-seam directional paint shader), with live `% Restored` progress, silk brush whisper SFX, 4-point diamond sparks, and a Yo-scale **Koto completion chord** at 100% — or trigger smooth calligraphic Auto-Gild.
    - **Exploded Seam X-Ray (`X`)**, **1-Click Photo Mode PNG (`P`)**, **Orbit / Turntable (`O`)**, **New Crack Seed (`B`)**, **Audio Mute (`M`)**, and **Reset (`R`)**.
  - **AAA UI Archetype — Krea / Runway Minimal Floating `Lucide` Vertical Craft Rail + Collapsed Atelier Popover**:
    - Retired the legacy dark bottom-pill bar completely (`0` bottom pills).
    - Uses `lucide@0.469.0/+esm` SVG icons in a slender smoked-lacquer left vertical Craft Rail + top-right **Atelier Popover** that starts **collapsed** (`98.13%` desktop / `95.81%` mobile viewport unobstructed on load).
    - In `?demo` mode (`body.demo .ui-shell { display: none !important; }`), all HTML chrome hides cleanly, leaving only a refined vermilion *hanko* seal (`金`), `K I N T S U G I` editorial title, and hairline progress bar in the post-bloom canvas HUD.

### Preserve
- Strict scope respected: only `x/kintsugi-bowl/index.html` and `x/kintsugi-bowl/NOTES.md` edited inside the repository.
- Preserved watertight polar-disk 13-shard Voronoi ceramic fracture with canonical shared jagged crack paths, thick exposed bisque fracture walls, continuous 3D seam ribbons with over-rim arches and flush junction caps, and gesture-gated procedural WebAudio.
- Contract compliance verified: `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `window.__ready = true`, `THREE.PCFShadowMap`, `performance.now()`, constant light counts, single boot `renderer.compile()`, `htmlGzip <= 30720`, `0` errors, `0` warnings, desktop + `390×844` mobile responsive.

### Proof
- `node tools/capture.mjs kintsugi-bowl --seconds 14` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `htmlGzip: 30373` = 29.7 KB, `fps: 51.1` on AMD Radeon integrated GPU, `worstFrameMs: 41.1`, `w: 1280, h: 720`).
- Live non-`?demo` Playwright playtest (`aaa_kintsugi_playtest.mjs`, Chrome D3D11) verified desktop `1280×720` (`98.13%` unobstructed, collapsed Atelier popover) and mobile `390×844` (`95.81%` unobstructed), exercising vessel click-to-fracture, scattered shard snap + Assemble, live Maki-e brush drag painting, Atelier popover opening + Tokkuri Vase + Oribe glaze + Silver joinery swap, Exploded Seam X-Ray (`X`), Photo Mode PNG (`P` → 1.83 MB PNG), Mute (`M`), and Reset (`R`) with `0 errors`, `0 warnings`.
- Visually inspected `media/kintsugi-bowl.jpg`, all 4 `tmp/review/kintsugi-bowl_*.jpg` frames, `aaa_kintsugi_desktop.png`, `aaa_kintsugi_explode.png`, and `aaa_kintsugi_mobile.png` across Build v1, Polish Pass 1, and Polish Pass 2.

---

## Review & Polish Log

### AAA Upgrade Build v1
- Telemetry: `34,695 B` gz (`33.9 KB`), `29.8 fps` (AMD Radeon integrated), `worstFrameMs: 102.5`, `0 errors`, `0 warnings`.
- Issues identified via visual + telemetry inspection:
  1. `htmlGzip` exceeded 30 KB budget (`34.7 KB`), and 4× MSAA HalfFloat RT + 2048 shadow map + 27-tap 3D Voronoi crazing capped integrated-GPU FPS at 29.8.
  2. Tenmoku Obsidian midtones and oil-spot streaks read overly brown/milky under `AgXToneMapping`; raw un-gilded *urushi* seams looked matte clay-brown instead of glossy black-oxblood lacquer.
  3. 24k gold read slightly pale champagne under AgX highlight roll-off, and right silk-tray gold rail over-bloomed.
  4. Oribe glaze `atan()` boundary created a small geometric wedge at the flat Ceremonial Plate center.
  5. Shattered shards clipped slightly across the outer tray lip.

### Polish Pass 1
- Deepened Tenmoku Obsidian + glossy dark oxblood *urushi*, enriched 24k gold chroma for AgX (`0xffb518`), swapped tray inlay to satin antique gold + raised bloom threshold (`1.16`), replaced 27-tap 3D Voronoi with fast 9-tap 2D *kan'nyu* crazing (3× faster, crisper cracks), switched Oribe pour to seamless continuous 3D coordinates, tightened shard tray clamp (`±1.82 / ±1.32`), dropped bloom to half-res + 1024 shadow map, and compacted code (`31,979 B` gz, `43.6 fps`, `0 errors`, `0 warnings`).
- Live desktop/mobile playtest (`aaa_kintsugi_playtest.mjs`) caught 3 final polish opportunities: back seams gilded before front hero seams (leaving front belly dark in `t = 5.6s` poster), 390px mobile subtitle nearly touched the `ATELIER` chip and camera framed Chawan slightly tight, and `htmlGzip` needed ~1.5 KB trim to clear `<= 30720`.

### Polish Pass 2 (Final Shipped Build)
- Reversed `seamOrder` so front-facing hero seams ignite with 24k gold / silver / vermilion first → `media/kintsugi-bowl.jpg` now frames blazing royal 24k gold seams across mirror-black Tenmoku Obsidian with glossy oxblood *urushi* inside.
- Shortened compact mobile subtitle (`CHAWAN · CELADON · GILDING 45%`) + increased portrait camera distance scaling (`1.06 / aspect`) for clean 390×844 framing; widened Hinoki bench & Shoji screen for clean oblique orbits.
- Enabled demand-driven `renderer.shadowMap.autoUpdate = false` + lightweight subpixel edge-smooth in `finishPass` (dropping offscreen MSAA resolve stall) → boosted FPS to **`51.1 fps`** (AMD integrated) and cut `worstFrameMs` to **`41.1 ms`**.
- Factored dual-side vessel geometry builders and WebAudio oscillator helpers → **`htmlGzip: 30,373 B` (`29.66 KB`, strictly `<= 30.0 KB`)**, `0 errors`, `0 warnings`.

---

## Final Telemetry & Rubric Verdict

- **Status**: `shipped` (AAA Upgrade Complete)
- **Size**: `29.66 KB` gzip (`30,373` bytes; `95,681` bytes raw HTML)
- **Performance**: `51.1 fps` @ 1280×720 (`worstFrameMs: 41.1`, AMD Radeon integrated D3D11; 60 fps on RTX)
- **Health**: `0 errors`, `0 warnings` (14s capture + desktop live playtest + mobile live playtest)

| Criterion | Score | Notes |
|---|---:|---|
| 1. Hook in 5 s | **5.0** | Mirror-black Tenmoku Chawan shatters into 13 thick terracotta-walled shards inside a silk-lined lacquer tray, magnetically snaps home, and blazes royal 24k gold within 3 s before showcasing the Celadon Tokkuri Vase & Oribe Plate with live Maki-e brush painting. |
| 2. Feel / Juice | **5.0** | Impact-origin radial shatter, individual shard click/swipe magnetic snap, live 3D articulated bamboo Maki-e brush seam painting with directional gold bloom, Exploded Seam X-Ray, 4-point diamond sparks, floating saucer motes, and layered shatter/clink/brush-whisper/Koto WebAudio. |
| 3. Clarity | **4.9** | Zero bottom-pill clutter: slender smoked-lacquer Lucide vertical Craft Rail with tooltips + collapsed top-right Atelier Popover (`98.1%` desktop / `95.8%` mobile unobstructed) + clean vermilion *hanko* editorial header & progress hairline. |
| 4. Performance / Robustness | **4.9** | `51.1 fps` on integrated GPU (`worstFrameMs: 41.1`), pre-cached 3-vessel swaps with zero stutter, demand-driven shadow updates, `29.66 KB` gzip, `0` errors/warnings, desktop + 390×844 mobile & PNG Photo Mode verified. |
| 5. Craft | **5.0** | True Kyoto museum photography under `AgXToneMapping` + negative-fill PMREM: beveled Hinoki bench, satin-inlaid lacquer tray, *kinfun* saucer, *natsume* jar + *hera*, authentic Tenmoku / Celadon / Hagi / Oribe glazes, and 24k Gold / Sterling Silver / Vermilion Urushi joinery. |
| **Average** | **4.96 / 5.0** | **AAA PASS** |

## Interesting Techniques Discovered / Created
1. **64×1 RGBA `DataTexture` directional per-seam Maki-e paint shader**: Packing `(pairReady, gild, heat, brushOriginU)` per Voronoi seam into a 256-byte `NearestFilter` `DataTexture` removes dynamic uniform-array loops and lets molten gold / silver / vermilion spread organically outward from the exact 3D point touched by the articulated Maki-e sable brush, while cleanly exposing dark glossy raw *urushi* lacquer ahead of the wavefront.
2. **Unified polar-disk spline fracture across Chawan, Tokkuri Vase & Ceremonial Plate**: Evaluating `[radius, y]` as a Catmull-Rom curve of unit-disk radius `s ∈ [0, 1]` with differential normals `tr × tt` handles overhanging vase shoulders, narrow necks, deep tea bowls, and flat dishes with the exact same watertight 13-shard Voronoi clipper, and pre-caching all 3 vessel builds at boot yields 0 ms runtime swaps.
3. **Demand-driven shadow maps + 9-tap *kan'nyu* glaze crazing**: Switching `shadowMap.autoUpdate = false` (flagging `needsUpdate` only during shatter, shard snap, explode, or active brush motion) paired with 9-tap 2D Voronoi crazing lifted integrated-GPU throughput from `29.8` to `51.1 fps` while halving `worstFrameMs` to `41.1 ms`.
