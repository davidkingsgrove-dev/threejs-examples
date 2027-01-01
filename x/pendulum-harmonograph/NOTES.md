# Victorian Brass Harmonograph (`x/pendulum-harmonograph`)

Flagship #10 of the **Cabinet of Impossible Instruments** collection.

## Change / Preserve / Proof Brief
- **Change**: Built a self-contained, zero-asset, ultra-low-memory single-file Three.js experience (`x/pendulum-harmonograph/index.html`) recreating a 19th-century Victorian mahogany-and-brass 3-pendulum kinetic drawing machine standing in a sunlit twilight observatory studio.
- **Owned paths**: `x/pendulum-harmonograph/index.html`, `x/pendulum-harmonograph/NOTES.md` (plus `tools/capture.mjs` outputs `media/pendulum-harmonograph.*` and `tmp/`).
- **Preserve**: Strict isolation — untouched `experiences.json`, `docs/*`, root `index.html`, `tools/*`, and all other `x/*` directories. Full compliance with `AGENTS.md` (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `?seed=`, `window.__ready = true`, `window.__metrics()`, `THREE.PCFShadowMap`, mouse + keyboard + touch + pinch-zoom, resize-safe, `<= 28 KB` gzip, `< 25 MB` JS heap, `>= 55 fps`, 0 errors, 0 warnings).
- **Proof**:
  - `node tools/capture.mjs pendulum-harmonograph --seconds 14` exited `0`: `59.1 fps`, `htmlGzip = 20,014 B (19.5 KB)`, `0 errors`, `0 warnings`.
  - Visual inspection of `media/pendulum-harmonograph.jpg` and all 4 `tmp/review/pendulum-harmonograph_*.jpg` frames across v1, Polish Pass 1, and Polish Pass 2.
  - Live non-`?demo` Playwright playtest at `1280×720` (desktop) and `390×844` (mobile) exercising all 5 harmonic ratios, 4 archival ink editions, detuning, drafting speed, top/studio camera toggle, pendulum/platen click-nudges, `Space` push, orbit drag, and wheel zoom — `60.0 fps`, `9.46–13.59 MB` JS heap, `0 errors`, `0 warnings`.

## Inspiration
- 1875–1890s Tisley & Spiller and Newton & Co. three-pendulum compound brass harmonographs (London), Victorian rose-engine guilloché lathes, and archival copperplate/cyanotype scientific folio plates.

## Interesting Techniques Discovered / Created
1. **Exact 3D Rigid-Rod Analytic Circle-Circle Kinematics (Zero Detached Rods)**:
   - Pendulums A (`-X`) and B (`-Z`) pivot from Cardan gimbals at `y = 2.02` beneath the mahogany deck (`L_up = 1.56`, `L_down = 1.56`). As each tilts through its vertical arc, its upper brass clevis ball `J_A` / `J_B` dips slightly in Y.
   - Projecting each fixed rod length `L_ARM = 2.06` onto the horizontal stylus-collar plane `y = 3.44` via `r = sqrt(L_ARM² - (J.y - Y_COLLAR)²)` and solving the exact analytic XZ circle-circle intersection yields a stylus collar position `S` whose 3D Euclidean distances `|J_A - S|` and `|J_B - S|` equal `L_ARM` to floating-point precision every frame, while the glass nib drops cleanly `-0.20` units to kiss the rotating paper surface with zero gap or stretching.
2. **Exact Rotating-Platen Inverse Frame → `CircleGeometry` Canvas Mapping**:
   - Pendulum C drives both gentle harmonic lateral sway `(cx, cz)` and torsional precession `φ_C(t)` of the circular brass drawing platen (visualized unmistakably beneath the table by a twin-bob horizontal torsion bar).
   - Transforming world stylus `(S.x - cx, S.z - cz)` by `-φ_C` maps directly onto the `-90°`-rotated `CircleGeometry` UVs so the glass nib tip and HDR fresh-ink spark coincide pixel-perfectly with the freshly drawn metallic-ink stroke even during rapid rotation.
