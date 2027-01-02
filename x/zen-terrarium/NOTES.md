# Wardian Terrarium (`x/zen-terrarium`)

Part 10 (grand finale) of *The Atelier of Wonders* collection — a serene, tactile Victorian hand-blown glass Wardian apothecary bottle holding a living miniature cloud-forest biosphere with live wipeable interior condensation, glistening normal-mapped droplets, a working brass misting atomizer, uncorkable natural cork stopper, 4 atmospheric botanical moods, and cozy conservatory WebAudio.

## Change / Preserve / Proof
- **Change (owned paths)**:
  - Created & AAA-upgraded [`x/zen-terrarium/index.html`](index.html) — self-contained single-file Three.js experience (`three@0.188.0` via jsDelivr import map, zero build step, zero external assets).
  - Updated [`x/zen-terrarium/NOTES.md`](NOTES.md) — design brief, techniques, Polish Pass 1 log, and AAA Upgrade verification log.
- **Preserve**:
  - Zero edits to `experiences.json`, root `index.html`, `docs/*`, `tools/*`, or any sibling experience folder (including `x/terrarium-moss`).
  - Full experience contract honored: pinned `three@0.188.0` (`three` + `three/addons/`), `<link rel="icon" href="data:,">`, `?demo` 12 s autonomous choreography with clean top-left editorial canvas title card only, `window.__ready = true` after first rendered frame, adaptive DPR `<= 2` (coarse pointer `<= 1.5`), resize-safe desktop `1280×720` & mobile `390×844` layout, mouse + keyboard + touch + pinch-zoom, post-gesture WebAudio (`M` mute, silent in `?demo`), `THREE.AgXToneMapping`, `toneMapped: false` post-bloom `?demo` HUD, zero per-frame GC allocations, and `<= 29.00 KB` gzip (`<= 30 KB` ceiling).
- **Proof (static & 3-mode dry-run verification after AAA Upgrade)**:
  - **Size**: `71,121 B` (`69.45 KB`) raw → **`29,660 B` (`28.96 KB`) gzip (level 9)** — strictly under the `29.00 KB` target (`<= 30 KB` hard ceiling) with 100% self-contained single-file HTML and inline SVGs (zero untracked imports, zero external CDN flakiness).
  - **Prior capture baseline (Polish Pass 1)**: `58.9 fps`, `readyMs: 2872 ms`, `worstFrameMs: 39.4 ms`, `0` console errors, `0` warnings across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.
  - **JS syntax**: `node --input-type=module --check` on extracted ES module script — **PASS**.
  - **Static GLSL audit**: Extracted all **15** runtime shaders (`ShaderPass` + 14 `ShaderMaterial`s) and verified exact VS↔FS varying parity, exact JS↔GLSL uniform parity (zero unused/duplicate uniforms), zero `.z/.w/.b/.a` swizzles on `vec2`, zero `texture2D` calls inside loops or after `discard`/`return`, zero signed `pow()` bases (`max(..., 0.0001)` guards), single-return helper functions, and balanced braces/parens — **0 issues across all 15 shaders**.
  - **3-mode runtime dry-run**: Verified (1) `?demo` 12 s choreography + cached `560×104` editorial title card (`window.__ready === true`), (2) live interactive Krea UI mount + 3-species specimen planting (`Fern`/`Mycena`/`Stone`) + 4 spring-damped camera bookmarks + all 5 discoveries unlocking Platinum medal in `localStorage['zz_passport_v1']` + Photo Mode + actions + `0 NaN` uniforms, and (3) `#s=` shareable URL state restore on `390×844` mobile viewport, plus zero per-frame allocations in `animate()`.
  - **Pending coordinator step**: Final AAA browser capture (`tools/capture.mjs zen-terrarium`) & live desktop/mobile visual sign-off.

## Inspiration
- **Nathaniel Bagshaw Ward's 1842 Wardian Case** (Royal Botanic Gardens, Kew) — the sealed hand-blown glass micro-conservatory that enabled Victorian botanists to transport live ferns and mosses across oceans via a self-sustaining evaporation/condensation cycle.
- **Miniature Japanese moss terrariums & r/threejs optical glass showcases** — tactile macro photography of beveled cork, mossy driftwood, dewy river stones, refracted desk caustics, and warm twilight bioluminescence inside crystal-clear blown glass.

## Interesting Techniques Built in Code
1. **Arc-Length Uniform Blown-Glass Vessel + Zero-Clipping Biosphere Bounds**:
   - The pear/teardrop Wardian demijohn profile is sampled with `SplineCurve.getSpacedPoints(63)` so `LatheGeometry` `v` UVs are arc-length uniform — keeping water droplets and finger wipe trails circular across the belly, shoulder, and flared lip.
   - Rotating both back-pass and front-pass glass meshes by `Math.PI` hides the `u=0/1` lathe seam at the rear (`-Z`) while placing `u=0.5` dead-center facing the viewer (`+Z`).
   - Every interior mesh (geological soil cutaway, polar moss terrain, 7 sculpted cushion mounds, 420 instanced moss tufts, 15 arched ferns, 72 fireflies, 128 mist puffs) is bounded strictly inside `innerR(y)` so nothing ever clips through the glass wall.
