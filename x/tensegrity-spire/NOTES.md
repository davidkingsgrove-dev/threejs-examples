# Experience #125 — `tensegrity-spire` ("Floating Compression" — AAA v2 Workbench)

## Brief (Change / Preserve / Proof)
- **Change**: Upgrade `x/tensegrity-spire/index.html` and `x/tensegrity-spire/NOTES.md` into a full **AAA Structural Tensegrity Engineering, Earthquake Shake-Table & Cable-Harp Workbench**:
  - **Owned Paths**: `x/tensegrity-spire/index.html`, `x/tensegrity-spire/NOTES.md` (strictly isolated; zero edits to `experiences.json`, `docs/*`, `shared/*`, root `index.html`, or other `x/*` folders).
  - **Photorealistic Architectural Sculpture Craft**:
    - `THREE.AgXToneMapping` (`exposure: 1.06`) + boot-baked structured warm museum rotunda softbox & dual dark negative-fill PMREM IBL (`scene.environmentIntensity = 0.56`) for rich satin-brass, gilded-bronze, and clearcoat smoked-glass contrast without highlight hue washout.
    - Chamfered `RoundedBoxGeometry` across all stepped travertine/basalt bridge buttress piers, seismic shake-table base collar, and 4 brushed-brass linear isolation bearings beneath the moving travertine slab (zero raw `BoxGeometry`).
  - **AAA Structural Engineering & Acoustic Harp Mechanics**:
    1. **Seismic Shake-Table Resonance Test (`Q` + `0.8–4.5 Hz` Frequency & `0.04–0.50 m` Amplitude Sliders)**: Biaxial horizontal sinusoidal excitation of the travertine plinth, brass bezel, bridge piers, pinned base anchors, and floor-friction resting nodes inside the 16-substep XPBD solver, with low-passed actuator motor hum.
    2. **Interactive Cable-Snip Redundancy Lab (`X` Snip Tool Mode + `Heal All Cables` / `H`)**: Hover-highlighted cable shearing sets `cabSnipped[c] = 1` (skipped in XPBD unilateral Hookean solver & bronze-sphere contact), triggers tension-recoil impulse + snap sparks + metallic wire-whip SFX, renders severed cables as beaded/dashed drooping slack threads in the same 1-draw-call tube buffer, and lets users test structural redundancy until collapse or 1-click reconnect/self-erection.
    3. **Euclidean Auto-Arpeggiator Harp (`A`) & Continuous Live Pitch-Bending**: Bjorklund `E(5, 8)` polyrhythmic arpeggiator plucks active cables sorted by live Mersenne pitch ($\sqrt{T}/L$), while an 8-voice active `AudioBufferSourceNode` ring buffer modulates `playbackRate` continuously from live $\sqrt{T(t)}/\sqrt{T_0}$ as struts squash or the seismic table shakes.
    4. **UI Diversity & Platform Ecosystem Bridges (`!DEMO`)**: Retired all 2D canvas top-right/bottom pill bars in favor of a warm walnut-and-brass themed collapsible **`Tweakpane v4`** Structural & Harp Workbench (`expanded: innerWidth > 760`), cropped `hudStamp`-dirty-cached (`~5 Hz`) top-left museum placard (`PEAK STRAIN · FUNDAMENTAL · ACTIVE CABLES`), `recordVisit('tensegrity-spire')`, `mountLabMissions` (4 auto-verified structural missions + CSV telemetry export), and `mountStudioToolbar` (`position: 'bottom-left'`, `.GLB`/`.STL` 3D sculpture export, cabinet saves, and `#s=` shareable `topoIdx + prestress + seismic + snipped` URLs).
- **Preserve**: All 4 self-equilibrating Kenneth Snelson / Buckminster Fuller topologies (`1–4`), force-density self-stress solver (`STRUTS 0 TOUCHING`), `?demo` attract choreography, `window.__ready = true`, `<= 28.5 KB` gzip, and `>= 57 fps` on integrated GPUs.
- **Proof**:
  1. `node tools/capture.mjs tensegrity-spire --seconds 14` → `ok: true`, `0` errors, `0` warnings, `57.9 fps` on 2-CU AMD Radeon Graphics (`0x13C0`), `htmlGzip: 28,087 B` (`27.4 KB`).
  2. Non-`?demo` Playwright playtest at `1280×720` (`dpr: 2`) and `390×844` (`dpr: 2`, mobile touch) testing cold/active Mute (`M`), strut drag-squash, cable harp swipe, Drop Bronze Weight (`W`), Euclidean Auto-Harp (`A`), Seismic Shake-Table (`Q`), Cable-Snip Redundancy (`X` + severing 3 cables + `H` Heal), all 4 topologies (`1–4` completing `🏆 LAB COMPLETE 4/4`), Reset (`R`), and collapsed mobile Workbench (`0` errors, `0` warnings).

## Inspiration
- Kenneth Snelson's *Needle Tower* (1968, Hirshhorn Museum) & *Easy Landing* spanning tensegrity arches.
- R. Buckminster Fuller's *Tensile-Integrity* 6-strut icosahedron, earthquake shake-table modal testing rigs, and Mersenne-law acoustic string harps.

## Candid r/threejs Review Log & Polish Passes (AAA v2)

