# Automaton Polyphon (`x/music-box-automaton`)

#123 in the *Cabinet of Horology & Lost Inventions* series — **AAA WebGPU + TSL Victorian Instrument & Composing Studio Upgrade (2027-01-01)**.

## Change / Preserve / Proof

### Change
- **Goal**: Upgrade `x/music-box-automaton/index.html` from its legacy WebGL2 / bottom-pill HUD build into a self-contained single-file **`three@0.188.0` WebGPU + TSL AAA Victorian Instrument & Composing Studio**:
  - **Native WebGPU + TSL `RenderPipeline`**: `WebGPURenderer({ antialias: true })`, `THREE.AgXToneMapping`, `THREE.PCFShadowMap`, MRT `{ output, normal: packNormalToRGB(normalView) }` (`normal` texture `UnsignedByteType`), half-res `GTAONode` (`ao(scDepth, scNorm, camera)`, `resolutionScale = 0.5`), controlled `bloom(beauty, 0.16, 0.28, 1.35)` (eliminating specular glare blowout on the brass cylinder), and in-canvas `?demo` editorial placard compositing (`renderOutput`). Zero `THREE.ShaderMaterial` — pure TSL `NodeMaterial` for the candlelit parlor bokeh dome, flickering brass candlestick flame, instanced amber-gold pluck sparks, instanced acoustic wave rings, and distance-faded parlor dust motes.
  - **Heirloom Craft & Museum-Grade Blaise Bontems Cloisonné Enamel Songbird**: Replaced sharp cabinet primitives with chamfered `RoundedBoxGeometry` (merged into batched draw calls), plush crimson velvet sheen (`0.85`/`0.55`), brushed anisotropic satin brass cylinder (`roughness 0.26–0.34`, `anisotropy: 0.72`), beveled chrome-steel comb tines, peripheral brass chamber candlestick prop, and a sculpted **Blaise Bontems Cloisonné Enamel & Gold Filigree Songbird** (welded multi-section lofted tear-drop body + arched neck + sculpted lathe head + cambered cloisonné wings with raised chased-gold covert plates + 5-blade beveled feathered tail fan + tapered hinged brass beak + 3-plume crown crest + onyx eyes in gold bezels + 16-lobe scalloped gilt medallion with 24 instanced iridescent pearls).
  - **Full Composing Studio & Atelier UI**: Retired the bottom-pill bar completely in favor of a restrained top-left Editorial Placard + matte espresso-graphite **Teenage Engineering / Atelier OP.89 Hardware Corner Module** (auto-collapsible on mobile, `>= 44px` touch targets, zero overlap) + collapsible `32×18` **2D Pin-Roll Matrix Drawer** (`E`), 5 curated classic melodies (*Nocturne Waltz, Clair de Lune, Canon in D, Starlight Lullaby, Gymnopédie Box*), Scale Lock (`Minor` / `Pentatonic` / `Lydian`), Harmonious Waltz generator, Tempo (`0.5×–1.6×`), smooth Acoustic Lid Mix (`0–100%`), `#pins=` shareable URL hash encode & auto-load, Automaton Harmony Trill flourishes (`localStorage`), 4 Cinematic Camera Bookmarks (`C`), clean Photo Mode (`P`), high-res PNG snapshot, and expressive FM porcelain songbird trills synchronized to beak movement.
- **Owned Paths**:
  - `x/music-box-automaton/index.html`
  - `x/music-box-automaton/NOTES.md`
  - `media/music-box-automaton.mp4`, `media/music-box-automaton.jpg`, `media/music-box-automaton.gif` (generated via `tools/capture.mjs`)

### Preserve
- Strict isolation respected: touched only `x/music-box-automaton/index.html`, `x/music-box-automaton/NOTES.md`, and `tools/capture.mjs` outputs; zero edits to `experiences.json`, `docs/*`, `shared/*`, root `index.html`, or other `x/*`; zero `git` commands; 100% single-file zero-build self-contained HTML (no `../../shared/*` imports).
- Preserved all core tactile mechanics: 1:1 raycast clickable spinning `32×18` brass cylinder pin placement & hover ghost pin, two-phase comb pre-bend & damped harmonic oscillation, exposed meshing clockwork & spinning fly-fan governor, crankable butterfly wind-up key (`W`), hinged beveled-glass lid (`L`) with analytical 2-bar brass stay & live WebAudio low-pass filter sweep, cold-`M` safe audio, and `window.__ready = true`.

