# Self-Healing Coral (`lenia-nca`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Single-file Three.js experience `x/lenia-nca/index.html` (+ this `NOTES.md`).
  Real-time 256×256 WebGL2 GPU Continuous **Lenia + Self-Healing Neural Cellular Automata (NCA)** living marine-coral sculpture rendered as a **220×220 Shirley-Chiu squircle-to-disk 3D displaced bioluminescent relief** over a sculpted dark volcanic basalt pedestal floating in deep sunlit ocean water with volumetric light rays, rising plankton/bubble motes, dappled ocean caustics, and 3D wound-spark bursts.
  - **4 Living Morphologies (`1–4` keys or HUD pills)**:
    1. **Brain Coral (`1`)** — genuine self-organizing dual-ring bistable Lenia-Turing coral labyrinth (`K_exc - K_inh` + homeostatic dome envelope) that seals deep surgical slashes with glowing electric-cyan stem fronts (`∂state/∂t > 0`) and organically weaves new meanders across bare volcanic basalt.
    2. **Orbium Gliders (`2`)** — authentic Bert Chan 6-ring exponential-kernel continuous Lenia (`R=13`, $K(r)=\exp(4 - 1/(r(1-r)))$, $G(u;\mu=0.15,\sigma=0.0154)$, $\Delta t=0.1$) seeded from the official 20×20 `Orbium` (`O2u`) pattern texture: 7 translucent jewel solitons gliding, curving, interacting, splitting, and launchable in any drag direction via `SEED`.
    3. **Anemone Mandala (`3`)** — 8-fold radial symmetry-guided self-regenerating sea anemone whose severed petals bud glowing electric-cyan frontiers and regrow in 3D.
    4. **Mycelial Reef (`4`)** — branching bioluminescent emerald-teal & orchid-violet neural-coral hyphae with traveling synaptic light waves that sprout seeking filaments across sliced gaps.
  - **Interactions**: Left-drag `SLICE` surgical scalpel (with cyan beam reticle & 3D spark fountain), `SEED` / `Shift+drag` stem-cell & Orbium glider spawner, right-drag / `ORBIT` / 2-finger smooth damped 3D orbit & zoom, `Space` / `PULSE` expanding regenerative nutrient wave, `R` regrow fresh, `M` mute procedural bioluminescent marine WebAudio (deep oceanic pad + crystalline hydro-slice chirp + healing-flux-modulated shimmer harmonics).
  - **In-Canvas HUD**: Crisp `CanvasTexture` quad rendered post-`OutputPass` (`toneMapped: false`), showing spaced-caps title, live **Tissue Integrity %** & **Active Healing Flux** meters, clickable pills, and fading controls hint, responsive down to `390×844` mobile portrait.
  - Owned paths: `x/lenia-nca/index.html`, `x/lenia-nca/NOTES.md`.
- **Preserve**: Gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, all other `x/*` experiences, and full Experience Contract musts preserved untouched.
- **Proof**:
  - `node tools/capture.mjs lenia-nca --seconds 14`: `ok: true`, **58.7 fps** at `1280×720`, `worstFrameMs: 95.0` (during species switch pre-warm), `htmlGzip: 24835` (**24.3 KB**, ≤ 28 KB cap), `errors: []`, `warnings: []`.
  - Live interactive Playwright playtest (without `?demo`) driving real mouse drag slicing, visible regeneration, `PULSE`, `SEED`, all 4 species (`1–4`), right-drag orbit, wheel zoom, `M` mute, and `R` reset:
    - Desktop `1280×720`: **60.7 fps**, `worstMs: 21.8 ms`, `errors: []`, `warnings: []`.
    - Mobile portrait `390×844` (touch drag slice + 2-row pill dock): **61.6 fps**, `worstMs: 17.8 ms`, `errors: []`, `warnings: []`.
  - Visual inspection of `media/lenia-nca.jpg`, all 4 `tmp/review/lenia-nca_*.jpg` frames, and all 7 live desktop/mobile screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration & Research Pattern
- Bert Wang-Chak Chan, *Lenia: Biology of Artificial Life* (Complex Systems 2019) — continuous spatial-temporal cellular automata, exponential ring kernels, and the `Orbium` (`O2u`) gliding soliton.
- Mordvintsev et al., Distill.pub *Growing Neural Cellular Automata* (2020) — local neighborhood perception and homeostatic self-healing morphogenesis.
- Deep-sea macro bioluminescent coral photography (translucent subsurface scattering over dark volcanic basalt).

## Review Log
- **v1** (`58.9 fps`, `24.1 KB gz`, 0 errors, 1 HLSL warning `X4000: f_stampOrb`; live `60.7` desktop / `60.9` mobile):
  Core GPU ping-pong simulation, 220×220 squircle disk mesh (zero sawtooth edges), live mouse slicing, and responsive HUD worked on first run, but visual inspection exposed 6 major issues:
  1. Severe over-exposure & bloom whiteout (`ACESFilmic` desaturating pastel peach coral + blinding solid-white healing/Orbium center blobs).
  2. Brain Coral `morph` field drifted upward to `~1.0` after 1.5s, flattening labyrinth canyons into a pale pancake.
  3. 10 closely packed Orbiums collided immediately and rose into overly tall spiky white peaks (`0.68` height vs `0.38` width).
  4. Basalt caustics looked like thick neon blue noodles, and plinth crags peeked past the circular rim.
  5. HLSL `X4000` uninitialized-return warning in `stampOrb`.
  6. Idle hover reticle ring lingered brightly after mouse-up.
  Scores: Hook 3 · Feel 4 · Clarity 4 · Perf 5 · Craft 2 → **avg 3.6**.
