# Murano Furnace (`murano-furnace`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Create Part 4 of *The Atelier of Wonders* collection — `x/murano-furnace/index.html` (+ this `NOTES.md`): a self-contained single-file 3D Venetian glass-blowing studio (*Murano Furnace*) where you inflate, gravity-sag, pinch with steel jacks, twist colored Murano canes, reheat at a roaring brick Glory-Hole Furnace, and anneal `1150°C` molten glass into chromatic refractive crystal (`<= 22 KB` gzip).
  - **Atmospheric Venetian Glasshouse Stage**:
    - Dark warm-charcoal Murano glasshouse (`#070507`) anchored in the rear-left by an arched refractory-brick **Glory-Hole Furnace** (`ExtrudeGeometry` hollow arch + `13` radial voussoir bricks + forged cast-iron tie-straps & chimney flue) glowing with swirling procedural `1200°C` firelight, glowing coal bed, layered volumetric flame veils, flickering warm rim light, and rising amber embers.
    - Continuously rotating brushed steel **blowpipe (`pontil`)** extending horizontally across the foreground with heat-tempered straw/violet/blue steel oxidation bands near the hot tip, glowing conductive moil collar, heat-shield flange, and antique brass balance collar.
    - Milled dark **cast-iron marvering table** below reflecting live molten blackbody glow when hot and refracted RGB crystal caustics when annealed, accompanied by a scorched wooden block, matching Murano cane sample rods, and articulated 3D steel **glassblower's jacks** that engage cleanly during sculpting.
    - Tightly calibrated `UnrealBloomPass` (`threshold: 1.02`, `strength: 0.30`, `radius: 0.22`) over `HalfFloatType` `EffectComposer` + filmic ACES grade & vignette + `OutputPass` so `1150°C` white-orange molten zones radiate warm glow without clipping away swirling internal Murano canes.
  - **Real-Time Molten Glass Physics & Blackbody-to-Crystal Shader**:
    - Dynamic deformable closed glass parison (`52` axial stations × `64` radial segments, zero per-frame allocations) storing per-station radius `r[i]`, axial coordinate `xPos[i]`, wall thickness `th[i]`, temperature `temp[i]` (`300°C–1180°C`), helical cane twist `twist[i]`, Venetian crown ruffle `ruffle[i]`, and world-downward gravity sag compensated into the rotating pipe frame.
    - Temperature-dependent softening: holding `Space` / `BLOW` (or holding the blowpipe) injects internal air pressure so hotter sections (`> 700°C`) inflate much faster than stiff cool sections while thinning walls by conservation of glass volume.
    - Dragging across the molten glass engages the 3D steel jacks to pinch slender necks, flare wide undulating Venetian crowns, or elongate the gather; `T` / `TWIST` spirals glowing `filigrana` / `reticello` canes; `H` / `REHEAT` plunges the pipe toward the Glory-Hole mouth (`1140°C` + ember surge); `C` / `COOL` anneals rapidly into clear crystal with floating caustic motes.
    - Dual-pass (`BackSide` interior wall + `FrontSide` outer crystal, zero `discard` branches, single-return GLSL helpers) shader transitioning seamlessly from Planck-inspired `1150°C` yellow-white → `900°C` molten tangerine → `680°C` deep cherry-red → `< 520°C` high-IOR Cauchy-dispersed Venetian crystal (`IOR_R/G/B = 1.49 / 1.53 / 1.59`) refracting the live rear-left furnace right through the walls.
  - **4 Murano Cane Styles (`1–4` or `CANE` pill)**:
    - `1 VENEZIA`: Cobalt sapphire & 24K gold-leaf aventurine spirals + *latticino* filigree.
    - `2 RUBINO`: Venetian gold-ruby crimson & ivory *latticino* ribbons.
    - `3 SMERALDO`: Adriatic sea-emerald & lagoon turquoise filigree.
    - `4 AURORA`: Iridescent dichroic opal mother-of-pearl thin-film interference ribbons.
  - **Interactive Controls & Glasshouse WebAudio (`M` mute)**:
    - Hold `Space` / `BLOW` pill (or hold blowpipe) to inflate; left-drag on glass to pinch/flare/stretch; left-drag background / right-drag / 2-finger touch to orbit & pinch-zoom; `T` twist; `H` reheat; `C` cool to crystal; `1–4` cane style; `N` fresh gather; `R` reset; `M` mute.
    - Post-gesture synthesized WebAudio (silent in `?demo`): warm low-pass roaring brick-kiln ambience, airy blowpipe rush when inflating, hot-jacks marver sizzle, and crystalline glass-harp harmonic chimes (`1 : 2.756` wineglass partials) as the piece anneals.
  - **Post-Bloom Crisp `CanvasTexture` HUD** (desktop `1280×720` & mobile `390×844` safe):
    - Top-left: `M U R A N O   F U R N A C E` + cane style & live thermal state (`VENEZIA CANES · 1080°C MOLTEN` / `380°C CRYSTAL`).
    - Top-right: Compact `THERMAL GAUGE` pill (`°C` + live cyan-to-gold blackbody gradient bar, zero overlap on `390px` mobile).
    - Bottom: Dark-glass interactive pills (`BLOW`, `TWIST`, `REHEAT`, `COOL`, `CANE`, `FRESH`, `AUDIO`) with responsive 2-row mobile dock, fading hint pill, and aspect-aware `fitDist()`.
  - **`?demo` Attract Mode (`0–12.0s`)**: Opens on a glowing `1135°C` molten gather rotating before the roaring Glory-Hole Furnace (`0–2.2s`), inflates into an organic swirled amphora (`2.2–4.8s`), pinches a graceful Venetian neck with steel jacks while twisting golden-cobalt canes (`4.8–7.2s`), then anneals dramatically through cherry-red into gleaming transparent chromatic crystal (`7.2–12.0s`) backlit by the refracting furnace.
