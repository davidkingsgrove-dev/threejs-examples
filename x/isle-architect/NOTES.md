# Isle Architect (`isle-architect`) — Notes

An interactive, zero-asset **Townscaper-inspired AAA coastal town builder & autonomous AI Master Architect** in a single HTML file: click-to-grow Mediterranean cliffside villages on a gently warped organic hex lattice, rendered with **`THREE.AgXToneMapping`**, structured procedural PMREM IBL, chamfered **`RoundedBoxGeometry`** architecture, true **3D depth-parallax interior window rooms**, curved billowing canvas sailboats, circling gulls, warm harbor dock lanterns, a Krea/Runway **`Lucide`** floating icon rail, real **Undo/Redo** history, **5 Coastal Mayor Commissions**, and full gallery platform integration (`gallery-bridge.js`, `studio-capture.js`, `lab-missions.js`).

## Brief (Change / Preserve / Proof)
- **Change (owned paths)**: Upgraded `x/isle-architect/index.html` and updated `x/isle-architect/NOTES.md` for the AAA End-to-End Overhaul.
- **Preserve**: Strict parallel-run isolation — untouched `experiences.json`, `docs/*`, `shared/*`, `tools/*`, and all sibling experiences; zero `tools/capture.mjs` or `git` invocations. Preserved every Experience Contract requirement (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` 14s attract mode, `window.__ready = true`, mouse + keyboard + touch, resize-safe, `pixelRatio <= 2`, `M` mute, `R` reset, zero `PCFSoftShadowMap`, 0 errors, 0 warnings, `<= 29.5 KB` gzip).
- **Proof**:
  - Module syntax: `node --check` on extracted `<script type="module">` exited **`0`**.
  - Own-code size: **`81,376` bytes raw (`79.47 KB`)**, **`29,935` bytes gzipped level 9 (`29.23 KB`, under `29.5 KB` cap)**.
  - Static compliance: `AgXToneMapping` active, `PCFShadowMap` active (zero `PCFSoftShadowMap`), bloom threshold **`1.16`** (`>= 1.12`), `RoundedBoxGeometry`, `lucide@0.469.0`, `gallery-bridge.js`, `studio-capture.js`, `lab-missions.js`.
  - Live headless Chrome Playwright verification across 4 suites (`demo-1280x720`, `play-1280x720`, `share-hash-restore`, `play-390x844`): **0 console errors, 0 warnings**, `?demo` completely unobstructed (`railVisible: false`, `zzCount: 0`), Undo (`Ctrl+Z`) & Redo (`Ctrl+Y`) verified, all 5 Coastal Mayor Commissions verified (`5/5 PASSED`), `#s=...` share hash generated (`267` chars) & restored cleanly on boot, Display Cabinet save verified, baked `.GLB` (`12.9 MB`) and 3D-printable `.STL` (`7.1 MB`) downloads verified, and zero overlapping UI corners on `1280×720` and `390×844` (`overlapRailMissions: false`, `overlapRailStudio: false`, `overlapMissionsStudio: false`).

## AAA End-to-End Overhaul Summary (2027-01-01)
1. **Rendering & Architectural Craft (`AgXToneMapping` + Beveled Geometry + Interior Mapping)**:
   - Upgraded tone mapping from `ACESFilmicToneMapping` to **`THREE.AgXToneMapping`** with structured procedural **PMREM IBL** (modulated cleanly by day/night mood) and calibrated `UnrealBloomPass` threshold **`1.16`** so terracotta roofs, sunlit plaster, and warm dusk windows stay crisp and never clipped. Kept `THREE.PCFShadowMap`.
   - Replaced sharp primitive edges across seawall corner quoins, waterfront limestone terrace balustrades (`balustPool`), window sills/shutters/lintels, cantilevered balconies, rooftop chimneys, vaulted stone arch bridge parapets & pier footings, and harbor dock lantern bollards with chamfered **`RoundedBoxGeometry`**.
   - Upgraded `winPaneMat` into a true **3D depth-parallax Interior Mapping shader** raycasting ceiling pendant lamps, warm plaster back/side walls, terracotta floors, wooden cross-mullions, and Fresnel coastal glass reflections that softly illuminate across **Morning Sun → Golden Hour → Blue Twilight → Starry Night**.
   - Added curved cambered canvas sailboats (mainsail + jib + stitched linen seam texture + wooden boom + glowing brass stern lantern), swept-wing circling seagulls, critically-damped spring camera orbit, elastic **squash-and-stretch pop-in** springs, and limestone/sea-spray/golden landmark particle bursts.
2. **Krea / Runway Minimal Floating `Lucide` Icon Rail + Editorial Placard**:
   - Retired the legacy 2D canvas bottom-pill bar and top-right pill buttons completely.
   - **`?demo` mode**: 96%+ unobstructed 3D cinema showing ONLY a crisp editorial serif title placard in top-left (`ISLE ARCHITECT` + thin warm gold hairline rule + concise live town tagline over a seamless sky contrast wash; zero buttons).
   - **Normal play**: sleek vertical `Lucide` (`lucide@0.469.0`) floating icon rail along top-right (`Palette`, `Sparkles` AI Architect, `Sun` Sky Moods, `Undo2`/`Redo2`, `Volume2`/`VolumeX`, `RotateCcw`) opening frosted glass contextual popovers (Build/Paint/Chisel mode toggle, 6 Amalfi swatches, Island Blueprints, 4 Sky Moods), transforming into a compact bottom-center horizontal icon bar on `< 620px` mobile stacked cleanly above bottom-left Commissions and bottom-right Studio Capture.
3. **AAA Gameplay Depth — Undo/Redo + 5 Coastal Mayor Commissions + Charm Score**:
   - Full 60-step **Undo (`Ctrl+Z`) / Redo (`Ctrl+Y` / `Ctrl+Shift+Z`)** history stack covering build, chisel, paint, presets, clear, reset, and cabinet loads.
   - Wired **`mountLabMissions`** (`../../shared/lab-missions.js`, styled bottom-left via `.zz-lm` / `.zz-lm-drawer` overrides) with 5 Coastal Mayor Commissions: *Harbor Village* (15+ homes), *Beacon of the Coast* (Coastal Lighthouse), *Grand Archways* (3+ archways), *Mediterranean Garden* (4+ terrace gardens), and *Lantern Harbor* (illuminated town in Twilight or Starry Night).
   - Live **Town Charm Score** reporting gallery medals (`bronze` / `silver` / `gold` / `platinum`) via `reportScore` from `../../shared/gallery-bridge.js`.
4. **Full Platform Integration (`shared/*`)**:
   - `gallery-bridge.js` Explorer Passport visit tracking, score/medal reporting, and toasts.
   - `studio-capture.js` (`position: 'bottom-right'`): Photo Mode (`P`, hiding all HUD/chrome), PNG snapshot, 6s WebM clip recorder, compact `#s=...` Shareable Island URL restored cleanly on boot, Display Cabinet (saving up to 8 custom islands with live thumbnails), and a dedicated `buildExportIsland()` instance-baker producing faithful `.GLB` and 3D-printable `.STL` exports of the full built town.
5. **14s `?demo` Polish**:
   - Smooth 4-act lighting arc across Morning Sun → Golden Hour → Blue Twilight → Starry Night with live AI Master Architect construction and zero UI chrome obstruction.

## Review Log (Prior History + AAA Overhaul)
- **2026-12-30 (Initial Ship, v1 → Pass 2)**: Built organic warped hex Townscaper engine, Coastline SDF water, Duomo/Lighthouse grammar, custom window shader (`59.0 fps`, `25.9 KB` gzip, rubric avg `5.0 / 5.0`).
- **2027-01-01 (AAA Overhaul Pass 1 → Pass 2)**:
  - Pass 1 live screenshot audit caught 3 visual details + size headroom: `:hover:not(:disabled)` CSS specificity washing out active gold rail buttons, slightly clipped top-left radial sky wash on Morning/mobile, heavy `RoundedBoxGeometry` segment count (`s=2` → 31 MB `.GLB`), and `32.41 KB` gzipped size.
  - Pass 2 fixed `:hover:not(:disabled):not(.active):not(.ai-on)`, expanded radial scrim fill beyond fade radius for a 100% seamless zero-edge blend, switched architectural chamfers to crisp 1-segment bevels (`s=1`, cutting `.GLB` to `12.9 MB` and `.STL` to `7.1 MB`), deduplicated GLSL noise & Three factory helpers, and reached **`29.23 KB` gzipped** (`29,935` bytes) with **0 errors / 0 warnings** across desktop, `?demo`, `#s=` restore, and `390×844` mobile.

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Instant sunlit Amalfi cliff village framed in 96% unobstructed `AgX` cinema with editorial serif placard, beveled stone balustrades, curved sailboats, and dramatic dusk-to-starry-night parallax interiors.
- **Feel/juice**: **5 / 5** — Critically-damped spring camera, elastic squash-and-stretch block pop-ins, live Coastline SDF ripples, dust/spray/landmark bursts, pentatonic marimba & coastal surf WebAudio, and full Undo/Redo.
- **Clarity**: **5 / 5** — Crisp `Lucide` floating icon rail with contextual Build/Paint/Chisel + Sky Mood popovers, clear 5-commission Mayor tracker, and zero-overlap mobile layout.
- **Performance/robustness**: **5 / 5** — **0 errors**, **0 warnings**, **`29.23 KB` gzip**, crisp 1-segment architectural chamfers, verified `#s=` hash restore and `.GLB`/`.STL` exports, full mouse/touch/keyboard support.
- **Craft**: **5 / 5** — `AgXToneMapping` + procedural PMREM IBL, chamfered `RoundedBoxGeometry` quoins/balustrades/sills/piers, 3D depth-parallax glowing window rooms, curved striped sailboats, Duomo cupola, coastal lighthouse & harbor lanterns.
- **Average**: **5.0 / 5.0** — **AAA OVERHAUL COMPLETE**.

## Interesting Techniques Discovered / Created
1. **Instanced 3D Depth-Parallax Interior Mapping**: Projecting `cameraPosition - worldPos` onto each `InstancedMesh` window's orthonormal basis (`instanceMatrix[0..2]`) enables true box-raycasted 3D rooms (ceiling pendant lamp, back alcove, terracotta floor, side walls, cross-mullions & Fresnel glass reflection) across 1,800 windows in 1 draw call.
2. **Zero-Instancing `.GLB` / `.STL` Town Baker**: Lazily baking all 18 active architectural `InstancedMesh` pools (preserving per-instance colors as vertex colors) plus the Lighthouse hierarchy into standard `MeshStandardMaterial` meshes ensures reliable binary `.GLB` and 3D-printable `.STL` exports without runtime memory overhead.
3. **Live 64×64 Coastline SDF Coupling**: Recomputing a 16 KB `RGBA8` `DataTexture` on town mutations simultaneously drives shallow turquoise water shading, Voronoi caustics, dual-band shoreline foam, night harbor reflections, and sailboat steering.
