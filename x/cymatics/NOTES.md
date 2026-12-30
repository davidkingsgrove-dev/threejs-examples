# Cymatics Plate — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file experience `x/cymatics/index.html` (+ this `NOTES.md`). Interactive 3D Chladni resonance plate with 65,536 GPGPU ping-pong particles settling along standing-wave nodal lines on a brushed dark-obsidian & machined-brass vibrating plate (square & circular geometry toggle `G`). Smooth frequency/eigenmode sweep (`←/→`, scroll wheel, `1–8` presets, `Space` pulse/next mode, optional live mic FFT `I`), 3D ballistic particle bounce at antinodes, touch/pointer acoustic brush, orbit camera, 3 material palettes (`V`), `?seed=` determinism, synthesized harmonic plate tone + sand-rattle WebAudio (`M` mute), and post-bloom canvas HUD (frequency, mode `(n, m)`, live mini waveform).
- **Preserve**: gallery (`index.html`), all shipped and concurrent experiences, `tools/capture.mjs`, and full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, zero console errors).
- **Proof**: `node tools/capture.mjs cymatics` exits 0; read `tmp/cymatics.capture.json`, visually inspect `media/cymatics.jpg` and `tmp/review/cymatics_1..4.jpg`, run interactive desktop (`1280×720`) + mobile (`390×844`) Playwright play-test, ≤ 2 polish passes.

## Inspiration
- Classic Ernst Chladni standing-wave acoustics & Nigel Stanford's *Cymatics* macro physics film.
- Popular r/creativecoding and r/threejs GPU Chladni particle demos — elevated here with true 3D ballistic antinode jumps, a machined brass/obsidian vibrating plate with standing-wave surface displacement, square ↔ circular eigenmode morphing, and real-time harmonic plate synthesis.

## Review log
*(Pending v1 capture)*
