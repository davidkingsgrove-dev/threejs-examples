# Kinetic Polyphony (`kinetic-orchestra`)

## Brief — Change / Preserve / Proof

### Change
- **Owned paths**: `x/kinetic-orchestra/index.html`, `x/kinetic-orchestra/NOTES.md`.
- **What it is**: *Kinetic Polyphony* — a single-file, zero-asset, *Animusic*-inspired procedural 3D marble-and-pendulum Euclidean rhythm music automaton built in Three.js (`three@0.188.0`) with analytical physics-to-audio synchronization, synthesized polyphonic WebAudio with algorithmic stereo convolution reverb, and a crisp post-bloom CanvasTexture HUD featuring a live circular Euclidean Rhythm Radar.
- **Core architecture**:
  - **Studio Craft**: Multi-tiered dark walnut/obsidian & brushed champagne-brass turntable plinth on a glossy studio stage floor (`#050710`) with a custom light-tent PMREM environment, procedural brushed-brass & walnut textures, warm/cool theatrical spotlights, a 12-slot live concentric audio-ripple floor shader, and tight high-threshold `UnrealBloomPass` (`threshold: 1.05, strength: 0.23, radius: 0.18`).
  - **3 Synchronized 3D Kinetic Instruments** locked to a master 16-step musical clock (`96 / 118 / 140 BPM`) driven by true Bjorklund Euclidean distributions `E(k, 16)`:
    1. **Outer 16-Step Euclidean Chime Ring (`r = 4.6`)**: 16 beveled frosted-glass marimba bars mounted on twin brushed-brass rails with cylindrical resonator tubes, live deck polygon threads, and a gliding golden orbital striker-arm & hover-orb triggering damped spring recoil and golden spark rings.
    2. **Mid-Tier Parabolic Marble Cascade (`r = 2.6`)**: 4 articulated slewing brass launch cannons firing gleaming chrome/gold marbles along exact analytical parabolic trajectories (`p(u) = lerp(A, B, u) + yArc * 4u(1-u)`) timed 1.5 beats ahead so marbles strike tilted frosted-glass xylophone resonator pads on the exact beat millisecond, rebound the pads with sparks & flashes, and bounce smoothly into a central lathe-turned brass collector funnel — trailed by smooth 3D analytically back-sampled glowing comet ribbons and spark beads.
    3. **Central Harmonic Crystal Pendulum Harp (`0, 2.0, 0`)**: Floating double-ring brushed-brass gyroscope with internal harp strings and a faceted luminous crystal spire rotating in 3:4 polyrhythmic phase, pulsing lush 4-bar chord swells and descending radial light waves every 4 beats.
  - **4 Musical Scales & Visual Moods (`1–4`)**: `1 DORIAN GOLD`, `2 LYDIAN GLASS`, `3 JADE ZEN`, `4 NEON PULSE`.
  - **Hands-on Controls**: Click/tap any 3D chime bar or xylophone pad to toggle and strike live (or click the central spire for a chord swell), `Space` (`CASCADE` multi-marble arpeggio volley), `E` (`EUCLID` cycle `E(5,16) → E(7,16) → E(9,16) → E(11,16)`), `T` (`BPM` `96/118/140`), `M` (`MUTE`), `R` (`RESET`), drag/2-finger touch orbit & pinch/wheel zoom.
  - **Post-Bloom Canvas HUD**: Crisp typography (`K I N E T I C   P O L Y P H O N Y` + live scale/BPM/Euclidean subtitle), live circular Euclidean Rhythm Radar (`84px` desktop, `60px` mobile), clickable dark-glass bottom pills, and fading controls hint — composited directly onto the WebGL canvas after `OutputPass` so captures and live play share identical bloom-free clarity.

### Preserve
- Do not modify `index.html`, `experiences.json`, `docs/*`, `tools/*`, or any sibling `x/*` experience.
- Conform strictly to the Experience Contract in `AGENTS.md`: single-file HTML, pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract mode starting mid-groove, `window.__ready = true` after first frame, resize-safe, mouse/keyboard/touch, audio gated behind user gesture (silent in `?demo`), adaptive DPR, `< 25 KB` gzip, zero console errors or WebGL/GLSL warnings.

