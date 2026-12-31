# Morphogenetic Coral (`coral-regrow`)

## Brief — Change / Preserve / Proof
- **Change**: Add `x/coral-regrow/index.html` and `x/coral-regrow/NOTES.md` — a GPU-simulated `256²` continuous Lenia / Neural Cellular Automata living coral relic wrapped around a glowing faceted sapphire crystalline core. Users drag a crimson laser across the living coral tissue to carve deep wounds exposing the glowing inner crystal lattice, and watch electric-cyan stem-cell wavefronts autonomously migrate inward and regenerate the missing coral folds in real time. Supports 3 living morphologies (`Reef Coral`, `Brain Labyrinth`, `Lenia Orbium`), laser slicing, stem-cell seeding, radial lobe blasts, WebAudio bio-chimes + laser hum, and mouse + keyboard + touch controls.
- **Preserve**: Gallery `index.html`, all other `x/*` experiences (including sibling chat's `x/lenia-nca`), and every `AGENTS.md` Experience Contract invariant.
- **Proof**: `node tools/capture.mjs coral-regrow --seconds 14` exits 0 (`ok: true`, ≥ 55 fps @ `1280×720`, ≤ 30 KB gzip, 0 console errors/warnings); live Playwright playtest without `?demo` driving laser slicing, morphology switching, and touch orbit at `1280×720` and `390×844`; visual inspection of poster, demo frames, and live desktop/mobile screenshots.

## Inspiration
- Mordvintsev et al. (*Growing Neural Cellular Automata*, Distill 2020) and Bert Chan's continuous *Lenia* artificial life — brought into tactile 3D interactive museum-relic sculpture where you can physically slice open a living organism and watch regeneration happen on the GPU.

## Interesting Techniques Discovered / Created
1. **3-Channel Ping-Pong GPU State Texture (`HalfFloatType` `256×256`)**: `R` stores living coral density (driven by multi-ring continuous Lenia/reaction-diffusion kernel), `G` stores scar/wound memory, and `B` stores stem-cell regenerative pulse intensity — running 3 simulation substeps per frame on a tiny `~256 KB` VRAM footprint.
2. **True Wound Discard Exposing an Inner Faceted Crystal Core**: The outer organic coral mesh displaces vertices along surface normals using the GPU state field and `discard`s ablated wound fragments (`cell < 0.08`), physically revealing an illuminated refractive sapphire crystal lattice sitting inside the shell, rimmed by a frost-cyan stem-cell mitosis ring.
3. **Post-Bloom CanvasTexture HUD & Bio-Telemetry**: Renders the biomass integrity bar, live stem-cell activity percentage, morphology selector, and laser controls after `UnrealBloomPass` so UI stays crisp in captured H.264 video and on mobile touchscreens.

## Review Log & Polish Passes
- **v1 (`59.2 fps`, `12.6 KB` gz, 0 errors)**: Living GPU coral + laser carving worked cleanly, but zoomed-in framing cropped top/bottom and hid the museum pedestal, additive `uHeal` bloomed wounds to blinding white obscuring the sapphire core, and coral ridge albedo looked pale beige.
- **Pass 1 (`59.2 fps`, `12.6 KB` gz, 0 errors, `15.5 MB` desk / `14.0 MB` mob heap)**: Pulled camera back (`9.2` desktop / `12.6` mobile), clamped `healGlow` and raised bloom threshold to `1.16` so the faceted inner sapphire lattice reads crystal-clear inside carved wounds, darkened deep valley folds, and enriched coral rose/crimson subsurface tones.
- **Pass 2 (`59.2 fps`, `worstFrameMs: 37.7`, `12960 B` = `12.7 KB` gz, 0 errors, 0 warnings, `15.3 MB` desk / `14.0 MB` mob heap)**:
  - Timed demo lobe blast at `t = 4.7s` right before the 40% poster capture (`t = 5.6s`), so `media/coral-regrow.jpg` hero-frames the dramatic open sapphire core ringed by electric-cyan stem cells (`REGENERATING WOUND 68% · STEM-CELL ACTIVITY 95%`).
  - Raised the brass museum turntable pedestal (`+0.30`) so the gold-rimmed disc frames cleanly above the bottom pill dock on both `1280×720` and `390×844`.

## Final Rubric & Verdict
| Criterion | Score | Notes |
|---|---|---|
| 1. Hook in 5 s | 5.0 | Laser-carved coral revealing an inner sapphire crystal lattice that autonomously self-heals on GPU. |
| 2. Feel / juice | 5.0 | Crimson beam, particle sparks, smooth mitosis wavefronts, subtle bloom, bio-synth WebAudio. |
| 3. Clarity | 4.9 | Instant intuitive drag-to-slice, live biomass & stem-cell meter, clear bottom pills. |
| 4. Performance / robustness | 5.0 | `59.2 fps` @ `1280×720`, `12.7 KB` gzip, `14.0–15.3 MB` JS heap, 0 errors/warnings, touch & resize verified. |
| 5. Craft | 4.9 | Museum-grade organic folds, brass turntable pedestal, faceted sapphire core, zero placeholder feel. |
| **Average** | **4.96** | **Good enough — SHIPPED** |

## What to Try Next
- Multi-species symbiosis mode where seeding two competing NCA genomes produces living chimeric territory borders on the coral shell.