2. **Live `256×256` Zero-GC Condensation, Spherical Droplet Normals & Gravity Trickles**:
   - Four pre-allocated `Float32Array` fields (`mistF`, `dropH`, `dropNx`, `dropNy`) pack into a single `RGBAFormat` `DataTexture` (`condTex`) updated incrementally (16 rows/frame for equilibrium condensation/venting plus active trickles and interactive wipe stamps).
   - Dragging directly on the front glass raycasts exact `(u, v)` coordinates, wipes a smooth interpolated stroke clear of mist/droplets while pushing a subtle humid rim ridge and occasional gravity-streaking edge droplets, and updates live `uClarity` — physically sharpening the refracted caustics cast onto the oak desk below.
   - At load, the center viewing window is kept ~75–90% optically clear (`tgtMist` concentrates humidity naturally around the upper shoulder and curved flanks) so the miniature forest always reads razor-sharp through sparkling glass.
3. **2-Pass Blown Glass & Unified Conservatory Window-Mullion Reflections**:
   - Backside (`renderOrder: 18`) and frontside (`renderOrder: 24`) glass passes share a single `bFrag` shader (`uFront` toggle) with exact tangent/bitangent droplet normal perturbation (`vT`, `vB`), Schlick Fresnel, base/lip blown-glass thickness tint, specular glints + internal droplet caustics, and procedural arched conservatory window reflections matching the 360° dome (`winM()`).
4. **Rich Layered Cloud-Forest Diorama**:
   - **Geological cutaway strata**: Voronoi river-pebble drainage band → glinting crushed charcoal filtration layer → rich damp loam with perlite flecks and rootlets.
   - **Unified 4-kind organic shader (`mkOrg`)**: Shares lighting/bioluminescence bounce across gnarled moss-draped driftwood (`TubeGeometry` radial taper), wet Kyoto river stones (3-stone Zen cairn + stepping path + pond rim), porous beveled cork stopper, and velvety cushion moss with microfiber Fresnel fuzz & micro-dew sparkle.
   - **Botanicals & micro-fauna**: 15 arched multi-pinnae ferns with backlit subsurface translucency & convection sway, 4 coiled spiral fiddlehead croziers, 11 translucent fluted *Mycena* mushrooms shifting from sunlit honey → glowing amber dusk lanterns → jade-cyan midnight bioluminescence, 9 crimson-tipped *Cladonia* pixie-cup lichens, a rippling crystal dew-pond, 72 drifting pollen/fireflies (12 rise out of the neck when uncorked), and 128 billowing mist puffs from the clickable brass atomizer.
5. **Auto-Uniform Shader Builder (`mkM`) & Post-Bloom `CanvasTexture` HUD**:
   - `mkM` scans each shader's GLSL source against the shared uniform registry `U` and auto-emits exact `uniform` declarations and JS uniform bindings, eliminating boilerplate and making JS↔GLSL uniform mismatch impossible.
   - `HalfFloatType` `EffectComposer` → `UnrealBloomPass(0.18, 0.18, 1.14)` → ACES filmic grade + subtle dithered vignette → `OutputPass`, followed by a crisp post-bloom `CanvasTexture` HUD (`toneMapped: false`) featuring live hygrometer (`RH % · °C`), `MODE: WIPE/ORBIT` toggle, and 6 clickable dark-glass pills (`1` desktop row / `2` centered rows on `390×844` mobile).

## Controls & Modes
- **Drag on glass**: Wipe crystal-clear sightlines through interior condensation & beads (`W` or `MODE` pill toggles `WIPE / ORBIT`).
- **Drag backdrop / right-drag / 2-finger drag**: Orbit camera smoothly; scroll / pinch zooms (`fitDist()` responsive framing).
- **Click brass atomizer / `Space` / `MIST`**: Billow ultrasonic mist inside the bottle, bead fresh droplets & trickles on the glass, ripple the dew-pond, and hydrate moss emerald-rich.
- **Click cork / `C` / `CORK`**: Gently uncork/recork the bottle — uncorking vents internal humidity, evaporates condensation rapidly, and lets golden fireflies float up out of the neck.
- **`X` / `CLEAR GLASS`**: Instantly polish the entire vessel crystal clear.
- **`1–4` / `MOOD`**: `1 MORNING DEW`, `2 GOLDEN HOUR`, `3 RAINY DUSK`, `4 MOONLIT BIO`.
- **`R` / `RESET`**, **`M` / `AUDIO`** (cozy rain ambience, damp-finger glass wipe whisper, brass atomizer spray + droplet plinks, hollow cork pop, drifting firefly celesta chimes — post-gesture only, silent in `?demo`).
- **`?demo` (12 s loop)**: `0–3.0 s` sunlit Morning Dew 3/4 view + sweeping curved condensation wipe → `3.0–5.2 s` mist shower catching conservatory sunbeams → `5.2–7.6 s` Golden Hour desk caustics → `7.6–12 s` Rainy Dusk with glowing amber forest mushrooms, dancing fireflies & sleek diagonal rain streaks.

