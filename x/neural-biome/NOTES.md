# Neural Biome (`neural-biome`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/neural-biome/index.html` (+ this `NOTES.md`).
  An obsidian **Sci-Fi Orbital Containment Cathedral** housing a levitating **Faceted Obsidian Alien Tesseract Relic** surrounded by an emergent **3D Synthetic Nano-Swarm** fusing real **Particle Life** physics with **Integrate-and-Fire Neural Signal Cascades**:
  - **O(N) 3D Spatial-Hash Artificial Life + Excitable Synaptic Web**: 1,400 typed-array synthetic nano-agents across 5 jewel-toned cybernetic classes interact via an asymmetric 5×5 attraction/repulsion matrix while firing real excitable membrane spikes that propagate electric cascades across up to 5,200 live 3D synaptic axon filaments (`THREE.LineSegments`), plus live neural energy tethers arcing directly into the Alien Tesseract core.
  - **Levitating Alien Tesseract & Obsidian Containment Cathedral**: Counter-rotating nested metallic hypercube cages, faceted obsidian-prism crystal core responding live to swarm firing density (Hz), 6 perimeter obsidian containment pylons positioned outside the camera orbit (zero occlusion), and a laser-etched radial measurement floor catching dynamic underglow.
  - **Interactive Experimentation**: Click any cell in the live **5×5 Cybernetic DNA Matrix** HUD to mutate attraction/repulsion rules in real time; swap 4 curated emergent presets (`SYMBIOSIS`, `PREDATOR`, `MITOSIS`, `HIVE`) or `MUTATE` (`X`) random matrices; click/hold in 3D space to inject synaptic spike bursts & gravity focus; fire a `SHOCKWAVE` (`Space`) to scatter colonies and watch them self-heal; generative WebAudio pentatonic neural chimes & resonant drone scaled to live firing Hz (`M` mute, `R` reset, `?seed=`).
  - **Owned paths**: `x/neural-biome/index.html`, `x/neural-biome/NOTES.md` (capture writes `media/neural-biome.*` and `tmp/neural-biome.*`).
- **Preserve**: Gallery, tools, all shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` Experience Contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `M` mute, `R` restart, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs neural-biome --seconds 14`: `ok: true`, **58.5 fps**, **13.7 KB gzip** (`13,983 B`), `errors: []`, `warnings: []`.
  2. Live interactive Playwright playtest (without `?demo`) at desktop `1280×720` (**60.1 fps**, **11.0 MB JS heap**) and mobile portrait `390×844` (**60.5 fps**, **12.1 MB JS heap**), 0 errors, 0 warnings.
  3. Visually inspected `media/neural-biome.jpg`, all 4 `tmp/review/neural-biome_1..4.jpg` frames, and live desktop/mobile screenshots across v1 + Polish Pass 1.

## Inspiration & Research Patterns
- Emergent 3D Artificial Life (Particle Life attraction matrices) fused with excitable Neural Cellular Automata / Integrate-and-Fire synaptic spike waves, staged in a brutalist sci-fi containment darkroom (*Control* / *Arrival* / *Westworld* Rehoboam).

## Review Log
- **v1** (`59.1 fps`, `13.5 KB gz`, 0 errors; live playtest `60.3 fps` / `11.3 MB` desktop, `60.1 fps` / `12.7 MB` mobile):
  Core spatial-hash Particle Life, synaptic cascades, reflective laser floor, and clickable 5×5 DNA Matrix worked on first build (including clean mobile layout).
  **Candid r/threejs critique**:
  1. The 4 containment pylons at `R = 21.5` sat *inside* the orbiting camera radius (`31.5`), sweeping black pillars directly across the camera lens every 90°.
  2. Tight firing clusters stacked additive highlights into flat white cotton balls; `relicCore` horizontal bands read slightly zebra-striped.
  3. Expanding `shockSphere` had low subdivision (`detail 3`), showing polygonal facets on close-up.
  Scores: Hook 4 · Feel 4 · Clarity 5 · Perf 5 · Craft 3 → **avg 4.2**.
- **Polish Pass 1** (`58.5 fps`, `13.7 KB gz`, 0 errors; live playtest `60.1 fps` / `11.0 MB` desktop, `60.5 fps` / `12.1 MB` mobile):
  Widened the Obsidian Containment Cathedral to 6 monumental perimeter pylons at `R = 37` (strictly outside the camera orbit `18..34`) → zero occlusion across the full 360° orbit; replaced `relicCore` shader with a sleek specular faceted obsidian-prism crystal with edge circuit glow; raised short-range repulsion (`R_MIN = 1.12`, `2.15×`) and calibrated jewel-tone firing intensity so colonies weave lacy, rich 5-color cellular neural webs (4,865+ axons) instead of white blobs; added up to 24 live energy tethers arcing directly from firing swarm nodes into the Alien Tesseract core; smoothed `shockSphere` (`detail 4`).

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
Final capture: `ok: true`, **58.5 fps**, **13.7 KB gzip**, ~11–12 MB JS heap, 0 errors, 0 warnings.

## Interesting Techniques Discovered / Created
- **Zero-GC Uniform 3D Spatial-Hash Linked List (`head[]` + `nextIdx[]`)**: Using two flat `Int32Array`s (`14³` cells + `1,400` links) evaluates 3D Particle Life attraction/repulsion, Integrate-and-Fire neural spike propagation, and 5,200 dynamic axon filaments in O(N) time with ~11 MB total JS heap and zero GC pauses at 60 FPS.
- **Perimeter Cathedral Architecture (`CATHEDRAL_R > maxOrbitDist`)**: Placing vertical containment pylons outside the maximum orbit radius preserves monumental architectural framing in the background while guaranteeing zero foreground pillar occlusion at every azimuth.
- **Firing-Density Coupled Audio & Relic Resonance**: Feeding live population spike frequency (Hz) directly into both the Alien Tesseract shader (`uActivity`) and a pentatonic WebAudio synth + resonant lowpass drone turns emergent cellular phase transitions into audible sci-fi telemetry.

## What to Try Next
- Shareable URL-encoded 5×5 DNA presets (`?dna=...`) so users can exchange newly mutated synthetic alien ecologies.
- Optional "Predator Virus" injector tool that temporarily rewires one species' synaptic threshold.


## AAA Synthetic Containment Overhaul (2027-01-01)
- **Tweakpane v4 Workbench, Attractor/Repulsor Brush & Firing-Rate Sparkline**: Retired legacy bottom canvas pill bar → top-right collapsible **`Tweakpane v4` Biome Workbench** + toggleable HTML **5×5 Cybernetic DNA Matrix** popover, live **Neural Firing Rate (Hz)** telemetry sparkline, interactive **3D Nutrient Attractor vs Quarantine Repulsor Brush (`B`)**, `mountLabMissions`, and `mountStudioToolbar` (`#s=` shareable 5×5 DNA genome).
- **Craft & Performance**: `THREE.AgXToneMapping`, half-res `UnrealBloomPass`, beveled `RoundedBoxGeometry` containment cathedral pylons, `d=1` HUD/3f.
- **Verified**: `15.7 KB` gzip, **`57.0 fps`** desktop, `10.9 MB` heap, **0 errors, 0 warnings**, visually verified desktop & `390×844` mobile.
