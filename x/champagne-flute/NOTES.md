# Cuvée Étoile — Effervescent Crystal Champagne & Sabrage (`champagne-flute`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/champagne-flute/index.html`, `x/champagne-flute/NOTES.md`, `media/champagne-flute.{jpg,mp4}` (local `gif`).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP dirs, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs champagne-flute --seconds 12`, visual inspection of `media/champagne-flute.jpg`, `tmp/review/champagne-flute_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest.

## Inspiration & Concept
Part 3 of the **La Maison Gourmande** Haute Pâtisserie & Mixology collection. A macro hand-blown Baccarat crystal tulip champagne flute standing on a candlelit brushed-gold & marble plinth. Drag to swirl the sloshing golden champagne, watch hundreds of fine laser-etched nucleation bubble streams racing upward into a luminous pearl *mousse* meniscus collar, and trigger **`Toast / Pop`** (`Space`) for a celebratory cork-pop effervescence surge, rising golden sparkle fountain, projected golden floor caustics, and crisp crystal clink acoustics!

## Interesting Techniques
- **True Transmissive Crystal Over Opaque Sloshing Beer-Lambert Vintage**: Pairs an outer `MeshPhysicalMaterial` (`transmission: 0.94`, `ior: 1.52`, `dispersion: 0.55`) crystal tulip flute over an opaque custom-shaded sloshing golden champagne meniscus mesh so Three.js physically refracts and disperses the wine through the curved bowl.
- **Laser-Etched Nucleation Bubble Streams & Pearl Meniscus**: Simulates 420 continuously accelerating buoyancy bubble chains emerging from laser-etched crystal nucleation sites at the flute base, bursting into sparkling mist on **`Pop`** (`Space`).
- **Projected Golden Champagne Floor Caustics & Crystal Clink WebAudio**: Animated caustic shimmer projected onto the stone marble base paired with resonant high-Q crystal glass harmonics and celebratory cork *POP!* synthesis.

## Review Log
- **v1** (`59.1 fps`, `12.0 KB` gzip, 0 errors): Refractive Baccarat crystal tulip silhouette and glowing floor caustic flower landed nicely, but visual inspection flagged that the inner champagne body read too milky/opaque and partially occluded rising perlage streams behind the bowl.
- **Polish Pass 1** (`59.3 fps`, `12.1 KB` gzip, `10.2 MB` JS heap, `19.2 ms` worst frame, 10 geos, 0 errors): Upgraded `wineMat` with exponential Beer-Lambert vintage absorption, crisp dark internal-reflection glass rim edges, and procedural vertical rising perlage bubble chains inside the wine shader itself alongside outer crystal-wall bubble streams. Verified `media/champagne-flute.jpg`, `tmp/review/champagne-flute_1..4.jpg`, and desktop/mobile live playtest screenshots (`Vintage Brut` + `Rosé Impérial`) — sparkling crystal clarity, luminous bubbles, crisp pearl meniscus, and dramatic floor caustics.

## Final Rubric (Good Enough = every score ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: 5/5 — radiant Baccarat crystal flute, rising perlage bubble chains, caustic light flower, and celebratory Sabrage burst.
2. **Feel/juice**: 4.5/5 — interactive drag slosh physics, Sabrage pop fountain, bloom, crystal clink & cork-pop WebAudio, 4 vintage cuvées.
3. **Clarity**: 4.5/5 — clean serif HUD, zero overlap on desktop and `390×844` mobile, obvious drag + Space Sabrage interaction.
4. **Performance/robustness**: 5/5 — `59.3 fps` at `1280×720`, `19.2 ms` worst frame, `12.1 KB` gzip, `10.2 MB` JS heap, 0 errors.
5. **Craft**: 4.5/5 — convincing transmissive dispersion crystal, Beer-Lambert depth absorption, luminous mousse collar, marble & brass plinth.
- **Average**: **4.7 / 5.0** — **SHIPPED**.

## What to Try Next
- Add an optional chilled ice-bucket ambient vapor drift and dual-flute toast clink choreography.


## AAA Studio Upgrade (2027-01-01)
- **UI Archetype**: Replaced bottom dock with **Editorial Sommelier Chips + `<ninja-keys>` (`⌘K`) Cellar Palette + Bottom-Right Precision Sabrage Timing Module**.
- **Gameplay & Craft**: Added **3D Gilded Napoleon Champagne Saber + Spinning Cork + Gold Sweet-Spot Timing Ring (`Space`)** awarding `localStorage` *Grand Cru* Star Seals, live **Bouquet Aeration Meter** unlocking tasting notes on swirl, `THREE.AgXToneMapping`, Photo Mode (`P`), PNG Export, and clean `?demo`.
- **Verification**: `capture.mjs --seconds 12` (`13.8 KB` gz, `58.9 fps` on iGPU, 0 errors) + desktop `1280×720` & mobile `390×844` playtests (Polish Pass 1 raised mobile hint above Sabrage card).
- **Final Rubric**: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 5 (**5.0 / 5** — `shipped`).
