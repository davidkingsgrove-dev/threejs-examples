# Primordial Soup (`particle-life-3d`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file 3D emergent artificial-life experience `x/particle-life-3d/index.html` (+ this `NOTES.md`).
  - **Concept**: 3D GPU-lit **Particle Life** ecosystem — simple asymmetric pairwise attraction/repulsion matrices spontaneously give rise to self-propelled gliders, dividing cell clusters, predator-prey chases, symbiotic chains, pulsing coral lattices, and living primordial colonies! Inspired by Tom Mohr / Jeff Ventrella / Hunars / Sandbox Science viral Particle Life showcases, elevated into a dark-field bioluminescent microscopy vessel with **luminous membrane bond filaments**.
  - **Visual & Technical Craft**:
    - **2,200 living 3D cells** across 6 luminous species (amber-gold, bioluminescent cyan, coral-rose, jade-mint, electric-violet, pearl-ivory) using **instanced custom Fresnel droplet shaders** (glossy dark-field refractive rim + warm internal nucleus glow + subtle depth fog so foreground organisms pop razor crisp against velvety abyssal teal-black!).
    - **Dynamic Membrane Bond Network**: real-time `LineSegments` linking closely interacting attracted/bonded pairs inside the O(N) spatial hash — colored by bond affinity (warm luminous gold/cyan filaments when attracting, faint magenta tension when repelling), instantly turning colored spheres into **living microscopic siphonophores & radiolarian organisms**!
    - **O(N) 3D Spatial Hash Grid** (zero-allocation typed arrays!) running 2 substeps smoothly at 60 fps in pure JS with soft spherical containment meniscus (so organisms curve gracefully inside a translucent glass specimen sphere rather than hitting flat box walls!).
    - **Interactive Live 6×6 DNA Matrix HUD**: drawn directly into the WebGL post-bloom canvas (`CanvasTexture`) in the bottom-right corner — every cell displays the real attraction/repulsion weight (`-1` violet to `+1` bright gold/teal) between species `i → j`, and **clicking any cell cycles/flips the law of physics live** so users watch creatures mutate, split, or evolve into new ecosystems instantly!
    - **4 Curated Emergent Presets**:
      1. `CHAINS` — orbiting serpentine predator-prey chains & traveling worms
      2. `CELLS` — self-assembling dividing vesicles & membrane colonies
      3. `BLOOM` — hypnotic pulsing coral-flower superorganisms
      4. `HUNT` — dramatic chasing swarms & evasive spiral flocks
    - **Controls**: Click/hold inside the specimen to **Attract (Bio-Pipette)**, `Shift`/Right-drag or drag to **Orbit**, `Space` to **Mutate DNA** (randomize matrix), `1–4` presets, `E` **Inject Burst**, `R` reset positions, `M` mute.
    - **Audio (WebAudio, after gesture)**: deep hydrophone underwater resonance bed + soft crystalline micro-pings & warm harmonic swells scaled by real ecosystem kinetic energy & clustering!
- **Preserve**: strict isolation from concurrent WIP folders (`x/flash-*`, `x/stack-balance`, `media/flash-*`) and untouched `index.html` / `tools/`. Experience contract: `three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, mouse + touch + keyboard, resize-safe, `pixelRatio <= 2`, `M` mute, `R` restart, ≥ 55 fps at 1280×720, ≤ 30 KB gzip, 0 console errors.
- **Proof**: `node tools/capture.mjs particle-life-3d --seconds 14` exits 0; inspect `media/particle-life-3d.jpg` & `tmp/review/particle-life-3d_1..4.jpg`; live Playwright playtest at `1280×720` and `390×844` clicking DNA matrix cells, presets, mutate, orbit, and mobile framing; up to 2 polish passes.

## Inspiration
- Tom Mohr's *Particle Life* & Hunars' 3D Particle Life viral YouTube / Hacker News demos.
- Jeffrey Ventrella's *Clusters* artificial life taxonomy.
- Dark-field fluorescence microscopy & Ernst Haeckel's *Kunstformen der Natur* radiolarians.

## Review Log
- **v1** (`ok`, `59.1 fps`, `worstFrameMs: 28.0`, `10.1 KB gz`, `0 errors`, `0 warnings`): emergent chains, vesicles & live DNA matrix worked first try. Playtest caught severe HDR bloom whiteout (`threshold = 0.92`, bright additive bonds + milky glass rim washed the entire orb out to pastel chalk), too-tight camera clipping top/bottom, and `DNA MATRIX` header brushing its right border. Scores: Hook 3.5 · Feel 4.2 · Clarity 4.0 · Perf 4.8 · Craft 2.5 → avg 3.8.
- **Polish 1** (`ok`, `59.2 fps`, `worstFrameMs: 32.6`, `10.1 KB gz`, `0 errors`, `0 warnings`): dropped background to deep velvet obsidian, tightened `vesselRim` (`pow 7.2, alpha 0.22`), calibrated jewel-saturated Fresnel cell shader, raised `UnrealBloomPass` threshold to `1.06` (`strength 0.24, radius 0.08`), pulled camera back (`dist 28.0`), centered `DNA MATRIX` header padding, and lengthened membrane bonds (`d < 1.65`). Result: dramatic leap — self-assembled rainbow `BLOOM` siphonophore and dividing layered `CELLS` vesicles pop with razor contrast!
- **Polish 2 — Final** (`ok`, `58.8 fps`, `worstFrameMs: 26.8`, `10.1 KB gz`, `0 errors`, `0 warnings`): pulled camera framing back slightly (`dist 30.8`, mobile `1.24 / aspect`) so the entire glass orb sits comfortably inside both `1280×720` and `390×844`, raised bond filament budget (`5200 → 6500`, opacity `0.56`) so spun-glass webs gleam clearly, balanced `BLOOM` attraction, and cut pre-warm steps (`160 → 90`).

## Final Scores
Hook **5** · Feel/juice **4.8** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 4.96, shipped**.

## Interesting things discovered / created
- **O(N) zero-allocation 3D spatial hash + dynamic membrane bond network**: running 1,800 asymmetric Particle Life agents across `8×8×8` cells in pure JS holds `58.8 fps` while emitting up to `6,500` additive colored bond filaments bridging attracted pairs — turning dot clouds into luminous microscopic siphonophores and radiolarian colonies in just **`10.1 KB gzip`**.
- **Interactive post-bloom DNA Matrix HUD**: clicking any cell inside the 6×6 grid rewires `dna[i][j]` live so users watch creatures mutate, fuse, or shatter in real time.
- **High-threshold jewel dark-field bloom**: keeping `bloom.threshold = 1.06` with `radius = 0.08` and lowering `vesselRim` alpha preserves pure obsidian interior contrast so translucent organelles glow like dark-field fluorescence microscopy instead of washing out.