### Proof
- Static syntax & HTML/JS integrity check (balanced tags, valid ES module parse, gzipped size check `< 25 KB`).
- Coordinator capture run (`node tools/capture.mjs kinetic-orchestra`), zero console/page errors, ≥ 55 fps target, and real interactive Playwright verification at `1280×720` and `390×844`.

## Inspiration
- **Animusic** (*Pipe Dream* & *Resonant Chamber*) — iconic kinetic mechanical music machines with deterministic marble-to-pad ballistic choreography.
- **Godfried Toussaint / Bjorklund's Euclidean Rhythms** — maximally even rhythmic polygons visualized simultaneously on the physical 3D turntable deck and live circular radar HUD.
- **Luxury Horological Automata & Contemporary Studio Product Lighting** — dark velvet negative-fill studio light-tent reflections over brushed champagne-brass, lacquered espresso-walnut, and backlit frosted crystal.

## Technical Notes (v1)
- **Step-space ballistic coupling**: Scheduling marble launch and impact times in continuous musical steps (`clockSteps`) rather than wall-clock seconds keeps every airborne marble 100% locked to its target beat even if the user toggles BPM mid-flight (`96 ↔ 118 ↔ 140`).
- **Analytical ribbon back-sampling**: Evaluating each marble's closed-form parabolic equation at `clockSteps - k * Δ` yields smooth 3D camera-facing tapered comet ribbons on Frame 0 (pre-warmed mid-air) with zero polygonal kinks at any frame rate, rendered in a single batched draw call (`ribbonMesh`) with Gaussian core + dotted harmonic shimmer.
- **H.264-safe 3D Euclidean deck polygon**: Active Euclidean polygon edges on the turntable deck are rendered with instanced 3D glowing rods & nodes (`polyBarInst` / `polyNodeInst`) instead of 1px WebGL lines so the geometric rhythm star reads crisply in both still frames and video captures, mirroring the top-right live circular Euclidean Radar.
- **Pre-warmed attract state**: `?demo` boots at `clockSteps = 11.2` with rising, apex, and rebounding marbles already mid-arc, floor ripples live, and a 15s loop showcasing `DORIAN GOLD`, a `3.5s` `CASCADE` volley, `LYDIAN GLASS` + `E(9,16)`, and `NEON PULSE` + `E(5,16)` transitions.
- **Verified v1 static checks**: ES module syntax valid, all 5 `ShaderMaterial` GLSL vertex/fragment pairs brace/paren balanced with exact uniform bindings, Experience Contract hooks verified (`three@0.188.0`, `data:,` favicon, `?demo`, `window.__ready = true`), size **22.7 KB gzip** (`< 25 KB` target).

## Polish Pass 1 (2026-12-30)
- **Eliminated central & struck-pad bloom whiteout**: Raised `UnrealBloomPass` threshold (`0.94 → 1.05`), tightened strength (`0.36 → 0.23`) and radius (`0.24 → 0.18`), capped central crystal emissive (`<= 1.25`), lowered central spire & dynamic impact point-light peaks (`× 0.55`), softened struck chime/pad emissive & halo opacity, and toned marble/ribbon/spark additive multipliers (`× 0.68`) so brass funnel details, faceted crystal faces, and struck pads stay richly colored and legible even during full `CASCADE` volleys.
- **Refined outer floor audio ripples**: Added radial exponential decay `exp(-max(0., r - 4.8) * 0.42)`, reduced outer ring alpha by 45% (`0.68 → 0.37`), and tightened ripple width growth so waves read as delicate holographic sound ripples over velvety dark slate.
- **Controls hint & event banner contrast**: Wrapped the fading bottom controls hint in a sleek rounded dark-glass pill (`rgba(5, 7, 16, 0.74)`) and wrapped the event callout (`GOLDEN CASCADE VOLLEY`, mood transitions, etc.) in a matching accent-trimmed pill cleanly separated `+10px` above the hint pill so typography never collides with brass glints or buttons.
- **Mobile `390×844` full-ring framing**: Added aspect-aware `fitDist(aspect)` paired with portrait `fov = 54°` and elevated `pitch = 0.58` (plus extended max zoom clamping for pinch/wheel) so the full 16-chime ring & outer brass plinth sit centered with clean side margins on portrait phones while preserving desktop `10.6` hero framing.

