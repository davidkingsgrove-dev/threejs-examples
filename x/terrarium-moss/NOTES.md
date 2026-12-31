# Fern Wardian Case (`terrarium-moss`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/terrarium-moss/index.html` and `x/terrarium-moss/NOTES.md` — a hexagonal Victorian brushed-brass & beveled-glass Wardian botanical terrarium housing a stratified pebble/charcoal/peat cloud-forest substrate, velvety emerald cushion moss mounds, procedurally arching lanceolate ferns that unfurl when watered, crimson Amanita & glowing cyan bioluminescent Mycena mushrooms, a trickling limestone rock waterfall into a crystal pool, soft glowing golden fireflies, interactive interior mist-rain showers, 3 conservatory moods (`Sunbeam Morning`, `Firefly Dusk`, `Rainy Greenhouse`), and rain-on-glass + kalimba WebAudio.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences, and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs terrarium-moss --seconds 14` exits 0 (`ok: true`, `59.1 fps`, `10308 B` = `10.1 KB` gzip, `0` errors/warnings); live Playwright playtest at `1280×720` and `390×844` (`14.3 MB` desktop / `12.1 MB` mobile JS heap, `0` errors/warnings); visual inspection of all renders.

## Review Log & Polish Passes
- **v1 (`59.1 fps`, `9.7 KB` gz, 0 errors)**: Gleaming hexagonal brass mullions, cutaway substrate, and glowing dusk mushrooms looked charming, but the hexagonal roof glass cone was rotated 30° out of alignment with the 6 brass hip ribs, fern pinnae looked rectangular, rain drops started slightly outside the sloped roof, and fireflies rendered as square points.
- **Pass 1 (`59.1 fps`, `10308 B` = `10.1 KB` gz, `14.3 MB` desk / `12.1 MB` mob heap, 0 errors/warnings)**: Aligned roof glass flush (`rotation.y = 0`), upgraded ferns to tapered lanceolate pointed pinnae pairs with taller arching fronds, confined interior rain strictly inside the hexagonal walls, and upgraded fireflies to soft Gaussian radial glow sprites.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 4.9 | Jewel-box hexagonal brass Wardian terrarium with glowing dusk mushrooms, fireflies, and interior mist rain. |
| 2. Feel / juice | 5.0 | Rain-triggered fern unfurling animation, trickling waterfall droplets, soft glowing fireflies, kalimba & glass-rain audio. |
| 3. Clarity | 5.0 | Crisp `MIST RAIN / T MOOD / SOUND / RESET` pills and clean tabletop framing on desktop and mobile. |
| 4. Performance / robustness | 5.0 | `59.1 fps` @ `1280×720`, `10.1 KB` gzip, `12.1–14.3 MB` heap, 0 errors/warnings. |
| 5. Craft | 4.9 | Flush brass joinery, stratified cutaway soil/charcoal/pebbles, and organic tapered fern silhouettes. |
| **Average** | **4.96** | **Good enough — SHIPPED** |