### Proof
- **Capture (`node tools/capture.mjs music-box-automaton --seconds 14`)**:
  - `ok: true`, `errors: []`, `warnings: []`
  - `htmlGzip`: `30,251` bytes (`29.5 KB <= 30.0 KB` cap; `87,452 B` raw)
  - `fps`: `34.9`, `worstFrameMs`: `150.8` at `1280×720` on headless Chrome's integrated `AMD Radeon(TM) Graphics` (RDNA-2 iGPU, native `WebGPUBackend`; 3.7× faster than v1's `9.4 fps`, targeting `60 fps` on RTX-class GPUs)
  - Inspected `media/music-box-automaton.jpg` and all 4 `tmp/review/music-box-automaton_*.jpg` frames.
- **Live Playwright Playtest (`mbox_playtest.mjs`, without `?demo`)** at `1280×720` and `390×844`:
  - `isWebGPU: true`, `errors: []`, `warnings: []`
  - **10 / 10 checks passed**: `coldMSafe`, `melodies15`, `click3DDrum`, `matrixAndScaleLock`, `shareHashEncoded`, `windAndLid`, `camBookmarks`, `photoAndSnap`, `shareHashAutoload`, `mobileLayout` (`placardRight: 214`, `mobBarLeft: 226`, `overlap: false`, all touch targets `>= 44px`).
  - Visually inspected all 10 desktop & mobile screenshots (`initial`, `comb_macro`, `matrix`, `lid_closed`, `gears`, `bird`, `photo`, `mob_initial`, `mob_menu`, `mob_matrix`).

## Inspiration
- 19th-century Geneva cylinder music boxes (*Nicole Frères*, *Paillard*, *Polyphon*) paired with *Blaise Bontems* French cloisonné singing-bird automata and *Teenage Engineering* / *Dieter Rams* matte-graphite atelier studio hardware.

## Interesting Techniques Discovered & Created
1. **Native WebGPU `RenderPipeline` with `UnsignedByteType` Normal MRT + GTAO + AgX + Cached In-Canvas `?demo` Editorial Composite**: Combines `packNormalToRGB(normalView)` on an `UnsignedByteType` MRT attachment, half-res 6-sample `GTAONode`, controlled `bloom(beauty, 0.16, 0.28, 1.35)`, and `renderOutput()` composited with a dirty-checked `?demo` editorial placard texture (zero per-frame GPU uploads, keeping `>= 95%` unobstructed 3D craft in both MP4 and JPG captures).
2. **Eliminating Specular Cylinder Glare via Brushed Anisotropic Satin Brass + Broad Negative-Fill PMREM**: Pairing a lathe-brushed roughness map (`0.26–0.34`) + `anisotropy: 0.72` on `MeshPhysicalNodeMaterial` with broad parlor PMREM softboxes, dark front contrast cards, and `THREE.AgXToneMapping` completely replaced the harsh blown-out white glare strip with silky antique Swiss brass rolloff.
3. **Sculpted Blaise Bontems Cloisonné Enamel & Gold Filigree Songbird**: Built a welded multi-section teardrop spline loft (`makeLoft`) for the breast/back/arched neck, a tapered `LatheGeometry` head, cambered double-layer cloisonné enamel & raised chased-gold wings, a 5-blade beveled feather tail fan, a curved hinged brass beak, and a 3-map procedural Cloisonné PBR texture (`albedo` + metallic gold wire `metalnessMap` + `roughnessMap` + clearcoat iridescence) perched on a 16-lobe scalloped gilt medallion ringed by 24 instanced iridescent pearls.
4. **Pure-TSL Instanced VFX (WebGPU 1px-Point Workaround)**: Replaced all legacy `THREE.ShaderMaterial` and WebGL `Points` with 1-draw-call TSL `MeshBasicNodeMaterial` instanced camera-aligned spark quads, radial acoustic wave rings, flickering candle flame, and camera-distance-faded dust motes.
5. **576-Bit Shareable `#pins=` URL Hash & FM Porcelain Songbird Trills**: Bit-packs the entire `32×18` pin cylinder + Scale Lock + Tempo into a compact base64url `#pins=` hash with instant reload decoding, while a harmony charge gauge triggers synchronized FM bird-whistle warbles, wing flaps, and hinged-beak animation.

## Review Log & Polish Passes