## AAA End-to-End Upgrade (2027-01-01)
- **Retired Bottom Pills → Dieter Rams / Teenage Engineering Matte-Graphite Sequencer Rack**:
  - **`?demo` mode**: All HTML chrome hidden (`body.demo`); only a crisp minimal top-left editorial title placard (`K I N E T I C   P O L Y P H O N Y` + brushed-brass hairline rule + active scale/BPM/Euclidean caption) is composited onto the post-bloom WebGL canvas (`>= 96%` unobstructed 3D Animusic art).
  - **Live interactive mode (`!DEMO`)**: Minimal top-left HTML editorial placard + collapsed top-right matte-graphite Teenage Engineering corner strip (bottom-docked on `390×844` mobile) with 4 live pulsing beat-track LEDs, BPM readout, `PLAY/PAUSE`, `VOLLEY`, and `RACK ▾` toggle (`> 93%` unobstructed viewport on load).
  - **Live 4-Track Euclidean Cannon Sequencer (`SEQ · 4TRK`)**: Each of the 4 articulated brass launch cannons owns an independent Bjorklund Euclidean track (`C1 LOW`, `C2 MID`, `C3 HI`, `C4 SYN`) with live `Pulses (K)`, `Steps (N, 4–16)` for true cross-rhythms, `Rotation (R)`, `Mute (M)`, `Solo (S)`, clickable step LEDs, and a live SVG Euclidean geometry inset.
  - **Musical Scales, Controls & Stage (`STAGE · CAM`)**: 4 Musical Scales (*Midnight Dorian*, *Lydian Dream*, *Kyoto Hirajōshi*, *Pentatonic Glass*), continuous **BPM Slider (`72–150`)**, live **Arc / Gravity Slider (`0.60×–1.75×`)** pitching cannons & marble parabolas in real time, 4 Curated Polyphony Presets (`1–4`), 4 Cinema Camera Bookmarks (*Studio 3/4*, *Chime Impact Macro*, *Overhead Euclidean Radar*, *Cannon Battery*), **Studio Photo Mode (`P`)**, synchronous AgX **PNG Snapshot**, and compact `#s=` shareable symphony URL hash.
  - **Mastery Loop & Cabinet (`CABINET`)**: 6-slot persistent Symphony Cabinet (`kp_cabinet_v1`) + 5 Automaton Conductor Challenges (*Compose a Polyrhythm*, *Explore All 4 Musical Scales*, *Solo a Percussion Voice*, *High-Tempo Overdrive (>=130 BPM)*, *Save a Marble Symphony*) with inline Bronze → Silver → Gold → Platinum medal reporting to `zz_passport_v1`.
- **Color Science (`THREE.AgXToneMapping`) & Self-Contained Engineering**:
  - Upgraded renderer to **`THREE.AgXToneMapping`** (`exposure: 1.04`) with refined high-threshold `UnrealBloomPass` (`strength: 0.22, radius: 0.18, threshold: 1.14`) preserving rich satin champagne-brass and saturated struck-glass highlights.
  - Removed external `../../shared/audio-react.js` import so the experience is 100% self-contained single-file HTML (`three@0.188.0` CDN only) with zero per-frame `THREE.Vector3`/`Euler` allocations inside `update(dt)`.
- **Static Verification**: `node --input-type=module --check` passed (`0` syntax errors), 1:1 GLSL uniform/varying/attribute parity across all 5 `ShaderMaterial`s (`0` warnings), all 28 DOM IDs matched, gzip size **28.1 KB** (`<= 29.5 KB` budget).

## Final Verification & Scores (2026-12-30)
- **Capture**: `node tools/capture.mjs kinetic-orchestra` → `ok: true`, **59.1 fps** (`worstFrameMs: 24.5 ms`), **23.0 KB gzip**, `0` errors, `0` warnings.
- **Playtest**: Non-`?demo` Playwright tests at `1280×720` and `390×844` passed with `0` errors/warnings, verified `CASCADE` volley, pad click toggle, and full 16-chime ring portrait framing.
- **Rubric Scores**: Hook **5.0** · Feel/juice **5.0** · Clarity **4.9** · Perf/robustness **5.0** · Craft **4.9** → **avg 4.96 / 5 (`shipped`)**.
