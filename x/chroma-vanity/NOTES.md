# L'Atelier Lumière — Chroma Vanity (`chroma-vanity`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/chroma-vanity/index.html`, `x/chroma-vanity/NOTES.md`, `media/chroma-vanity.{jpg,mp4}` (`gif` local preview).
- **Preserve**: Gallery `index.html`, sibling experiences, concurrent sibling WIP folders, and the full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, CanvasTexture HUD, desktop + `390×844` mobile, gesture-gated WebAudio + `M`, `R` reset, `≤ 30 KB` gzip, `≥ 55 fps`, 0 errors).
- **Proof**: `node tools/capture.mjs chroma-vanity --seconds 12`, visual inspection of `media/chroma-vanity.jpg`, `tmp/review/chroma-vanity_1..4.jpg`, and live Playwright desktop (`1280×720`) + mobile (`390×844`) playtest verifying seasonal swatches, AI Match, Studio drawer, Kelvin lighting, and performance/heap stats.

## Inspiration & Concept
Inspired by AI seasonal color analysis (Warm Spring / Soft Summer / Golden Autumn / Deep Winter) and luxury studio vanity lighting mirrors. A sculpted classical Parisian couture bust sits before a luminous arched gold Kelvin LED vanity mirror (`2700K–6500K`) flanked by four floating embossed cosmetic compact pans. Users test 6 inclusive skin tones (Porcelain Cool to Deep Espresso), 6 lip lacquers/mattes, 4 cheek blushes, 4 diamond-mica eyeshadows, and 4 duochrome liquid highlighters with real-time analytical blackbody Kelvin lighting and live undertone harmony scoring.

## Interesting Techniques
- **Analytical Tanner-Helland Blackbody Kelvin Lighting**: Maps continuous `2700K–6500K` slider/presets to physical studio key light, arched LED vanity ring tube, and background glow simultaneously, showing real metamerism across skin tones and pigments.
- **Multi-Zone Anatomical Beauty Shader**: Evaluates subsurface-scattered velvet skin shading, gloss-controlled Cupid's-bow lip lacquer (with arched ring-light catchlight), undertone-balanced cheek blush drape, Voronoi diamond-mica lid glints, and duochrome cheekbone/clavicle highlighter in a single procedural shader pass.
- **Procedural Couture Sculpture + Embossed Compacts**: Pure-code anatomical head/clavicle loft, matte-satin swept Parisian center-parted hair waves, brushed-gold diadem band, low ribbed chignon, 3D curved closed eyelashes, nacre pearl drop earrings, and procedural guilloché-embossed 3D compact pans that gracefully arch above the mirror on `390×844` mobile viewports.

## Review Log
- **v1** (`14.5 KB` gzip, `59.4 fps`, `11.8 MB` heap, 0 errors): Functional seasonal palette + Kelvin studio, but bald egg-shaped procedural head on a stepped cylinder neck felt placeholder and mirror top clipped slightly.
- **Pass 1** (`15.9 KB` gzip, `59.4 fps`, `12.3 MB` heap, 0 errors): Resculpted oval head, seamless clavicle neck, chignon & pearl earrings, pulled camera back to clear mirror arch. Visual critique caught glossy plastic-helmet hairline seam, wide cheeks/squinty eyes, pinched lip specular triangle, Frenet twist kink on left mirror rail, glossy skin on Deep Winter, and mobile pan cropping.
- **Pass 2** (`17.2 KB` gzip, `59.5 fps`, `18.0 ms` worst frame, `12.8 MB` heap, 27 geos, 17 tex, 0 errors): Replaced helmet wig with matte-satin swept side waves + brushed-gold couture diadem band; added delicate 3D closed winged eyelashes; narrowed to graceful classical Venus proportions with velvet-matte skin shading (Deep Espresso now looks luminous & editorial); rebuilt mirror arch with open `CurvePath` + separate horizontal brass base rail (zero kink!); added embossed compact relief and arched the 4 compacts cleanly above the mirror on `390×844` mobile.

## Final Rubric Scores
- **Hook in 5 s**: 4.5 / 5 — Luminous arched gold Kelvin mirror, floating gold cosmetic compacts, inclusive 4-season editorial look transitions.
- **Feel / juice**: 4.6 / 5 — Smooth blackbody Kelvin light & mirror glow sweeps, sweeping studio key light making mica eyeshadow sparkle, WebAudio chimes, eased orbit.
- **Clarity**: 4.8 / 5 — Instant seasonal bar, one-click `AI Match`, compact collapsible `Studio` customizer, crisp CanvasTexture harmony readout.
- **Performance / robustness**: 5.0 / 5 — 59.5 fps (18.0 ms worst), 17.2 KB gzip, 12.8 MB heap, 0 console/WebGL errors, spotless desktop & 390×844 mobile framing.
- **Craft**: 4.4 / 5 — Refined Modigliani/Parisian gallery couture bust with matte coiffure, pearl earrings, embossed compacts, and kink-free architectural brass mirror.
- **Average**: **4.66 / 5** — **Shipped**.

## What to Try Next
- Optional live webcam undertone sampler (opt-in median cheek hue extraction) feeding directly into `AI Match` + real-time 2700K/6500K split-mirror comparison wipe.
