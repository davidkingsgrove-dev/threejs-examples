# Flora Forge (`flora-forge`) — Notes

A Victorian glass-and-brass **Botanical Conservatory Diorama** where living procedural trees, veined foliage, multi-petal blossoms, and glowing bioluminescent willow fronds grow in real time toward a movable volumetric golden **Sun-Lamp**.

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Created `x/flora-forge/index.html` and `x/flora-forge/NOTES.md`.
- **Preserve**: Strict parallel-run isolation — untouched `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` folders. Adheres to every Experience Contract rule (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `THREE.PCFShadowMap`, outward bottom→top `LatheGeometry` profiles, zero `#ifdef USE_INSTANCING_COLOR` frag-shader reliance, high-threshold tight `UnrealBloomPass` + `OutputPass`, post-bloom `CanvasTexture` HUD with mobile wrapping, `?demo` 3-act attract mode starting 65%-grown on frame 0, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `M` mute WebAudio silent in `?demo`).
- **Proof**:
  - Verified ES module JavaScript syntax cleanly via `node --check` (0 syntax errors).
  - Verified single-file gzipped payload: **24,672 bytes (24.1 KB gzip)** (`76,337` bytes raw), well below the 26 KB target.
  - Ready for coordinator capture (`node tools/capture.mjs flora-forge --seconds 14`), interactive desktop/mobile playtest (`1280×720` & `390×844`), and visual review/polish passes.

## Inspiration & Design Notes
- Victorian glasshouse conservatories (Kew Palm House wrought-iron vaults, brushed-brass astrolabe lamps, carved limestone botanical plinths).
- Real-time phototropic L-system / recursive space-bending growth engines inspired by r/proceduralgeneration & r/threejs living bonsai/flora shaders.
- Tactile single-gesture interaction: grab and drag the suspended golden Sun-Lamp (or click anywhere in the conservatory space) to cast live sweeping shadows, volumetric god-rays, and immediately steer new flowering shoots toward the light.

## Key Techniques (v1)
1. **Dynamic Single-Draw-Call Curved Branch Skeleton**: Pre-allocated dynamic `BufferGeometry` (`MAX_SEGS = 480`, 3-ring Bezier-curved tapered tubes with mathematically verified right-handed `N × B = T` outward normals and overlapping parent collars) updated incrementally as shoots grow frame-by-frame, textured with procedural furrowed bark, bump map, and glowing Biolume sap-vein emissive map.
2. **GPU-Instanced Veined Foliage, 5-Petal Blossoms & Hanging Fronds**: Three bespoke procedural 3D botanical geometries (`leafMesh` up to 2,600, `blossomMesh` up to 2,000, `vineMesh` up to 420) with elastic `easeOutBack` bloom unfurling, custom vertex-shader breeze/pendulum sway, backlit subsurface sunlight glow, and dedicated custom `ShaderMaterial` for glowing molten-gold Orchid throats & HDR cyan-violet Biolume fronds.
3. **4 Curated Genomes + Live DNA Mutation (`X`)**: `1 SAKURA` (golden morning cherry blossoms & fluttering 3D petals), `2 BANYAN` (emerald tropical canopy & hanging golden aerial vines), `3 ORCHID` (royal twilight crimson-magenta & molten-gold oversized exotic blooms), and `4 BIOLUME` (starlit midnight glasshouse with weeping cyan-violet willow tendrils & fireflies).
4. **Camera-Safe Grand Conservatory Framing**: `R_DOME = 21.5` wrought-iron vaulted glasshouse with dynamic portrait FOV/distance coupling (`390×844` mobile & `1280×720` desktop) so camera orbit always stays inside the conservatory arches with zero foreground pillar occlusion.

## Review Log
- **v1** (`59.1 fps`, `worstFrameMs: 24.7 ms`, `23.4 KB gzip`, `0 errors`, `0 warnings`):
  - Strong Victorian glasshouse dome, brass astrolabe Sun-Lamp + volumetric sunbeam cone, mossy plinth, and mobile `390×844` layout.
  - Critique for Pass 1: (1) `BIOLUME` center canopy clipped to white-cyan from dense overlapping willow strands & high emissive; (2) falling petals read as square confetti and branch silhouettes (especially `ORCHID`) were too narrow/vertical, with the ~5.6s poster catching `ORCHID` mid-growth; (3) high-contrast checkerboard floor competed with the tree and perimeter stone urns looked empty.
- **Polish Pass 1**:
  - **Tamed `BIOLUME` blowout & preserved trunk legibility**: Lowered Biolume `vineGlow` (`1.72 → 0.96`) and `blossomGlow` (`1.54 → 0.88`), shifted palette to deep saturated electric cyan/sapphire/violet (`#0cbce8`, `#5c48ff`, `#983cff`) with `bloomThr: 1.09` / `bloomStr: 0.29`, and restricted weeping willow fronds to outer arching boughs (`r >= 0.82`, 1 frond per twig) so the glowing sap-veined dark trunk reads cleanly inside the luminous curtain.
  - **Sweeping asymmetric bonsai silhouettes & shaped botanical petals**: Widened primary divergence ~22–28% across all 4 genomes (`SAKURA 0.78`, `BANYAN 0.90`, `ORCHID 0.74`, `BIOLUME 0.84`), added two asymmetric low character boughs + S-curved trunk sweep, replaced square planes with custom curved 3D teardrop petals (`makePetalGeo()`, softer opacity `0.78`), pre-seeded ~34% trunk/boughs on interactive species switches, and retimed `?demo` (`ORCHID` at `t = 4.0s`, `0.74` pre-grown) so the ~5.6s poster captures a dramatic ~90%-grown blossoming canopy.
  - **Refined conservatory floor, brass inlays, fern urns & smooth moss**: Replaced stark checkerboard with honed warm Victorian travertine stone (~65% lower contrast) inlaid with flush concentric & radial brushed-brass strips, populated all 6 perimeter classical urns + plinth root flare with arching emerald fern rosettes, and smoothed soil moss cushions.
  - Pending coordinator re-capture & final verification.


## Coordinator Verification & Final Rubric (Polish Pass 1 — Shipped Candidate)
- **Final Capture (`node tools/capture.mjs flora-forge --seconds 14`)**: exit 0 · `ok: true` · **`fps: 59.0`** · **`worstFrameMs: 21.7`** · `w: 1280, h: 720` · **`htmlGzip: 24625` (24.0 KB)** · `mp4Bytes: 5200371` · `gifBytes: 1941775` · `errors: []` · `warnings: []`.
- **Live Interactive Playtest (without `?demo`)**: `1280×720` desktop and `390×844` mobile portrait passed with `errors: []`, `warnings: []` across movable Sun-Lamp steering, species switches (`SAKURA`, `BANYAN`, `ORCHID`, `BIOLUME`), `Space` regrow, orbit drag, and `M` mute.
- **Final Scores**: Hook **5** · Feel/juice **5** · Clarity **5** · Performance/robustness **5** · Craft **5** → **Average 5.0 / 5.0 (shipped, parallel-isolated)**.

## Manifest Entry (Ready for Integration)
```json
{"id":"flora-forge","title":"Flora Forge","blurb":"Victorian glasshouse & real-time phototropic L-system bonsai: steer a volumetric Sun-Lamp, cross-breed DNA & glow midnight biolume.","tags":["procedural","ai","botanical","3d","shader","audio","interactive"],"status":"shipped","date":"2026-12-30","kb":24.0,"fps":59.0}
```
