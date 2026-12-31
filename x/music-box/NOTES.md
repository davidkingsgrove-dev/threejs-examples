# Cylinder Automaton (`music-box`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Build v1 of **Cylinder Automaton** (`x/music-box/index.html` and `x/music-box/NOTES.md`) — Part 8 of *The Atelier of Wonders* collection: an ultra-tactile macro showcase of a 19th-century Geneva inlaid burl-walnut & gilded-brass cylinder music box featuring a 24×32 addressable pinned brass cylinder (`768` sockets), 24 individually bending & vibrating blued-steel cantilever comb teeth with true physical pin-catch → downward deflection → snap-release oscillation, a fully synchronized right-side clockwork movement (open brass mainspring barrel with tightening blued-steel spiral ribbon, exact-meshed involute drive gears, 90° miter transfer shaft, spinning endless-worm centrifugal brass fly-fan governor, clickable fluted trefoil winding key & Start/Stop lever), 4 curated melodies (`Clair de Lune`, `Nocturne`, `Gymnopédie`, `Clockwork`), live direct-on-cylinder 3D pin composing, and authentic cantilever-beam idiophone WebAudio synthesis.
- **Owned paths**: `x/music-box/index.html`, `x/music-box/NOTES.md`.
- **Preserve**: Do not modify `experiences.json`, root `index.html`, `docs/*`, `tools/*`, `x/music-box-automaton/*`, `x/automaton-musicbox/*`, or any other experience. Satisfy every clause of the `AGENTS.md` Experience Contract (`three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` attract choreography, `window.__ready = true` after first frame, post-bloom `CanvasTexture` HUD rendered after `OutputPass`, mouse + keyboard + touch, resize-safe, `M` mute, `R` reset, adaptive DPR ≤ 2, zero console/WebGL/GLSL errors, zero per-frame GC allocations, strictly `<= 22 KB` gzip).
- **Proof**:
  - `node --input-type=module --check` on extracted `<script type="module">`: **PASS**.
  - Static GLSL audit across all 4 custom shaders (`GradeShader`, `bgMat`, `tableMat`, `arGlass`): **PASS** (exact VS↔FS varying parity, exact JS↔GLSL uniform parity, zero `.z`/`.w` on `vec2`, zero `texture2D` inside loops or after `discard`/`return`, zero `pow(signed, ...)`, single-return helpers, balanced braces/parens).
  - Gzip size verification: **21.41 KB gzip** (`21,928 B` at zlib level 9; `21.44 KB` default level 6; `65,383 B` raw) — strictly `<= 22 KB`.
  - Exact pitch-circle gear center distance verification (`≤ 2.2e-16`), melody decoding check (`154 / 161 / 151 / 213` active pins), and zero-allocation `animate()` audit: **PASS**.
  - Ready for parent agent's live capture (`tools/capture.mjs`) and visual/Playwright review at `1280×720` and `390×844`.

## Inspiration
- 19th-century Swiss Geneva cylinder music boxes (*Nicole Frères*, *Paillard*, *Reuge*) in French-polished inlaid burl walnut with crimson-velvet soundboard liners, gilded engraved cast-iron bedplates, blued-steel graduated tuning combs with under-tine bass lead weights, and exposed brass centrifugal air-brake fly-fan governors photographed in warm candlelight-and-twilight macro parlor lighting.

## Key Techniques (v1)
1. **True Physical Pin-Catch → Euler-Bernoulli Cantilever Bend → Snap-Release Simulation**:
   - All 24 graduated blued-steel tines (spanning 2.5 octaves `D3–F#6` with brass under-tine bass tuning weights on tines `0–8`) are preallocated 9-segment beveled cantilever `BufferGeometry` meshes anchored seamlessly inside the diagonally stepped steel comb base (`TIP_Y_REST = CYL_Y + 0.100`, `TIP_Z = CYL_Z + CYL_R + 0.052`).
   - Across exact angular engagement `Δθ = wrapPI(cylAngle - phi_s) ∈ [-0.14, 0]`, each active brass micro-pin physically catches its matching steel tine tip and bends it downward along the exact clamped-free cantilever elastic curve `w(u) = δ · u²(1.5 - 0.5u)` with dynamically recalculated analytical surface normals so studio highlights ripple along the flexing steel bevel.
   - Crossing `Δθ = 0`, the pin slips free and the tine snaps violently upward into damped high-frequency harmonic oscillation `A·e^(-3.8t)·cos(ωt)`, illuminating a synchronized HDR tip-bevel glint (`InstancedMesh`) and spawning pooled additive golden acoustic shimmer rings (`32` slots) and rising micro-sparks (`96` slots) that selectively trigger tight `UnrealBloomPass(0.16, 0.16, 1.15)`.
