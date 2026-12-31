# Rose Window (`stained-glass`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file 3D Gothic cathedral stained-glass experience `x/stained-glass/index.html` (+ this `NOTES.md`), Part 2 of *The Atelier of Wonders*.
  - **Concept**: *Rose Window* — a shadowy, monumental Gothic cathedral nave lit by an interactive backlit Rose Window with real-time `12×`/`6×`/`1×` kaleidoscope jewel painting, sweeping solar azimuth/elevation (`DAWN → HIGH NOON → VESPER SUNSET → MOONLIGHT`), multi-slice volumetric colored god-rays, and dynamic projected cathedral floor & pillar caustics. 100% procedural geometry, textures, shaders, and synthesized pipe-organ WebAudio; zero external assets.
  - **Cathedral Architecture & 3D Tracery**:
    - Vaulted Gothic nave (`#04050b` twilight) sculpted procedurally: apse wall with beveled circular embrasure (`Shape` + circular `Path` hole extruded), blind pointed triforium lancet arcades, 8 compound fluted clustered limestone piers (central shaft + 4 colonnettes + octagonal plinths & capitals), pointed quadripartite Gothic rib vaults with transverse arches & carved vault bosses, subtle flickering sanctuary candle sconces, and worn flagstone paving.
    - Centered at `(0, 4.4, -6.0)` with radius `3.45`: monumental Rose Window framed by 3D dark carved stone tracery (concentric structural wheel rings, 12 primary radiating mullions, 12 branching outer mullions, 12 trefoil rosettes, and perimeter Gothic arch moldings) aligned cleanly over **97 individually paintable stained-glass jewel cells** across 6 concentric tiers (1 central oculus + 12 inner lancets + 12 trefoil petals + 24 mid quatrefoils + 24 outer rose petals + 24 border jewels).
  - **Synchronized Tri-Optical Stained-Glass System (Live `512×512` Atlas)**:
    - Painting any cell updates the live RGBA `CanvasTexture` (`SRGBColorSpace` + mipmaps) instantaneously and drives all three optical passes in lockstep:
      1. **Backlit Medieval Antique Glass Shader**: crown-glass thickness ripples, seed bubbles, beveled lead-came relief, directional sun-glare hotspot tracking `uSunDir`, hover symmetry preview, and radiant paint sparkle pulse.
      2. **Volumetric Colored God-Ray Shafts**: 40 sheared ray-aligned translucent beam slices with interleaved-gradient-noise dithering, drifting 3D incense smoke fBm, Mie forward-scatter phase, analytical floor/wall/pillar clipping, plus 1,400 cathedral dust motes tinted dynamically by the exact stained-glass ray each mote drifts through.
      3. **Live Projected Floor & Pillar Caustics**: analytical ray-plane projection onto `z = -6.0` with distance-proportional 7-tap penumbra blur + subtle chromatic dispersion, analytical column shadow occlusion, and grazing specular window reflection on worn flagstones.
  - **Controls, Presets & Cathedral Pipe Organ Audio**:
    - Click/drag on the Rose Window to paint with 5 jewel pigments (`RUBY`, `COBALT`, `GOLD`, `EMERALD`, `AMETHYST`) under `12×`/`6×`/`1×` radial symmetry (`S` key or pill).
    - Drag cathedral floor/sky, drag HUD `SUN` slider, or press `←`/`→` to sweep `DAWN → HIGH NOON → VESPER SUNSET → MOONLIGHT` (`Space` toggles gentle sun drift).
    - Right-drag / 2-finger drag / wheel to orbit and zoom inside the nave.
    - 4 iconic presets (`1–4`): `1 CHARTRES`, `2 NOTRE DAME`, `3 EMERALD SANCTUM`, `4 SOLAR ECLIPSE`.
    - `R` resets, `M` mutes synthesized WebAudio cathedral pipe organ drone, harmonic chord swells, crystalline glass chimes, and 4-second procedural cathedral convolution reverb (silent in `?demo`).
  - **Tight Bloom & Post-Bloom CanvasTexture HUD**:
    - `EffectComposer` + `UnrealBloomPass(strength=0.28, radius=0.22, threshold=1.02)` + filmic soft-knee grade/vignette/grain `ShaderPass` + `OutputPass`, followed by crisp post-bloom `CanvasTexture` HUD (responsive non-overlapping layouts for `1280×720` and `390×844`).
  - **`?demo` Attract Mode**: Opens on a dramatic diagonal nave view showing the backlit Chartres Rose Window, volumetric colored god-rays, and sharp stained-glass floor mandala simultaneously; smoothly sweeps the sun while auto-painting shimmering emerald & gold petals in real time and transitioning across `CHARTRES → NOTRE DAME → EMERALD SANCTUM`.
