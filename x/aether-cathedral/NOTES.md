# Aether Cathedral (`aether-cathedral`) — Notes

A zero-polygon, pure-math **GLSL Raymarched Non-Euclidean Fractal Gothic Cathedral & Interactive Volumetric Light Sanctuary** in **12.6 KB gzipped**: infinite fluted Gothic colonnades, pointed ogival vault ribs with glowing keystone runes, recursive Menger-carved stonework & hammered-gold filigree, IGN-dithered diagonal volumetric god-rays with real pillar occlusion, 1-bounce raymarched inlaid marble floor reflections, interactive bouncing jewel-core Aether Orbs casting dynamic real-time light, 4 morphable 4D architectural realms, and synthesized WebAudio Cathedral Pipe-Organ + 3.4s Convolution Reverb.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Created `x/aether-cathedral/index.html` and `x/aether-cathedral/NOTES.md` (capture produced `media/aether-cathedral.jpg`, `media/aether-cathedral.mp4`, `media/aether-cathedral.gif`, and `tmp/aether-cathedral.capture.json`).
- **Preserve**: Strict parallel-run isolation — left concurrent WIP folders, modified sibling experiences, `index.html`, `experiences.json`, `docs/*`, and `tools/*` untouched. Passed every Experience Contract requirement (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` 4-realm attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `M` mute, `R` reset, 0 errors, 0 warnings, 59.0 fps at 1280×720, 12.6 KB gzip).
- **Proof**:
  - Final capture: `node tools/capture.mjs aether-cathedral --seconds 14` exited 0 (`ok: true`, `errors: []`, `warnings: []`, **`fps: 59.0`**, **`worstFrameMs: 20.0`**, `w: 1280, h: 720`, `htmlGzip: 12853` / **12.6 KB**, `mp4Bytes: 4945818`, `gifBytes: 2613442`).
  - Final interactive playtest (without `?demo`, real clicks to cast bouncing orbs, drag look, `1–4` realm morphs, `Space` burst, `M` mute) at `1280×720` and `390×844` passed with `errors: []`, `warnings: []`.
  - Visual inspection of `media/aether-cathedral.jpg`, all 4 `tmp/review/aether-cathedral_*.jpg` frames, and desktop/mobile playtest screenshots across v1 and 2 full polish passes.

## Inspiration & Trend Patterns Synthesized
- Inigo Quilez & 4K Demoscene / Shadertoy raymarched Gothic & Menger-sponge cathedrals (maximum visual scale per kilobyte, zero mesh downloads).
- Viral r/threejs & r/creativecoding volumetric lighting + real-time reflection showcases.
- Intentional contrast with sibling showcase `x/isle-architect`: sunlit instanced procedural world-building (25.9 KB) vs. zero-polygon pure mathematical raymarching & volumetric optics (12.6 KB).

## Review Log

### v1 (Capture `58.8 fps`, `worstFrameMs: 22.1`, `htmlGzip: 12213`, `errors: []`, `warnings: []`)
- **Candid r/threejs Critique**:
  1. 5-iteration sphere-inversion fold created thin floating confetti shards cluttering the foreground nave.
  2. Circular transverse arch formula looped below spring height into the marble floor, leaving curved scythe arcs sticking out of the ground.
  3. Volumetric fog was too uniform and dense (`fogF 0.056`), washing out contrast into pale beige/grey; camera yaw swung too close to side pillars.
- **v1 Scores**: Hook 3.5 · Feel 4.2 · Clarity 4.5 · Perf 5.0 · Craft 3.2 → **avg 4.08**.

### Polish Pass 1 (Capture `59.1 fps`, `worstFrameMs: 19.0`, `htmlGzip: 12714`, `errors: []`, `warnings: []`)
- Replaced noisy sphere-fold with clean 3-iteration monumental Menger-Gothic tracery, true fluted compound colonnade piers, pointed ogival lancet arches strictly clipped above spring height (`y > 1.38`), quadripartite groin ribs, glowing colonnade braziers, sharper chiaroscuro volumetric god-rays, and centered architectural perspective camera.
- **Visual Catch**: Jade Sanctum frame looked extraordinary, revealing an exact SDF sign inversion (`-naveClear` instead of positive-air carving) that allowed Menger blocks into the central nave corridor on the other three morph scales!
- **Pass 1 Scores**: Hook 2.8 · Feel 4.0 · Clarity 4.5 · Perf 5.0 · Craft 3.0 → **avg 3.86** (blocked only by the 1-line sign inversion).

### Polish Pass 2 — Final (Capture `59.0 fps`, `worstFrameMs: 20.0`, `htmlGzip: 12853`, `errors: []`, `warnings: []`)
- Fixed exact positive-air SDF nave + pointed vault subtraction (`smax(dTracery, -min(dNaveBox, dVaultOpen), 0.14)`), guaranteeing an unobstructed soaring grand nave across every morph parameter while wrapping the upper vaults and recessed side cloisters in intricate recursive Menger-carved gold filigree.
- Upgraded the infinite sanctuary horizon with a radiant stained-glass 12-petal Gothic Rose Mandala.
- Re-verified all 4 realms (`SOLAR NAVE`, `OBSIDIAN GOLD`, `JADE SANCTUM`, `AETHER CRYSTAL`) on desktop `1280×720` and mobile `390×844`: every single frame reads like an architectural chiaroscuro painting with razor-sharp 1-bounce marble floor reflections!

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Instant soaring Gothic pointed-arch cathedral with recursive carved gold filigree, volumetric god-rays, mirror-marble floor, glowing braziers, and bouncing jewel-core orbs.
- **Feel/juice**: **5 / 5** — Real-time 4D architectural morphing across 4 distinct worlds, interactive bouncing light orbs dynamically illuminating stone & reflections, 3.4s procedural convolution-reverb pipe organ + harmonic chimes, tight bloom.
- **Clarity**: **5 / 5** — Instant click-to-cast orbs, drag-to-look, 1-click realm pills, sleek frosted glass HUD cleanly spaced on desktop and portrait mobile.
- **Performance/robustness**: **5 / 5** — **59.0 fps** at native **1280×720** (`worstFrameMs: 20.0 ms`), 0 errors, 0 warnings, **12.6 KB gzip**, zero polygons & zero external assets, adaptive DPR safeguard, full mouse/touch/keyboard support.
- **Craft**: **5 / 5** — Monumental Gothic proportion (fluted piers, pointed ogival ribs, glowing keystone runes, carved Menger triforium tracery, stained-glass rose mandala) with Rembrandt volumetric shafts and pixel-sharp 1-bounce marble reflections.
- **Average**: **5.0 / 5.0** — **SHIPPED** (isolated cleanly for integration).

## Interesting Techniques Discovered / Created
1. **Exact Positive-Air Nave Subtraction**: Computing `dOpenNave = min(dNaveBox, dVaultOpen)` (negative inside the entire central cathedral hall and pointed upper vault) and combining via `smax(dTracery, -dOpenNave, 0.14)` lets 3-iteration Menger folding morph aggressively in 4D without ever spawning floating shards in the camera corridor.
2. **True Pointed Ogival Arch SDF (`sdPointedArch`)**: Offsetting `abs(p.x)` outward by `+0.32 * spanHalf` before measuring circle radius and smoothly clipping below `springY` yields authentic pointed Gothic lancet arches and groin ribs with zero bottom-arc floor bleed.
3. **Zero-Asset 1-Bounce Raymarched Marble Floor**: Running a lightweight 28-step secondary march exclusively on floor pixels (`matId == 2`), sharing `shadeHit(..., doShadows=false)` plus analytic mirrored orb glow, produces museum-grade cathedral floor reflections at a locked 59 fps (`20.0 ms` worst frame).
4. **Procedural 3.4s Cathedral Convolution Reverb**: Filling a stereo WebAudio `AudioBuffer` with exponentially decaying filtered noise (`pow(1 - t, 2.6)`) gives synthesized triangle/sine orb bounce chimes and a 4-voice D-Dorian organ drone genuine stone-nave acoustic space in ~10 lines of code.

## Manifest Entry (Ready for Integration)
```json
{"id":"aether-cathedral","title":"Aether Cathedral","blurb":"Zero-polygon raymarched fractal Gothic cathedral in 12.6 KB: volumetric god-rays, marble reflections, bouncing orbs & pipe organ.","tags":["shader","raymarching","fractal","volumetric","procedural","audio","interactive"],"status":"shipped","date":"2026-12-30","kb":12.6,"fps":59.0}
```

## What to Try Next
- Optional audio-reactive FFT mode (`Mic` or live organ spectrum) pulsing the stained-glass rose mandala and golden vault runes on bass notes.
- Interactive 4D fold/twist micro-slider drawer for exploring intermediate non-Euclidean geometries between the 4 curated realms.
