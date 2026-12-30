# Ballistics, Drag & Vectors Lab — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js educational experience `x/projectile-motion/index.html` (+ this `NOTES.md`). Interactive 3D outdoor ballistics, vectors & aerodynamic drag physics range for GCSE & A-Level Physics and Maths featuring:
  - Sleek architectural dark-grid measuring range (`0 m`–`200 m+`) with glowing meter distance plates/bollards (`0m` to `200m`), translucent holographic altitude grid backdrop (`20m`–`80m`), vertex-shader wind-flag streamers responding live to aerodynamic drag, and embedded ground bullseye target rings (`50m/100m/150m/200m`) with predicted holo-reticles and expanding impact shockwaves.
  - Articulated brushed-metal & chrome electromagnetic railgun launcher at `0 m` with live mathematically articulated hydraulic elevation pistons, 3D holographic protractor wedge (`θ`), sequential pulsing copper-gold induction coils, muzzle spark burst, and spring-damped barrel recoil.
  - Dual simultaneous physics trajectories: analytic dashed cyan **Ideal Vacuum Parabola** ($x = v_0 \cos\theta \cdot t$, $y = v_0 \sin\theta \cdot t - \frac{1}{2}gt^2$) with holographic cyan probe rendered side-by-side against RK4-integrated blazing golden **Real Air Drag + Magnus Spin Trajectory** ($\vec{a} = \vec{g} - k_d v \vec{v} + k_m \vec{\omega} \times \vec{v}$) with gyroscopic spin bands.
  - Live colour-coded 3D **Velocity Vector Arrows** attached to the flying projectile with vector-parallelogram closure lines: horizontal `vx` (cyan — constant in vacuum, decaying with air drag), vertical `vy` (magenta — shrinking to `0` at Apex, reversing downward), and resultant `v` (white-gold), plus `0.4 s` **Ghost Strobe Snapshots** (adaptive `0.8 s` on 18 s Moon flights) with vertical plumb lines & floor rings visually proving constant horizontal spacing vs accelerating vertical drops, and glowing `APEX (vy = 0)` beacons.
  - Interactive translucent glass dock (hidden in `?demo`, collapsible 5-button top row on mobile) with Launch Angle `θ` (`5°–85°`), Initial Speed `v₀` (`15–55 m/s`), Air Drag `Cd` (`0–100%`), Magnus Spin `ω` (`-100%..+100%`), Gravity Environment selector (**Earth** `9.81`, **Moon** `1.62`, **Mars** `3.71`, **Jupiter** `24.8 m/s²` with smooth procedural sky, planetary horizon ridge, Earth-rise globe & lighting grade), **Multi-Angle Fan** (`15°/30°/45°/60°/75°` showing `45°` max vacuum range & complementary `30°/60°` and `15°/75°` equal-range pairs), `L` 3D curriculum labels, `Space` fire, `R` clear/reset, and `M` gesture-gated WebAudio pneumatic launch + apex ping + bullseye chime SFX.
  - Post-bloom 2D `CanvasTexture` HUD displaying live Kinematics Equations ($R = v_0^2\sin(2\theta)/g$, $H_{\max}$, $T$, live $t, x, y, v_x, v_y$), live `vx(t)` / `vy(t)` velocity-time sparkline with dashed ideal vacuum reference lines, curated 3D labels, and fading title.
  - Choreographed `?demo` mode pre-warming a 5-angle fan (`15°–75°`), then comparing Vacuum vs Air Drag + Magnus Spin with glowing 3D `vx/vy/v` vectors and ghost strobes, then transitioning to Moon gravity (`1.62 m/s²`) under an fBm Earth-rise sky for a soaring low-g arc.
- **Preserve**: gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences remain completely untouched (strict parallel safety). Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse+keyboard+touch, resize-safe, `M` mute, `R` reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs projectile-motion` exits 0 (`ok: true`, `58.8 fps`, `23.6 KB` gzip, zero errors/warnings).
  - `node play_check_edu.mjs projectile-motion` passes desktop (`1280×720`) and mobile (`390×844`) interactive play-tests with `ok: true` and zero errors.
  - Visually verified `media/projectile-motion.jpg`, all 4 `tmp/review/projectile-motion_*.jpg` frames, `projectile-motion_desk.jpg`, and `projectile-motion_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- PhET Projectile Motion & GCSE/A-Level Mechanics (AQA / Edexcel / OCR Kinematics, Resolving Vectors, Air Resistance & Magnus Effect) reimagined as a high-craft dark architectural CERN/Swiss ballistics observatory.
