# L'Optique Daguerre — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Built `x/camera-obscura/index.html` (#126 in the *Cabinet of Horology & Lost Inventions* series) — a self-contained single-file Three.js 19th-century Victorian mahogany & brass accordion-bellows studio camera aimed at a candlelit still-life diorama, with physical rack-and-pinion focus extension, a real animated 9-blade interlocking brass iris diaphragm, a live second-camera optical feed rendered through a custom 2-pass GLSL thin-lens Depth-of-Field bokeh + Petzval swirl + 3-chemistry shader (Silver Daguerreotype, Prussian Cyanotype, Autochrome Lumière), a magnesium flash powder trough with incandescent flash burst, sparks & rising wispy smoke plume, instant physical silver-plate print development on an antique workbench easel, dual Bench ↔ Ground-Glass Viewfinder modes (`V`), and cold-`M`-safe procedural mechanical WebAudio.
- **Owned paths**: `x/camera-obscura/index.html`, `x/camera-obscura/NOTES.md`, `media/camera-obscura.*` (via `tools/capture.mjs`).
- **Preserve**: Left gallery, `experiences.json`, `docs/*`, `tools/*`, and all other `x/*` experiences untouched. Met every Experience Contract must-have (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready = true`, `touch-action: none`, aspect-matched post-bloom `CanvasTexture` HUD with `>= 40px` mobile touch targets and `>= 10 CSS px` mobile labels, clean `hudTex.dispose()` on resize, `dt <= 0.05`, cold-`M`-safe audio, `THREE.PCFShadowMap`, tight selective `UnrealBloomPass` threshold `1.75`, `<= 28 KB` gzip, `>= 58 fps`, 0 console errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs camera-obscura --seconds 14` exited 0 (`59.2 fps`, `worstFrameMs: 43.9`, `24.75 KB` gzip, `0` errors, `0` warnings).
  2. Inspected `media/camera-obscura.jpg` and all 4 `tmp/review/camera-obscura_*.jpg` frames across v1, Polish Pass 1, and Polish Pass 2.
  3. Live non-`?demo` Playwright playtest (`camobs_playtest.mjs`, Chrome D3D11) at `1280×720` and `390×844` verifying cold-`M` mute, Focus racking (`Q/E`, mouse wheel), Aperture stopping (`[`/`]`), front-3/4 orbit, Viewfinder (`V`), `1–3` chemistries, `Space` magnesium flash + print development, mobile touch taps, and `R` reset (`0` errors, `0` warnings; all 7 screenshots visually verified).

## Inspiration & Historical Craft
- **Louis Daguerre's Giroux Camera (1839)** & **Joseph Petzval's Brass Portrait Lens (1840)** — mahogany tailboard camera with geared brass focusing rail, crimson Morocco-leather accordion bellows, and characteristic Petzval shallow-field portrait swirl.
- **Anna Atkins' Prussian Blue Cyanotypes (1843)** & **Lumière Autochrome Potato-Starch Color Plates (1907)** — iron-salt blueprint contrast and early RGB triad starch micro-mosaic color grading.
- **Victorian Flash-Powder Atelier Portraiture** — brass parabolic flash trough with magnesium burst, billowing smoke plume, and gilt-matted cabinet plate development.

## Interesting Techniques Discovered / Created
1. **True 2-Pass Thin-Lens IGN Optical Bokeh Pipeline (`camRT` DepthTexture → `dofRawRT` → `gradeScene` → `groundGlassRT`)**: Rendering the still-life from an actual second `PerspectiveCamera` located inside the moving brass Petzval lens barrel into a `HalfFloatType` HDR target + `FloatType` `DepthTexture` lets high-dynamic-range candle flames (`color(4.8, 2.8, 0.85)`) blossom into luminous circular-to-nonagonal aperture bokeh discs with subtle Petzval tangential corner swirl. Switching from a sparse 44-tap spiral (which showed concentric fingerprint stippling on thin brass rings) to a 64-tap Interleaved Gradient Noise (`ign`) full-`2π` jittered Vogel disc followed by a CoC-aware micro-denoise pass (`sRad = smoothstep(0.08, 0.55, coc)`) completely eliminated bokeh noise while keeping in-focus marble & filigree razor-sharp at 59+ fps.
2. **Mathematically Non-Overlapping 9-Blade Interlocking Brass Iris**: Crescent blade profiles built in lens-center annulus coordinates (`R_in = 0.083`, `R_out = 0.112`, shifted to pivot circle `R_piv = 0.100`, Z-staggered by `0.00055 * i`) pivot cleanly from wide-open `f/1.4` (`0 rad`) to a tight 9-sided `f/16` pinhole (`0.78 rad`) inside the brass barrel with zero poke-through or z-fighting.
3. **Constant-Strip-Length Origami Accordion Bellows (`BufferGeometry`)**: Recomputing pleat fold depth via `fold = sqrt(max(pleatHyp² - dz², 0.00018))` on every focus change makes the 11 crimson Morocco-leather pleats physically fold deeper when racked to infinity (`6.0m`) and stretch taut when racked to close macro (`0.8m`).
4. **Live Inverted Ground-Glass + Snapshot Freeze & Chemical Wash**: Rear ground-glass shader renders `groundGlassRT` optically inverted (`1 - uv`) with etched brass crosshair & frosted micro-grain; pressing `Space` copies an un-blinked frame to `developedPrintRT` and reveals it on an angled bench easel via a diagonal chemical developer sweep shader.

## Review & Polish Log
### v1 Assessment (Capture: 59.0 fps, 35.0 KB gzip, 0 errors/warnings)
- **Candid r/threejs critique**:
  1. Lighting & `RoomEnvironment` (`0.56`) + `bloomPass.threshold = 1.15` blew out the Carrara marble bust into solid white and caused heavy glare on the brass lens lip, rails, and developed print.
  2. Single-pass 44-tap bokeh spiral with narrow `0.35 rad` jitter created visible concentric ring stippling on defocused foreground rings and noisy candle bokeh discs.
  3. Flat `darkWoodMat` workbench read as featureless gray plastic with a stark horizon seam.
  4. Bust torso (`SphereGeometry`) read too round/urn-like instead of a sculpted Greco-Roman portrait bust.
  5. Flash reflector at `x = 0.76, z = 1.48` clipped the front-right camera rail view; developed print sat too low in the finale frame.
  6. Top-right HUD truncated `VIEWFINDER` to `VIEWF`; desktop Viewfinder bezel touched bottom dock; `startT` ran prior to first frame, drifting `?demo` cue timing; gzip was `35.0 KB` (over `28 KB` budget).

### Polish Pass 1 (Capture: 59.1 fps, 29.2 KB gzip, 0 errors/warnings)
- Rebuilt bokeh pipeline into 64-tap full-`2π` IGN spiral + CoC-aware micro-denoise pass (`dofRawRT` → `groundGlassRT`) — eliminated all ring/stipple artifacts!
- Replaced workbench with procedural dark walnut plank + seamless radial candlelight vignette shader; sculpted a true anatomical beveled Greco-Roman bust with carved eye sockets, brow ridge, nose, lips, classical hair waves & gilded laurel wreath.
- Raised `bloomPass.threshold` to `1.55`, recalibrated Rembrandt atelier lights, repositioned flash trough (`x = 0.84, z = 1.16`) & print easel (`x = -0.80, z = 1.64`), lifted Viewfinder bezel cleanly above the dock, fixed `OPTIC`/`BENCH` badge label, and anchored `startT` on frame 1.
- **Remaining issues spotted in Pass 1 inspection**: Bust face slightly under-lit in Prussian Cyanotype Viewfinder relative to chest; tiny specular hotspot on mahogany rail & foreground plinth trim; gzip `29.2 KB` still `1.2 KB` above `28 KB`.

### Polish Pass 2 (Final Capture: 59.2 fps, 24.75 KB gzip, 0 errors/warnings)
- Repositioned `stillKey` forward-left + added dedicated warm Rembrandt portrait bounce on the marble bust face & raised `lensCam` pitch slightly so the classical sculpted face sits cleanly inside the etched brass split-prism crosshair in all 3 chemistries.
- Lowered `mahoganyMat.clearcoat` (`0.24`), swapped flat plinth trims to `satinBronzeMat` (`roughness: 0.50`), and raised `bloomPass.threshold` to `1.75`, eliminating all stray specular hotspots.
- Lifted developed print easel (`y = 0.24, z = 1.56`) so the full framed print sits clearly above the dock in Bench finale; compacted helpers & GLSL formatting to **`24.75 KB` gzip** (`25,348` bytes).
- Verified all 5 capture frames + all 7 live desktop/mobile playtest screenshots: silky bokeh, razor-sharp in-focus details, crisp 9-blade iris, readable developed print, zero console errors/warnings.

## Final Metrics & Rubric
- **Status**: `shipped` (ready for catalog integration by orchestrator)
- **Gzip Size**: `24.8 KB` (`25,348` bytes; `81,682` raw bytes)
- **Performance**: `59.2 fps` at `1280×720` (`worstFrameMs: 43.9`, `0` errors, `0` warnings)
- **Rubric Scores**:
  1. **Hook in 5 s**: `5.0 / 5` — Immediate heirloom 9-blade brass iris stopping down inside a coated Petzval lens, stretching crimson accordion bellows, and live upside-down ground-glass optics.
  2. **Feel / Juice**: `5.0 / 5` — True optical thin-lens bokeh racking, leaf-shutter blink, incandescent magnesium flash + sparks + rising smoke plume, chemical developer sweep on physical easel print, and mechanical rack/iris/shutter/flash WebAudio.
  3. **Clarity**: `4.8 / 5` — Clean Victorian optical HUD with live miniature 9-blade iris icon, interactive Focus & Iris sliders, obvious 1–3 chemistry & Bench↔Viewfinder toggles, and crisp mobile layout (`>= 40px` targets).
  4. **Performance / Robustness**: `5.0 / 5` — `59.2 fps` dual-camera + 2-pass bokeh + selective bloom pipeline, `24.8 KB` gzip, cold-`M` safe, resize-safe HUD texture disposal, zero console errors/warnings on desktop and mobile.
  5. **Craft**: `5.0 / 5` — Museum-grade walnut plank atelier, Rembrandt-sculpted Carrara marble bust, pleated crimson Morocco leather bellows, brass gear racks, and three distinct authentic 19th-century photographic chemistries.
- **Average**: **`4.96 / 5.0`** (**Good enough: PASS**)

## What to Try Next
- Add a gallery tray switcher to browse up to 4 stacked physical plates developed during the session, or a subtle tilting bellows Scheimpflug plane-of-focus control for miniature tilt-shift optical effects.
