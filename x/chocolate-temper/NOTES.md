# Chocolatier Couverture — Molten Chocolate Tempering & Pralines (`chocolate-temper`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/chocolate-temper/index.html`, `x/chocolate-temper/NOTES.md`, `media/chocolate-temper.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs chocolate-temper --seconds 12`, visual inspection of `media/chocolate-temper.jpg`, `tmp/review/chocolate-temper_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 7 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. A Belgian chocolatier's cool Carrara marble tempering slab! Sweep a gleaming 3D stainless-steel bench scraper across molten pools of Valrhona 70% Dark, Ruby Berry, Caramelized Blonde, or Matcha White couverture to fold thick glossy ribbons and cool the cocoa-butter crystals along the authentic tempering curve (`45°C → 31.5°C Mirror Gloss!`), flanked by faceted gold-dusted gem praline bonbons.

## Interesting Techniques
- **512×512 Viscous Couverture Ribbon Folding FBO**: Persistent ping-pong height & ribbon-ridge buffer (~2 MB VRAM) that sculpts thick, rounded, high-relief glossy folded chocolate waves with 9-tap Sobel specular normals as the 3D steel scraper sweeps across the marble.
- **Live Tempering Crystal-Snap Sheen Curve**: Dynamically sharpens studio clearcoat reflections as active scraping cools the molten couverture from warm satin `45°C` down to mirror-snap tempered `31.5°C`!
- **Faceted Belgian Gem Bonbons & Edible 24K Gold Dust**: 6 sculpted multi-facet diamond praline bonbons arrayed along the top marble edge catching synchronized couverture gloss & gold shimmer.

## Review Log
- **v1** (`59.2 fps`, `10.1 KB` gzip, 0 errors): Juicy high-relief folded Valrhona & Ruby couverture ribbons on veined Carrara marble with 6 faceted Belgian gem pralines and walnut-handled steel bench scraper, but visual inspection flagged blocky square `floor()` gold-dust pixels, tall mobile dock overlap behind the hint pill, and slight top-left subtitle proximity to the marble border.
- **Polish Pass 1** (`59.1 fps`, `10.2 KB` gzip, `9.3 MB` JS heap, `20.2 ms` worst frame, 15 geos, 0 errors): Upgraded edible 24K lustre dust to fine circular micro-diamond flecks, compacted the mobile flavor dock into a crisp 2-row pill with raised hint clearance, and shifted camera framing slightly to give editorial typography spacious breathing room. Verified `media/chocolate-temper.jpg` and desktop/mobile live playtest screenshots — mirror-gloss Belgian chocolatier craft.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 5/5 — glossy folded Ruby & 70% Valrhona chocolate ribbons gliding under a steel scraper on veined Carrara marble with 6 gem pralines.
2. **Feel/juice**: 4.8/5 — persistent 512² ribbon-folding FBO, live `45°C → 31.5°C` tempering crystal-snap specular shift, 24K gold dust toggle, and chime WebAudio.
3. **Clarity**: 4.9/5 — live temperature & temper state HUD, clean zero-overlap controls on desktop and `390×844` mobile.
4. **Performance/robustness**: 5/5 — `59.1 fps` at `1280×720`, `10.2 KB` gzip, `9.3 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 4.9/5 — veined Carrara marble with chocolate edge drop-shadows, high-relief Sobel ribbon normals, faceted gold-cupped Belgian pralines.
- **Average**: **4.9 / 5.0** — **SHIPPED**.

## What to Try Next
- Add a polycarbonate praline-shell dipping mode (`P`) that pours tempered couverture directly into the 6 faceted diamond molds.


## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Preserved 100% of the 3-stage Belgian Tempering Studio gameplay (`Melt 45°C → Twin-Scraper 31.5°C Beta-V Fold → Glaze 6 Faceted Gem Pralines`) and `shared/audio-react.js`, retiring the bottom dock in favor of a **Collapsible `Tweakpane v4` Chocolatier Bench (`expanded: false`) + Bottom-Right Belgian Tempering Curve SVG Instrument (`45° → 27.5° → 31.5° ★`)**.
- **Visual Craft**: Upgraded to `THREE.AgXToneMapping`, half-res bloom, Photo Mode (`P`), PNG Snapshot Export, and clean `?demo` (zero bottom hint bar).
- **Verification**: `capture.mjs --seconds 12` (`19.5 KB` gz, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (zero overlap across `SYNC AUDIO`, tempering card, and Beta-V SVG bench module).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