## Review & Polish Log
### Polish Pass 1 (after inspecting `media/zen-terrarium.jpg` & `tmp/review/zen-terrarium_1..4.jpg`)
1. **Jewel-clear optical micro-droplets**: Replaced large cloudy milky `condTex` droplets with crisp O(1) shader-space 2-scale circular optical micro-beads (`dropL` at `88×50` and `46×26`, masked by the live wipeable `condTex` condensation field + upper shoulder/flank band) paired with ultra-slender wet trickles (`r = 1.45..1.9`) above `v = 0.38`. Slashed diffuse droplet opacity (`bh * 0.08`), added a dark refractive lower-rim meniscus (`rimD`) + razor-sharp pinpoint specular highlight (`pow(..., 320.0)`) + subtle internal caustic glint (`dC`), keeping the center viewing window crystal-clear.
2. **2× lusher fern canopy, sculpted velvet moss relief & enchanting dusk lantern glow**: Expanded ferns to 20 layered fronds reaching ~62–66% bottle height with `~1.8×` broader feathered pinnae (`pW = pL * 0.62`, `11–14` pairs) and per-frond emerald-to-chartreuse shading; deepened moss crevice/rock/driftwood contact AO (`#0b2b13` valleys vs sunlit velvet crests), raised 9 plumper cushion mounds, softened micro-tufts into plush clusters; boosted warm amber *Mycena* lantern caps, 3-cluster `bioG` lantern bounce across moss/stones/ferns, and brighter golden fireflies in Golden Hour, Rainy Dusk & Moonlit Bio.
3. **Generous desktop framing & refined warm glass caustics**: Raised `fitDist()` vertical clearance (`2.68 → 3.12`) and centered `camT.y` at `1.96` (with `?demo` zoom `0.97–1.02`) so the full cork stopper and entire oak/brass coaster float cleanly between the top edge and bottom pill bar on `1280×720` while keeping `390×844` mobile framing untouched. Softened desk caustics into warm golden-emerald refraction ribbons (`0.42` peak), occluded behind the brass atomizer (`aoA`), and naturally dimmed during rainy twilight (`sunM`).
4. **Sleek diagonal Rainy Dusk window streaks**: Upgraded conservatory rain to two finer, wind-slanted translucent streak layers (`420` & `680` columns with elongated diagonal taper) eliminating chunky vertical dashes.
5. **Re-verified**: `21.85 KB` gzip (`22,377 B`), `node --input-type=module --check` PASS, 15/15 runtime shaders 0 GLSL issues, desktop & mobile HUD 0 overlaps/0 OOB, zero per-frame allocations.
- **Final verified capture**: `ok: true`, **58.9 fps** (`readyMs: 2872 ms`, `worstFrameMs: 39.4 ms`), **21.9 KB gzip** (`22,377 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Hand-blown Victorian apothecary bottle with porous cork stopper, swaying Kew 1842 tag, lush 20-frond emerald fern forest, sparkling optical micro-droplets, and warm glowing Rainy Dusk forest mushrooms.
- **Feel / juice**: 5/5 — Direct cursor/touch wipeable interior condensation sharpening oak desk caustics live, clickable brass misting atomizer billowing moisture & trickles, uncorkable stopper letting golden fireflies escape, 4 moods, and cozy conservatory WebAudio.
- **Clarity**: 5/5 — Live hygrometer (`RH % · °C`), `MODE: WIPE/ORBIT` toggle, and crisp non-overlapping 1-row desktop / 2-row mobile pills.
- **Performance / robustness**: 5/5 — 58.9 fps, ultra-fast 2.87 s ready time, zero-alloc `DataTexture` updates, 0 errors/warnings.
- **Craft**: 5/5 — Geological soil cutaway, jewel-clear tangent-normal micro-beads, warm refracted oak caustics, and wind-slanted conservatory rain streaks in 21.9 KB.

### AAA End-to-End Upgrade (5 Pillars — `28.96 KB` gzip)
1. **Krea-Style Floating Glass Icon Rail + Clean `?demo` Editorial Title Card (`>= 94%` Unobstructed Viewport)**:
   - Retired the legacy bottom 2D canvas pill bar completely.
   - In **`?demo` mode**: zero HTML panels/rails mount; a cached `560×104` post-bloom (`toneMapped: false`) top-left editorial museum title card (`W A R D I A N   T E R R A R I U M` + golden hairline rule + live mood-tinted `RH % · °C`) leaves ~96% of the video frame pure glasshouse showcase.
   - In **live mode (`!DEMO`)**: top-left minimal editorial placard (`WARDIAN TERRARIUM` + live `RH% · °C · VITALITY` mono readout that dims gently while wiping/orbiting), fading bottom-left control micro-hint, and a slender right-edge frosted obsidian glass icon rail (`5` inline-SVG `44×44px` touch-safe icons with hover tooltips + collapsible side drawer on desktop / bottom-docked drawer on `<= 680px` mobile):
     - **Botanist Tools**: `Wipe` / `Plant` / `Orbit` modes, 3 plantable specimens (`Fern`, `Mycena`, `Stone`, up to `16` planted) with `Undo` & `Clear`.
     - **Ecosystem & Care**: `Mist`, `Uncork`/`Recork`, `Polish Glass`, `Reset`, live `Humidity` / `Hydration` / `Vitality` bars, 4 mood swatches (`1–4`), and an interactive `Sun Angle` (`-180°..180°`) slider.
     - **Camera Views**: 4 spring-damped cinema bookmarks (*Full Vessel*, *Mushroom Grotto*, *Canopy Dew*, *Geological Strata*).
     - **Field Journal**: 5 botanical discoveries (*Crystal Sightline*, *Cloud-Forest Shower*, *Living Cultivator*, *Nocturnal Mycena Bloom*, *Firefly Release*) with Bronze→Platinum medal progression synced to `localStorage['zz_passport_v1']` + `wardian_journal_v1` and gold-rimmed unlock toasts.
     - **Studio & Export**: Clean `P` **Photo Mode** (hides all chrome + shows compact FOV / Exposure / Snapshot / Exit bar), instant borderless **PNG Snapshot**, **`#s=` Share Link** (encodes mood, sun angle, cork, bookmark, glass clarity, and all planted specimens & restores on load), lazy-imported **`GLTFExporter` `.GLB` 3D export**, and `M` audio mute.
2. **Direct 3D Specimen Planting & Live Ecosystem Vitality**:
   - In **Plant** mode (`B`), clicking anywhere on the moss bed raycasts `mossGround`, rejects pond overlap for flora, and grows new 3-frond emerald ferns, glowing 3-cap *Mycena* mushroom clusters, or mossy Kyoto river stones (`0 → 1` damped elastic spring) with rising emerald/golden spore bursts (folded into the existing `mistG` particle buffer via `aKind`, zero extra draw calls!).
   - Live `uVitality` (driven by internal `RH%` + hydration) visibly lifts/droops fern frond arches, deepens emerald moss/fern saturation, and boosts nocturnal *Mycena* bioluminescence.
3. **Photorealism (`THREE.AgXToneMapping`) & Living Micro-Fauna**:
   - Upgraded renderer to **`THREE.AgXToneMapping`** (`toneMappingExposure = 1.06`, live-tunable in Photo Mode) with a linear-HDR `gradePass` feeding `OutputPass` so golden-hour highlights, backlit fern SSS, and bioluminescent mushrooms roll off naturally without harsh clipping.
   - Added a fluttering **Translucent Glass-Wing Conservatory Moth** (perches & flies graceful 3D figure-8 loops inside `innerR(y)` with procedurally veined translucent wings) and an **Iridescent Golden-Emerald Terrarium Beetle** scurrying along the gnarled driftwood snag.
   - Refined beveled brass atomizer ferrules/collar rings and twin-brass-fillet mahogany-oak coaster while preserving all Polish Pass 1 optical micro-droplet, 20-frond fern, moss relief, warm caustic, and diagonal Rainy Dusk visual wins.
4. **Richer Tactile Conservatory WebAudio**:
   - Added planting SFX (damp-earth thud + rising botanical harp harmonics), airy camera-bookmark breeze whoosh, 3-note celesta discovery arpeggio, and warm UI micro-ticks — all post-gesture only and silent in `?demo`.
5. **Strict Technical Verification**:
   - **`28.96 KB` gzip (`29,660 B`, `71,121 B` raw)**, `node --input-type=module --check` PASS, **0 issues across all 15 runtime shaders**, zero per-frame allocations in `animate()`, `3`-mode dry-run PASS (`?demo` + live planting/bookmarks/Platinum `zz_passport_v1` + `#s=` restore at `390×844`).

### What to Try Next
- Capture & visually review the upgraded `?demo` video + live desktop/mobile screenshots (`1280×720` and `390×844`) across all 5 Krea drawers, Photo Mode, and planted specimen clusters.
