# Royal Signet: Molten Wax Seal (`wax-seal`)

## Change / Preserve / Proof Brief
- **Change**: Built a self-contained single-file Three.js experience at `x/wax-seal/index.html` (and this engineering/review log at `x/wax-seal/NOTES.md`): a candlelit Renaissance scribe's desk curio where hot molten sealing wax pours from a hammered brass melting spoon onto a deckle-edged parchment envelope bound with silk grosgrain ribbon, squishes radially outward into a plump organic scalloped rim under a turned ebony-and-brass heraldic signet stamp, lifts to reveal a razor-sharp 3D embossed royal crest, and accepts a live 24k gold-leaf patina brush sweep.
- **Preserve**: Left all other directories in `x/`, `experiences.json`, `docs/*`, root `index.html`, and `tools/*` untouched. Satisfied every `AGENTS.md` contract requirement: single HTML file with `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `window.__ready = true` after first rendered frame, `PCFShadowMap`, `performance.now()`, constant light count, procedural PMREM environment, `?demo` attract mode, `?seed=` deterministic contour support, mouse + keyboard + touch controls, resize safety, `M` audio mute (audio only after user gesture, silent in `?demo`), `0` console errors/warnings, `fps >= 55`, and `htmlGzip <= 28672`.
- **Proof**:
  1. `node tools/capture.mjs wax-seal --seconds 14` exited `0` with `ok: true`, `errors: []`, `warnings: []`, `fps: 58.6`, `worstFrameMs: 142.5`, `htmlGzip: 27292` (`26.7 KB`).
  2. Visually inspected `media/wax-seal.jpg` and all 4 `tmp/review/wax-seal_1..4.jpg` frames.
  3. Ran real non-`?demo` Playwright playtest (`ws_playtest.mjs` in scratch) exercising Pour/Press/Lift (`Space`), crest switching (`1`–`4`), wax pigments (`W`), 24k gold-leaf brushing (`G`), mouse orbit, `?seed=` URL update, and resize to `390×844` mobile; verified `ok: true`, `0` errors, `0` warnings, and inspected both `ws_desktop.png` and `ws_mobile.png`.

## Inspiration
- Renaissance chancery steel/brass intaglio signet dies, Dutch Golden Age candlelit still-life chiaroscuro, tactile ASMR wax-sealing craft, and real-time coin-minting sculptural relief shaders.

## Craft & Technical Highlights
- **GPU Polar-Grid Molten-to-Embossed 3D Wax Mesh (`84 × 144` top + 7 rolled-lip rings)**: Custom `aPolar` polar-coordinate geometry with `onBeforeCompile` vertex + fragment hooks on `MeshPhysicalMaterial` plus matching `customDepthMaterial` so the exact organic scalloped silhouette casts real `PCFShadowMap` shadows onto parchment & silk ribbon. Zero CPU vertex buffer uploads per frame.
- **Dual-Filtered 512² Sculpted Heraldic Relief Maps (4 Crests)**: Crowned Stag, Celestial Compass Rose, Winged Phoenix, and Imperial Fleur-de-Lis are rasterized via fast multi-width beveled passes + dual separable box-blur passes: a smoother displacement channel (`R`) eliminates steep-cliff triangular sawtooth artifacts on the 3D mesh while a sharper height/curvature/AO + analytical Sobel normal map (`1.75×` strength) delivers museum-grade micro-bevels and inverted intaglio carving on the underside of the brass signet die.
- **4 Translucent Wax Pigments + Spatial 24k Gold-Leaf Patina**: Venetian Crimson, Sovereign Emerald, Prussian Sapphire (with cellular Worley/hash view-dependent silver & gold micro-mica sparkles), and Antique Honey Gold (pearlescent metallic bronze-amber), each paired with a contrasting woven silk grosgrain ribbon and brushed 24k gold-leaf shader keyed to relief height, ridge curvature, and animated sable-brush sweep coordinate.
- **Candlelit Renaissance Scribe's Tableau**: Procedural burled walnut desk, gold-tooled leather blotter, layered deckle-edged parchment envelope with faint Latin Chancery calligraphy (`Anno Domini MDCXLII`), arched 3D satin ribbon bow & tails, flickering beeswax taper candle in a brass chamberstick (animated volumetric flame shader + flickering shadow-casting `PointLight`), hammered brass melting spoon with molten meniscus & animated pouring stream, turned ebony-and-brass signet, cut-glass inkwell with notched goose quill feather, engraved brass ruler (`CHANCERY SEAL · 1642 · #SEED`), spare hexagonal wax sticks, sable gilding brush, rising wax steam wisps, golden brush shimmer motes, and synthesized WebAudio craft foley.

## Review & Polish Log
- **v1 Build & Capture** (`fps: 58.0`, `htmlGzip: 35628`, `0` errors):
  - Visual inspection immediately caught an **inverted triangle winding order** on the polar wax disc (`(a,c,b)` pointed `-Y`, culling the top face!), flat over-emissive neon-mint emerald inside the spoon, cropped candle flame/quill, and over-budget gzip (`35.6 KB`).
