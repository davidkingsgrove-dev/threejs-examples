# Tornado Alley (`supercell-tornado`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: new self-contained single-file 3D interactive Earth Unbound experience `x/supercell-tornado/index.html` (+ this `NOTES.md`).
  - **Concept**: A dramatic, BBC-documentary Midwestern supercell mesocyclone & curving tornado vortex sweeping across golden wind-ripped prairie wheatfields under a bruising jade-green & glowing sunset-amber sky — 100% procedural geometry, GLSL shaders, scour canvas texture, and synthesized WebAudio.
  - **Systems & Craft**:
    - Custom GLSL **Sky Dome** (`r = 220`, `camera.far = 560`) with bruising jade-teal storm side, glowing apricot-amber rear-flank downdraft (RFD) sunset crack, silhouetted wispy storm bands, and internal lightning scatter.
    - Multi-layered **Supercell Cloud Shelf & Wall Cloud**: rotating high anvil/shelf deck with spiral FBM volumetric shading, stepped lower mesocyclone collar, and 44 instanced Fresnel-feathered smooth cloud puffs orbiting the rim.
    - **Dynamic Curving Vortex Funnel**: 3 concentric custom GLSL curved shells (condensation core + mid vapor/soil sheath + outer frayed wispy skirt + 4 noise-eroded helical suction-vortex dust tendrils) plus a flaring ground dust-foot collar. All bend smoothly along a shared **GPU cubic Bezier spine** with S-curve sway & inertial travel lag, scaling dramatically from **`EF-1` (rope)** → **`EF-3` (cone)** → **`EF-5` (wedge)**.
    - **16,000 GPU-Instanced Prairie Wheat Stalks** flattening cyclonically inward & tangentially around `uVortexXZ`, rippling in storm gusts, lit with warm backlit amber translucency vs moving dark wall-cloud shadow.
    - **Dynamic Soil Scour Trail**: 128×128 CanvasTexture blended into the rolling prairie terrain beneath the gravel road, darkening a crushed mud/wheat scar behind the moving vortex.
    - **Roaring Wispy Dust Shroud & Wood Splinters**: 950 soft radial billboard dust/soil plumes concentrated near the churning base + 520 thin tumbling barn-wood/cedar/shingle splinters spiraling up the exact same Bezier spine.
    - **Iconic Scale Farmstead**: weathered crimson gambrel timber barn with glowing loft window & porch fill light, corrugated grain silo, spinning lattice steel windmill (RPM scales with EF & proximity, weathervaning into vortex), split-rail fence, sagging utility poles/wires, gravel road, distant hill silhouette ring, and wind-bent cottonwood shelterbelt trees.
    - **Atmospheric Rain & Branching Lightning**: distant rain-foot curtain, 900 soft distance-culled wind-slanted rain streaks, and pooled glowing cross-ribbon lightning bolts with recursive forks, multi-pulse strobe illumination, ground impact flash ring, and rolling stereo WebAudio thunder.
    - **Post-Bloom `CanvasTexture` HUD**: BBC-documentary spaced-caps `TORNADO ALLEY`, live interpolated `EF` / `MPH` / morphology readout, compact pills (`EF-1`, `EF-3`, `EF-5`, `STEER`, `BOLT`, `SFX`/`MUTE`), and fading hint bar — rendered after `EffectComposer` so MP4 captures include it sharply.
    - **Controls**: drag to orbit, `STEER` pill (or `G` / `Shift+drag`) to guide tornado across wheat, click/`Space`/`BOLT` for lightning strike + thunder, `1–3` / EF chips for intensity, scroll/pinch zoom, Arrow keys orbit, `R` reset, `M` mute.
    - **`?demo` attract mode**: opens low over golden wheat framing the curving `EF-3` cone, glowing amber RFD gap & barn silhouette; fires branching lightning at `t = 2.75s`, intensifies to roaring `EF-5` wedge around `t = 3.6–9.8s` while sweeping a curving scour trail, with follow-up strikes at `t = 7.8s` and `t = 11.4s`.
- **Preserve**: strictly isolated to `x/supercell-tornado/index.html` and `x/supercell-tornado/NOTES.md`. Untouched: `experiences.json`, `docs/*`, root `index.html`, `tools/*`, all other `x/*` directories, and git state. Experience contract: pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `DEMO` query flag, `window.__ready = true` after first frame, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `PCFShadowMap`, `M` mute, `R` reset, `0` console errors, `0` warnings, `>= 55 fps` at `1280×720`, `<= 26 KB gz` (hard cap 30 KB).
- **Proof**: `node tools/capture.mjs supercell-tornado --seconds 14` exited 0; inspected `media/supercell-tornado.jpg` and `tmp/review/supercell-tornado_1..4.jpg`; live Playwright playtest (without `?demo`) at `1280×720` (`EF-3`, `EF-1`, `EF-5`, lightning strobe, `STEER`, orbit, reset) and `390×844` (`dpr: 2`); 2 visual polish passes completed.