- **Polish Pass 1** (`58.9 fps`, `24.3 KB gz`, 0 errors, 0 warnings; live `60.2` desktop / `61.5` mobile):
  Calibrated dark-field jewel HDR palettes (`exposure: 0.96`, bloom `strength: 0.20, threshold: 0.98`), switched Brain Coral & Mycelial Reef to a permanently stable bistable Mexican-Hat Turing-Lenia PDE (`inV - outV` + duty-cycle conservation + cubic double-well), spaced 7 authentic Orbiums cleanly with sleek `0.38`-unit dome height, refined high-frequency ocean caustics, tapered plinth crags smoothly to zero at top rim, fixed `stampOrb` warning (`warnings: []`), and dimmed/faded the hover reticle cleanly.
  Remaining issues caught on inspection: (1) strong bistability (`4.6`) created overly steep vertical wall cliffs with stretched vertical color stripes on Brain Coral & Mycelial Reef; (2) `PULSE` added uniform `heal` glow to mature rims right before the `t=5.6s` poster; (3) Mycelial Reef palette echoed Brain Coral's warm gold instead of its own distinct bioluminescent identity; (4) Orbium `sigma = 0.017` allowed colliding solitons to erupt slightly too eagerly.
  Scores: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → **avg 4.8**.
- **Polish Pass 2** (`58.7 fps`, `24.3 KB gz`, 0 errors, 0 warnings; live `60.7` desktop / `61.6` mobile):
  Softened Turing-Lenia diffusion & bistability (`mix(morph, inV, 0.28)`, `bi * 2.55`) and upgraded vertex smoothing to a **9-tap organic Gaussian filter** with curved dome profile (`pow(morph, 0.76)`) — eliminating 100% of vertical wall striping so every Brain Coral & Mycelial fold looks fleshy and tactile; restricted `PULSE` heal amplification strictly to wounded cells (`deficit > 0.07`) and refined saturated electric-cyan healing seams so the `media/lenia-nca.jpg` poster has zero white blowout; gave Mycelial Reef a distinct **emerald-teal & electric orchid-violet** neural-hyphae palette; tightened Orbium growth width to `sigma = 0.0154` with a harmonious 7-soliton carousel that glides cleanly and spawns dramatic emergent Lenia coral gardens on collision!
  Result: museum-grade macro marine craft across all 4 species and both viewports.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture (`14s`): `ok: true`, **58.7 fps** at `1280×720`, `worstFrameMs: 95.0`, **24.3 KB gzip** (`24,835 B`), `0` errors, `0` warnings.
Live playtest: Desktop `1280×720` **60.7 fps** (`worstMs: 21.8 ms`, 0 errors/warnings); Mobile `390×844` **61.6 fps** (`worstMs: 17.8 ms`, 0 errors/warnings).

## Interesting Techniques Discovered / Created
- **6-Ring Isotropic Polar Quadrature for Authentic Bert Chan Lenia**: Sampling $K(r)=\exp(4 - 1/(r(1-r)))$ across 6 area-weighted concentric bilinear rings (`116` fetches vs `729` brute-force taps at $R=13$) matches the continuous 2D Lenia integral accurately enough to sustain genuine `Orbium` (`O2u`, $\mu=0.15,\sigma=0.0154$) solitons gliding smoothly at arbitrary angles with zero lattice locking and 60 fps WebGL2 throughput.
- **Shirley-Chiu Squircle-to-Disk 220×220 Mesh + 9-Tap Vertex Gaussian**: Mapping a `220×220` plane smoothly onto a circular disk keeps 100% of triangles inside the reef rim (zero corner `discard` jaggedness), while pre-filtering vertex displacement with a 9-tap Gaussian eliminates diagonal-triangle sawtooth artifacts along steep coral trenches while preserving razor-sharp 256² finite-difference fragment normals and corallite micro-pores.
- **Zero-Stall 48×48 CPU Integrity & Healing-Flux Mirror**: Mirroring cut segments and local margin proliferation on a lightweight 48×48 JS grid powers live `INTEGRITY %`, `HEALING FLUX` HUD bars, and healing-modulated WebAudio shimmer harmonics with 0 ms `gl.readPixels` stall.

## What to Try Next
- Add a real-time **Lenia $(\mu, \sigma)$ Phase-Space Pad** letting users morph live between `Orbium`, `Geminium`, and `Hydrogeminium` continuous lifeforms.
- Add a **Transplant Brush** to graft live cells from Brain Coral onto Anemone Mandala and watch chimeric self-healing colonies compete.