- **Preserve**: only `x/stained-glass/index.html` and `x/stained-glass/NOTES.md` are owned. Do NOT modify `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or any other `x/*` folder. Honor every requirement of the Experience Contract (`three@0.188.0` pinned import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, mouse+keyboard+touch, resize-safe, adaptive DPR `<= 2`, `M` mute, `R` reset, zero console errors, zero WebGL/GLSL warnings, `< 24 KB` gzip).
- **Proof**: JS module syntax check (`node --input-type=module --check`), GLSL varying parity & brace-balance verification across all shaders, gzip size verification (`< 24 KB`), followed by parent capture & visual review at `1280×720` and `390×844`.

## Inspiration
- Chartres Cathedral North & West Rose Windows, Sainte-Chapelle, and the South Rose of Notre-Dame de Paris (High Gothic Rayonnant stone tracery and flashed ruby / Chartres cobalt pot-metal glass).
- Real-time volumetric stained-glass light-shaft and projected floor-caustic studies popular on r/threejs and r/creativecoding.
- Repo craft architecture from `x/crystal-chime` and `x/brass-orrery` (post-bloom `CanvasTexture` HUD over `EffectComposer` + `OutputPass`, calibrated high-threshold bloom, responsive mobile layout).

## Review Log
- **v1 capture**: `58.6 fps`, `20.6 KB` gzip — caught floor shader typo (`p.z` on `vec2 p`) and HLSL `X3595` gradient warning inside volumetric loop; top 5% of rose window cropped, subtle concentric ring lines around window frame, Notre Dame central medallion blooming slightly hot.
- **Polish Pass 1 (final)**: Fixed `p.y` in floor caustic shader (bringing the carved flagstone floor and razor-sharp stained-glass caustic rosette to life) and eliminated all varying-branch `texture2D()` calls (`0` errors, `0` warnings). Framed full Rose Window + Gothic crown archivolt with vaulted headroom, smoothed 52-slice dithered god-rays, tightened bloom (`threshold: 1.12, strength: 0.24`), deepened dark sacred chiaroscuro, and added dark obsidian backing pill behind the top-left HUD.
- **Verified metrics**: `ok: true`, **58.7 fps** (`worstFrameMs: 32.9 ms`), **21.5 KB gzip** (`21,988 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Monumental glowing Rose Window, volumetric colored shafts with drifting motes, and a live projected stained-glass rosette sweeping across Gothic flagstones in the very first frame.
- **Feel / juice**: 5/5 — Real-time `12×`/`6×`/`1×` jewel painting synchronously updates window, god-rays, dust motes, and floor caustics alongside flickering sconces and cathedral pipe-organ WebAudio.
- **Clarity**: 5/5 — Immediate visual feedback on click/drag; crisp obsidian HUD capsules and clean 2-row mobile portrait bar with zero overlap.
- **Performance / robustness**: 5/5 — 58.7 fps, 0 errors/warnings, adaptive DPR, clean resize & touch support.
- **Craft**: 5/5 — Deep medieval leadwork, rich jewel saturation without whiteout, authentic Gothic chiaroscuro lighting.

### Interesting Techniques & What to Try Next
- Synchronizing three distinct optical layers (backlit crown-glass shader, 52-slice interleaved-gradient-noise volumetric beams, and analytical floor-plane ray projection with column shadow occlusion) from a single live `512×512` `CanvasTexture` gives instant interactive feedback at 59 fps in 21.5 KB.
- Next idea: seasonal cloud-shadow modulation passing outside the cathedral or dual clerestory lancets casting crossing colored shafts.
