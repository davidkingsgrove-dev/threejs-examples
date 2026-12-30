# Hyperbolic Escher (`poincare-vault`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: Created `x/poincare-vault/index.html` and `x/poincare-vault/NOTES.md` — a single-file (`20.8 KB` gzipped) pure-GLSL real-time raymarched Non-Euclidean Cathedral tessellating constant-curvature 3D space ($\mathbb{H}^3$ `{4,3,5}` Hyperbolic ↔ $\mathbb{E}^3$ `{4,3,4}` Euclidean ↔ $\mathbb{S}^3$ `{4,3,3}` Spherical) with sculpted fluted stone piers, pointed Gothic spandrel portals, beveled 24K gold filigree, glowing stained-glass vertex rose lanterns, a signature floating Golden Astrolabe Sanctuary Chandelier in $\mathbb{S}^3$, an interactive **Poincaré Ball External Crystal Orb View (`P`)**, expanding curved-space **Geodesic Light Waves (`Space`/click)**, 3 architectural palettes (`TRAVERTINE`, `OBSIDIAN`, `ESCHER INK`), cold-`M` safe WebAudio cathedral organ/bell synth, and a crisp post-bloom aspect-matched `CanvasTexture` HUD.
- **Preserve**: All other `x/*` directories (including sibling WIP `x/lenia-nca`), root `index.html`, `experiences.json`, `docs/*`, `tools/*`, and git state remain untouched. Every Experience Contract must-have verified: single `index.html`, `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` 14s director, `window.__ready = true` after first frame, mouse/keyboard/touch (`touch-action: none`, `>= 40px` mobile touch targets), resize-safe (`hudTex` dispose/recreate), `dt <= 0.05`, tight selective `UnrealBloomPass` (`threshold = 1.12`), `0` console errors/warnings, `58.9 fps` at `1280×720`, `20.8 KB` gzipped.
- **Proof**:
  - `node tools/capture.mjs poincare-vault --seconds 14` → `ok: true`, `errors: []`, `warnings: []`, `fps: 58.9`, `worstFrameMs: 23.9`, `htmlGzip: 21329` (`20.8 KB`). Visually inspected `media/poincare-vault.jpg` and all 4 `tmp/review/poincare-vault_*.jpg`.
  - Live interactive Playwright playtest (without `?demo`) at `1280×720` and `390×844` (`dpr: 2`) exercising cold `M` mute, `Space` Geodesic Light Wave, `1–3` geometry presets (incl. `S³` Spherical), `4–6` palettes (incl. `Escher Ink` & `Obsidian`), drag look/spin, `P` Poincaré Ball toggle, and `R` reset (`0` desktop & mobile console errors/warnings; all 7 screenshots visually verified).

## Inspiration
- M.C. Escher's *Circle Limit* woodcuts & *Cubic Space Division*.
- Jeff Weeks' *Curved Spaces* & CodeParade's *Hyperbolica* non-Euclidean rendering.
- Gothic & Art-Deco cathedral stonework, antique gold filigree, and stained-glass rose windows.
- Repo pure-GLSL fullscreen raymarching & post-bloom HUD patterns (`x/pearl-serum`, `x/wormhole`).

## Technical Architecture & Interesting Discoveries
1. **Singularity-Free Constant-Curvature Parametrization ($\kappa \in [-1, +1]$)**:
   - Embedding points $P = (\mathbf{x}, w)$ on $w^2 + \kappa|\mathbf{x}|^2 = 1$ with scaled tangent fourth component $\tilde{d}_w = d_w / \kappa$ satisfying $w\tilde{d}_w + \mathbf{x}\cdot\mathbf{d} = 0$ and $|\mathbf{d}|^2 + \kappa\tilde{d}_w^2 = 1$ removes every $1/\kappa$ division across $\kappa = 0$. One analytic geodesic stepper (`csK`, `snK`), one Coxeter face reflection $R_x$, one exact stereographic Poincaré Ball projection $\mathbf{x} = \frac{2\mathbf{b}}{1+\kappa|\mathbf{b}|^2}$, and one parallel-transported local normal frame `(ER, EU, EF)` operate smoothly from $\mathbb{H}^3$ (`-1`) through $\mathbb{E}^3$ (`0`) to $\mathbb{S}^3$ (`+1`).
2. **Exact Orientation-Preserving Camera Cell-Folding ($T_i = S_i \circ R_i$)**:
   - Composing each face reflection $R_i$ with origin-plane reflection $S_i$ yields an exact orientation-preserving Lorentz boost ($\mathbb{H}^3$), translation ($\mathbb{E}^3$), or 4D rotation ($\mathbb{S}^3$) with $\det = +1$. Folding the camera + orthonormal basis + active light-wave origins into the fundamental cell every frame eliminates $\cosh(d)$ overflow permanently during infinite flight.
3. **Dihedral-Exact Gothic Column SDF**:
   - Using exact inward face distances $(d_x, d_y, d_z)$ sorted to $(s_0, s_1, s_2)$ and exact cross-section radius $r_{\text{edge}} = \sqrt{s_0^2 + s_1^2 + 2 s_0 s_1 \cos\alpha}/\sin\alpha$ adapts column geometry seamlessly from $72^\circ$ 5-way hyperbolic hubs to $90^\circ$ Euclidean and $120^\circ$ spherical vaults.
4. **D3D11 ANGLE Compile & `EffectComposer` Pre-Warm Discovery**:
   - Unrolling `foldCell` across 15 inline call sites (march + 4 normal taps + 3 AO taps in two modes) caused a 34s FXC compile delay. Splitting `insideMat` and `orbMat` with looped 4-tap tetrahedral normals & looped 2-tap AO cut compile time 3× (`34.4s → 11.8s`). Importantly, `renderer.compile()` compiles against the default framebuffer rather than `EffectComposer`'s `HalfFloatType` offscreen target — pre-warming `orbMesh` with one `uAlpha = 0` `composer.render()` call at startup eliminated a `1024 ms` mid-demo compile hitch, dropping `worstFrameMs` to **`23.9 ms`** and lifting capture FPS from `54.9 → 58.9 fps`!

