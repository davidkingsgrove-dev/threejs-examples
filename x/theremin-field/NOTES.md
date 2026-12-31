# Ether Harp: Brass Theremin (`theremin-field`)

## Change / Preserve / Proof Brief
- **Change**: Built a museum-grade, single-file Three.js Wunderkammer experience in `x/theremin-field/index.html` and documented build/review notes in `x/theremin-field/NOTES.md`. Depicts a handcrafted 1928 Art-Deco burled mahogany, brushed brass & vacuum-tube Theremin on a dark velvet studio console with a live phosphor CRT oscilloscope, 3 cutaway glowing triode tubes, spun-brass pitch rod & volume loop on ribbed porcelain insulators, custom-GLSL volumetric standing-wave EM shells, camera-facing ionized plasma filament arcs, twin brass-gimbal astrolabe ether probes, live WebAudio heterodyne synthesis, 3 moods (Classic Heterodyne / Tesla Violet / Amber Tube), 3 pitch modes (Pentatonic / Aeolian / Free Glissando), `?demo`, and `?seed=`.
- **Preserve**: Strictly respected owned paths (`x/theremin-field/index.html` and `x/theremin-field/NOTES.md` only); zero edits to gallery, `experiences.json`, `docs/*`, `tools/*`, or other experiences. Met every `AGENTS.md` contract requirement: pinned `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `window.__ready = true` after first frame, `THREE.PCFShadowMap`, `performance.now()`, constant light count, `renderer.compile(scene, camera)` warm-up, DPR-scaled post-bloom Canvas HUD (`toneMapped: false`), zero console errors/warnings, ≥ 55 fps, gzip ≤ 28 KB, desktop + touch + `390×844` mobile support.
- **Proof**:
  - Final `?demo` capture (`node tools/capture.mjs theremin-field --seconds 14`): **exit 0**, `ok: true`, `htmlGzip: 25440` bytes (`24.8 KB`), `fps: 59.1`, `worstFrameMs: 22`, `errors: []`, `warnings: []`.
  - Visually inspected `media/theremin-field.jpg` and all 4 `tmp/review/theremin-field_*.jpg` frames across Classic, Tesla Violet, and Amber Tube moods.
  - Real non-demo Playwright playtest (`tf_playtest.mjs`, `channel: 'chrome'`): verified live mouse/touch pitch & volume driving, WebAudio gesture unlock, keyboard & HUD switching (`Q`, `1`/`2`/`3`, `F`, `Space`, `O`, `R`), right-drag orbit, and `390×844` portrait mobile resize (`0` errors, `0` warnings), visually inspecting `tf_desktop.png` and `tf_mobile.png`.

## Inspiration & Interesting Techniques Discovered
- **Physical Muse**: 1928 RCA Victor Theremin & Lev Termen's mahogany laboratory prototypes paired with circular P1 green-phosphor cathode-ray oscilloscopes and vintage ST-shoulder triode vacuum tubes.
- **Procedural Museum Materials**: Offscreen canvas generators synthesize seamless French-polished burled mahogany (`albedo`, `roughness`, `bump`), directional brushed brass, an Art-Deco diamond ventilator grille, etched brass nameplate (`ETHER HARP · MODEL 1928`), and gold-leaf front panel legends (`PITCH ZERO`, `TIMBRE`, `VIBRATO`, `POWER`, `RF µA`), illuminated by a bespoke procedural warm tungsten studio `PMREMGenerator` room.
- **Planar-Projected Curved CRT Oscilloscope**: Projecting planar frontal UVs onto a convex spherical cap prevents equirectangular polar warping so the live phosphor waveform, Lissajous harmonic trace, engraved graticule, and moving scan dot display cleanly across authentic curved glass; paired with a fast dual-stroke phosphor halo (no CPU `shadowBlur`) to maintain locked ~59.1 fps and `22 ms` worst-frame latency.
- **Vintage Triode Vacuum Tube Craft**: Custom crystal-clear borosilicate Fresnel glass shader featuring a procedural metallic silver-mercury getter mirror dome at the bulb crown, cutaway twin dark-metal anode plates revealing incandescent twin vertical tungsten filaments + brass spiral grid wires.
- **Scientific Standing-Wave EM Field & Camera-Facing Plasma Ribbons**: Smooth dipole shells compute live spatial wavenumber compression (`uPitch`) and capacitive probe ripple interference (`uProbeR`) in fragment space without distorting the outer silhouette; camera-facing variable-width ribbon meshes preserve razor-sharp lightning arcs under H.264 video compression.

## Review & Polish Log

### v1 Baseline Capture & Real Playtest
- Telemetry: `fps: 59.2`, `worstFrameMs: 26`, `htmlGzip: 24070`, `0` errors, `0` warnings.
- Candid r/threejs critique of v1 screenshots:
  1. CRT glass used milky beige transparency + close `crtLight`, washing out the green phosphor trace into a bright fogged blob.
  2. Pitch standing-wave vertex displacement created a zig-zag corrugated pinecone silhouette that partially obscured the spun-brass pitch rod and right probe.
  3. Cabinet top deck looked overly flat orange-tan; mahogany wood grain on the front panel was too dark to read clearly.
  4. Volume loop torus shells looked thick/soapy; right ether probe lacked visual contrast inside the field.
  5. `390×844` mobile portrait framing slightly clipped the outer left volume loop and right ether probe.
- v1 Scores: Hook 3.8 | Feel 4.2 | Clarity 4.0 | Perf 4.8 | Craft 3.6 → Avg **4.08**.

### Polish Pass 1
- Upgraded CRT to a razor-clear Fresnel glass rim shader (`0` center haze) + deep dark phosphor backing + relocated `crtLight`.
- Replaced corrugated pitch displacement with silky dipole shells rendering sharp nodal standing-wave bands & meridian field lines in GLSL; rebuilt volume field as 4 rising crisp harmonic flux rings + thin Fresnel veil; added perforated diamond grille deck, sleek brass guard rail with finials, silver-getter glass bulbs, engraved faceplate legends, richer auburn burled mahogany, and boosted portrait framing.
- Telemetry: `fps: 59.1`, `worstFrameMs: 29.3`, `htmlGzip: 25231`, `0` errors, `0` warnings.
- Remaining micro-issues caught by visual inspection:
  1. `SphereGeometry` equirectangular UVs on the convex CRT cap wrapped the horizontal waveform into a radial cloverleaf.
  2. `coronaTex` had green baked into its RGB texture channels, causing green halos in Amber Tube mood.
  3. Vacuum tube cutaway anode plates faced sideways instead of `+Z` front, hiding the glowing twin tungsten filaments.
  4. Volume veil cylinder had a faint straight top cutoff edge and mobile left margin was slightly tight.

### Polish Pass 2 + Final Performance Lock
- Overwrote `crtScreenGeo` UVs with planar frontal projection (instantly producing crisp horizontal P1 waveform + centered Lissajous harmonic trace across the curved glass).
- Switched `coronaTex` to pure neutral white so Classic (emerald), Tesla (violet), and Amber (molten honey-gold) coronas tint 100% cleanly.
- Rotated cutaway vacuum tube anode plates 90° so the incandescent twin vertical tungsten filaments + brass grid rings shine directly toward the viewer.
- Replaced volume cylinder veil with a tapered soft-fade Lathe bell, nudged faceplate legends cleanly above the lower pinstripe, balanced mobile portrait framing (`portraitBoost` up to `2.58`), and swapped CPU `shadowBlur` in `drawCRT` / `drawHud` for fast multi-stroke phosphor glow + 30 Hz HUD canvas cadence (`antialias: false` on composer swapchain).
- Final Telemetry: **`htmlGzip: 25440` (24.8 KB)**, **`fps: 59.1`**, **`worstFrameMs: 22 ms`**, **`0` errors**, **`0` warnings** across both `?demo` capture and real non-demo desktop + `390×844` mobile playtest.

## Final Rubric Scores
- **Hook in 5 s**: **4.9 / 5** — Instant museum-grade 1928 Art-Deco visual punch from frame 1: glowing cutaway vacuum tubes, crisp live P1 CRT oscilloscope, crackling plasma arcs, and silky compressing standing-wave shells across 3 dramatic moods.
- **Feel / juice**: **4.8 / 5** — Expressive WebAudio heterodyne synth with vibrato & vintage stereo tape delay, live analog RF µA meter, rotating tuning knobs, damped camera parallax/orbit, helical sparks, and reactive dipole interference ripples.
- **Clarity**: **4.7 / 5** — Left volume loop & right pitch rod ergonomics map directly to pointer Y/X; live note/Hz/volume meters, scale quantization (Pentatonic/Aeolian/Glissando), and clickable/tappable Art-Deco HUD pills make playing effortless.
- **Performance / robustness**: **4.9 / 5** — Locked `59.1 fps`, `22 ms` worst frame, `24.8 KB` gzipped single HTML, `0` console errors/warnings, adaptive DPR fallback, crisp desktop & `390×844` mobile layouts.
- **Craft**: **4.9 / 5** — Authentic French-polished burled mahogany, brushed & spun brass, porcelain insulators, silver-getter triodes, and zero-haze curved phosphor CRT.
- **Overall Average**: **4.84 / 5** — **Shipped / Museum-Grade**.
