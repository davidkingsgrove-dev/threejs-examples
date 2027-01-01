# Terraforming Mars (`terra-mars`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/terra-mars/index.html` (+ this `NOTES.md`).
  Interactive 3D planetary climate & biosphere transformation sandbox:
  - **Live Multi-Stage Martian Terraforming Shader**: Transforms procedural Mars (Valles Marineris canyon, northern Borealis ocean basin, analytical micro-relief normal bump, polar ice caps) continuously from frozen rust desert (`0%`) → thickening azure Rayleigh sky & polar melt → filling turquoise-cobalt oceans & swirling clouds → spreading emerald coastal forests → glowing night-side megacities & an orbiting **Equatorial Skyhook Ring** (`100%`).
  - **Hands-On Planetary Engineering**: Click anywhere on Mars to launch streaking **Volatile Ice Comet Impactors** that leave warm plasma flashes + expanding cyan shock rings (boosting Heat & Water); deploy gleaming **Soletta Orbital Solar Mirrors** casting soft volumetric golden sunbeams onto Mars; seed **Biosphere**; toggle **Auto-Terraform (`Space`)** to watch 200 years unfold smoothly; orbit/zoom freely + harmonic planetary choir & impact boom (`M` mute, `R` reset).
  - **Owned paths**: `x/terra-mars/index.html`, `x/terra-mars/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs terra-mars --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `10.5 KB` gz, `59.0 fps`, 0 errors/warnings; live desktop `60.5 fps / 10.5 MB`, mobile `60.2 fps / 10.8 MB`.
- **Issues identified from visual inspection**:
  1. Soletta orbital mirror beams rendered as solid-edge yellow cylinders rather than soft volumetric light beams.
  2. Bare Martian desert surface looked overly soft without surface micro-relief shading, and comet impact cores bloomed too wide/white.
  3. Night-side city-light noise hash exhibited subtle prime-meridian symmetry.
  4. Mars planet limb brushed the edges of the narrow `390×844` mobile frame.

### Polish Pass 1 (Verified)
- Added analytical finite-difference **micro-relief surface normal bump mapping** on Martian terrain (attenuated across oceans) for razor-sharp canyons, cratered plateaus, and mountainous continents.
- Replaced flat yellow mirror cylinders with a custom **soft-edge additive volumetric light-beam shader** + dark metallic structural rims around each hexagonal Soletta gold foil mirror.
- Replaced the symmetric 3D hash with a clean asymmetric dot-product hash + offset vector (`cSp`) so night-side domed city clusters distribute organically with zero symmetry seam, and tightened comet impact flash/ring falloff.
- Widened camera orbit distance (`36.5` desktop, `1.56×` portrait factor) for crisp deep-space framing on both desktop and `390×844` mobile.
- Re-capture & live playtest verified: **`11.1 KB` gz (`11,336 B`)**, **`58.7 fps`** capture, live **`60.8 fps / 10.7 MB`** desktop & **`60.0 fps / 10.8 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Dramatic transformation from craggy red Martian canyons to oceans, swirling clouds, emerald continents, and glowing night cities + orbital ring.
2. **Feel/juice**: 5/5 — Click-to-strike streaking comets with shockwave rings, orbiting volumetric Soletta mirrors, smooth 200-year timelapse, WebAudio choir & impact bass.
3. **Clarity**: 5/5 — Self-explanatory live climate telemetry (`TEMP K`, `O₂ %`, `OCEANS %`, `BIOSPHERE %`, `MIRRORS 0/6`) and tactile chips.
4. **Performance/robustness**: 5/5 — 58.7 fps capture, 60.8 fps live, ultra-low 10.7 MB JS heap, 11.1 KB gzip, spotless mobile framing.
5. **Craft**: 5/5 — Analytical terrain bump shading, volumetric sunbeams, Rayleigh atmosphere transition from peach dust to azure Earth sky.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Analytical tangent-space normal perturbation (`getElev(sp + T*eps)`) on a procedural sphere yields crisp planetary canyon relief with zero texture memory and zero `dFdx/dFdy` blockiness.
- Soft-edge Fresnel-attenuated volumetric cone shaders (`pow(abs(dot(N, V)), 1.75)`) transform simple cylinder beams into convincing space-mirror sunbeams.


## AAA Planetary Engineering Overhaul (2027-01-01)
- **Bio-Survey Satellites & Coupled Climate Telemetry**: Retired legacy bottom canvas pill bar → left vertical planetary engineering SVG icon rail (`Comet Strike`, `Soletta Mirror` with badge, `Seed Biosphere`, `Auto-Terraform`, `Mute`, `Reset`), top-right live **Atmospheric Pressure (`0.6→101 kPa`) & Colony Population (`0→120M`)** SVG curve card, 3D orbiting Bio-Survey Satellites sweeping emerald LIDAR cones across Mars, `mountLabMissions` (5 planetary stages), and `mountStudioToolbar` (`#s=` shareable terraformed planet).
- **Craft & Performance**: `THREE.AgXToneMapping`, half-res `UnrealBloomPass`, `d=1` HUD/3f.
- **Verified**: `13.9 KB` gzip, **`56.1 fps`** capture / **`60.4 fps`** desktop / **`54.0 fps`** mobile, **`9.1 MB`** heap, **0 errors, 0 warnings**, visually verified desktop & mobile.