- Harold Edgerton / PSSC Physics stroboscopic multi-exposure photographs illustrating uniform horizontal displacement $\Delta x$ vs quadratically accelerating vertical drops $\Delta y$.
- r/threejs procedural metallic instruments, volumetric-feel bloom ribbons, and real-time scientific HUD overlays.

## Review log
- **v1** (`ok: true`, `59.1 fps`, `24.7 KB` gzip; desktop + mobile interactive `ok`):
  - Core dual physics engine (analytic vacuum + RK4 drag/Magnus), sculpted railgun with articulating pistons & holo-protractor, 3D `vx/vy/v` vector arrows, `0.4 s` ghost strobes with floor ticks, multi-angle fan, and Moon gravity transition all worked cleanly on v1 — **but** high-res inspection of all 7 images caught 7 clear visual/UX defects:
    1. Dynamic trajectory tube `setPoints()` clamped at `maxSegs` (`96`/`120`), truncating the second half of long trajectories (`60°/75°` fan arcs in Frame 1 and the descending golden drag curve in Frame 3).
    2. Mobile bottom dock (`390×844`) put 10 buttons on one `nowrap` row, clipping `Clear`, `Sound`, and `⚙` off the right edge, and portrait framing clipped the left edge of the cannon plinth and the `180 m` landing mark.
    3. Earth sky horizon glow (`0xff9c54`) cast a muddy terracotta-brown tint over the sky instead of crisp twilight sapphire-indigo, reducing contrast against the golden drag curve; meanwhile Moon's Earth-rise globe sat off-frame behind the top-right HUD card.
    4. Projectile core bloom (`1.75`) + overlapping trail sparks washed slightly over the bases of `vx`/`vy` arrows, and `L` curriculum labels duplicated the compact `vx`/`vy` tip tags on desktop.
    5. `18 s` Moon flight at `0.4 s` strobe cadence packed ~18 overlapping beads along the ascent.
    6. `LIVE VELOCITY vs TIME` top-right graph looked sparse early in flight without dashed ideal vacuum reference lines, and Frame 1 fan mode showed `t = 0.00s` in the telemetry strip.
    7. Flat dark horizon seam lacked distant architectural/planetary depth.
  - Scores: Hook 4 · Feel 4 · Clarity 4 · Perf 5 · Craft 3 → avg 4.0.
- **Polish 1** (`ok: true`, `58.9 fps`, `23.4 KB` gzip; desktop + mobile interactive `ok`):
  - Added smooth uniform resampling inside `createDynamicTube.setPoints()` + increased capacities (`140`/`180` segs) so every arc connects 100% seamlessly from muzzle to orb to ground; hid stray preview curves during Fan Mode and bound Fan telemetry/graph to the `45°` hero trajectory.
  - Rebuilt mobile dock layout (`display: contents` on desktop, clean 5-button `Fire | Fan | Labels | Clear | ⚙` top bar + collapsible planet/slider drawer on `<= 700px`) with zero overflow; widened portrait framing and cleanly separated mobile event pill & title.
  - Upgraded Earth sky to deep royal twilight sapphire-indigo, framed the Earth-rise globe in open Moon sky, added dashed ideal `vx0` / linear `vy0 - gt` reference lines + live cursor dots to the Velocity-Time graph, merged live numeric values into `L` curriculum labels (suppressing duplicate mini pills), scaled 3D vector arrows dynamically for low-speed lunar flights, and added adaptive `0.8 s` strobe spacing when `T > 10 s`.
  - Visual inspection caught 4 subtle remaining issues: (1) the separate transparent `ridgeMesh` cylinder sorted *in front of* transparent trajectory tubes by origin distance, dimming the `60°` orange fan arc and right side of the vacuum parabola where they crossed the mountains; (2) the Moon Earth-rise globe's simple sine clouds looked diagonally striped; (3) mobile portrait clipped ~10 px of the cannon's rear capacitor cylinders on the left; (4) `APEX` label at top of the velocity-time plot collided slightly with `vx`.
  - Scores: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → avg 4.8.
