# Experience #125 — `tensegrity-spire` ("Floating Compression")

## Brief (Change / Preserve / Proof)
- **Change**: Build `x/tensegrity-spire/index.html` and `x/tensegrity-spire/NOTES.md` — an interactive 3D Kenneth Snelson / Buckminster Fuller Tensegrity Sculpture & Acoustic Cable-Harp Lab set on a matte honed travertine & basalt museum gallery plinth.
  - **Owned Paths**: `x/tensegrity-spire/index.html`, `x/tensegrity-spire/NOTES.md` (strictly isolated; zero edits to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or other `x/*` folders).
  - **Physics**: Real 60 FPS 16-substep Verlet / XPBD unilateral physics in flat pre-allocated `Float32Array` buffers (zero per-frame allocations): bilateral rigid compression struts (`|p_b - p_a| = L_strut` with 4 Gauss-Seidel passes/substep), unilateral Hookean tension cables (`F = -k * max(0, L - L_rest)` that go visibly slack with parabolic catenary gravity sag when compressed), exact segment-to-segment strut clearance & non-interpenetration check (`STRUTS 0 TOUCHING`), and heavy gilded bronze sphere capsule/cable impact dynamics (`DROP WEIGHT` / `W`).
  - **4 Self-Equilibrating Topologies (`1–4`)**:
    1. `SNELSON NEEDLE TOWER` (4-stage stacked alternating-chirality $\pm 150^\circ$ 3-strut prism tower floating skyward)
    2. `6-STRUT ICOSAHEDRON` (classic orthogonal $b = a/2$ 6-bar free-rolling floating sphere)
    3. `IMPOSSIBLE FLOATING TABLE` (two inverted brass-and-walnut V-frames + floating smoked-glass crown platter suspended by 1 central hanging tension tendon + 4 corner balance cables)
    4. `TENSEGRITY ARCH BRIDGE` (5-module 15-strut spanning prism arch anchored via satin-brass stanchions onto twin stone-and-basalt buttress piers)
  - **Visuals & Audio**: Lathe-turned *entasis* dark walnut shafts with brushed satin-brass end-cap ferrules, single-draw-call volumetric 3D cable tubes with live strain colorization (`sapphire slack → warm champagne-gold balanced pre-stress → molten amber/crimson peak strain`), damped transverse standing-wave string vibration (`sin(pi*u) * amp * cos(omega*t)`), matte travertine plinth (`roughness = 0.74`), high bloom threshold (`1.22`), post-bloom `CanvasTexture` HUD with auto-wrapping 2-row responsive mobile pill chips, and pitch-accurate Karplus-Strong plucked string synthesis ($f \propto \sqrt{T} / L$) + gallery hall reverb & bronze impact bass thrum.
- **Preserve**: All existing gallery files, shared manifest/docs, and strict single-file `three@0.188.0` CDN contract (`window.__ready = true`, `?demo` autopilot, `<= 25 KB` gzipped, `>= 55 fps`, zero console errors/warnings).
- **Proof**:
  1. Scratch Node physics verification confirming positive self-stress equilibrium, `0` touching struts across all 4 topologies, and clean `SLACK → BALANCED` self-erection recovery.
  2. `node tools/capture.mjs tensegrity-spire --seconds 14` (exit 0, 0 errors/warnings, `>= 59 fps`, `~22.4 KB` gzip).
  3. Non-`?demo` Playwright playtest at `1280×720` and `390×844` exercising strut drag-squash, cable harp swipe, `DROP WEIGHT` (`W`), `PRE-STRESS` (`P`), all 4 topologies (`1–4`), orbit/zoom, reset (`R`), and mute (`M`).

## Inspiration
- Kenneth Snelson's *Needle Tower* (1968, Hirshhorn Museum) & *Easy Landing* spanning tensegrity arches.
- R. Buckminster Fuller's *Tensile-Integrity* icosahedron & NASA's *SUPERball* 6-strut planetary tensegrity lander.
- Viral mechanical "Impossible Floating Tensegrity Table" hanging-tendon sculptures and Mersenne-law acoustic string harps.

## Candid r/threejs Review Log & Polish Passes

### v1 Critique (after inspecting `media/tensegrity-spire.jpg`, `tmp/review/*`, and 8 desktop/mobile playtest PNGs)
1. **Arch Bridge Pier Grounding (`desktop_6_arch_bridge.png`)**: In v1, the 5-module Tensegrity Arch Bridge's pinned left/right abutment nodes floated ~0.8 units above the low flat stone pier blocks because `updateAnchorSockets()` filtered out `y >= 1.2` and lacked vertical stanchion posts.
2. **Balanced Cable Color Calibration (`desktop_1`, `mobile_1`)**: Mapping `0.2%–2.6%` strain linearly from Sapphire to Champagne caused genuinely taut `0.6%–1.2%` cross-stage guy cables to appear icy baby-blue in `BALANCED` mode rather than reserving Sapphire strictly for unloaded/slack cables (`strain <= 0.16%`).
3. **Square Floor Polygon Horizon (`desktop_1..6.png`)**: The large square `90×90` gallery floor plane met the sky dome along a visible diagonal CG polygon corner across the mid-background.
4. **Brass Specular Hotspots (`mobile_2_table.png`, `desktop_6`)**: Low roughness (`0.26`) on satin-brass plinth sockets and flat horizontal brass pier caps produced bright specular glare spots at grazing key-light angles.
5. **Desktop Hint Overlap (`media/tensegrity-spire.jpg`)**: The long single-line desktop hint extended past screen center over the Needle Tower crown without a translucent HUD backplate.