- **Polish Pass 1** (`fps: 58.5`, `htmlGzip: 28652`, `0` errors):
  - Fixed wax mesh winding to `+Y`/outward `(a,b,c), (b,d,c)` — transforming the seal into a lush, solid, glossy embossed 3D sculpture!
  - Removed slow CPU `shadowBlur` in favor of fast precomputed 2-pass separable box blur for all 4 crests.
  - Deepened molten wax albedo + Fresnel translucency on spoon meniscus & pour stream; tightened HUD pill spacing (`STAMP (SPACE)` + clean swatch padding).
  - Real non-`?demo` Playwright playtest caught a **`GL_INVALID_VALUE: glCopySubTextureCHROMIUM` WebGL warning on `1280×720 → 390×844` resize** (from reusing the same `CanvasTexture` after changing canvas dimensions) + tiny steep-edge triangular sawtooth on the beaded crest border + resting signet overlapping the candle sightline.
- **Polish Pass 2 & Final Solo Capture** (`fps: 58.6`, `worstFrameMs: 142.5`, `htmlGzip: 27292`, `0` errors, `0` warnings):
  - Recreated `hudTex` cleanly on resize → **0 WebGL warnings** and razor-sharp native 2-row mobile HUD (`390×844` verified in `ws_mobile.png`).
  - Added dual-filtered smooth displacement (`R`) + crisp Sobel normal (`1.75×`) + denser `84 × 144` polar mesh → completely eliminated triangular sawtooth on all 4 crests!
  - Repositioned candle (`(-2.28, -1.78)`, shorter glowing taper), resting signet (`(-2.76, 1.24)`), and angled goose quill so the entire Renaissance still-life frames harmoniously without occlusion.
  - Replaced flat extruded bow loops with curved 3D arched satin ribbon strips and deepened molten emerald/sapphire heat shading to eliminate pastel washout.
  - Synced `startT` post-`renderer.compile()` and demo poster window (`t = 5.6s`) so `media/wax-seal.jpg` captures the iconic 24k-gilded Venetian Crimson Crowned Stag hero tableau.

## Final Rubric Scores
1. **Hook in 5 s**: **5.0 / 5** — Opens immediately mid-press on hot Venetian Crimson wax, lifting within 1.6s to unveil a sculptural 3D Crowned Stag and sweeping blazing 24k gold leaf across the relief under flickering candlelight.
2. **Feel / Juice**: **4.9 / 5** — Weighted spring squish with volume-conserving radial wax bead expansion, rising wax steam wisps, suction-release camera micro-shake, sweeping sable brush trailing gold sparks, flickering candle draft, and full procedural WebAudio foley (pour formant, press thud+squish, suction pop+brass chime, gold-leaf shimmer).
3. **Clarity**: **4.8 / 5** — Crisp post-bloom HUD plaques (wax temp, craft phase, seed, crest/pigment state), responsive desktop & 2-row mobile pills, direct clicks on seal/spoon/signet/brush/candle, and clear fading hint.
4. **Performance / Robustness**: **4.8 / 5** — `58.6 fps` at `1280×720`, `26.7 KB` gzip (`27,292` bytes `<= 28,672`), `0` errors, `0` warnings across both `?demo` capture and live `1280×720 → 390×844` interactive playtest, full mouse/keyboard/touch pinch-orbit and `?seed=` URL support.
5. **Craft**: **5.0 / 5** — Photorealistic Old Master candlelit chiaroscuro, zero-sawtooth 512² sculpted heraldic reliefs, sparkling sapphire micro-mica, burnished 24k gold patina, deckle-edged calligraphic parchment, and cohesive desk still-life props.

- **Average**: **4.90 / 5.0** — **Museum-Grade (`shipped`)**.

## Interesting Things Discovered / Created
- **Dual-Filtered Heightfield Channel Packing**: Storing a doubly-smoothed displacement height in `R` (for GPU vertex lift without polar-grid sawtooth artifacts) alongside a sharp un-smoothed height in `A`, Laplacian ridge curvature in `G`, and cavity AO in `B` (paired with a crisp 512² Sobel normal map) allows real 3D silhouette embossing AND razor-sharp engraved bevels simultaneously on a single 12k-vertex polar mesh.
- **Resize-Safe CanvasTexture HUD**: Resizing an HTML canvas attached to an existing `THREE.CanvasTexture` triggers `glCopySubTextureCHROMIUM` overflow warnings when a viewport grows in either dimension (e.g., `1280×720 → 390×844`); disposing and re-instantiating the `CanvasTexture` on dimension change keeps WebGL completely warning-free.

## What to Try Next
- Custom user monogram engraving (typing 1–3 initials directly into the Chancery signet die) or multi-color marbled two-tone wax pours!
