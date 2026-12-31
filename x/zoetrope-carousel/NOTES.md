# Lumière Zoetrope: Brass Cinema (`zoetrope-carousel`)

## Change / Preserve / Proof
- **Change (Owned Paths)**:
  - `x/zoetrope-carousel/index.html` — single-file, zero-build Three.js (`three@0.188.0` via jsDelivr) museum-grade 1892 Parisian optical cinema experience: stepped turned mahogany & solid brass pedestal with ball-and-claw feet, engraved maker's plaque (`LUMIÈRE ZOETROPE · PARIS 1892`), exposed meshing brass crown/bevel/spur gear train coupled to a spoked hand-crank flywheel, live analog brass RPM tachometer dial with glowing emerald sync jewel, articulated overhead gooseneck brass Fresnel strobe lamp with dual-layer silky volumetric tungsten beam & cone-confined golden dust motes, removable telescoping ornate slotted brass viewing drum (`D`), real optical phase-locked strobe shutter physics (`S`, `0..90 RPM` scrubber with magnetic `60 SYNC` detent, `LOCK / SLOW-MO / REVERSE / +DRIFT` phase modes), 3 merged 16-frame 3D stop-motion sculptural reels (`1` Galloping Brass & Porcelain Steed, `2` Soaring Cobalt & Gold Swallows, `3` Blooming Clockwork Lotus & Jeweled Butterfly), synthesized WebAudio (flywheel whirr, gear clicks, shutter tick, RPM-coupled 3/4 Parisian music-box waltz), DPR-scaled post-bloom CanvasTexture HUD, and 14-second `?demo` choreography.
  - `x/zoetrope-carousel/NOTES.md` — this design brief, craft notes, playtest & polish review log, and final telemetry/rubric verdict.
- **Preserve**:
  - No modifications outside `x/zoetrope-carousel/` (`experiences.json`, gallery `index.html`, `docs/*`, `tools/*`, and sibling `x/*` untouched).
  - Full `AGENTS.md` contract compliance: pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `window.__ready = true` after first frame, `THREE.PCFShadowMap`, `performance.now()` timing, constant light count (5 lights, `.intensity` modulated), `renderer.compile(scene, camera)` pre-warm, `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`, mouse + keyboard + touch/pinch, resize-safe desktop (`1280×720`) & mobile (`390×844`), `0` errors / `0` warnings, `htmlGzip <= 28672`, `fps >= 55`.
- **Proof**:
  - `node tools/capture.mjs zoetrope-carousel --seconds 14` → `ok: true`, `htmlGzip: 25140` B (`24.6 KB`), `fps: 58.5`, `worstFrameMs: 153.1` ms, `0` console errors, `0` warnings; visually inspected `media/zoetrope-carousel.jpg` and all 4 `tmp/review/zoetrope-carousel_1..4.jpg`.
  - Real-interaction Playwright playtest (`zc_playtest.mjs`, without `?demo`) testing orbit drag, `1`/`2`/`3` reel switches, `S` strobe toggle, `D` slotted drum toggle, RPM slider scrubbing, `R` reset, and viewport resize to `390×844` mobile → `ok: true`, `0` console errors, `0` warnings; visually inspected `zc_desktop.png` and `zc_mobile.png`.