- **Preserve**: Exclusively own `x/murano-furnace/index.html` and `x/murano-furnace/NOTES.md`. Leave `x/glass-blower/*`, `experiences.json`, `index.html`, `docs/*`, `tools/*`, and all other `x/*` completely untouched. Do NOT run git or capture commands. Obey the full `AGENTS.md` Experience Contract (`three@0.188.0` pinned CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, adaptive DPR `<= 2`, `M` mute, `R` reset, zero errors/warnings, `<= 22 KB` gzip).
- **Proof**:
  - JS syntax check via `node --input-type=module --check`.
  - Strict static GLSL audit across every vertex/fragment shader (exact varying parity, zero unused varyings, balanced braces/parens, single-return helpers, no reserved identifiers, no `texture2D` inside variable loops).
  - Verify exact gzipped byte size `<= 22 KB`.
  - Ready for uncontended parent capture (`tools/capture.mjs murano-furnace`) and visual Playwright playtest.

## Inspiration
- Historic Murano glasshouses of Venice (*fornaci*, arched brick *glory-hole* kilns, *pontil* blowpipes, *filigrana*, *reticello*, and *zanfirico* helical cane glass).
- Real-time blackbody incandescence and Cauchy glass dispersion optics popular on r/threejs and r/creativecoding.
- *The Atelier of Wonders* studio collection craft conventions (dramatic workshop lighting, articulated tactile craft tools, crisp post-bloom `CanvasTexture` HUD).

## Techniques Built
- **Zero-Allocation `52 × 64` Deformable Parison Solver**: Pre-allocated `Float32Array` buffers updated in-place every frame with temperature-dependent softening, glass-volume-conserving wall thinning, rotating-frame world gravity sag, and analytical outward finite-difference normals.
- **Dual-Pass Blackbody-to-Crystal Murano Shader**: Single-return GLSL helpers blending Planck-inspired `1150°C` magma emission seamlessly into high-IOR Cauchy-dispersed crystal glass with embedded helical *filigrana* canes, *reticello* lattice threads, aventurine gold-leaf sparkle, and live analytical furnace + skylight reflections.
- **Procedural Brick Glory-Hole & Caustic Cast-Iron Marver**: Hollow extruded brick arch with radial voussoirs, volumetric swirling `1200°C` firebox core, and cast-iron marver reflecting live thermal radiance when molten and projected rainbow RGB caustics when annealed.

## Review Log
- **v1 capture & playtest**: `58.1 fps`, `20.4 KB` gzip, `0` errors, `0` warnings. Visual audit identified 5 high-impact craft gaps: (1) blown-out flat pale-white molten glow from high linear blue + bloom; (2) oversized flat-ended pillow silhouette + thick opaque candy-cane stripes; (3) object-local `vLocal` on the 13 arch voussoirs causing flat yellow cutouts + light-tan marvering table + unbacked top-left title over chimney bricks; (4) steel jacks rod clipping into inflated glass belly; (5) uniform cooling missing the iconic half-molten → half-crystal thermal gradient.
- **Polish Pass 1**: Recalibrated linear blackbody emission (`1150°C` honey-gold heart → volcanic tangerine → deep ruby rim + glossy white liquid Fresnel speculars) & bloom (`threshold: 1.16, strength: 0.22, radius: 0.20`); refined sleek Murano amphora silhouette (`rMax <= 0.78`, 13-station rounded ovoid dome cap, slender neck hovering above table) with 3× finer razor-delicate jewel *filigrana* threads suspended in high-clarity transparent crystal; unified kiln-space `uInvKiln` firebrick/mortar shading on all 13 arch voussoirs; darkened cast-iron marver to sleek oiled gunmetal (`#121318`) with crisp jewel caustics; added obsidian glass pill behind top-left title; repositioned articulated steel jacks strictly outside the neck neighborhood (`localMaxR + 0.078`) with smooth opening/retraction; and choreographed `?demo` to showcase a dramatic half-molten tangerine → half-annealed cobalt-gold crystal gradient during the poster window (`3.6–6.8s`) before full backlit crystal showcase (`6.8–12s`).
- **Final verified capture**: `ok: true`, **58.2 fps** (`worstFrameMs: 32.6 ms`), **20.1 KB gzip** (`20,562 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Half-molten volcanic tangerine transitioning seamlessly into crystal-clear cobalt & 24K gold *filigrana* Venetian glass hovering before a roaring firebrick Glory-Hole furnace.
- **Feel / juice**: 5/5 — Temperature-softened blowpipe inflation, gravity sag, external articulated steel jacks sculpting, helical cane twisting, fiery furnace reheat plunges, annealing caustics, and roaring kiln + wineglass harmonic WebAudio.
- **Clarity**: 5/5 — Instant live `°C` thermal gauge bar, crisp obsidian title pill, and ergonomic 1-row desktop / 2-row mobile dock.
- **Performance / robustness**: 5/5 — 58.2 fps, zero-alloc `52×64` parison solver, 0 errors/warnings across desktop & mobile.
- **Craft**: 5/5 — Soot-shaded radial kiln voussoirs, oiled dark gunmetal marver caustics, dual-pass blackbody-to-crystal Cauchy dispersion shader in 20.1 KB.

### What to Try Next
- Add an open-end *punty* transfer step to shear open a ruffled floral Murano vase rim or pull Venetian swan handles.