### v2 Pass 1 Critique (after inspecting initial capture & playtest frames)
1. **iGPU Fill-Rate Bottleneck (`49.9 fps` initially on 2-CU AMD Radeon `0x13C0`)**: Running a full-viewport `1280×720` alpha-blended `hudScene` quad (for a `680×116` top-left placard), full-res `UnrealBloomPass` mip chains, redundant backbuffer MSAA (`antialias: true` on top of `composerRT` `samples: 2`), and an overlapping `60 m` transparent floor disc burned fill-rate during 60 fps VP9 `captureStream` encoding.
2. **Dynamic Placard Right-Edge Clipping (`media/tensegrity-spire.jpg`)**: Appending `· SEISMIC 2.3Hz` or `· ✂ SNIP MODE` caused line 2 to overhang the fixed `576 px` dark-glass placard width by ~45 px.
3. **AgX Midtone Backdrop & Tweakpane Label Wrapping (`desktop_1`, `mobile_2`)**: Under `AgXToneMapping`, the rotunda backdrop lifted slightly grey-taupe, peak-strain cables needed deeper green/blue suppression for rich molten vermilion saturation, Tweakpane narrow labels wrapped onto 2 lines (`Freq\n(Hz)`), and top-center toasts briefly touched the widened top-left placard.

### v2 Polish Fixes Applied
- **Cropped Top-Left `hudStamp` Placard & iGPU Pipeline (`49.9 → 57.9 fps`)**: Cropped `hudCanvas` + `hudMesh` strictly to the top-left placard (`<= 700×122` CSS px, **11.7× fewer blended pixels**), dirty-cached `drawHud()` at `~5 Hz` via `hudStamp`, switched `UnrealBloomPass` to half-res mips, folded floor shading into `rotundaMat` (zero transparent floor overdraw), used `1024×1024` shadows + `samples: 2` `composerRT` with `antialias: false` output backbuffer, and replaced `transmission` pre-pass glass with clearcoat smoked glass.
- **Measured Dynamic Museum Backplate & Bottom-Centered Toasts**: Dynamically sized `plateW` from `ctx.measureText` across all visible placard rows so every status badge (`SEISMIC`, `✂ SNIP MODE`, `♪ AUTO-HARP`) fits with balanced margins, and anchored `.zz-toast` cleanly at bottom-center.
- **Hirshhorn AgX Chiaroscuro & Single-Line Workbench Chrome**: Deepened rotunda wall/floor chiaroscuro, boosted peak-strain vermilion saturation for AgX, styled `.tp-rotv` inside `#tp-dock` in warm walnut-and-brass tones, and tuned label widths (`260 px` desktop / `246 px` mobile) so every Tweakpane control renders on one crisp line.

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Immediate gilded-bronze crown catch on Snelson's 4-stage Needle Tower, vivid molten-crimson vs. sapphire-slack cable response, chiral crown squash, and horizontal seismic shake-table resonance on brushed-brass bearings before transitioning to the 6-Strut Icosahedron.
2. **Feel / Juice**: **5 / 5** — Tactile 3D strut squash/twist, 2D swipe harp glissando, interactive Cable-Snip recoil + sparks + wire-whip SFX + 1-click self-erecting Heal, biaxial Seismic Shake-Table resonance, Euclidean `E(5,8)` auto-arpeggiator, and live $\sqrt{T}$ `playbackRate` string pitch-bending.
3. **Clarity**: **5 / 5** — Uncluttered museum placard (`PEAK STRAIN · FUNDAMENTAL Hz · ACTIVE CABLES`), collapsible `Tweakpane v4` workbench (`> 91%` desktop / `> 94%` mobile viewport unobstructed), crimson hover highlight in Snip Mode, and 4 guided Lab Missions.
4. **Performance / Robustness**: **5 / 5** — `57.9 fps` at `1280×720` on 2-CU AMD Radeon iGPU (`0x13C0`), `27.4 KB` gzip (`28,087 B`), zero console errors/warnings, full desktop + `390×844` touch responsiveness, and shareable `#s=` state URLs.
5. **Craft**: **5 / 5** — `AgXToneMapping`, structured softbox + negative-fill PMREM IBL, chamfered `RoundedBoxGeometry` piers & brass seismic bearings, lathe-turned *entasis* walnut struts, and single-draw-call volumetric cables.
- **Average**: **5.0 / 5.0** — Verdict: **Shipped** (`shipped`).

## Interesting Things Discovered / Created
- **Continuous Physical String Pitch-Bending on Karplus-Strong Buffers**: Tracking active ringing `AudioBufferSourceNode` voices in a zero-allocation 8-slot ring buffer and updating `src.playbackRate.value = sqrt(T_live) / sqrt(T_pluck)` bends sustained harp notes smoothly in real time as you squash struts or sweep the seismic shake-table through structural resonance.
- **1-Draw-Call Dashed Severed Cables**: Modulating alternating ring radii (`0.68×` / `0.13×`) and vertex luminance along a deep catenary droop renders severed cables inside the exact same indexed volumetric cable `BufferGeometry` with zero extra draw calls or degenerate triangles.
- **Tweakpane v4 Container Selector Nuance**: Passing `container` to `new Pane({ container })` mounts `.tp-rotv` directly rather than `.tp-dfwv`; scoping `--tp-*` theme variables to `#tp-dock, .tp-dfwv` ensures custom architectural theming applies reliably in both modes.

## What to Try Next
- Modal frequency-sweep bode plotter inside Lab Missions CSV export to chart peak strain amplification vs. seismic drive frequency (`0.8–4.5 Hz`) automatically across all 4 Snelson topologies.