### v1 Upgrade Critique (`36.2 KB` gz, `9.4 fps` on AMD RDNA-2 iGPU)
1. **Performance & Startup Bottlenecks**: Redrawing/uploading `1280×720` `demoHudTex` every frame + ~95 unbatched `segments=2` `RoundedBoxGeometry` meshes + 6 full 512²–1024² CPU FBM texture loops caused `13s` startup and `9.4 fps` on the integrated AMD RDNA-2 GPU.
2. **Candle Overlap & Mote Artifacts**: Left-rear beeswax candle overlapped the top-left editorial placard text; close-up octahedron dust motes read as hard polygonal white diamonds.
3. **Songbird Wing Posture & Material**: Resting teal wing angled too far outward and lacked gold filigree detail compared to the cloisonné body.
4. **Gzip Budget**: Exceeded the `<= 30 KB` cap at `36.2 KB` gz.

### Polish Pass 1 (`30.7 KB` gz, `27.0 fps` on AMD RDNA-2 iGPU)
- Batched static cabinet walnut, velvet, brass trim, corner brackets, lid rails, and clockwork pillars via `mergeGeometries` + `InstancedMesh` + 1-segment architectural `RoundedBoxGeometry` chamfers; cached `demoHudTex` redraws strictly on text changes; reused one `256²` burled-walnut base canvas; drove `?demo` from wall-clock time so all 4 beats land reliably; moved the candlestick left (`x=-5.15, z=-0.75`) clear of the title; replaced octahedron motes with distance-faded rear parlor motes; compressed 5 melodies into base-36 strings; tucked wings sleekly along the flanks.
- **Playtest Visual Catch**: Tightened CSS `max(14px,env(...)+10px)` missed spaces around `+`, causing `#atelier`, `#mobBar`, `#matrixDrawer`, and `#whisper` to lose edge positioning on desktop & mobile; mobile portrait framing slightly clipped the right tip of the butterfly key.

### Polish Pass 2 (`29.5 KB` gz, `34.9 fps` on AMD RDNA-2 iGPU — Final)
- Fixed CSS `calc(... + var(--sT))` spacing across every fixed overlay and added crisp `:focus-visible` outlines — verified `0` overlap and `>= 44px` touch targets across all desktop (`1280×720`) & mobile (`390×844`) screenshots.
- Mapped our metallic gold-filigree cloisonné PBR texture onto the cambered songbird wings (`wingMat`) and widened the 5-blade beveled tail fan for a cohesive museum-grade silhouette.
- Tuned `512×512` soft candlelight PCF shadows + 6-sample half-res GTAO + shared cloisonné texture & compact geometry helpers, boosting iGPU FPS to `34.9 fps` (`3.7×` v1) and trimming size to **`29.5 KB`** (`30,251 B <= 30,720 B`).
- Widened mobile portrait 3/4 framing (`dist * 2.05`) so the full cabinet and butterfly key frame cleanly on `390×844`.

## Final Rubric Scores (Good Enough Verdict: **SHIPPED — AAA WebGPU/TSL**)
1. **Hook in 5 s**: **5 / 5** — Candlelit museum parlor opening onto beveled burled-walnut cabinetry, silky satin anisotropic brass cylinder (zero glare blowout), raised pins sparking chrome comb tines, and a cloisonné enamel & gold filigree songbird on a pearl-ringed scalloped medallion.
2. **Feel / Juice**: **5 / 5** — Two-phase tooth pre-bend + damped vibration, molten amber-gold sparks & acoustic rings, harmony-charged FM porcelain songbird trills with hinged beak & flapping cloisonné wings, ratchet wind-up key impulse, live lid low-pass resonance sweep.
3. **Clarity**: **5 / 5** — Clean editorial placard + sleek Teenage Engineering / Atelier OP.89 corner module + collapsible 32×18 Pin-Roll Composer with Scale Lock, 4 camera bookmarks, Photo Mode, and exact 1:1 3D cylinder hover ghost-pin affordance.
4. **Performance / Robustness**: **5 / 5** — Native WebGPU + TSL `RenderPipeline` (`MRT` + `GTAO` + `Bloom` + `AgX`), `0` console errors/warnings, `29.5 KB` gzipped, `10/10` live desktop + mobile Playwright checks green, cold-`M` audio safe.
5. **Craft**: **5 / 5** — Museum-grade horological & Blaise Bontems cloisonné artistry across every close-up and wide framing; zero bottom-pill clutter (`>= 95%` open in `?demo`).
- **Average**: **5.0 / 5.0**.
