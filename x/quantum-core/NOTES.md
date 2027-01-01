# Tokamak Ignition (`quantum-core`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/quantum-core/index.html` (+ this `NOTES.md`).
  Interactive **3D Magnetic Confinement Fusion Tokamak** with cutaway vacuum vessel and live helical plasma physics:
  - **16 Superconducting D-Shaped Toroidal Field Coils + Cryostat**: Sculpted niobium-tin/titanium magnetic coils arranged around a tungsten inner divertor torus, 4 outer Poloidal Field rings, central superconducting solenoid column, concentric power-conduit reactor floor, and toggleable **Cutaway Vacuum Vessel (`X`)** peering straight into the blazing plasma chamber.
  - **Roaring Helical GLSL Magnetic Plasma + 3,200 Spiraling Deuterium Ions**: Custom twisted toroidal-poloidal flux-tube shader (`q = 2.5` field-line filaments) + 3,200 ion particles tracking exact helical field lines, shifting from royal violet-magenta pre-heat (`15M K`) → electric sapphire-cyan **Ignition (`180M K · Q > 10`)**, with visible crimson-amber **ELM Edge Kink Instabilities**.
  - **Interactive Magnetic Trim Pulses (`Click` / `Space`) & Power Regimes (`1–3`)**: Fire superconducting trim pulses to crush plasma instabilities, sustain `Q > 10` Net Fusion Gain, and drive live Megawatt output with synthesized 60 Hz transformer hum & magnetic trim snap (`M` mute, `R` reset, `?seed=`).
  - **Owned paths**: `x/quantum-core/index.html`, `x/quantum-core/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs quantum-core --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Passes
### v1 Capture & Live Playtest Critique
- Capture v1: `9.8 KB` gz, `58.9 fps`, 0 errors/warnings; live desktop `60.6 fps / 12.7 MB`, mobile `60.4 fps / 10.2 MB`.
- **Issues identified from visual inspection**:
  1. Cutaway vacuum vessel `vesselCut` rotated onto the front camera quadrant, occluding the plasma torus instead of opening toward the viewer.
  2. `deckMat` sampled `position.xz` on a `PlaneGeometry` (local XY), rendering parallel bands instead of concentric reactor deck rings.

### Polish Pass 1 & 2 (Verified)
- Pass 1: Fixed `deckMat` to `vP = position.xy` and rotated `vesselCutGeo` (`Math.PI * 1.16`) + aligned front hidden D-coils (`isFront` dot product against camera azimuth `0.35`) so the cutaway window opens 160° straight toward the viewer.
- Pass 2: Balanced additive plasma & ion intensity (`plasmaMat` `0.58`, `ionMat` `0.48`, `bloomPass` threshold `0.98`) so twisted royal-violet & sapphire-cyan helical flux ribbons and 3,200 spiraling deuterium sparks read crisply with zero white-out clipping.
- Final re-capture & live playtest verified: **`9.9 KB` gz (`10,154 B`)**, **`58.8 fps`** capture, live **`60.0 fps / 11.8 MB`** desktop & **`60.6 fps / 10.6 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Architectural cutaway superconducting fusion tokamak glowing with translucent helical plasma ribbons and spiraling deuterium ions.
2. **Feel/juice**: 5/5 — Interactive Magnetic Trim Pulses crushing live ELM kink waves, 3 plasma temperature regimes, cutaway cryostat toggle, 60 Hz transformer WebAudio.
3. **Clarity**: 5/5 — Live Core Temperature (`178M K`), Fusion Gain (`Q=14.6`), Output (`757 MW`), Confinement %, and clean regime chips.
4. **Performance/robustness**: 5/5 — Under 10 KB gzip (`9.9 KB`), 58.8 fps capture, 60+ fps live, 10.6–11.8 MB JS heap, zero errors.
5. **Craft**: 5/5 — Gleaming copper/titanium D-coils, glowing solenoid rings, razor-sharp translucent plasma filaments with zero clipping.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Keeping additive plasma shader output balanced (`0.58` intensity, `0.98` bloom threshold) preserves rich royal-violet/cyan helical flux filaments inside a glowing volumetric torus without collapsing into a flat white core.


## AAA WebGPU + TSL Overhaul (2027-01-01)
- **Native WebGPU + TSL Migration**: Rebuilt on `THREE.WebGPURenderer` + `three/tsl` `RenderPipeline` (`GTAONode` at `0.5` res + `BloomNode` + `THREE.AgXToneMapping`), structured Reactor-Hall PMREM IBL, pure TSL helical confinement plasma shader + TSL reactor deck conduits, beveled `ExtrudeGeometry` D-coils, `RoundedBoxGeometry` busbars & cryo ports, and 820 slender instanced helical D-T ion filaments.
- **Teenage Engineering / Dieter Rams Hardware UI**: Retired legacy bottom canvas pill bar → top-left telemetry placard with live SVG Q-factor sparkline + collapsible bottom-left **`ITER-04 CONSOLE`** featuring 3 custom SVG knurled rotary dials (`B-FIELD 8–16 T`, `RF HEAT 10–120 MW`, `D-T FUEL 20–100%`) driving real coupled beta-stress ELM kink physics, plus `mountLabMissions` (4 Fusion Ignition milestones), `audio-react.js`, and `studio-capture.js` (`#s=` shareable reactor state).
- **Verified**: `12.4 KB` gzip, live **`60.5 fps` desktop / `60.3 fps` mobile**, `20.2 MB` heap, **0 errors, 0 warnings**, clean mobile & desktop layout verified visually.
