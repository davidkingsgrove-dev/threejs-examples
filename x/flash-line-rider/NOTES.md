# Line Rider (`flash-line-rider`)

Faithful replica + modern 3D Alpine Sketchbook facelift of the classic Flash game **Line Rider** (Boštjan Čadež / Newgrounds, 2006).

## Brief — Change / Preserve / Proof

- **Change** (owned paths only: `x/flash-line-rider/index.html`, `x/flash-line-rider/NOTES.md`):
  - Single self-contained HTML5 / Three.js `0.188.0` experience with classic Line Rider Verlet sled & articulated rider physics, 3 drawable line types, full toolset (Draw/Erase/Pan/Zoom/Undo/Clear/Play/Stop/Reset), 4 editable presets, bail-out ragdoll detachment, and a sunlit 3D alpine sketchbook facelift (extruded bevelled rails, animated red boost chevrons, parallax origami mountains, drafting blueprint horizon, 3D carved sled + Bosh + physics scarf, air-stream trail, particles, WebAudio SFX, and CanvasTexture HUD toolbar).
- **Preserve**:
  - Zero edits to `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or any other `x/*` folder. No git or `agentapi` commands.
  - Experience contract: single file, no build step, `three@0.188.0` import map, data-URI favicon, `?demo` attract mode, `window.__ready = true` after first rendered frame, canvas-drawn HUD, mouse + keyboard + touch, resize-safe, `M` mute, audio only after gesture, 0 console errors, ≥ 55 fps at 1280×720, ≤ 30 KB gzip.
- **Proof**:
  - Stage 1: Real non-`?demo` Playwright (`channel: 'chrome'`) audit at both `1280×720` and `390×844` exercising every tool, keybind, physics invariant, crash/bail-out ragdoll, and all 4 presets (22/22 PASS, 0 console errors).
  - Stage 2: `node tools/capture.mjs flash-line-rider --seconds 14` (59.1 fps, 0 errors, 0 warnings, 27.2 KB gzip) + visual inspection across 2 polish passes.

## Original Flash Game Reference & Invariants Checklist

Reference: **Line Rider** (beta 2 / Classic Flash, Boštjan Čadež, 2006, Newgrounds).

- [x] **Blue (Normal) line (`1`)**: smooth, low-friction, directed solid riding rail; concave ramps & loops ride cleanly with zero bounce or tunneling.
- [x] **Red (Accelerator) line (`2`)**: symmetric tangential speed boost applied in the drawn direction (`A → B`), rendered with unmistakable animated directional chevron arrows.
- [x] **Green (Scenery) line (`3`)**: non-colliding decorative stroke; sled & ragdoll pass cleanly through.
- [x] **Eraser (`4`)**: removes line segments under the cursor (drag-sweep; undoable).
- [x] **Undo (`Z`)**: undoes last draw stroke / erase batch / clear action.
- [x] **Clear (`C`)**: clears all segments (undoable).
- [x] **Play / Stop (`Space`)**: toggles physics simulation vs editing; Stop resets sled cleanly to start for editing.
- [x] **Reset sled (`R`)**: resets sled & rider to start without clearing drawn lines.
- [x] **Pan (right/middle-drag or Pan tool `5`)**: pans camera freely in world space.
- [x] **Zoom (mouse wheel / 2-finger pinch)**: zooms camera smoothly in/out toward cursor/midpoint.
- [x] **Authentic Verlet sled + rider physics**: 4-point rigid sled + 7-point articulated rider connected by distance constraints; 480 Hz substepped directed segment collision with zero runner bounce and 360° loop stability.
- [x] **Crash / bail-out ragdoll**: head strike, excessive seat constraint stretch, or sled inversion breaks all mount constraints cleanly so Bosh detaches into a tumbling ragdoll separate from the sled.
- [x] **4 selectable, fully editable presets**: *Classic Half-Pipe & Jump*, *Boosted Loop-the-Loop*, *Mega Rollercoaster*, *Blank Canvas*.
- [x] **Touch & mobile (`390×844`)**: responsive 2-row tappable canvas toolbar + touch drawing/erasing/panning/pinch-zoom without clipped HUD.

## Original Behaviour Audit

Verified in real headless Chrome **without `?demo`** via temporary Playwright script (`$env:TEMP/audit_line_rider.mjs`, deleted after run):

| Check | Status | Evidence |
|---|---|---|
| Initial preset 0 loaded (`Classic Half-Pipe & Jump`) | PASS | `lineCount=99` (blue 70 / red 7 / green 22), stopped at start |
| Keybinds `1`/`2`/`3`/`4`/`5` | PASS | `tool` switches `0, 1, 2, 3, 4` |
| Mute toggle `M` | PASS | `muted: false → true` |
| Preset cycling (`P`) across all 4 presets | PASS | `idx: 1, 2, 3` |
| Blank Canvas empty | PASS | `lineCount=0` |
| Draw Blue / Red / Green strokes | PASS | `blue=10, red=8, green=6` |
| Undo (`Z`) draw / erase / clear | PASS | restores green/red/full track cleanly |
| Eraser (`4`) drag-sweep | PASS | `red: 8 → 0` |
| Clear (`C`) undoable | PASS | `cleared=0, restored=18` |
| Pan (right-drag & tool `5`) | PASS | `dX=6.82 / -5.12, dY=-2.99` |
| Zoom (wheel) | PASS | `dist: 38.0 → 30.6` |
| Green scenery non-colliding | PASS | sled drops cleanly through (`sledY=-6.88`) |
| Red accelerator boosts faster than Blue | PASS | `blueMax=12.2` vs `redMax=53.7 m/s` (**4.4× faster!**) |
| Crash / bail-out ragdoll detachment | PASS | `crashed=true`, `headHits=1`, `seatDist=1.07` (rest `0.64`) |
| Reset (`R`) keeps drawn lines | PASS | `crashed=false`, `sledX=0.02`, `lines=15` |
| *Classic Half-Pipe & Jump* rides smoothly | PASS | `maxX=120.2`, `y=[-14.0, 6.7]`, `maxSpd=39.8`, zero crash |
| *Boosted Loop-the-Loop* rides smoothly | PASS | `maxX=165.4`, `y=[-16.8, 12.1]`, `maxSpd=61.4`, full 360° loop + jump + clean landing |
| *Mega Rollercoaster* rides smoothly | PASS | `maxX=172.5`, `y=[-21.4, 2.9]`, `maxSpd=61.3`, camelback + full 360° loop |
| Mobile `390×844` tap preset & Play | PASS | `preset=1, playing=true, sledX=14.2`, zero HUD clip |
| Zero console / page / request errors | PASS | `errors=[]` |

**Bugs caught & fixed during Stage 1:**
1. **One-sided backside head collision** (`prevD >= -catchDepth * 0.65`) falsely bailed Bosh when flying through the non-solid back of a loop arc. Fixed to strict front-face check (`prevD >= 0`, `vnCheck < -0.004`).
2. **Rear-runner red-rail catapult torque**: boosting only the contacting runner flipped the sled violently backwards the instant the front runner exited a red strip. Fixed by queuing a single symmetric red boost vector applied evenly across sled & rider per substep.
3. **Origami mountain face winding**: back-face culled solid triangles left only wireframe outlines; enabled `DoubleSide` and reshaped triangles into sweeping Dolomites alpine peaks down to `yBase`.
4. **Sky horizon / sun HDR bloom blowout**: linear horizon brightness > 0.94 flooded UnrealBloomPass across the screen; calibrated sky values below threshold, raised bloom threshold to `1.32` (`strength=0.18`), and dialed fog density down to `0.0022`.

## Visual Critique & Polish Log

- **Capture 1 (`59.5 fps`, 26.4 KB gzip, 1 warning)**:
  - Critique: `BIG AIR!` badge overlapped slightly with top-center `DEMO` chip; mountain snowlines read flat/horizontal; `PCFSoftShadowMap` deprecation warning in Three `0.188.0`; boost sparks blurred slightly under H.264; demo started too far before the loop so poster missed peak action.
- **Polish Pass 1 (`59.4 fps`, 27.1 KB gzip, 0 errors, 0 warnings)**:
  - Switched to `THREE.PCFShadowMap`; gave origami peaks wild jagged zigzag snowlines with warm cream-gold sunlit vs glacial-blue shaded facets; elevated chevrons & boost sparks into crisp HDR (`> 1.35`) so selective bloom gives warm amber halos; added dynamic ice-white/gold air-stream ribbon trail behind sled runners; moved `DEMO` badge cleanly under top-left title; pre-rolled demo 1.8s straight into the red boost & 360° loop framing.
- **Polish Pass 2 (`59.1 fps`, 27.2 KB gzip, 0 errors, 0 warnings)**:
  - Lengthened & sharpened the sweeping air-stream ribbon (`TR_N=40`, `opacity=0.62..0.78`), softened blueprint grid overlay (`0.032 / 0.068`), and pre-rolled spark/trail buffers so frame 0 opens hot inside the fiery loop with sparks arcing across the sky!
  - Final frame `tmp/review/flash-line-rider_1.jpg` catches Bosh upside down at the crown of the 360° loop at `134 km/h` with glowing amber sparks, crimson-white scarf trailing, and `⚡ BOOST!` lit.

### Rubric Scores
- **Hook in 5 s**: **5/5** — Launches right into a blazing 134 km/h 360° alpine loop with glowing amber sparks & scarf trail.
- **Feel / juice**: **5/5** — Selective HDR bloom, air-stream ribbon, spark showers, snow spray puffs, hitstop + camera shake on wipeout, velocity-lead zoom kick, procedural wind/scrape/boost/crash WebAudio.
- **Clarity**: **5/5** — Crisp CanvasTexture toolbar with icons + hotkeys, unmistakable animated chevrons on red rails, non-overlapping status badges, clean mobile 2-row dock.
- **Performance / robustness**: **5/5** — `59.1 fps` (RTX 5080), 0 errors, 0 warnings, resize/DPR-safe, touch & pinch-zoom verified, 27.2 KB gzip.
- **Craft**: **5/5** — Sunlit alpine sketchbook aesthetic (warm Dolomites origami peaks, faint blueprint grid, carved wood/chrome sled, striped beanie & physics scarf).
- **Average**: **5.0 / 5.0** (Shipped).

## Interesting Techniques & Discoveries

- **Symmetric Verlet boost elimination of phantom exit torque**: Classic naive per-runner tangential impulses kick the rear runner forward after the front runner leaves the end of an accelerator strip, causing unnatural back-flips. Accumulating one boost vector per substep and applying it across all points keeps boosted exits razor-straight while preserving authentic sled-rider inertia.
- **Authentic one-shot 2D loop geometry**: Using a classic one-sided directed arc ending at `1.24 * PI` lets Bosh rocket straight around 360° at 60 m/s, drop cleanly below the loop entrance onto a catching canyon chute, and blast straight out into a giant jump without needing any Z-layer physics cheat.
- **Instanced 3D rail extrusion**: Rebuilding `InstancedMesh` transforms only when `trackDirty` holds thousands of tubular rails, rounded caps, blue bevel stripes, struts, and animated chevrons in under 8 draw calls at locked 60 fps.
- **Selective HDR Bloom over a bright daylight sky**: Setting sky dome linear colors strictly below `1.0` and raising `UnrealBloomPass` threshold to `1.32` lets sunlit alpine scenes stay razor-crisp while HDR chevrons and boost sparks glow warmly.

## Polish Pass — 2026-12-31

- **Demo takeover & audio fixes (P0)**: Guarded `ensureAudio()` with `if (DEMO && !userTookOver) return;` and introduced `takeOver()` (called before `ensureAudio()` on real gameplay gestures, never on Mute/modifiers) so audio works cleanly after `?demo` takeover and any dangling demo preview stroke (`currentStroke`) is cleared on exit. Fixed cold-`M` / Mute-chip first-click inversion (cold `M` toggles `muted` without instantiating `AudioContext`; clicking an uninitialized Mute chip outside untouched `?demo` starts audio unmuted), added `cancelScheduledValues` before every `setTargetAtTime`, added `visibilitychange` audio suspend/resume + `releaseInputs()`, added `e.repeat` + modifier guards, and wired `window.blur` / `pointercancel` cleanup.
- **Mobile (`390×844`) & Desktop (`1280×720`) polish**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, and `#sa` safe-area probe feeding Canvas HUD margins so the bottom 2-row dock clears the iOS home bar. Moved `?demo` pill below `presetRect` (`y = safeT + 108` on portrait, non-overlapping status badges/toasts), bumped portrait row-2 dock buttons, `presetPrev`/`presetNext`, `slow`, and `mute` to `>= 44×44` CSS px (`0` overlaps across `390×844`, `360×780`, `1280×720`), bumped portrait labels to `>= 10 CSS px`, switched `renderHud` to `setTransform(hudDpr,...)`, fixed `dockBg` calculation to use explicit `dock` flag, and dimmed `Undo`/`Clear` when empty.
- **Renderer / Post / DPR**: Capped mobile 3D DPR `<= 1.5`, disabled MSAA on mobile (`samples: initMob ? 0 : 4`), set shadow map `1024` mobile / `2048` desktop, kept HUD DPR `min(dpr, 2)`, disposed `hudTex` on resize, removed `bloomPass.setSize(w, h)` CSS-px overwrite after `composer.setSize`, and added `renderer.clearDepth()` before `hudScene`.
- **Controls, graphics & 2006 homage**: Added `F` / compact `0.3×` Slow-Mo toggle (`Space` stays Play/Stop-Reset), directional HDR gold chevron arrowheads inside `rebuildPreview()` while drawing `TOOL_RED`, `0.35×` wipeout slow-mo (`0.45s` after hitstop) on bailout, upright landed `"360° LOOP!"` detector, `localStorage` speed PB toast (`> 120 km/h`, skipped in untouched `?demo`), and subtle `"⌈ BOSH '06 ⌋"` blueprint margin stamp.
- **Verification**: `node --check` exit `0`; `raw 96,740 B` / `gzip 29,668 B` (`28.97 KB`, `<= 30,310 B` cap); trimmed verbose banner/prose comments to stay comfortably under budget; Node physics harness confirmed `Half-Pipe & Jump` (`loopsLanded=0`), `Boosted Loop` (`144 km/h`, `loopsLanded=1`, `360° LOOP!` at `3.95s`), `Rollercoaster` (`144 km/h`, `loopsLanded=1`), and bailout hitstop → `0.45s` `0.35×` slow-mo timing. Preserved `BLUE`, `RED` symmetric boost (`BOOST_ACCEL=85`), `GREEN`, `1–5`/`Z`/`C`/`Space`/`R`/`P`/`M`/zoom, 480Hz Verlet physics, `triggerBailout`, 9-node scarf, 4 `PRESETS`, `window.__gameDebug`, `three@0.188.0` import map, and `window.__ready`.

## AAA Upgrade Pass — 2027-01-01

### Change / Preserve / Proof
- **Change** (owned paths only: `x/flash-line-rider/index.html`, `x/flash-line-rider/NOTES.md`):
  - **UI Archetype — Krea-Style Left Vertical Sketchbook Tool Rail + Collapsible Track Drawer**: retired the 2D canvas bottom pill bar completely; added slender frosted glass left vertical tool rail with lazy-loaded Lucide v0.469.0 icons (`PenLine`, `Flame`, `Trees`, `Eraser`, `Hand`, `Undo2`, `Trash2`, `RotateCcw`, `Play`/`Square`, `Layers`) and a collapsible Sketchbook drawer adapting visually to all 3 sky moods (`Noon` frosted snow, `Alpenglow` twilight rose, `Aurora` midnight teal). `?demo` hides all HTML chrome and draws only a crisp editorial canvas title card + speed readout (+ transient boost/air micro-pill).
  - **Atmospheric Alpine Horizon & Rendering**: upgraded to `THREE.AgXToneMapping`, 3 boot-baked structured PMREM IBL environments (key softbox + negative-fill dark bands + horizon/ground bounce — zero mid-gameplay rebuild), 4-layer origami Dolomites peaks with extended valley skirts and valley mist ribbon, 3 Sky Moods (**Alpine Noon**, **Alpenglow Sunset**, **Aurora Night** with twinkling stars & undulating emerald/cyan/violet Aurora Borealis curtains), chamfered `RoundedBoxGeometry(…, 1, …)` sled slats/seat lip/visor/boots, `PCFShadowMap`, AMD-iGPU-safe `antialias: false` + no-MSAA `HalfFloatType` composer RT + half-res `UnrealBloomPass` (`threshold: 1.18`), and twin carving **snow-spray powder ribbons** (`pwL`, `pwR`).
  - **Gameplay Depth & Shared Modules**: added 5th editable preset (**Double Loop Canyon** — 2 full 360° loops, `145 km/h`, `gold` in Node harness), per-preset **PB Ghost Rider** (`shared/daily-seed.js` `createGhostRecorder` rendered as translucent cyan holographic silhouette), **Stunt Airtime / Flip / Loop Combo Medals** (`shared/gallery-bridge.js` `reportScore` — Bronze/Silver/Gold/Platinum), **Shareable Custom Track URL (`#s=`) & Display Cabinet** (up to 8 saved tracks with canvas thumbnails via `shared/studio-capture.js`, `photoHotkey: false` so `P` keeps cycling presets), **Slow-Mo (`0.3×`/`1×`, `F`)**, **Free-Pan / Follow Camera (`V`)**, **Gamepad** (`shared/gamepad.js`), and mood-adaptive WebAudio ambient bed.
- **Preserve**:
  - 100% of authentic Stage-1 Flash invariants: `BLUE`/`RED` (symmetric `BOOST_ACCEL = 85.0`)/`GREEN` non-colliding lines, 480 Hz substepped Verlet sled+rider physics, head/torque/inversion bailout ragdoll, 9-node striped scarf, Draw/Erase/Pan/Zoom/Undo/Clear/Play/Stop/Reset, `1–5`/`Z`/`C`/`Space`/`R`/`P`/`M`/`F`/`V`/`K`, all 4 original presets plus new 5th preset, `window.__gameDebug()` backwards-compatible telemetry, `three@0.188.0` import map, data-URI favicon, `window.__ready`, and zero edits outside `x/flash-line-rider/`.
- **Proof**:
  - Size & syntax: `raw: 78,390 B`, `htmlGzip (level 9): 29,958 B` (**29.26 KB <= 30.0 KB**), `vm.Script` syntax OK.
  - Node physics harness: `Classic Half-Pipe` (`crash:false`, `95 km/h`, `415 pts`), `Boosted Loop` (`crash:false`, `144 km/h`, `loop:1`, `1314 pts`), `Mega Rollercoaster` (`crash:false`, `144 km/h`, `loop:1`, `1210 pts`), `Double Loop Canyon` (`crash:false`, `145 km/h`, `loop:2`, `1338 pts`), `Blank Canvas` (`0 segs`), `blue=7.6` vs `red=62.2` (**8.2× faster**), `greenY=-43.5`.
  - Capture (`node tools/capture.mjs flash-line-rider --seconds 12`): **`ok: true`**, `fps: 58.2` (AMD Radeon iGPU), `worstFrameMs: 71`, `errors: []`, `warnings: []`, `mp4Bytes: 1,687,519`, `gifBytes: 1,528,031`.
  - Real non-`?demo` Playwright playtest (`1280×720` desktop + `390×844` mobile touch, `channel: 'chrome'`): **17 / 17 PASS**, `errors: []`, `warnings: []`, `failedReqs: []`, `svgs=21 fb=0`, zero UI overlaps, mobile tap targets `>= 40px`.

### AAA Review Critique & Polish Passes
- **Pass 1 (`54.2 fps`, `29.25 KB` gz, 17/17 PASS)**:
  - Fixed Aurora Borealis curtain projection so undulating emerald/cyan/violet bands appear directly behind alpine peaks (`d.y ∈ [0.06, 0.42]`, `d.z < 0.15`), replaced stretched horizon stars with spherical-angle dots, wired `setIc()` on drawer buttons (`PB Ghost`, `Photo Mode`, `Copy Track Link`, `Save`, `Close`) eliminating fallback glyphs (`fb=0`), extended mountain skirts down `-65` units eliminating bottom void on `390×844` portrait mobile, reframed mobile preset-0 camera so Bosh sits clearly beside the left rail, deepened alpine sunlit vs shadow contrast, brightened twin powder ribbons, and lowered strut opacity (`0.24`).
- **Pass 2 (`58.2 fps`, `29.26 KB` gz, 17/17 PASS)**:
  - Sharpened Aurora stars into crisp pinpoints (`44.` grid frequency, `.16 → .02` falloff), tuned `Alpine Noon` sunlight (`2.65`) and reduced valley mist (`0.10`) for punchier AgX sunlit snow contrast, and trimmed sky dome tessellation (`24×14`) bringing capture FPS back up to `58.2 fps` on AMD Radeon iGPU.

### Final Rubric Scores
- **Hook in 5 s**: **5/5** — Launches straight into a blazing 135 km/h 360° loop with HDR amber sparks, twin powder ribbons, clean editorial title card, and transitions smoothly to Alpenglow sunset gap flight.
- **Feel / juice**: **5/5** — AgX + structured sky PMREM, half-res HDR bloom, twin snow-spray powder ribbons, air-stream ribbon, scarf Verlet physics, hitstop + bailout slow-mo, stunt flip/loop/medal toasts, mood-adaptive WebAudio bed.
- **Clarity**: **5/5** — Crisp Krea-style Lucide left tool rail, collapsible mood-adaptive Sketchbook drawer with live seg count/medals/cabinet, clean `?demo` canvas overlay with zero bottom pills.
- **Performance / robustness**: **5/5** — `58.2 fps` on AMD Radeon iGPU, 0 errors, 0 warnings, 0 failed requests, 17/17 Playwright invariants, `>= 40px` mobile touch targets, `29.26 KB` gz9.
- **Craft**: **5/5** — 4-layer origami Dolomites peaks, 3 distinct sky moods (Alpine Noon / Alpenglow / Aurora curtains), chamfered `RoundedBoxGeometry` carved sled & Bosh, shareable `#s=` custom tracks & 8-slot Display Cabinet.
- **Average**: **5.0 / 5.0**.