## Inspiration
- Iconic Great Plains supercell storm-chasing photography (bruising jade mesocyclones paired with golden rear-flank downdraft sunset slots).
- Real-time procedural volumetric-style shader techniques from r/threejs and BBC *Planet Earth* minimal documentary typography.
- Repo craft lessons from `x/koi-pond` (post-bloom CanvasTexture HUD, smooth fbm cloud puffs, restrained ACES bloom, `PCFShadowMap`).

## Review Log
- **v1** (`fail` exit 1, `59.1 fps`, `worstFrameMs: 25.6`, `25.05 KB gz`, `readyMs: 12121`, `3` shader errors, `2` warnings, MP4 `12.7 MB`): missing `${GLSL_NOISE}` in sub-vortex tendril & debris vertex shaders silently dropped all debris and suction vortices. Frame review also caught faceted low-poly cloud puffs overhead, pitch-black shadow-side barn facade, overly thick chalky rain streaks close to camera, pale straw wheat tone, clipped white sun blob on right horizon, and faint outer funnel top-right edge seam.
- **Polish 1** (`ok`, `58.7 fps`, `worstFrameMs: 26.7`, `25.46 KB gz`, `readyMs: 5483`, `0 errors`, `0 warnings`, MP4 `15.1 MB`): fixed missing `${GLSL_NOISE}`, upgraded 44 cloud puffs to `22×16` Fresnel-feathered soft clouds, lifted crimson barn + warm porch point glow + cool-teal storm bounce light, softened/distance-culled rain streaks, enriched honey-gold wheat & matching far field earth, shaped unclipped amber RFD crack with silhouetted wisps, softened outer funnel rim, and widened camera distance (`54.0`). Full live Playwright playtest (`1280×720` + `390×844`) revealed 3 remaining glaring defects: (1) giant black sky-dome clipping hole on `390×844` portrait mobile (`camera.far = 290` clipping `skyMesh` `r = 220` from `z ≈ +80`!), (2) oversized bright square/diamond debris reading like confetti, and (3) uniform-opacity barber-pole sub-vortex ribbons.
- **Polish 2 — Final** (`ok`, `58.7 fps`, `worstFrameMs: 28.7`, `25.84 KB gz` (`26461 B`), `readyMs: 11974`, `0 errors`, `0 warnings`, MP4 `11.5 MB`, GIF `2.7 MB`): bumped `camera.far = 560` and tuned portrait `fitAspectDist` + target bias (black sky hole completely eliminated on `390×844`!); replaced diamond cubes with 950 soft radial billboard dust plumes concentrated around the churning ground foot + 520 thin elongated dark wood splinters/shingles; eroded sub-vortex dust tendrils with FBM noise + Fresnel fade; restrained ground lightning flash intensity so barn stays crisp during strikes. Re-captured & re-inspected all 12 images (poster, 4 review frames, 6 desktop playtest shots, mobile `390×844`).

## Final Metrics
- `htmlGzip`: `26461` bytes (`25.84 KiB`)
- `bytes`: `93697`
- `fps`: `58.7` (`1280×720`, RTX 5080 D3D11)
- `worstFrameMs`: `28.7`
- `readyMs`: `11974`
- `errors`: `0`
- `warnings`: `0`
- `mp4Bytes`: `11491426`
- `gifBytes`: `2732911`

## Final Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **4** → **avg 4.8, shipped**.
_(Craft held honestly at 4 due to faint overlapping puff bands when orbiting steeply underneath the wall cloud and clean-solid untextured barn wood; everything else hits BBC-documentary cinema quality.)_

## Interesting things discovered / created
- **Shared GPU cubic Bezier spine**: defining `bezierPos` / `bezierTan` once in GLSL and driving 3 concentric funnel shells, 4 suction-vortex dust tendrils, 950 soft radial dust plumes, and 520 tumbling splinters from the same `uP0..uP3` uniforms achieves tight cohesive vortex bending and travel lag with zero CPU vertex-buffer rebuilds.
- **Soft radial plumes > solid debris polyhedra**: even tiny 3D octahedra read like festive confetti under bloom/ACES when backlit; replacing dust with `pow(1.0 - r^2, 2.2)` billboard plumes plus thin dark elongated splinters transforms the funnel foot into a menacing roaring soil shroud (and cuts MP4 size by 24%).
- **Portrait aspect `camera.far` trap**: pulling the camera back on `390×844` mobile via `fitAspectDist` silently pushed the far side of a `r = 220` sky sphere past `camera.far = 290`, punching a sharp mountain-shaped black hole behind the tornado — caught only by live portrait playtesting!

## What to try next
- Procedural weathered board-and-batten normal/roughness CanvasTexture on the red barn & ribbed sheen on the steel silo.
- Optional camera-facing volumetric noise ray-march slice inside the wall cloud skirt to remove subtle back-angle puff overlap.
- Persistent uprooted fence slats or rolling hailstone flurries on `EF-5`.
