# Hyperbeat Slash (`rhythm-tunnel`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: Created `x/rhythm-tunnel/index.html` and `x/rhythm-tunnel/NOTES.md`. Single-file Three.js 3D beat-synced cyber-katana rhythm-action game rushing down an audio-reactive obsidian prism tunnel where players physically split directional neon Beat Cubes in half on the musical beat and duck overhead plasma laser barriers to ignite `×2 → ×4 → ×8 OVERDRIVE FEVER`.
- **Preserve**: Left gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` folders untouched. Satisfied every contract rule in `AGENTS.md` (Three.js `0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` autopilot, `window.__ready = true`, post-bloom CanvasTexture HUD, mouse swipe/click + keyboard + mobile touch pads, `M` mute, `R` instant restart, gesture-gated WebAudio, ≤ 30 KB gzipped, ≥ 55 fps, zero errors).
- **Proof**:
  - `node tools/capture.mjs rhythm-tunnel` → `ok: true`, `58.4 fps` at `1280×720`, `25.1 KB` gzipped (`htmlGzip: 25708`), `errors: []`, `warnings: []`.
  - Interactive Playwright play-test without `?demo` (`play_check_game.mjs rhythm-tunnel`) on `1280×720` desktop & `390×844` mobile touch → `ok: true`, `errors: []`.
  - Visually verified `media/rhythm-tunnel.jpg`, `tmp/review/rhythm-tunnel_1..4.jpg`, `rhythm-tunnel_desk.jpg`, and `rhythm-tunnel_mob.jpg` across v1 + 2 polish passes.

## Inspiration & Design Pillars
- **Inspiration**: *Beat Saber*, *Thumper*, *Sayonara Wild Hearts*, and *Rez Infinite* — distilled into a zero-asset procedural single-file WebGL rhythm-katana arcade game.
- **Visual Identity**: Faceted obsidian-indigo widescreen octagonal prism tunnel (`ACESFilmicToneMapping` + `RoomEnvironment` PMREM + tightly disciplined `UnrealBloomPass`), scrolling beat-grid floor runway, audio-reactive side-wall crystal EQ bars, volumetric horizon prism core, sculpted dual cyber-katanas (Electric Cyan Left + Laser Magenta Right), dark titanium perimeter-framed Beat Cubes with 3D extruded directional chevron arrows, and GLSL molten laser-cut split interiors.
- **Audio & Sync**: 100% rhythm-locked deterministic beat clock synced to `AudioContext.currentTime` when live audio is unlocked and monotonic frame time when muted or in `?demo` mode, driving a 4-voice WebAudio synth sequencer (kick, snare, hats, sidechain saw bassline, Fever-reactive arp) across 3 escalating tracks (`124 / 136 / 148 BPM`) plus bar-harmonized katana slice chord bursts.

## Review Log

### v1 Capture & Play-Test (`58.7 fps`, `25.9 KB` gzip, `0` errors)
- **Candid critique from inspecting all 7 v1 screenshots**:
  1. **Severe Over-Bloom Whiteout in Fever Mode**: Stacked emissive multipliers (`3.1×` ribs, `3.4×` molten caps, `2.7×` slash arcs) + `bloomPass.strength` jumping to `0.84` washed out the poster (`media/rhythm-tunnel.jpg`) and Fever frames into milky pastel haze.
  2. **Sliced Halves Hitting Camera Lens**: Positive `+Z` velocity (`3.8..7.6`) hurled severed halves straight into the foreground camera corners.
  3. **Cube Glow Bleeding Over Arrows**: Oversized glowing core geometry bled across the front face on mobile (`rhythm-tunnel_mob.jpg`), reducing `←` arrow crispness.
  4. **HUD Overlap & Thin Katana Readability**: `×4 MULTIPLIER` overlapped the intro subtitle; thin blades viewed nearly edge-on looked needle-like; large wireframe lane squares cluttered the center tunnel; nearest tunnel rib clipped HUD corners.

### Polish Pass 1 (`58.7 fps`, `24.3 KB` gzip, `0` errors)
- **Fixes applied**:
  - Locked `UnrealBloomPass` to disciplined HDR (`threshold: 0.96`, `radius: 0.18`, `strength: 0.32..0.44`) and calibrated all HDR emissive multipliers (`0.8..1.65`) so deep obsidian contrast and saturated rainbow Fever hues stay razor-crisp.
  - Rebuilt Beat Cubes with dark glossy obsidian armor + 12 crisp thin perimeter neon frame bars + dark matte front well framing the extruded 3D arrow (zero glow bleed!).
  - Retuned sliced half separation physics to strong lateral/vertical cut-normal impulses with camera-safe `vz ∈ [-2.4, 0.35]` so both tumbling halves stay cleanly framed in mid-air.
  - Replaced heavy square reticles with minimal cyber corner-brackets + compact converging timing diamonds; added dark pill capsules + outlined text on all HUD callouts/banners and suppressed milestone banners during intro fade.
  - Redesigned overhead Laser Dodge Bars with dark armored wall emitters + twin crimson/amber plasma beams + dark-backed `▼` hazard chevrons.

### Polish Pass 2 — Final (`58.4 fps`, `25.1 KB` gzip, `0` errors)
- **Fixes applied**:
  - Built a bespoke **GLSL Molten Laser-Cut Cross-Section Shader** for freshly sliced cube halves (blazing white-hot perimeter seam + laser-cut striations + glowing cyber-grid interior cooling smoothly over `0.56s`) and boosted obsidian specular sheen (`#111a34`) so tumbling halves read as sculpted 3D objects from every angle.
  - Upgraded the dual cyber-katanas with reflective gunmetal steel spines (`metalness: 0.94, roughness: 0.14`), slim curved fuller grooves hugging the blade cleanly to the tanto tip, and sharper dual-edge crescent slash ribbons with inner speed streaks.
  - Added a soft rotating volumetric aura shader at the horizon crystal prism core, 8 octagonal vertex nodes on the Hit-Plane Gate, and shifted near-rib recycling to `z = -1.4` so no foreground ring ever clips the bottom rails.