2. **Direct Live 3D Cylinder Pin Composer (`24 × 32 = 768` Addressable Sockets)**:
   - The brushed-brass cylinder displays 768 subtle recessed bronze dimple sockets (`InstancedMesh`) aligned with procedural circumferential lathe tracks and beat hairlines, plus 768-capacity protruding beveled golden brass pins (`InstancedMesh`).
   - Hovering over the spinning drum raycasts into cylinder-local cylindrical coordinates `(x, atan2(y, z))`, snaps an animated glowing golden cursor ring rotating in lockstep with the drum to the exact `(tine, beat)` socket, previews note/beat info in the HUD, and clicks/taps toggle brass pins live with immediate tactile pluck feedback.
3. **100% Mathematically Meshed & Synchronized Right-Side Clockwork Drive Train**:
   - Exact involute gear generator (`makeGearGeo`, `GM = 0.044`) and kinematic tooth-locking helper (`meshAngle`) synchronize: Open Brass Mainspring Barrel (`32T`, housing a zero-alloc coiling blued-steel spiral mainspring ribbon that physically tightens as you wind!) ↔ Transfer Spur & 45° Miter Bevel Shaft (`18T`, dead-on cylinder axis `z = -0.34`, driving the cylinder arbor & `34T` Great Wheel) AND Barrel (`32T`) ↔ Center Drive Gear (`20T / 24T`) ↔ High-Speed Step-Up Gear (`16T / 22T`) ↔ Vertical Endless-Worm **Centrifugal Brass Fly-Fan Governor** (twin air-brake paddles + flaring centrifugal bob weights spinning at `54×` cylinder angular velocity).
   - Includes a clickable fluted trefoil brass winding key protruding from the right walnut wall (`W` or click to wind with animated steel ratchet pawl & ratchet clicks) and a pivoting brass Start/Stop lever on an engraved quadrant (`Space` or click).
4. **Authentic Cantilever-Beam Idiophone WebAudio (`M` mute, post-gesture, silent in `?demo`)**:
   - Synthesizes each plucked steel tooth using true Euler-Bernoulli clamped-free beam overtone ratios (`1 : 2.756 : 5.404` sine partials with pitch-scaled ring decay) plus a crisp high-Q metallic brass-on-steel release click transient, routed through dual mahogany cabinet body-resonance peaking filters (`340 Hz` & `840 Hz`), a 3-tap diffused parlor reverb, and a dynamics compressor, accompanied by speed-modulated fly-governor air whirr and winding ratchet clicks.
5. **Heirloom Parlor Lighting, Beveled AR Glass Lid & Post-Bloom Canvas HUD**:
   - Seamless 360° twilight-walnut parlor dome (`#08060a`) + grounded velvet-mahogany parlor table with cabinet-footprint contact shadow, paired with a bespoke `PMREMGenerator` light-tent featuring narrow warm candlelight + cool twilight skylight strips and overhead/front matte-black negative-fill flags (rich metallic depth, zero white blowout).
   - Hinged beveled AR-coated glass acoustic dust-lid opened cleanly to `112°` with pinned brass stay-arm and double-sided Fresnel shader (clear optical center, crisp beveled rim highlight, macro sheen attenuation).
   - Post-bloom DPR-scaled `CanvasTexture` HUD (`toneMapped: false`) featuring a dark obsidian title/melody/tension card, a live 24-bar **Comb Resonance Visualizer** brass badge, live socket-composer banner, and responsive clickable pills (`TUNE`, `PLAY/PAUSE`, `MACRO`, `WIND`, `CLEAR`, `AUDIO`, `RESET`) arranged in 1 desktop row / 2 centered mobile rows (`390×844` zero overlap).

## Controls
- **Orbit / Zoom**: Drag / touch-drag to orbit; scroll / pinch to zoom.
- **Live Compose**: Hover & click/tap directly on the spinning brass cylinder to place or remove brass pins.
- **Direct 3D Mechanisms**: Click the right-side fluted brass winding key to wind the mainspring; click the front-right brass lever to Start/Stop.
- **Keyboard & Pills**: `1–4` / `TUNE` select melody (`Clair de Lune`, `Nocturne`, `Gymnopédie`, `Clockwork`), `Space` / `PLAY` play/pause, `X` / `MACRO` comb-tips macro close-up, `W` / `WIND` wind mainspring, `C` / `CLEAR` clear cylinder pins, `M` / `AUDIO` mute/unmute, `R` / `RESET` reset view & melody.

