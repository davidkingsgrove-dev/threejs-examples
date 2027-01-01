# Horology: Flying Tourbillon (`tourbillon-watch`)

## Change / Preserve / Proof Brief (AAA Master Watchmaker's Complication Bench Upgrade)
- **Change**: Elevated `tourbillon-watch` (**Horology: Flying Tourbillon**) into a true AAA Master Watchmaker's Haute Horlogerie Complication Bench inside `x/tourbillon-watch/index.html` and documented all passes/findings in `x/tourbillon-watch/NOTES.md`.
  - Owned paths ONLY: `x/tourbillon-watch/index.html`, `x/tourbillon-watch/NOTES.md`.
  - Retired the legacy dark bottom-pill bar completely in favor of a collapsible **Teenage Engineering / Dieter Rams Horological Hardware Module** powered by verified `NexusUI` (`nexusui@2.1.6/+esm`) rotary dials and `Lucide` (`lucide@0.469.0/+esm`) SVG iconography.
  - Upgraded rendering to **`THREE.AgXToneMapping`**, added **Super-LumiNova BGW9 Night Lume Mode (`N` / Finish 3)** with smooth twilight studio dimming, **4× Jeweler's Loupe Macro Camera (`L`)** with IncaBloc lyre shock-absorber & hairspring stud micro-detail, **Hacking Seconds (`Space`)** with mechanical crown pull & blued-steel balance brake arm, **real 72-hour mainspring torque-to-amplitude curve & direct 3D fluted-crown winding**, **live scrolling Witschi-style acoustic Timegrapher**, **6-Assembly Interactive Component X-Ray Inspector**, and **Photo Mode PNG (`P`)**.
- **Preserve**:
  - Museum-grade 18k rose-gold skeleton movement, broad Côtes de Genève bridges, engine-turned Perlage mainplate, exact pitch-circle meshing spoked involute gear train, crimson ruby chatons, coiled blued-steel Breguet hairspring, stepped 4 Hz Swiss lever escapement, 6-stratum exploded blueprint, and twin-impulse synthesized WebAudio.
  - Zero edits to other experiences, `experiences.json`, `docs/*`, `index.html`, `shared/*`, or `tools/*`.
  - Full Experience Contract: `three@0.188.0`, `<link rel="icon" href="data:,">`, `THREE.PCFShadowMap`, `window.__ready = true`, clean HUD-only `?demo` capture (ZERO HTML controls in `?demo`), `M` mute, `R` reset without reload, responsive `1280×720` & `390×844` touch/mouse/keyboard controls, `htmlGzip <= 30.0 KB`, `0 errors`, `0 warnings`.
- **Proof**:
  - Final 14s capture: `node tools/capture.mjs tourbillon-watch --seconds 14` → exit `0`, `ok: true`, `htmlGzip: 28561` (**27.89 KB**), `fps: 47.7` (on integrated AMD Radeon iGPU during 10 Mbps VP9 MediaRecorder encoding), `worstFrameMs: 188.9`, `readyMs: 2632`, `0 errors`, `0 warnings`. Poster `media/tourbillon-watch.jpg` and all 4 `tmp/review/tourbillon-watch_*.jpg` frames visually inspected.
  - Real live non-`?demo` Playwright playtest (`aaa_watch_playtest.mjs`, `channel: 'chrome'`) verified at both `1280×720` desktop and `390×844` mobile (`0 errors`, `0 warnings`, `bottomPills: 0`, collapsed badge occupies `0.37%` desktop / `1.02%` mobile — **> 98.9% unobstructed on load**): expanded Horological Bench, verified live `NexusUI.Dial` SVG knobs, wound mainspring (`56.1h → 72.0h`), scrubbed `EXPLODE` dial (`0% → 100%`), inspected `03 CAGE` X-Ray callout, toggled 4× Loupe (`L`), switched Platinum & Night Lume (`N`), Hacked Seconds (`Space` → `HACKED`), Photo PNG (`P`), Mute (`M`), and Reset (`R` → `0%`). Both `aaa_watch_desktop.png` and `aaa_watch_mobile.png` visually inspected.