## Review Log & Polish Passes

### v1 Capture & Live Playtest Critique
- Capture: `ok: true`, `0` errors/warnings, `58.7 fps`, `htmlGzip: 21820 B`, `readyMs: 34391 ms`.
- Candid r/threejs critique:
  1. **S³ Spherical empty blue center** (`poincare_d3_s3_spherical.png`): geodesic rays dead-center along `+z` refocused at the antipodal point while missing the high-mounted chandelier (`y = +0.30`).
  2. **Pillar graze in demo frame 4** (`poincare-vault_4.jpg`): sinusoidal yaw steering drifted the camera into a foreground stone column.
  3. **Poincaré Orb too close & noisy outer crust** (`poincare-vault_3.jpg`, `poincare_d5_orb_obsidian.png`): sphere clipped top/bottom on desktop, broad white specular blob hid the interior, and high-frequency cells at `r = 0.85..0.95` created milky salt-and-pepper crust.
  4. **Washed-out Travertine contrast & faint Geodesic Light Wave**: bright teal fog + high ambient flattened stone relief; `Space` light wave was barely visible.
  5. **34s shader compile time** on ANGLE D3D11 due to 15 inlined `foldCell` call sites.

### Polish Pass 1
- Split `insideMat` and `orbMat` with looped normals & AO (3× faster compile).
- Deepened chiaroscuro cathedral lighting across all 3 palettes, smoothed $C^\infty$ marble veining (`pf.xyz * pf.xyz`), boosted Geodesic Light Wave bloom ring, added clean `r < 0.895` crystal interior bound + radial MIP fade + slimmer arches + razor-sharp borosilicate glint in Poincaré Orb, added world-corridor autopilot & analytic corridor centering, and centered the 3-ring Golden Astrolabe Sanctuary Chandelier for `S³`.
- Visual check: dramatic jump in craft — `poincare-vault_3.jpg`, `poincare_m2_orb.png`, and `poincare-vault_4.jpg` popped immediately, but live playtest caught two remaining issues: (a) in `S³`, camera glided slightly too close into the chandelier ring; (b) `orbMat` lazy-compiled inside `composer.render()` at `t = 6.4s` (`worstFrameMs: 1023.8 ms`, `fps: 54.9`); (c) desktop orb distance `3.55` still lightly touched top/bottom edges.

### Polish Pass 2 (Final)
- Pre-warmed `orbMat` inside `EffectComposer` at startup (`uAlpha = 0`) → **`worstFrameMs: 23.9 ms`**, **`fps: 58.9`**!
- Set desktop `defaultOrbDist = 4.10` so the entire crystal Poincaré Ball, golden armillary ring, and dark reflective gallery plinth sit cleanly centered with generous breathing room.
- Refined `S³` framing (`z = -0.56`, chandelier radius `0.165 * hr`, stronger clearance radius `0.38`, gentle scenic hover) — verified crisp 3-ring Golden Astrolabe floating inside 120° closed-universe vaults in `poincare_d3_s3_spherical.png`!
- Balanced Geodesic Light Wave saturation and demo timing so poster & all 4 review frames are crisp and gallery-ready.

## Final Rubric Scores (Good-Enough Bar: all ≥ 3, avg ≥ 3.8)
1. **Hook in 5 s**: **5.0 / 5** — Instant immersion inside a sunlit 5-way hyperbolic Escher cathedral, live curvature morphing, and the jaw-dropping hovering Crystal Poincaré Ball holding the entire infinite cathedral.
2. **Feel / Juice**: **4.8 / 5** — Expanding curved-space Geodesic Light Waves, tight selective bloom, smooth curvature & Inside↔Orb iris transitions, continuous folded-isometry flight, and responsive cathedral organ + reverberant bell chord WebAudio synth.
3. **Clarity**: **4.8 / 5** — Crisp post-bloom HUD showing `H³ / E³ / S³`, live curvature `K`, dihedral angle (`72° / 90° / 120°`), `INSIDE VAULT / POINCARÉ ORB` badge, draggable curvature slider, and clean desktop/mobile touch pills.
4. **Performance / Robustness**: **4.9 / 5** — Locked `58.9 fps` at `1280×720` (`worstFrameMs: 23.9 ms`), `20.8 KB` gzipped single file, `0` console errors/warnings on desktop & `390×844` mobile, cold-`M` safe audio, adaptive DPR guard, and clean `hudTex` resize disposal.
5. **Craft**: **4.9 / 5** — Authentic Coxeter `{4,3,5}/{4,3,4}/{4,3,3}` mathematics, fluted travertine/obsidian/alabaster architectural stonework, 24K gold filigree, glowing stained-glass vertex lanterns, museum crystal Poincaré Ball + armillary ring.

**Average: 4.88 / 5.0 — SHIP-READY (`shipped`)**

## Final Capture Metrics (`tmp/poincare-vault.capture.json`)
- `ok`: `true`
- `htmlGzip`: `21329` bytes (`20.8 KB`)
- `fps`: `58.9`
- `worstFrameMs`: `23.9`
- `errors`: `0` · `warnings`: `0`
- `readyMs`: `11857`

## What to Try Next
- Add a `{5,3,4}` dodecahedral hyperbolic honeycomb toggle (12 pentagonal faces per cell!) alongside the `{4,3,q}` cubic family.
- Optional VR / stereo side-by-side hyperbolic interpupillary disparity toggle (`I`).
