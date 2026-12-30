# Kepler & Gravity Sandbox — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js educational experience `x/orbital-mechanics/index.html` (+ this `NOTES.md`). Interactive 3D Spacetime Gravity Well & Kepler Orbital Mechanics classroom sandbox for GCSE & A-Level Physics and Astronomy featuring:
  - **Luminous Procedural Central Star** seated inside the molten throat of the gravity well, with ridged 3D convective plasma granulation, sunspots, limb darkening, camera-facing volumetric solar corona streamers, and spectral temperature/size response to the **Central Star Mass ($M$)** slider ($0.4\text{–}2.4\,M_\odot$, shifting from orange K-dwarf through pure golden-amber G-star at $1.0\,M_\odot$ to luminous blue-white A-star).
  - **Live 3D Deformed Rubber-Sheet Spacetime Curvature Grid**: polar-concentrated smooth radial mesh (`78×128`) vertex-displaced by $\phi(r) = -GM/\sqrt{r^2+\epsilon^2}$ plus live localized gravitational dimples beneath every massive orbiting planet, shaded with `fwidth`-antialiased cyan Cartesian coordinate lines, golden equipotential contour rings, and vertical plumb tethers + dimple rings connecting bodies on the ecliptic plane down into the curved spacetime fabric.
  - **Sculpted Procedural Solar System**: inner ocean-continent world (**Aurelia**), featured eccentric banded planet (**Kepler-b**, $e = 0.45$), outer ringed gas giant (**Chronos**) with Cassini-division translucent icy rings and 2 drifting moons, plus **Comet Halley-X** ($e = 0.64$) featuring an irregular icy nucleus, translucent coma, straight electric-cyan **Ion Tail** oriented strictly radially away from the star, and curved golden **Dust Tail**.
  - **Click & Drag Sling-Launch on Orbital Plane**: drag anywhere on the ecliptic plane to set an initial velocity vector $\vec{v}_0$ with a glowing 3D velocity arrow, $v_{\text{circ}}$ & $v_{\text{esc}}$ reference rings, and a real-time analytical **Conic-Section Preview** badging **Circle** ($e < 0.065$), **Ellipse** ($0.065 \le e < 0.99$), or **Escape Hyperbola** ($e \ge 0.99$) before launching live 3-body Velocity-Verlet worlds.
  - **Kepler's 2nd Law Equal-Area Sweep (`K`)**: holographic glass alternating gold & electric-cyan triangular sectors swept in equal time intervals $\Delta t$, displaying short wide fast Perihelion sectors directly opposite long narrow slow Aphelion sectors.
  - **Hohmann Transfer Orbit (`Space` / button) & Gravitational Slingshot (`G` / button)**: launches a sculpted solar-winged spacecraft onto the exact analytical Hohmann transfer semi-ellipse from Aurelia to Chronos with $\Delta v_1$ departure and $\Delta v_2$ apoapsis circularization bursts; plus a dynamically aimed restricted-3-body **Gravitational Slingshot** probe that whips behind Chronos past $v_{\text{esc}}$ leaving a speed-graded magenta escape hyperbola ribbon.
  - **Classroom Controls & Post-Bloom HUD**: collapsible glass dock (hidden in `?demo`) with sliders for **Star Mass**, **Time Speed**, and **Trail Length**, toggles for **Launch/Orbit (`V`)**, **Kepler Areas (`K`)**, **Pause (`P`)**, **3D Labels (`L`)**, **Reset (`R`)**, and gesture-gated cosmic WebAudio (`M`), paired with a crisp post-bloom `CanvasTexture` HUD displaying live $v$, $r$, $e$, $T$, $T^2/a^3 = 1/M$, live $v$ vs $v_{\text{circ}}/v_{\text{esc}}$ bar, and a real-time **Kepler's 3rd Law ($T^2 \propto a^3$)** log-log verification plot.