- **Polish 2** (`ok: true`, `58.8 fps`, `23.6 KB` gzip; desktop + mobile interactive `ok`):
  - Moved the planetary horizon ridge silhouette (alpine peaks / lunar crater hills / Martian stepped mesas) directly into the `skyMat` sky-dome fragment shader (`renderOrder = -20`), completely eliminating transparent sorting bleed so every glowing trajectory ribbon stays 100% crisp and vibrant across the entire sky!
  - Replaced the Moon Earth-rise shader with a 4-octave 3D fBm continent + wispy cloud shader with realistic crescent illumination and atmospheric Fresnel rim.
  - Shifted mobile portrait framing (`tgtX = -1.15`, `mobBoost` up to `3.22`) so BOTH the entire cannon assembly on the left and the full `180 m` landing bullseye on the right frame cleanly inside `390×844`; moved the velocity-time graph `APEX` tick to the bottom axis clear of `vx`; brightened ground distance plates (`0m..200m`) and tuned projectile core/lunar spark HDR.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `58.8 fps` (`readyMs: 2886`), zero console errors/warnings, `23.6 KB` gzip (`73.2 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **Resampling Zero-GC 3D Dynamic Trajectory Tubes**: Building 6-sided radial 3D tube meshes in pre-allocated `Float32Array` buffers and evenly resampling arbitrary-length RK4 point lists onto `<= maxSegs` vertices eliminates WebGL 1px `THREE.Line` aliasing under H.264 video compression AND guarantees unbroken full-arc trajectories from short `9 m` Jupiter shots up to `205 m` 18-second Moon arcs with zero per-frame allocations at `58.8 fps`.
- **Sky-Dome-Integrated Planetary Horizon Ridges**: Moving distant mountain/crater/mesa horizon silhouettes out of a separate transparent cylinder and directly into the opaque sky-dome fragment shader eliminated Three.js origin-distance transparency sorting artifacts where distant mountains dimmed foreground translucent glowing trajectory tubes.
- **Dual Stroboscopic Floor Plumb Ticks**: Projecting vertical plumb drops and ground rings at `0.4 s` intervals from *both* the simultaneous Ideal Vacuum probe (cyan) and Real Air Drag projectile (gold) onto the dark measuring grid lets students see uniform $\Delta x$ vs drag-compressed $\Delta x$ directly on the range deck.
- **Mathematically Articulated Railgun Pistons & 3D Holo-Protractor**: Computing quaternion-aligned telescoping cylinder/chrome-rod hydraulic pistons and an angular GLSL protractor wedge live from $\theta$ ties the mechanical launcher directly to the geometry of initial velocity resolution ($v_{x0}=v_0\cos\theta$, $v_{y0}=v_0\sin\theta$).

## What to try next
- Interactive **Elevation Cliff / Launch Height $h_0$** slider (`0–40 m`) to explore elevated-platform ballistics where optimal vacuum launch angle shifts below `45°`.
- Adjustable **Headwind / Tailwind** vector slider with matching wind-flag direction reversal and live vector-addition diagram on the range.
- Interactive **Target Challenge Mode** placing a glowing movable target ring at a random distance and asking students to solve $\theta = \frac{1}{2}\arcsin(gR/v_0^2)$ to score a direct bullseye.


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `92,929` B raw / **`29.0 KB` gz** (`29,649` B) · **`58.9 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Auto-calibrated planet `v₀` defaults (`Moon 18 m/s → exact 200 m`, `Mars 26`, `Earth 40`, `Jupiter 52`); real **Wind (`v_wind`, `−20..+20 m/s`)** physics driving flags strictly (`0 m/s` = calm drooping flags); dynamic Fan max-range labels (`45° MAX R (Vac)` + **`30° & 60° EQUAL R`** vs `~XX° OPT R (Drag/h₀/Wind)`); **Launch Height `h₀ (0–40 m)`** telescoping tower; default `spin = 0%` & real-time `1.0×`; live **`x/y` SUVAT table (`s, u, v, a, t`)**; **Free-Body Force Vectors (`mg`, `F_drag`, `F_Magnus`)**.
- **Graphics**: Muzzle-aligned `visPt()` trajectory origin (zero cannon plinth piercing at any `θ` or `h₀`); independent cyan ground & magenta mast **Galileo `x/y` ghost projection dots**; collision-avoiding vector pills.
- **UI/UX & Mobile**: Fixed double-PR HUD `sc` (`hudTex.dispose()`, `>= 10 CSS px`); **restored mobile `vx / vy (t)` graph** beside compact SUVAT table; fixed `fanMode` clearing on slider edits; added **`Pause` (`P`)**, **`0.25×` Slow-Mo (`S`)**, **`Flight Time Scrubber`**, **Desktop Dock Collapse**, mobile top **`Sound`** button; fixed mute inversion; 2-finger midpoint orbit + `d > 4` pinch; `>= 40–42 CSS px` mobile buttons & `22px` thumbs; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