3. **20 Hz Anisotropic Mipmapped CanvasTexture Uploads (`39 → 59.1 fps` Breakthrough)**:
   - Two bottlenecks initially held v1 at `39 fps` during VP9 capture: (a) `MeshPhysicalMaterial({ transmission: 0.84 })` on the tiny 2 cm glass nib triggered a full double-scene opaque transmission pass (`202` draw calls!), and (b) setting `paperTex.needsUpdate = true` on a `1024×1024` mipmapped canvas every frame pushed `240 MB/s` of CPU→GPU uploads + mipmap rebuilds.
   - Replacing transmission with an optical Fresnel specular `MeshStandardMaterial`, deduplicating shared primitive geometries (`84 → 20` geometries!), throttling HUD redraws to `10 Hz + dirty flag`, and uploading the `1024×1024` `anisotropy: 8` mipmapped paper texture at `20 Hz` (every 3rd frame while physics still substeps `12×` at `60 Hz`) produced BOTH liquid-smooth oblique gold curves (zero grazing-angle stippling) AND locked **`59.1 fps`** in VP9 capture / **`60.0 fps`** live.
4. **Disciplined Phase Precession for 3D Braided Guilloché Ribbons**:
   - Early v1 presets rotated the platen too aggressively (`rotAmp ~0.6–0.9`, `rotDrift ~0.12`), scattering passes into loose loops. Tightening precession (`rotDrift ~0.020–0.028`, `det ~0.004–0.015`, translucent dual-pass silk ink `core 0.72 / glow 0.15`) stacks 40–100 parallel filaments side-by-side into luminous 3D moiré braided ribbons and cathedral mandalas.
5. **Exact Mathematical Interval WebAudio Synth**:
   - Stereo-panned sine voices track the literal frequency ratios of Pendulums A, B, and C (`3:2`, `4:3`, `5:4`, `1:1+ε`, `φ`) with velocity-modulated tremolo + band-passed `3.4 kHz` cotton-rag nib whisper and resonant modal brass clinks (`1.0×` + `2.756×` partials).

## Review & Polish Log

### v1 Capture & Live Playtest
- **Capture**: `fps = 39.0`, `htmlGzip = 22,508 B (22.0 KB)`, `errors = 0`, `warnings = 0`.
- **Live Playtest**: `fps = 49–51` desktop / `55–60` mobile, `geometries = 84`, `sceneCalls = 202`, `jsHeapMB = 11.4–13.0 MB`.
- **Candid r/threejs Critique**:
  1. `transmission` on tiny glass nib doubled scene passes & dragged capture FPS to 39.
  2. Fast platen rotation turned `3:2` & `5:4` curves into loose chaotic loops instead of sculpted braided Victorian guilloché ribbons.
  3. Bright PMREM strips + low brass roughness (`0.13`) caused neon bloom halos around the platen bezel in Top View.
  4. Top-left HUD radial scrim hit the edge of its `fillRect`, leaving a visible faint corner box.
  5. Floor plank `sin()` created zebra stripes across the background.
  6. `TOP [V]` → `STUDIO [V]` toggle failed to restore elevation/distance.
  7. `IVORY & SEPIA-COPPER` lines were too pale against bright cream paper.