- **Preserve**: gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences remain completely untouched (strict parallel safety). Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse+keyboard+touch, resize-safe, `M` mute, `R` reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs orbital-mechanics` exits 0 (`ok: true`, `58.8 fps`, `25.5 KB` gzip, zero console errors/warnings).
  - Interactive Playwright check (`play_check_edu.mjs orbital-mechanics`) passes with `ok: true`, zero errors across desktop (`1280×720`) and mobile (`390×844`).
  - Visually verified `media/orbital-mechanics.jpg`, `tmp/review/orbital-mechanics_1..4.jpg`, `orbital-mechanics_desk.jpg`, and `orbital-mechanics_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- Hayden Planetarium & Science Museum spandex gravity-well demonstrations paired with NASA Eyes on the Solar System and Kerbal Space Program conic-section transfer previews.
- GCSE & A-Level Physics / Astronomy specifications (AQA / Edexcel / OCR Astrophysics & Gravitational Fields: Kepler's Laws 1–3, gravitational potential $\phi = -GM/r$, escape velocity $v_{\text{esc}} = \sqrt{2GM/r}$, Hohmann $\Delta v$ transfers, and gravity-assist flybys).

## Review log
- **v1** (`ok: true`, `58.8 fps`, `27.0 KB` gz; desktop + mobile interactive `ok`):
  - Core rubber-sheet gravity well with planetary dimples, symplectic Velocity-Verlet physics, Hohmann Burn $\Delta v_1/\Delta v_2$, 3-body Slingshot flyby, Kepler $T^2 \propto a^3$ log-log plot, and click-drag conic preview all worked cleanly on first capture — **but** visual review identified 6 clear craft opportunities:
    1. Central Star rendered pale salmon-peach instead of fiery golden-orange solar plasma and floated slightly above the gravity well throat.
    2. Kepler equal-area wedges looked flat-painted (`MeshBasicMaterial`) and only showed aphelion wedges on frame 1/poster rather than contrasting fat perihelion vs skinny aphelion wedges simultaneously; attaching wedges to the hyperbolic slingshot probe cluttered frame 4.
    3. `THREE.Line` planetary trails were locked to 1px on D3D11/ANGLE and looked faint behind the bright spacetime grid.
    4. Comet Halley-X sat near aphelion in the poster as a tiny white orb instead of whipping past perihelion with twin tails.
    5. Portrait mobile (`390×844`) cropped Chronos halfway off the left edge (`aspectBoost` capped too low at `2.65`).
    6. Desktop 3D labels clustered slightly over the central well throat.
  - Scores: Hook 4 · Feel 4 · Clarity 4 · Perf 4 · Craft 3.5 → avg 3.9.
- **Polish 1** (`ok: true`, `58.9 fps`, `25.3 KB` gz; desktop + mobile interactive `ok`):
  - Upgraded all orbital trails from 1px lines to pre-allocated tapered 3D glowing ribbon meshes (`makeRibbonTrail`), lowered the star into the funnel throat (`y = -0.34`) with a camera-facing volumetric corona ray billboard, replaced flat wedges with a translucent holographic-glass Kepler shader (`MAX_WEDGES = 11`, anchored cleanly to bound orbits), phased `preWarm(168)` so Frame 1 & Poster show both fat perihelion and skinny aphelion wedges simultaneously plus Halley-X at perihelion, and solved exact portrait mobile horizontal-FOV framing (`aspectBoost` up to `3.88` + gentle pitch lift) so `390×844` frames the entire ringed gas giant orbit 100% edge-to-edge.
  - Visual review of Polish 1 revealed 3 surgical remaining issues: (1) Star shader's `temp = (uM - 0.4)/2.0` mixed 23% blue into the orange photosphere at `1.0 M☉`, tinting the Sun slightly pink; (2) Comet Halley-X's additive coma/tail luminance (`intens` up to `2.9`) blew out into a white glare blob right next to the star at perihelion; (3) Two 3D labels drifted near the star center in frames 3–4.
  - Scores: Hook 4.5 · Feel 5 · Clarity 4.5 · Perf 5 · Craft 4 → avg 4.6.
- **Polish 2** (`ok: true`, `58.8 fps`, `25.5 KB` gz; desktop + mobile interactive `ok`):
  - Fixed spectral temperature split around `1.0 M☉` (`tCool` below `1.0`, `tHot` above `1.15`) so the default Sun glows pure blazing NASA-SDO golden-amber with crisp sunspots and warm golden corona rays.
  - Calibrated Halley-X's perihelion radius (`r_p = 3.38`, cleanly clear of the solar corona) and HDR tail intensities (`0.58` cyan Ion Tail, `0.44` amber Dust Tail with wider lag angle) so both distinct tails shine cleanly at perihelion with zero bloom blow-out.
  - Added a screen-space **Central Star exclusion box** to the 3D label de-clustering solver and widened final slingshot framing so every label stays legible and clear of the Sun across all camera angles.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `58.8 fps`, zero console errors/warnings, `25.5 KB` gzip (`77.0 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **Dual-term `fwidth`-antialiased rubber-sheet spacetime shader**: Combining a polar-concentrated vertex funnel (`r ∝ u^1.62`) with live uniform-driven planetary gravity dimples (`vec4 uBodies[8]`) lets both a Cartesian coordinate grid and $\phi = -GM/r$ equipotential contour rings deform smoothly beneath orbiting worlds and rings at 58.8 fps with zero moiré.
- **Spectral split calibration under `ACESFilmicToneMapping`**: Splitting star temperature into `tCool` (`M < 1.0`) and `tHot` (`M > 1.15`) eliminates accidental blue-channel mixing into warm orange photospheres, preventing ACES from shifting a G2V solar yellow-gold star toward salmon-pink.
- **Dynamically aimed restricted 3-body slingshot**: Running a 10-iteration symplectic shooting pass at launch time lets the Gravitational Slingshot preset reliably thread behind Chronos's trailing hemisphere and vault past local escape velocity $v_{\text{esc}}$ regardless of the gas giant's orbital phase or the user's current Central Star Mass slider setting.
- **Holographic radial-UV Kepler Equal-Area wedges + live $T^2 \propto a^3$ plot**: Shading swept $\Delta t$ sectors with radial glass translucency (`pow(r, 1.35)`) and luminous outer arc rims makes Perihelion vs Aphelion speed contrast immediately intuitive while plotting every default and user-launched planet live onto the theoretical log-log Kepler's 3rd Law slope.

## What to try next
- Toggleable **Lagrange Points ($L_1\text{–}L_5$)** effective-potential contour overlay in the co-rotating frame of Aurelia or Chronos.
- Interactive **Binary Star Mode** showing figure-8 and circumbinary Tatooine orbits inside a twin-funnel spacetime well.
- Optional **Perihelion Precession (GR $1/r^4$ correction)** slider to visualize Mercury's relativistic rosette orbit for A-Level / undergraduate enrichment.


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `86,743` B raw / **`28.2 KB` gz** (`28,852` B) · **`58.9 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Live **`KE + GPE = E_tot = const`** conservation bar (`MJ/kg`); added **`PARABOLA`** conic state (`0.985..1.02`) + `F = GMm/r²`, `v_circ`, `v_esc` formulae; lowered Chronos mass (`0.24 → 0.035 M☉`) so custom launches match analytical conic previews; Star Mass slider cleanly resets Kepler wedges & cancels active Hohmann transfers; phased Hohmann burn with live **`φ` Launch Window** angle & wedge.
- **Graphics**: Live 3D **`v` (cyan)** & **`F_g` (coral)** arrows on tracked planet; thicker 3D cylinder plumbs for HiDPI clarity; decluttered orbital labels.
- **UI/UX & Mobile**: Fixed double-PR HUD `sc` (`hudTex.dispose()`, `>= 10 CSS px`); **restored Kepler's 3rd Law (`T²/a³` + `log T vs log a`) on mobile**; tightened portrait `aspectBoost` (`<= 2.42`) & mobile dock labels; touch preview badge offset above thumb; `1–4` planet focus keys & **Desktop Dock Collapse** (`max-width: 1320px` compact media query so `#deskToggle` fits inside `1280px` with zero clipping); fixed mute inversion; 2-finger midpoint orbit + `d > 4` pinch; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.
