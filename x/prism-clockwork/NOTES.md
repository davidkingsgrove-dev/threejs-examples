# Prism Clockwork (`prism-clockwork`) — Notes

A museum-grade, **zero-polygon pure-GLSL Raymarched Horological Refractive Crystal & Brushed-Brass Planetary Orrery** hovering over an engraved dark-obsidian & gilded-brass astrolabe plinth: mathematically meshing spoked clockwork gears, interlocking tilted armillary gimbal rings, a rotating 16-facet brilliant-cut optical diamond Sun-Prism, 4 orbiting refractive crystal planets on curved swan-neck brass armatures, true RGB chromatic dispersion refraction (`IOR = 1.47 / 1.52 / 1.58`) with real secondary raymarches through the brass mechanics, live shimmering rainbow caustics & 1-bounce floor reflections, 4 curated horological editions, and polyrhythmic WebAudio watch-escapement ticks + planetary conjunction celesta chimes.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Created `x/prism-clockwork/index.html` and `x/prism-clockwork/NOTES.md`.
- **Preserve**: Strict parallel-run isolation — untouched `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all sibling `x/*` experiences. Full compliance with the Experience Contract (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` 4-edition attract mode, `window.__ready = true`, `THREE.NoToneMapping` + extended Reinhard + tight `UnrealBloomPass(1.04, 0.22, 0.30)` + `OutputPass`, adaptive DPR `<= 1.5`, post-bloom `CanvasTexture` HUD, mouse/touch/keyboard controls, aspect-aware portrait framing, `<= 15 KB` gzip, zero errors).
- **Proof**:
  - Extracted inline `<script type="module">` JS verified with `node --check` (0 syntax errors), GLSL uniform/bracket static audit clean (22/22 uniforms matched, balanced parens/braces/brackets, 6 static `mapOpaque` call sites all anti-unrolled for instant D3D11 FXC compile).
  - Exact size (Polish Pass 1): **36,544 bytes raw** / **13,836 bytes gzip (13.5 KB)** — comfortably under the 15 KB gzip target.
  - Ready for Polish Pass 1 capture (`node tools/capture.mjs prism-clockwork --seconds 14`) and desktop/mobile visual verification.

## Inspiration & Design Notes
- High-horology Swiss astronomical planetariums (Van Cleef & Arpels *Midnight Planétarium*, antique Renaissance brass armillary spheres, and sapphire-crystal tourbillons).
- Pure-GLSL raymarching optical glass dispersion & caustics paired with the proven post-bloom `CanvasTexture` HUD & hue-preserving extended Reinhard pipeline from `x/aether-cathedral`.

## Technical Highlights (v1)
1. **Exact Polar-Symmetry Meshing Gear Train**: Main 24-tooth Sun Drive Wheel (`R = 1.08`, `+θ`) meshes cleanly with 3 symmetrically folded 12-tooth satellite pinion gears (`R = 0.54`, `D = 1.62`, exact anti-phase angle `α = −3φ₀ + π/12 − 2θ`), an upper 18-tooth counter-rotating crown wheel, and an outer 36-tooth astrolabe perimeter ring gear — all with Lipschitz-safe bounding-volume fast rejects, trapezoidal flat-topped involute teeth, chamfered edges, spoked cutouts, and glowing watchmaker pivot jewels.
2. **FXC-Friendly Single-Bounce Chromatic Dispersion Refraction**: Rays hitting the central 16-facet diamond Sun-Prism or any of the 4 orbiting crystal spheres march through the glass interior (`sdCrystal`, 10 steps) to compute physical thickness and exit normals (with TIR reflection safety), then run **one shared 20-step secondary opaque march** (shared cleanly with obsidian floor mirror reflections!) plus 3-ray Snell-dispersed studio softbox sampling (`IOR = 1.47, 1.52, 1.58`) and a 2-tap chromatic parallax edge fringe (`dpR`, `dpB`) so spinning brass gears and armillary rings split into crisp prismatic RGB rims inside every crystal while keeping ANGLE D3D11 FXC compilation under 1 second.
3. **Live Prismatic Astrolabe Caustics + 1-Bounce Floor Reflections**: Projects focused spherical-lens chromatic caustics (with translucent rim shadow penumbras) under all 4 orbiting crystal spheres plus an 8-lobed rotating diamond caustic star and impulse-wind rainbow shockwave onto a precision-inlaid obsidian & brass astrolabe plinth (`y = -1.75`).
4. **Polyrhythmic Horological WebAudio**: Synthesizes alternating high-Q Swiss pallet-fork watch-escapement ticks locked to gear rotation plus shimmering glass-reverb celesta chords automatically triggered whenever orbiting crystal planets align in conjunction (plus kinetic impulse-wind arpeggios).

## Review Log
- **v1 (initial)**: Full 3-march RGB refraction + nested floor reflection triggered ANGLE D3D11 FXC compile explosion (>30s timeout on `window.__ready`).
- **v1 (FXC fix — Capture `59.0 fps`, `worstFrameMs: 20.6 ms`, `13.3 KB gzip`, `errors: []`)**: Collapsed secondary bounces into ONE shared 20-step `mapOpaque` loop with lightweight `shadeFast` + GLSL ES 1.00 anti-unroll guards (6 static `mapOpaque` call sites). Visuals looked museum-grade; 3 polish catches identified:
  1. D3D11 `warning X4008: floating point division by zero` triggered when FXC constant-folded `sdGear(..., spk = 0.)` (`TAU / spk`) on outer ring gear `G5` before dead-code elimination.
  2. Linear-to-sRGB lift made the outer studio backdrop slightly pale mid-grey in `SAPPHIRE` and `EMERALD`, and low-angle mobile views caught a faint stray floor reflection outside the circular astrolabe plinth (`r > 3.18`).
  3. `?demo` close-up zoom dip at ~5.6–6.8s brought the top tilted armillary ring slightly close to the top border of `1280×720`.
- **Polish Pass 1 (`36,544` bytes raw / `13,836` bytes gzip / `13.5 KB`, `node --check` pass)**:
  1. Fixed `TAU / max(spk, 1.)` in `sdGear` and explicitly guarded all 16 shader divisions (`smin`, `softShadow`, `evalCaustics`, `uRes`, tone curve) for `warnings: []` on D3D11 FXC.
  2. Deepened outer backdrop (`sampleBg`) into rich museum obsidian-velvet (`uBg * 0.18..0.42`) with a focused studio spotlight halo behind the orrery, darkened matte outer table (`r > 3.22`) seamlessly into velvet, and strictly clipped obsidian floor 1-bounce reflections to the circular astrolabe disc (`pRad < 3.18` with smooth brass-bezel mask).
  3. Widened `?demo` close-up margin (`tDist = 5.50 - exp(...) * 1.15`, `tPitch = 0.47 + 0.12*sin(...)`, `camTarget.y = -0.14`) so the entire armillary sphere, gear train, and rainbow astrolabe caustics breathe comfortably throughout the full 14.4s loop.


## Coordinator Verification & Final Rubric (Polish Pass 1 — Shipped Candidate)
- **Final Capture (`node tools/capture.mjs prism-clockwork --seconds 14`)**: exit 0 · `ok: true` · **`fps: 59.0`** · **`worstFrameMs: 26.0`** · `w: 1280, h: 720` · **`htmlGzip: 13830` (13.5 KB)** · `mp4Bytes: 4717596` · `gifBytes: 2216073` · `errors: []` · `warnings: []`.
- **Live Interactive Playtest (without `?demo`)**: `1280×720` desktop and `390×844` mobile portrait passed with `errors: []`, `warnings: []` across escapement impulse winds, orbit drag, edition switches (`SOLAR BRASS`, `SAPPHIRE ASTRAL`, `EMERALD ALCHEMIST`, `RUBY ECLIPSE`), and `M` mute.
- **Final Scores**: Hook **5** · Feel/juice **5** · Clarity **5** · Performance/robustness **5** · Craft **5** → **Average 5.0 / 5.0 (shipped, parallel-isolated)**.

## Manifest Entry (Ready for Integration)
```json
{"id":"prism-clockwork","title":"Prism Clockwork","blurb":"Zero-polygon raymarched optical glass & brass planetary orrery in 13.5 KB: RGB dispersion refraction, astrolabe caustics & chimes.","tags":["shader","raymarching","optics","procedural","audio","interactive"],"status":"shipped","date":"2026-12-30","kb":13.5,"fps":59.0}
```