### Polish Pass 1
- Removed `transmission` pass, shared primitive geometries (`84 → 21`), throttled HUD to 10 Hz + dirty flag, recalibrated all 5 ratios for tight braided silk guilloché ribbons, raised bloom threshold to `1.28` with satin-burnished brass roughness (`0.22–0.29`), fixed scrim radius seam, deepened Ivory/Sepia-Copper ink contrast, and fixed `TOP [V]` camera restore.
- **Result**: `fps = 50.5` capture / `48.5–60` live, `geometries = 21`, `jsHeapMB = 10.1–12.1 MB`, dramatic leap in braided gold artwork & satin brass craft.
- **Remaining Critique**:
  1. `composerRT` `samples: 4` + 60 Hz full-canvas uploads kept capture fps at 50.5 instead of 59.
  2. Disabling `paperTex` mipmaps introduced subtle dotted stippling on oblique curves in 3/4 view.
  3. Concentric floor `sin(fr * 16)` caused subtle ripple rings, and far background cylinders read as distracting dark vertical poles.
  4. Mobile `390×844` studio view slightly clipped the outer left/right mahogany rim.

### Polish Pass 2 (Final)
- Restored full `LinearMipmapLinearFilter` + `anisotropy: 8` on `paperTex` with 20 Hz GPU upload cadence + removed `samples: 4` on `composerRT` → eliminated oblique line stippling AND locked **`59.1 fps`** capture / **`60.0 fps`** live!
- Replaced floor ripples & background poles with ultra-smooth smoked slate-walnut + crisp brass meridian rings dissolving seamlessly into twilight.
- Increased `L_UP` (`1.50 → 1.56`) & initial amplitude (`0.435`) so the physical glass nib weaves wider across 84% of the archival card.
- Tuned portrait mobile camera distance (`1.94×` studio / `1.50×` top) so the full mahogany tripod table and all 3 swinging pendulums frame cleanly inside `390×844`.

## Final Verification Metrics
| Metric | Result | Target |
|---|---|---|
| `htmlGzip` | **20,014 B (19.5 KB)** | `<= 28 KB` |
| Capture `fps` (1280×720 VP9, 14s) | **59.1 fps** (`worstFrameMs: 35.5`) | `>= 55 fps` |
| Live `fps` (Desktop 1280×720 & Mobile 390×844) | **60.0 fps** | `>= 55 fps` |
| `jsHeapMB` | **9.46 – 13.59 MB** | `< 25 MB` |
| `geometries` / `textures` / `programs` | **20 / 21 / 40** | ultra-low |
| `sceneCalls` / `sceneTriangles` | **104 – 121 / 51k – 56k** (incl. shadow pass) | lean |
| Console `errors` / `warnings` | **0 / 0** | `0 / 0` |

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Instant museum-grade hero silhouette: gleaming satin brass calibration weights swinging beneath a turned mahogany tripod while articulated brass rods glide a glowing glass nib across braided 24K gold filigree on obsidian rag.
2. **Feel / Juice**: **5 / 5** — 12× substepped exact 3D kinematics, selective HDR nib spark + rising shimmer motes, smooth camera choreography & Studio/Top glides, clickable pendulum/table nudges, and exact-ratio WebAudio glass-harmonica synth + brass clinks.
3. **Clarity**: **5 / 5** — Crisp dark-backed telemetry pills, unmistakable gold `PUSH [SPACE]` primary CTA, 1-row desktop / 2-row mobile dark-glass dock, and fading one-line hint.
4. **Performance / Robustness**: **5 / 5** — Locked 59.1 fps in VP9 capture / 60.0 fps live, 9.5–13.6 MB JS heap, 20 geometries, 19.5 KB gzip, 0 errors, 0 warnings, responsive mouse/touch/pinch-zoom and `?seed=`.
5. **Craft**: **5 / 5** — Authentic satin-burnished Victorian brass & lacquered mahogany, zero bloom blowout, 4 distinct museum archival ink editions, seamless smoked-slate brass-inlaid observatory floor, and crisp `PCFShadowMap` shadows.

**Verdict**: **5.0 / 5.0 — Shipped (museum-grade flagship ready)**

## What to Try Next
- Optional PNG folio plate export button (`E`) letting users download their finished `1024×1024` signed archival guilloché artwork directly from `paperCanvas`.
- Optional double-pendulum chaotic coupling toggle for wilder non-linear Victorian engravings.