- **Verification**: All 7 final screenshots inspected — razor-sharp contrast, unmistakable mid-air cube splits, dramatic X-cross uppercuts & low-stance laser ducks, spotless desktop & 390×844 mobile touch HUD, zero console/page/request errors.

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Instant mid-air 3D cube splitting within 1s, glowing katana arcs, overhead laser ducks, and rainbow prism `×8 OVERDRIVE FEVER` climax by 4.5s.
- **Feel / juice**: **5 / 5** — Music-locked visual hit-stop, FOV kick, directional camera roll/shake, duck camera dip, molten cut shaders, crescent slash ribbons, soft-core circular spark fountains, and chord-harmonized WebAudio synth & slice SFX.
- **Clarity**: **5 / 5** — Color + 3D arrow + lane position redundancy, converging diamond timing reticles, outlined high-contrast HUD, and ergonomic desktop + 390×844 mobile touch pads.
- **Performance / robustness**: **5 / 5** — `58.4 fps` at `1280×720`, `25.1 KB` gzipped, pooled zero-GC effects, adaptive DPR scaling, zero errors across capture and desktop/mobile play-tests.
- **Craft**: **5 / 5** — Cohesive dark-obsidian & saturated-prism art direction, disciplined ACESFilmic + tight bloom, sculpted curved katanas, molten shader cross-sections, and horizon volumetric aura.
- **Average**: **5.0 / 5** — **Good enough: PASS (`shipped`)**.

## Interesting Techniques Discovered / Created
1. **Clock-Decoupled Micro Hit-Stop**: Driving cube Z-positions mathematically from `HIT_Z - (note.beat - songBeat) * UNITS_PER_BEAT` while slowing ONLY debris, blade animations, particles, and slash ribbons via `visDt = hitStop > 0 ? dt * 0.14 : dt` delivers punchy tactile impact freezes without EVER drifting musical sync by a single millisecond.
2. **Procedural GLSL Molten Laser-Cut Cross-Section**: Assigning a dedicated cooling-uniform (`uCool: 0 → 1`) fragment shader to the interior cut cap of pooled half-cubes creates the illusion of freshly cauterized plasma-sliced metal cooling from white-hot to neon without any textures or CSG overhead.
3. **Bar-Locked Harmonic Slice Chords**: Sampling the active musical bar's minor-9th chord intervals inside `playSliceSFX` guarantees every katana slice sounds like a euphoric musical synth accent locked in key with the procedural soundtrack.

## What to Try Next
- Add diagonal 45° corner slices (`Q/E/Z/C` or 8-way swipe) and sustained "laser hold" ribbon notes for an expert difficulty tier.
- Expose a `?seed=` custom remix generator or optional WebAudio microphone beat-detector mode to play along with external music.