## Inspiration
- Haute horlogerie macro photography (Breguet Classique Tourbillon, Patek Philippe Openworked, A. Lange & Söhne Luminous Night-Lume studies): dark-box studio negative-fill lighting tents, broad Côtes de Genève striping, Perlage mainplates, BGW9 Super-LumiNova twilight glow, and IncaBloc shock springs.
- Industrial instrument design: Teenage Engineering TP-7 / Dieter Rams Braun matte-graphite hardware modules paired with Swiss Witschi Chronoscope acoustic timegraphers.

## Interesting Techniques Discovered / Created
1. **Zero-Warning `NexusUI` Dynamic Import Guard**: `nexusui@2.1.6/+esm` instantiates an unused internal `WAAClock` (`ScriptProcessorNode`) on module evaluation, which triggers both a Chrome deprecation warning and an unsolicited pre-gesture `AudioContext`. Temporarily substituting a 1-line silent no-op `AudioContext` stub strictly across `await import('nexusui@2.1.6/+esm')` and restoring `window.AudioContext` in `finally` keeps authentic `Nexus.Dial` rotary knobs running with **0 warnings** and strict gesture-gated WebAudio compliance.
2. **Pre-Baked Multi-Finish Chapter Albedo + Dedicated BGW9 Super-LumiNova Emissive Map**: Pre-baking all 3 Roman chapter ring textures (`768×768`) plus a shared BGW9 Super-LumiNova emissive map (`512×512`) once at boot allows instantaneous zero-hitch finish transitions (`applyFinish`), while smooth `state.lumeMix` interpolation dims studio lights & exposure into twilight and brings inlaid lume hand strips, Roman chapter plots, and tourbillon carriage indices alive through half-resolution `UnrealBloomPass`.
3. **Real Mainspring Torque → Balance Amplitude + Physical Hacking Seconds**: Storing real `0–72h` spring reserve drives an authentic isochronism curve (`304°` nominal above 32% reserve, tapering toward `112°` as torque depletes, halting at `0%`), coupled to direct 3D fluted-crown raycast dragging/clicking (`W`) and a mechanical `Space` Hacking Seconds lever that pulls the 3 o'clock crown outward (`+0.26`) and swings a blued-steel brake arm against the balance wheel rim.
4. **Live Beat-Synchronized Witschi Acoustic Timegrapher**: Every escapement impulse emits a timestamped dual-trace Tick/Tock event plotted across a scrolling phosphor-graphite grid synced lockstep with the 4 Hz Swiss lever and live rate drift (`s/d`), beat error (`ms`), amplitude (`°`), and reserve (`h`).
5. **Analytical Spiral Ribbon Normals**: Computing exact radial normals `(cos θ, 0, -sin θ)` directly inside `updateHairspring` and `updateMainspringCoil` eliminates per-frame `computeVertexNormals()` overhead on the 180-segment breathing Breguet hairspring and 110-segment coiled mainspring.

## Review Log (AAA Complication Bench Upgrade)

### AAA v1 Build & Playtest
- Capture telemetry: `htmlGzip: 32453` (31.7 KB — over 30 KB cap), `fps: 41.8` (AMD Radeon iGPU), `worstFrameMs: 143.8`, `0 errors`, `0 warnings`.
- Live playtest caught: (1) `NexusUI` `ScriptProcessorNode` deprecation warning; (2) specular glare hotspot on the Center Great Wheel in Exploded Platinum view (`tourbillon-watch_3.jpg` & `aaa_watch_desktop.png`); (3) expanded mobile Bench overlapped the top-left editorial title on `390×844`; (4) mid-demo `paintChapterRing` re-uploaded two 1024² canvases.