## `?demo` Attract Choreography (12s Loop)
- `0.0–3.5s`: Sweeping 3/4 parlor hero view of the inlaid burl-walnut & brass box playing *Clair de Lune* with golden pin plucks cascading across the 24 blued-steel comb teeth.
- `3.5–7.5s`: Smooth glide into a balanced elevated macro tracking shot (`dist = 3.95`, `pitch = 0.35`, `look.x: -1.15 → +0.35`) framing the satin brushed-brass pinned cylinder, clearly lit vibrating blued-steel comb teeth with tilted golden shimmer rings, AND the adjacent ruby-jeweled brass gear train & open cobalt mainspring barrel together at the `40%` poster instant (`t ≈ 4.8s`).
- `7.5–12.0s`: Switches into *Clockwork* canon (`213` pins) while smoothly orbiting right across the cylinder past the whirring centrifugal brass fly-governor, open coiling mainspring barrel, meshing involute gears & winding key.

## Polish Pass 1 (Visual Inspection Fixes)
- **Eliminated cylinder hotspot glare & lifted comb/screw legibility**: Raised satin brushed-brass cylinder roughness (`0.22 → 0.35`, warmer `0xe2b85c` tint) and refined socket dimples (`radius 0.024 → 0.016`, warm bronze `0x6c4d1e`); raised `combBase` roughness (`0.20 → 0.31`, lower `clearcoat: 0.22`) to remove flat-top glare in frame 4; lifted tine bevel satin sheen (`roughness: 0.24`, `clearcoat: 0.38`, brighter bass-to-treble lightness `0.42..0.64`), tempered `keyLight` (`1.78 → 1.32`, raised to `y = 8.6`) and `warmFill` (`1.35 → 0.65`, offset toward the gear train), added a crisp cool-silver overhead/front-left fill directional light (`0xc8dcff`, `0.72`) plus a soft twilight-silver PMREM overhead fill band alongside dark negative-fill flags, refined HDR tip-bevel glints, and tilted acoustic shimmer rings (`PI * 0.34`, wider annulus) so golden halos read crisply in macro.
- **Refined dark espresso-walnut / parlor velvet table (`tableMat`)**: Replaced the coarse wavy sinusoidal table stripes with a subtle high-frequency fine-grained dark espresso walnut / smoked parlor velvet surface (`±0.0016` fine grain whisper + soft candlelight pool beneath the inlaid cabinet).
- **Stronger macro poster framing (`3.5–7.5s` & `X` Macro)**: Pulled macro camera back ~20% (`3.20 → 3.95` desktop, `4.25 → 5.05` mobile), raised elevation `+0.13 rad` (`0.22 → 0.35`), and shifted framing slightly right (`look.x: -1.15 → +0.35`) so the `t ≈ 4.8s` poster captures pinned cylinder + illuminated bending comb teeth + golden pluck rings + ruby-jeweled gear train & open blue mainspring barrel in one museum hero composition.

## Review Log & Final Verdict
- **v1 capture**: `59.1 fps`, `21.4 KB` gzip, `0` errors/warnings — gorgeous cabinet, AR glass lid, live 24-bar comb resonance HUD, and physical bending tines, but cylinder specular flared bright white in macro while comb teeth below read slightly dark, and table grain looked slightly wavy.
- **Polish Pass 1 (final)**: Balanced brushed satin-brass cylinder roughness & added cool-silver front-left fill revealing every blued-steel tine bevel, slotted brass screw, and ruby jewel bearing cleanly in macro; smoothed espresso-walnut parlor velvet table; pulled macro poster framing back 20% to show cylinder, pluck shimmer rings, comb, and ruby gear train together.
- **Verified metrics**: `ok: true`, **59.2 fps** (`worstFrameMs: 23.3 ms`), **21.5 KB gzip** (`21,971 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Macro brushed-brass pinned cylinder visibly catching, flexing, and plucking 24 blued-steel comb teeth with golden acoustic shimmer rings and ruby bearings.
- **Feel / juice**: 5/5 — Live click-on-cylinder 768-socket pin composer, clickable fluted winding key tightening the coiled blue mainspring, spinning centrifugal fly-fan governor, 4 melodies, and Euler-Bernoulli cantilever WebAudio.
- **Clarity**: 5/5 — Live 24-bar Comb Resonance Visualizer + dark obsidian HUD clean across desktop and `390×844` mobile.
- **Performance / robustness**: 5/5 — 59.2 fps (`worstFrameMs: 23.3 ms`), zero-alloc `animate()`, 0 errors/warnings.
- **Craft**: 5/5 — Heirloom Geneva inlaid walnut cabinet, exact pitch-circle involute gears, AR glass dust-lid, and subtle twilight-parlor lighting in 21.5 KB.

### What to Try Next
- Add a toggleable duplex bass-harmony comb or export/share custom cylinder melodies via URL `?pins=` base64 hash.
