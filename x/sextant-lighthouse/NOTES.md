# Fresnel Pharos — Notes

Series: *Cabinet of Horology & Lost Inventions* (#129)  
Path: `x/sextant-lighthouse/index.html`

## Brief (Change / Preserve / Proof)
- **Change**: Built a self-contained single-file Three.js (`three@0.188.0`) interactive Victorian maritime optical-engineering showcase of a **1st-Order Catadioptric Crystal Fresnel Lighthouse Lantern Room** towering over a stormy twilight-to-tempest coastal ocean:
  - **1st-Order 8-Panel Crystal Fresnel Lens Beehive**: 8 central bull's-eye plano-convex lenses + 4 concentric sawtooth dioptric prism rings per face + 7 upper catadioptric crown prism tiers + 5 lower skirt prism tiers, framed by 8 curved cast-brass corner stanchions, brass spider struts & acorn finials. Shaded with a custom translucent Saint-Gobain lead-crystal GLSL shader (`prismMat`) featuring deep emerald-flint glass troughs, faceted specular ridge catchlights, RGB spectral bevel dispersion, and blazing HDR incandescent amber flash aligned with each rotating panel.
  - **Exposed Clockwork Chariot & Liquid Mercury Float Bath**: 72-tooth instanced brass drive-gear ring meshing at exact `72/16 = 4.5×` ratio with a 16-tooth brass pinion, wound brass weight drum, 8 rolling steel chariot rollers, live RPM-reactive **centrifugal brass flyball governor** whose hinged brass spheres flare outward as RPM rises, shimmering animated-ripple liquid mercury float trough, and fluted Victorian cast-iron pedestal.
  - **Incandescent Oil-Mantle Core Lamp & 8 Sweeping Volumetric Golden God-Ray Beams**: Pressurized incandescent core mantle + glowing flame aura inside a fluted glass chimney & copper flue; 8 dual-layer soft-edged Fresnel-faded additive volumetric golden shafts with drifting 3D sea-mist turbulence, slight seaward optical dip, on-axis bull's-eye star flares, and exact analytical 8-beam searchlight sweep lighting across both the rolling ocean swells and wet basalt sea stacks.
  - **Lantern Room & Coastal Cliff Panorama**: Dark Prussian-slate riveted Victorian wainscoting, 24 helical diagonal bronze astragal diamond window bars, storm-glass shader with live animated running rain streaks & foghorn glass vibration, verdigris copper cupola dome with turning weathervane, exterior iron gallery catwalk, 16 granite corbel brackets, twin cast-brass Diaphone foghorn trumpets with a soft triple-pulse acoustic wave shader, red-and-white banded coursed-granite lighthouse tower, Trinity House keeper's stone oil-house, smooth sculpted wet basalt cliffs & sea stacks, 6-wave radial-focused Gerstner turbulent ocean with lacy multi-octave sea foam, 2 bobbing red/green harbor buoys, and forked 3D lightning bolts.
  - **Controls & Audio**: `V` Lantern Room Macro (`Inside`) ↔ Stormy Sea Cliff Panorama (`Coast`), `1–3` Coastal Weather Moods (`Twilight Starry Gale`, `Dense Coastal Fog`, `Lightning Tempest`), draggable Clockwork RPM slider / `W` (`0.5–8.0 RPM`), `Space` Victorian two-tone brass Diaphone foghorn blast + gallery glass shudder, `F` Beam Focus (`STD` / `TIGHT` / `FLARE`), `R` Reset, drag orbit, wheel/pinch zoom, cold-`M` safe WebAudio maritime soundscape (view-mixed rolling surf, RPM-modulated brass gear purr, rain patter, delayed thunder roll, resonant echoing B-type diaphone foghorn), and 14 s `?demo` choreography.
- **Preserve**: Strictly isolated to `x/sextant-lighthouse/index.html`, `x/sextant-lighthouse/NOTES.md`, `media/sextant-lighthouse.*`, and scratch playtest artifacts. Zero edits to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or other `x/*` directories; no git commands run.
- **Proof**:
  - `node tools/capture.mjs sextant-lighthouse --seconds 14` → exit 0, `59.1 fps` (`worstFrameMs: 26.4 ms`), `28,263 B` (`27.6 KB` gz, `<= 28 KB`), `0` errors, `0` warnings.
  - Live Playwright playtest (`pharos_playtest.mjs`, `channel:'chrome'`, D3D11) without `?demo` at `1280×720` and `390×844` exercising cold-`M` mute (`muted: true, audioStarted: false`), unmute, RPM slider drag (`targetRpm: 6.88`), orbit drag, `2` Fog + `F` Beam + `Space` Foghorn, `V` Coast + `3` Tempest + `Space` Foghorn, `1` Twilight Coast, `R` Reset, and mobile touch taps (`minBtnH: 40, minBtnW: 87, sliderH: 40`) — `0` errors, `0` warnings. Visual inspection of poster, 4 capture review frames, 4 desktop PNGs, and 2 mobile PNGs.

## Inspiration
- Augustin-Jean Fresnel's 1st-Order French catadioptric revolving lighthouse optics (Cordouan, Fastnet Rock, Pigeon Point), 19th-century mercury-float clockwork chariots & Watt centrifugal governors, and Turner-esque stormy Atlantic maritime atmospheres.

## Review & Polish Log
- **v1 → Polish Pass 1**:
  - Fixed milky white blowout on crystal Fresnel prisms by re-engineering `prismMat` into a translucent Saint-Gobain emerald-flint crystal shader with faceted dark troughs, chromatic RGB ridge dispersion, and selective HDR bull's-eye core alignment flash (`bloomPass` threshold `1.18`).
  - Expanded lantern room (`R = 8.80`), switched flat beige parapet to dark Prussian-slate riveted Victorian wainscoting, and reframed camera so the entire crystal beehive + 72-tooth bevel gear + meshing 16-tooth pinion + flyball governor + liquid mercury bath sit cleanly above the HUD.
  - Fixed inverted vertical UV band order on the banded masonry tower, added 16 granite corbel brackets, muntin windows, and keeper's oil-house; replaced square grid stars with sub-cell pinpoint twinkling stars; replaced chunky ocean foam patches with radial-focused Gerstner mesh + 3-octave lacy sea-foam filaments; upgraded foghorn wave to soft triple-pulse mist ripple; fixed mobile title alignment (`ctx.textAlign = 'left'` reset) and gave active HUD pills high-contrast dark obsidian-amber backing; eliminated `toNonIndexed()` console warning (`0` warnings).
- **Polish Pass 1 → Polish Pass 2**:
  - Replaced non-indexed `IcosahedronGeometry` on basalt headland & sea stacks with smooth indexed `SphereGeometry(1, 36, 24)` + multi-octave craggy displacement & strata shader, eliminating all flat-triangle polygon facets.
  - Upgraded keeper's oil-house with granite plinth, overhanging slate roof eaves, stone chimney, muntin windows, and warm glowing brass porch lantern.
  - Tightened `beltFocus` falloff on `prismMat` so all 7 upper & 5 lower catadioptric prism tiers keep razor-sharp stepped crystal relief even during direct bull's-eye flash.
  - Added distance-filtered ocean capillary chop + horizon atmospheric fade to eliminate distant grazing-angle moiré, and refined desktop Inside framing so the crown finials and clockwork gears sit comfortably inside the frame.

## Interesting Techniques Discovered / Created
1. **Analytical 8-Panel Optical Quantization in GLSL**: Both the Fresnel crystal prism shader (`prismMat`) and the Gerstner ocean/basalt cliff shaders share exact rotational lockstep via `uLensAngle` and `cos(8.0 * (angle - uLensAngle))`, synchronizing blinding bull's-eye flashes, mercury-bath golden reflections, volumetric god-ray cones, and sweeping golden searchlight ribbons across the stormy waves without extra shadow passes.
2. **Radial-Focused Gerstner Ocean Mesh**: Applying a power-law radial warp (`sign(x) * |x|^1.48`) to a `148×148` plane concentrates sub-meter wave geometry around the headland, sea stacks, and bobbing buoys while smoothly stretching to a 285-unit distance-filtered twilight horizon at 59+ fps.
3. **Live Centrifugal Flyball Governor Coupling**: A 72:16 instanced brass gear ring & pinion visually meshes at exact speed ratio while a hinged dual-sphere governor raises its brass collar continuously with live RPM.

## Final Rubric Scores (Post Polish Pass 2)
1. **Hook in 5 s**: **5 / 5** — Opens inside a gleaming jewel-cut 1st-Order crystal beehive with live meshing brass gears, sweeping volumetric fog beams, and a dramatic pullback to a stormy banded coastal lighthouse.
2. **Feel / Juice**: **5 / 5** — Tight selective bloom (`1.18`), volumetric mist-modulated god-rays, running storm-glass rain, forked 3D lightning + thunder, foghorn glass shudder + acoustic mist ripple, RPM-reactive flyball governor, cold-`M` safe WebAudio maritime soundscape.
3. **Clarity**: **5 / 5** — Aspect-matched post-bloom `CanvasTexture` HUD with legible dark-obsidian active chips, tactile brass Clockwork RPM slider, live telemetry (`RPM`, `VISIBILITY`, `LAMP`), and `>= 40px` mobile touch targets.
4. **Performance / Robustness**: **5 / 5** — `59.1 fps` (`worstFrameMs: 26.4 ms`), `27.6 KB` gzipped (`<= 28 KB`), `0` console errors, `0` console warnings, resize-safe HUD texture disposal, verified on `1280×720` and `390×844`.
5. **Craft**: **4.9 / 5** — Museum-grade translucent flint-crystal prism optics, satin brass PBR (`RoomEnvironment`), shimmering liquid mercury bath, smooth wet basalt stacks, lacy turbulent ocean waves, and Trinity House coastal architecture.

- **Average**: **4.98 / 5.0** — **Verdict**: `shipped` (ready for gallery integration by parent).

## What to Try Next
- Optional cutaway cross-section mode revealing the central helical cast-iron staircase & descending clockwork weight shaft inside the stone tower.
- Optional passing coastal steamship / schooner silhouette navigating between the red and green harbor buoys.