### AAA Polish Pass 1
- Changes: Compacted CSS & geometry builder helpers (bringing `htmlGzip` from `32.4 KB` down to **27.86 KB**); added silent `AudioContext` stub around `NexusUI` import (**0 warnings** on desktop & mobile); pre-baked 3 chapter textures + 1 BGW9 lume map at boot; throttled `?demo` canvas HUD to 10 Hz; switched hairspring & mainspring ribbons to zero-allocation analytical normals; increased gear satin roughness (`0.30`) and tuned `keyLight` + daytime `bloom.threshold` (`1.38`) eliminating the Frame 3 glare hotspot; docked mobile expanded Bench to bottom sheet; kept X-Ray callout card left of the open desktop Bench.
- Telemetry: `htmlGzip: 28533` (27.86 KB), `fps: 44.4`, `worstFrameMs: 110.2`, `0 errors`, `0 warnings` (both capture and desktop/mobile playtest).
- Playtest screenshot audit caught 2 final mobile/perf quick wins: mobile `tLookZ = +1.85` shifted the watch down behind the bottom deck instead of up above it; half-resolution bloom & selective shadow casters could boost iGPU FPS further.

### AAA Polish Pass 2 (Final)
- Changes: Corrected mobile open-bench framing (`tLookY = -1.85, tLookZ = -1.05`, `max-height: 46vh`, auto-fade hint on bench open) so the glowing watch sits 100% framed above the bottom Timegrapher deck on `390×844`; switched `UnrealBloomPass` to half-resolution (`w>>1, h>>1`) for silkier BGW9 glow and lower fragment load; removed redundant shadow casting on sub-millimeter recessed gears & streamlined lathe/extrude segments; refined `keyLight` (`1.88`) and daytime `bloom.threshold` (`1.48`).
- Final telemetry:
  - 14s Capture: `ok: true`, `htmlGzip: 28561` (**27.89 KB**), `fps: 47.7` (AMD Radeon iGPU w/ VP9 capture), `worstFrameMs: 188.9` (poster screenshot frame), `readyMs: 2632`, `0 errors`, `0 warnings`.
  - Live Playtest (`1280×720` + `390×844`): exit `0`, `0 errors`, `0 warnings`, `bottomPills: 0`, `99.63%` desktop / `98.98%` mobile unobstructed on load.

## Final Rubric Scores
| Criterion | Score | Justification |
|---|---|---|
| 1. Hook in 5 s | **5.0 / 5** | Immediate AgX-graded 18k Rose Gold macro reveal glides straight into a razor-sharp 4× Jeweler's Loupe escapement study, explodes into a 6-stratum 950 Platinum blueprint, and finishes in glowing BGW9 Super-LumiNova Night Lume — zero UI clutter in `?demo`. |
| 2. Feel / juice | **5.0 / 5** | Tactile `NexusUI.Dial` knobs (`EXPLODE` & `RATE`), direct 3D fluted-crown winding with ratchet click-pawl kicks & zip-click WebAudio, physical `Space` Hacking Seconds crown pull & balance brake arm, smooth twilight Night Lume transition, live Witschi acoustic dot trace, and Photo Mode PNG shutter. |
| 3. Clarity | **5.0 / 5** | Retired bottom-pill clutter completely (`> 98.9%` viewport unobstructed on load); collapsible Teenage Engineering `CAL. 01 · TIMEGRAPHER` corner module + interactive 6-part X-Ray Inspector with live leader-line callouts and dedicated mobile bottom-sheet framing. |
| 4. Performance / robustness | **4.8 / 5** | `27.89 KB` gzip (under 30 KB cap), `0` console errors, `0` warnings across `?demo`, desktop `1280×720`, and mobile `390×844`; pre-baked textures, analytical spiral normals, half-res bloom, and automatic DPR scaling keep rendering crisp and responsive even on integrated AMD graphics. |
| 5. Craft | **5.0 / 5** | Museum-grade AgX filmic rose gold, platinum & dark titanium, IncaBloc lyre shock spring, pinned hairspring stud, inlaid BGW9 Super-LumiNova Breguet hands & Roman chapter ring, Côtes de Genève bridges, Perlage mainplate, and exact pitch-circle meshing involute gear kinematics. |

- **Average**: **4.96 / 5.0** — **Verdict: `shipped` (AAA Master Watchmaker's Complication Bench)**

## What to Try Next
- Optional acoustic microphone listening mode to compare a real wristwatch's beat rate against the virtual Cal. 01 Witschi trace.
- Perpetual calendar moonphase subdial complication at 12 o'clock coupled directly to the hour wheel.
