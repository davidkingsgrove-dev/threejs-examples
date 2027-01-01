# Magnetar Beacon — Astrophysics Pulsar Observatory

☄ Celestial series AAA overhaul — relativistic neutron star, twisted magnetar dipole cage, Chandra equatorial wind nebula, radio light-curve oscilloscope, and interactive Astrophysics Observatory missions.

## Brief (Change / Preserve / Proof)
- **Change**: upgraded `x/magnetar-beacon/index.html` (+ this `NOTES.md`) into an **AAA Astrophysics Pulsar Observatory & Audio-Reactive Console**:
  1. **Rendering & Relativistic Physics (`THREE.AgXToneMapping` + Starquake Crust Fractures + Live Physics Controls)**:
     - Upgraded final post-processing to genuine **`THREE.AgXToneMapping`** via `OutputPass` (`renderer.toneMappingExposure = 1.06`, live-wired to Studio Capture's `EXP` slider) over a `HalfFloatType` `EffectComposer` + tight `UnrealBloomPass` (`threshold = 1.12`, `radius = 0.20`) so electric cyan, sapphire, violet, turquoise, and molten gold stay vivid and saturated without washing out pale white.
     - Enhanced **Starquake Crust Glitch (`Space` / Click / `⚡ STARQUAKE`)**: added vertex-level toroidal crustal ringing, jagged branching magma-blue crustal fracture fissures (`crJag`), an expanding 3D spherical Alfvén shockwave shell with magnetic-latitude bands + equatorial gamma-ray ring, relativistic particle acceleration burst, and a synthesized gravitational-wave frequency-sweep + resonant sub-bass harmonic bell chime.
     - Added live **Spin Frequency (`0.5–300 Hz`, logarithmic)** and **Dipole Inclination α (`0°–90°`)** physics sliders that physically tilt the magnetic dipole axis and modulate rotation + radio lighthouse sweep cadence.
  2. **Precision Radio-Observatory Instrument Console (Retired Bottom-Pill Bar)**:
     - Completely retired the bottom row of 6 dark text pills and full-screen normal-play canvas button dock.
     - **`?demo` mode**: 96% unobstructed cosmic cinema — renders ONLY a top-left editorial scientific placard (`MAGNETAR BEACON` + hairline rule + live pulsar designation) and a tiny top-right hairline telemetry waveform directly into the WebGL canvas for MP4 capture (zero button rows).
     - **Normal play**: sleek matte dark-graphite **Teenage Engineering / Scientific Rack Corner Console** (`RX-01 · OBSERVATORY`, top-right, collapsible — starts collapsed on mobile `< 620px`) with 1px hairline technical grid, pulsing `BEAM LOCK` / `GLITCH` status LED, live `SPIN / FLUX / B-FIELD` readout, embedded `<canvas>` **Radio Light Curve Oscilloscope**, 3 Pulsar Class hardware switches (`1 MILLISEC`, `2 MAGNETAR`, `3 CRAB`), live `SPIN FREQUENCY` & `DIPOLE INCLINATION α` sliders, bold `⚡ STARQUAKE` button, Audio Mute, and Reset.
  3. **Astrophysics Observatory Missions (`mountLabMissions`) + CSV Telemetry Export**:
     - Mounted `mountLabMissions` (`../../shared/lab-missions.js`) cleanly in **bottom-left** with live `getTelemetry` (real time-series `pulsar_class`, `designation`, `spin_hz`, `dipole_tilt_deg`, `flux_mjy`, `peak_flux_mjy`, `b_field_tesla`, `glitch_strain`, `beam_lock`) powering **📊 Export CSV** and auto-verifying 4 missions: *Crustal Glitch*, *Lighthouse Sweep*, *Millisecond Spin-Up*, and *Crab Wind Nebula*. Reports peak flux to Explorer Passport via `reportScore`.
  4. **Full Platform Integration (`shared/*`)**:
     - `gallery-bridge.js` (visit tracking + `reportScore`), `audio-react.js` (`.zz-ar` docked cleanly beneath top-left placard with `left: 0` menu alignment; bass/pulse/treble drive synchrotron jet luminosity, Alfvén waves along dipole tubes, PWN glow, and relativistic sparks while gently ducking the internal drone), and `studio-capture.js` (`bottom-right`, Photo Mode `P`, PNG/6s WebM capture, `#s=` shareable state URL with startup `decodeStateHash`, and Observatory Snapshot Cabinet).
  5. **14 s `?demo` Sweep**:
     - Opens unobstructed on `CRAB NEBULA` (`0 s`) → morphs to coiled `MAGNETAR` (`4.2 s`) with blazing Starquake eruption (`5.2 s`) → morphs to `MILLISECOND` twin-jet lighthouse (`9.4 s`, `140 Hz`) + crisp cyan Starquake (`11.4 s`).
- **Preserve**: strict parallel isolation — `x/pulsar/`, `experiences.json`, `docs/*`, `shared/*`, `tools/*`, and all sibling folders untouched. Full experience contract maintained (`three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready`, mouse + keyboard + touch/pinch, resize-safe, `M` mute, `R` reset, zero `PCFSoftShadowMap`, `<= 27 KB` gzip).
- **Proof**: `node --check` on extracted ES module script, GLSL strictness audit across all 15 shader blocks, gzip size check (`<= 27 KB`), and corner-layout / mobile framing verification for `1280×720` and `390×844`.

## Architecture & Corner-Collision Verification
- **Top-left**: `.obs-placard` (`top: 14px, left: 14px`) + `.zz-ar` Audio Sync pill cleanly docked beneath (`top: 74px` desktop / `top: 58px` mobile, dropdown anchored `left: 0`).
- **Top-right**: `.obs-rack` collapsible Radio Observatory Console (`254px` wide on desktop; starts collapsed to compact `RX-01` header chip on `< 620px` mobile).
- **Bottom-left**: `.zz-lm` Observatory Missions pill (`left: 14px, bottom: 14px`, drawer `left: 0`).
- **Bottom-right**: `.zz-st` Studio Capture FAB (`right: 14px, bottom: 14px`, popover `right: 0`).
- **Bottom-center** (desktop `> 780px` only, auto-fades at `8.5 s`): single-line controls hint cleanly centered between bottom-left and bottom-right pills.
- **Performance**: all scene and shockwave shaders pre-compiled via `renderer.compile(scene, camera)` prior to frame 1; normal-play eliminates full-screen HUD `texImage2D` uploads completely (mini oscilloscope draws only 460×92 at ~18 Hz); portrait pullback (`pDist = 2.37` at `390×844`) keeps all outer dipole loops inside the frame.
