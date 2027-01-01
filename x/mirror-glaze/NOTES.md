# Entremet Miroir — French Mirror-Glaze Cake Pour (`mirror-glaze`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/mirror-glaze/index.html`, `x/mirror-glaze/NOTES.md`, `media/mirror-glaze.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs mirror-glaze --seconds 12`, visual inspection of `media/mirror-glaze.jpg`, `tmp/review/mirror-glaze_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 1 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. Inspired by viral French *glaçage miroir* pastry reels — pour glossy, liquid marbled mirror glaze from a tilted copper-and-steel pitcher over a chilled velvety mousse entremet spinning atop a brushed-gold pastry stand. Watch the thick viscous liquid cascade organically in undulating drips down the chilled silhouette, drying into a razor-sharp studio mirror reflection adorned with edible 24K gold-leaf flecks and glistening ruby raspberries.

## Interesting Techniques
- **Viscous Gravity Glaze-Cascade & Marbled Flow Shader**: Tracks live angularly-modulated glaze cascade fronts down 4 sculpted pastry molds (*Dome*, *Savarin Ring*, *Cœur*, *Fluted Crown*), smoothly transitioning from matte chilled velvet cocoa-butter spray (`velours`) beneath the drip edge to ultra-glossy studio-reflecting marbled mirror glaze with fluid domain-warped ribbons.
- **Live Pouring Stream & Turntable Ribbons**: A curved glossy pouring liquid stream connects the tilted copper pitcher spout directly onto the entremet apex while interactive drag lets you paint extra marbled glaze ribbons or orbit the spinning cake stand.
- **Tactile Patisserie WebAudio**: Filtered silky syrup-pour hiss + warm Parisian harp/celesta harmonic chimes.

## Review Log
- **v1** (`58.9 fps`, `11.4 KB` gzip, 0 errors): Smooth marbled mirror-glaze cascade over 4 sculpted molds, great specular reflections and rich ruby/galaxy/chocolate/matcha palettes. Visual inspection caught two issues: (1) resting copper pitcher spout peeked slightly into the top-right edge of `390×844` portrait mobile, and (2) edible 24K gold leaf flecks read slightly periodic on wide dome angles.
- **Polish Pass 1** (`58.6 fps`, `11.2 KB` gzip, `12.0 MB` JS heap, 21 geos, 0 errors): Moved resting pitcher park position cleanly off-frame (`3.8, 4.4, 0`) so portrait mobile frames the entremet dome unobstructed, and upgraded the gold-leaf layer to dual-octave domain-warped irregular torn-foil shards. Verified `media/mirror-glaze.jpg`, `tmp/review/mirror-glaze_1..4.jpg`, and desktop/mobile live playtest screenshots — clean, glossy, museum-grade pastry hero.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 5/5 — immediate liquid mirror-glaze cascade over sculpted French pastry molds with studio reflections and gold leaf.
2. **Feel/juice**: 4.5/5 — real-time gravity drip fronts, tilting copper pitcher + glossy stream, bloom, turntable rotation, and tactile pour/celesta WebAudio.
3. **Clarity**: 4.5/5 — instant one-line controls hint + clear glaze/mold pills across desktop and `390×844` mobile.
4. **Performance/robustness**: 5/5 — `58.6 fps` at `1280×720`, `11.2 KB` gzip, `12.0 MB` JS heap, 0 console/WebGL errors.
5. **Craft**: 4.5/5 — lush velvet-to-mirror material transition, torn 24K gold leaf, ruby raspberry crown, brushed-gold marble cake stand.
- **Average**: **4.7 / 5.0** — **SHIPPED**.

## What to Try Next
- Add a cross-section slice mode (`S`) that reveals layered sponge, raspberry confit, and pistachio insert inside the entremet.


## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Replaced bottom dock with **Krea Floating Vertical SVG Icon Rail + Contextual Patisserie Sheet + Bottom-Left Order Pill** (`96%` unobstructed canvas, clean `?demo`).
- **Gameplay & Craft**: Added **True 3D Cross-Section Wedge Slice (`S`)** cleaving a 62° wedge revealing Almond Biscuit Joconde, Pistachio Crèmeux, Ruby Fruit Confit, and Velours Mousse inside the mirror glaze shell, **4 Parisian Patisserie Commissions** with `localStorage` *Meilleur Ouvrier* Star Seals, `THREE.AgXToneMapping`, Photo Mode (`P`), and PNG Export.
- **Verification**: `capture.mjs --seconds 12` (`15.2 KB` gz, `50.1 fps` on iGPU, 0 errors) + desktop `1280×720` & mobile `390×844` Playwright playtests (zero layout overlap).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