### Polish Pass 1 & 2 Fixes Applied
- **Seamless Curved Architectural Rotunda**: Replaced the square floor plane with a radial AO-blended circular gallery floor fading smoothly into a fluted museum rotunda dome (`rotundaMat`), eliminating the polygonal horizon edge completely.
- **Grounded Bridge Buttress Piers & Stanchions**: Widened the twin stepped travertine bridge piers (`2.04` width), topped them with matte honed charcoal basalt caps (`roughness = 0.78`, eliminating flat metallic pier glare), and added instanced turned satin-brass stanchion columns connecting every elevated pinned bridge abutment node solidly down into the piers.
- **Honest Physical Strain Palette**: Calibrated the strain colormap so `BALANCED` pre-stress cables glow cohesive warm champagne-gold (`0.46%–2.8%`), high-load paths blaze molten amber-vermilion (`>= 3.0%`, crossing the `1.22` bloom threshold), and truly unloaded/compressed cables snap vividly to Sapphire Blue with real parabolic catenary gravity sag.
- **Brushed Brass & HUD Legibility**: Raised `satinBrassMat` roughness to `0.34` and `bloomPass.threshold` to `1.22` (zero socket glare dots), added a soft translucent dark-glass HUD backplate, and tightened the controls hint so it never overlaps the sculpture.

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Within `0.8s` of load in `?demo`, a heavy gilded-bronze sphere slams into the crown of a 4-stage levitating Snelson Needle Tower, compressing all 12 non-touching walnut-and-brass struts, flashing molten amber-crimson load paths & sapphire slack arcs, and rebounding into an ascending 14-string 3D harp pluck cascade before morphing cleanly to the 6-Strut Tensegrity Icosahedron.
2. **Feel / Juice**: **5 / 5** — Tactile 3D raycast strut squash/twist with golden tether ring, 2D segment-crossing harp glissando swipes, dropped bronze weight physics with micro camera shake & bokeh sparks, catenary slack collapse + self-erection (`P`), selective HDR strain bloom, and tension-pitched Karplus-Strong string audio ($f \propto \sqrt{T}/L$).
3. **Clarity**: **5 / 5** — Live `PEAK STRAIN · STRUTS 0 TOUCHING · PRE-STRESS` telemetry, color-matched tension spectrum needle bar, hover cursor changes (`grab` on struts, `crosshair` on cables), and auto-wrapping 2-row responsive pill chips on `390×844` mobile.
4. **Performance / Robustness**: **5 / 5** — `59.2+ fps` at `1280×720`, zero console errors or warnings, zero per-frame allocations (`Float32Array` 16-substep XPBD + 1-draw-call dynamic volumetric cable tube buffer + instanced struts/caps/sockets).
5. **Craft**: **5 / 5** — Warm Hirshhorn-inspired architectural gallery rotunda, matte honed travertine & basalt plinth (`roughness = 0.74`), lathe-turned *entasis* walnut shafts, brushed satin-brass ferrules, and smoked-glass floating table platter.
- **Average**: **5.0 / 5.0** — Verdict: **Shipped** (`shipped`).

## Interesting Things Discovered / Created
- **Startup Force-Density Self-Stress Form-Finding (`solveSelfStress`)**: Solving $\min_{\mathbf{q}} \|A\mathbf{q} + \mathbf{g}\|^2$ subject to $q_{\text{cable}} \ge q_{\min} > 0$ and $q_{\text{strut}} < 0$ (accounting for upward plinth normal reactions on floor-resting nodes) lets us derive exact Hookean rest lengths $L_{\text{rest}, c} = L_c (1 - q_c / k_c)$ so every topology starts in true analytical gravitational + tensile equilibrium on frame 1 with zero artificial pins on free-floating struts.
- ** Exact 3-Fold Symmetric Chiral Stacking ($\pm 150^\circ$)**: Alternating $+150^\circ / -150^\circ$ twist angles across stacked 3-strut stages with $+60^\circ$ inter-stage azimuthal offset places `B[s]` at the exact midpoints of `T[s-1]` AND `T[s]` at the exact midpoints of `B[s-1]`, giving 6 equal-length saddle cables and 6 equal-length cross-stage guy cables with wide central air clearance (`> 0.37` units) and reliable self-erection from `SLACK` collapse back to `BALANCED` levitation.
- **Single-Draw-Call Volumetric Harp Cables**: Updating a pre-indexed 4-sided 10-segment diamond tube buffer in flat `Float32Array` overcomes ANGLE D3D11's `1px` `gl.lineWidth` clamp, survives H.264 `yuv420p` encoding cleanly, and simultaneously renders transverse standing-wave string plucks and unilateral catenary slack droop in `< 0.12 ms/frame`.

## What to Try Next
- Multi-ball rhythmic orbital dropper mode that turns the 6-Strut Icosahedron or Arch Bridge into a self-playing polyrhythmic tensegrity percussion marimba.
- Interactive strut-builder sandbox allowing users to wire custom Class-1 / Class-2 tensegrity towers and run live force-density form-finding.
