# Ferrofluid Core (`ferrofluid-core`)

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: `x/ferrofluid-core/index.html` and `x/ferrofluid-core/NOTES.md` (capture writes `media/ferrofluid-core.*` and `tmp/ferrofluid-core.*`).
  An interactive **Faraday Magnetic Dish Lab** distinct from floating raymarched blobs:
  1. **Machined Brass & Obsidian Faraday Vessel + Continuous Liquid-Metal Pool**: Circular `158×158` uniform Cartesian disc mesh displaced in real time by 3D multi-pole magnetic fields and hexagonal-lattice **Rosensweig Instability spikes**, surrounded by a satin-brass bezel with 24 precision compass calibration ticks and a recessed glowing induction ring.
  2. **Photographic Studio Softbox Reflections & Thin-Film Interference**: Finite-difference vertex normals reflect 3 curved studio softboxes + spectral cosine thin-film oil iridescence across 4 optical finishes (`OBSIDIAN OIL`, `BISMUTH`, `MERCURY`, `MOLTEN GOLD`).
  3. **Hovering Neodymium Chrome Magnets & Surf-Riding Steel Ball Bearings**: Move cursor/touch across the dish to steer hovering polarity-ringed chrome magnets; click to drop gleaming steel ball bearings that orbit magnetic valleys, collide with synthesized chrome clinks, and kick up liquid-metal capillary collars across 4 EM modes (`1 DIPOLE`, `2 QUADRUPOLE`, `3 HALBACH`, `4 EM PULSE`).
- **Preserve**: Strict zero-overlap isolation. Meets every Experience Contract must-have.
- **Proof**:
  - Final capture: `node tools/capture.mjs ferrofluid-core --seconds 14` exited 0 (`ok: true`, `errors: []`, `warnings: []`, **59.0 fps** at native **1280×720**, `worstFrameMs: 20.9`, `htmlGzip: 12731` / **12.4 KB**).
  - Live Playwright playtest without `?demo` at `1280×720` and `390×844`: `errors: []`, `warnings: []`, **10.6 MB desktop / 12.7 MB mobile JS heap**.

## Review Log
- **v1** (`59.1 fps`, `12.3 KB` gz, `0` errors): Stunning Rosensweig spikes & Molten Gold / Bismuth optics right away, but steel ball bearings sank beneath tall peaks, outer puddle rim transitioned abruptly, magnet caps bloomed slightly hot, and mobile `390×844` clipped the outer brass bezel edges.
- **Polish Pass 1** (`59.0 fps`, `12.4 KB` gz, `0` errors): Lowered Rosensweig onset smoothly with ambient capillary ripples across the entire mirror dish, raised steel balls to surf visibly atop local magnetic mounds (`r = 0.24–0.29`), dulled brass cap roughness (`0.34`) + raised bloom threshold (`1.20`), and pulled framing back for full bezel margins.
- **Polish Pass 2 (Final)** (`59.0 fps`, `12.4 KB` gz, `10.6 MB` heap, `0` errors): Widened desktop (`9.1`) and portrait mobile (`14.6`) framing so 100% of the machined satin-brass Faraday vessel breathes cleanly in frame.

## Final Scores
- **Hook in 5 s**: **5.0 / 5** · **Feel / juice**: **4.9 / 5** · **Clarity**: **5.0 / 5** · **Performance / robustness**: **5.0 / 5** · **Craft**: **4.9 / 5** → **Avg 4.96 / 5.0 (`shipped`)**.

## Interesting Techniques Discovered / Created
1. **3-Wave Hexagonal Rosensweig Lattice + Concave Power Profile**: Summing three 60°-rotated plane waves raised to `pow(h, 2.55)` inside a uniform Cartesian circular disc yields razor-crisp, non-faceted conical ferrofluid spikes with smooth meniscus troughs at 59 fps in only 12.4 KB gzip.
2. **Analytic Studio Softbox Reflection Dome + Thin-Film Cosine Interference**: Synthesizing 3 directional photographic softboxes and a golden brass-rim horizon reflection directly in the fragment shader produces watch-grade mirror-black liquid reflections without shipping a multi-MB HDRI.