## Inspiration
- 1892 Belle Époque Parisian optical cinema workshops (Émile Reynaud's Praxinoscope & Lumière optical apparatus), Eadweard Muybridge's sequential rotary horse gallop locomotion studies, and museum 3D sculptural zoetropes (Studio Ghibli Museum & Pixar 3D Zoetrope).

## Craft & Technical Highlights
- **True Optical Strobe Physics without Epileptic Flicker**:
  - Mechanical drive train (`driveCrownGear`, `bevelPinionGear`, `spurIdlerGear`, `flywheelGroup`) ALWAYS rotates continuously at physical RPM while the turntable platter switches cleanly between continuous free-spin and a `15 Hz` phase-locked optical shutter cadence (exact divisor of 60 fps live and 30 fps H.264 capture, eliminating 3:2 pulldown judder).
  - Phase-ascending figurine orientation (`θ_i = i · 2π/16`, pose phase descending `(16 - i) % 16`) ensures horses gallop forward left-to-right across the viewer's sightline; deviating RPM above/below 60 produces genuine forward/backward optical phase drift, plus dedicated `SLOW-MO` (7.5 Hz), `REVERSE` (`-1.0x`), and `+DRIFT` (`+1.055x`) modes.
  - Eye-comfortable warm tungsten spotlight + Fresnel lens + volumetric beam pulse replaces harsh black-frame strobing.
- **Merged Multi-Material 16-Frame 3D Sculptures (`mergeGeometries`)**:
  - Hundreds of articulated limbs, cupped parametric lotus petals, crescent swallow feathers, saddles, stirrups, bridles, and plinths are baked via cached unit primitives (`uSphere`, `uCyl`, `uTapCyl`, `uCone`, `uTorus`) into 3–6 merged draw calls per reel, locking ~58.5 fps with `PCFShadowMap` shadows enabled.
- **Bespoke Parlor Studio PBR & Procedural Textures**:
  - Custom `PMREMGenerator` warm Belle Époque studio (warm tungsten strips, cool Parisian twilight kickers, dark negative-fill flags for crisp brass depth).
  - Procedural CanvasTextures for varnished mahogany woodgrain, brushed brass roughness/bump, burgundy velvet radial stage with right-side-up Roman numerals `I..XVI`, engraved brass maker's plaque, analog RPM tachometer dial, Art Nouveau gold-filigree slotted drum staves, and radial parlor tabletop vignette.
- **Resize-Safe, Dirty-Checked Post-Bloom HUD**:
  - Rendered on an orthographic `hudScene` with `toneMapped: false` after `EffectComposer` + `UnrealBloomPass` + `OutputPass` + cinema vignette/grain `ShaderPass`.
  - Cleanly disposes and recreates `CanvasTexture` on viewport resize (preventing WebGL2 immutable texture `GL_INVALID_VALUE` warnings) and skips redundant GPU uploads when HUD state is unchanged.
- **Synthesized WebAudio**:
  - Filtered noise + brass resonance flywheel whirr tracking RPM, meshing brass gear impulse ticks, optical shutter-vane tick, brass clunk SFX, and a delicate 3/4 Parisian music-box waltz whose tempo dynamically tracks turntable RPM (silent in `?demo`, `M` mutes).

## Review & Polish Log
- **v1 Capture & First Real Playtest**:
  - Telemetry: `htmlGzip: 28369`, `fps: 58.2`, `worstFrameMs: 167.3`, `0` errors in capture; however, mobile resize playtest caught a real WebGL2 `GL_INVALID_VALUE: glCopySubTextureCHROMIUM` warning when resizing `hudCanvas` without recreating `hudTex` (causing squished mobile HUD).
  - Visual critique: (1) camera framing cropped out the mahogany pedestal, plaque, tachometer, and overhead gooseneck lamp head; (2) poster capture at `t ~ 6s` caught the slotted drum closed; (3) bevel pinion was tucked inside the mahogany plinth; (4) dust motes looked too large/snowy and bloom blew out on brass rim/jade pads; (5) Roman numerals on `CylinderGeometry` top cap were mirrored.
- **Polish Pass 1**:
  - Fixed `resizeHud()` to dispose & recreate `CanvasTexture` (`0` warnings on desktop→mobile resize!) and added dirty-key HUD skipping.
  - Compacted gooseneck lamp height (`y = 2.64`) and framed full Victorian machine (`camDist = 5.75`, mobile `fitDist` up to `2.05×`) cleanly above bottom control bar.
  - Exposed meshing crown gear, bevel pinion, external spur idler gear, and open horological bridge on `+X` flank.
  - Confined delicate smaller golden dust motes strictly inside a dual-layer silky volumetric tungsten cone, raised bloom threshold to `1.36` (`strength: 0.14`), added Art Nouveau gold-filigree texture to slotted drum, and trimmed code to `25,055` B gzip.
- **Polish Pass 2 (Final)**:
  - Replaced `CylinderGeometry` stage top cap with right-handed `CircleGeometry` so all 16 Roman numerals (`I..XVI`) render razor-sharp and right-side-up.
  - Replaced flat table cylinder with radial parlor-vignette `CircleGeometry` (`makeTableTex()`) so the tabletop melts seamlessly into the Belle Époque backdrop with zero blue reflection slab.
  - Made the slotted brass drum opaque telescoping from the platter rim (`scale.y: 0 -> 1`, zero alpha-sort artifacts or shader recompile), angled tachometer slightly forward (`-0.49 rad`) for clearer readability, and started `demoClock` cleanly on frame 1 with open stage through `t = 7.45s` so `media/zoetrope-carousel.jpg` captures the iconic unobstructed hero composition.

## Final Telemetry & Rubric Verdict
- **Capture Telemetry (`node tools/capture.mjs zoetrope-carousel --seconds 14`)**:
  - `ok: true` | `htmlGzip`: **25,140 B** (`24.6 KB`, raw `85,380 B`) | `fps`: **58.5** | `worstFrameMs`: **153.1 ms** | `errors`: **0** | `warnings`: **0**
- **Real Playtest (`zc_playtest.mjs`, desktop `1280×720` + mobile `390×844`)**:
  - `ok: true` | `errors`: **0** | `warnings`: **0**
- **Final Rubric Scores (1–5)**:
  1. **Hook in 5 s**: **4.9 / 5** — Instant golden Belle Époque cinema presence, glowing overhead volumetric lamp beam, spinning exposed brass gears, and 16 porcelain steeds snapping into hypnotic living 3D gallop under Strobe Lock.
  2. **Feel / Juice**: **4.8 / 5** — True optical strobe persistence with phase drift / slow-mo / reverse, silky pulsing tungsten spotlight & cone motes, telescoping slotted brass drum, smooth reel morphs, subtle camera impact shake, and RPM-coupled Parisian music-box waltz + brass gear/shutter WebAudio.
  3. **Clarity**: **4.8 / 5** — Immediate visual contrast between Free Spin and Strobe Lock, live analog tachometer with green `SYNC 60` arc & jewel, crisp responsive CanvasTexture HUD deck on both desktop and mobile.
  4. **Performance / Robustness**: **4.8 / 5** — `58.5 fps` at `1280×720` with shadows & bloom, `0` console errors, `0` warnings across capture and desktop↔mobile resize, `25.1 KB` gzip, dynamic DPR safeguard, touch/pinch/mouse/keyboard complete.
  5. **Craft**: **4.9 / 5** — Museum-grade turned mahogany, gleaming brass horology, right-side-up Roman numeral velvet stage, bespoke warm/cool parlor PMREM, seamless vignette table, and 3 distinct sculptural 16-frame automata reels.
  - **Average**: **4.84 / 5.0** — **Good enough: PASS (Shipped quality)**.
