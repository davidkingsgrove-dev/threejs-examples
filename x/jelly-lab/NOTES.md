# Jelly Lab (`jelly-lab`)

## AAA Upgrade — Change / Preserve / Proof (2027-01-01)

- **Change (owned paths only)**:
  - `x/jelly-lab/index.html` — full AAA upgrade:
    - **UI Archetype**: Retired the legacy canvas bottom pill bar in interactive play (`!DEMO`). Replaced with a frosted pastel milk-glass **Krea-style minimal `Lucide` floating icon rail** (`lucide@0.469.0/+esm`: Candy, Trophy, Scissors, Merge, Zap, Volume2/VolumeX) with compact Shapes (`7 shapes + Random + Tricks`) and Challenges popovers, plus a **collapsible `Tweakpane v4` confectionery inspector** (`expanded: false`, auto-shrinking to a compact `LAB` pill on collapse). `?demo` keeps a pure throttled `CanvasTexture` editorial title card (`JELLY LAB · SOFT-BODY CONFECTIONERY · 7 SHAPES`) with zero HTML panels or bottom bars.
    - **3 New Gummy Shapes (7 total)**: Added seamless SDF + Naive Surface Nets + Taubin-smoothed **Octopus** (dome head + 6 curled splayed tentacles), **Donut** (plump flat ring torus with strawberry glaze shader `uIcing` & open hole), and **Faceted Gem** (crisp hexagonal crystal planes) alongside **Bear**, **Star**, **Cube**, and **Caramel Purin**.
    - **3 Mini-Challenge Modes & Passport Medals**: **Free Sandbox**, **5-High Jelly Stack** (center pedestal target ring, 5 mint-lit tier arcs, 2.0s unsupported hold check, timer, Gold/Silver/Bronze medal), and **Slingshot Candy Hoop** (sliding acrylic backboard + rose-gold rim + swaying net + live parabolic launch arc preview dots, 45s timed score, swish & streak multipliers, Bronze/Silver/Gold/Platinum medals). Wired `reportScore` / `getPassport` / `showToast` from `../../shared/gallery-bridge.js`.
    - **Interactive Modifiers & Juice**: **Slice** (`X` tool: tap or swipe candy laser to split any jelly into 2 bouncy half-scale gummies), **Fuse** (`F` tool: select 2 jellies to merge into a color-blended jumbo gummy), **3D instanced pastel confetti** bursts (120 tumbling ribbons), and **pitch/scale-scaled WebAudio squelch SFX** (resonant bandpass wet squelch + slice snip + fuse slurp + hoop swish + victory marimba arpeggio).
    - **Visuals & Shared Hooks**: `THREE.AgXToneMapping` (`exposure: 1.0`), structured bright pastel studio **PMREM softbox IBL** with negative-fill contrast cards (`environmentIntensity: 0.20`), `HalfFloatType` `EffectComposer` bloom (`threshold: 1.22, strength: 0.08, radius: 0.22`), beveled **`RoundedBoxGeometry`** laboratory tray, silicone feet, flush acrylic side rails & rose-gold corner posts; wired `../../shared/studio-capture.js` (`mountStudioToolbar` bottom-right, `P` Photo Mode, PNG snapshot, Display Cabinet, `#s=` URL share hash via `decodeStateHash`) and `../../shared/gamepad.js` (`createGamepad`). Moved Pyramid shortcut from `P` → `Y` to avoid conflicting with Photo Mode.
  - `x/jelly-lab/NOTES.md` — AAA upgrade record, critique, fixes, final scores.
  - Capture outputs written by `tools/capture.mjs`: `media/jelly-lab.mp4`, `media/jelly-lab.jpg`, `media/jelly-lab.gif`, `tmp/jelly-lab.capture.json`, `tmp/review/jelly-lab_1..4.jpg`.
- **Preserve**:
  - Zero edits outside `x/jelly-lab/`; no `git` commands; `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `shared/*`, `tools/*`, and other `x/*` folders untouched.
  - Single self-contained `index.html` pinned to `three@0.188.0`, `<link rel="icon" href="data:,">`, `window.__ready = true` after first frame, resize-safe `hudTex.dispose()` recreation, mouse + keyboard + touch (`touch-action: none`), `M` mute, `R` reset, DPR capped (`2` desktop / `1.5` coarse touch), WebAudio unlocked on gesture (silent in `?demo`), `htmlGzip <= 30720` B.
- **Proof**:
  - `node tools/capture.mjs jelly-lab` exited `0`: `ok: true`, `errors: []`, `warnings: []`, **`htmlGzip: 30536` B (`29.8 KB`, 184 B under `30720` B cap!)**, `bytes: 74622`, `fps: 54.9` (integrated **AMD Radeon Graphics** D3D11; prior RTX run was 59.1 fps; Pass 1 hit **59.2 fps**), `worstFrameMs: 67.9 ms`, `mp4Bytes: 816973`, `gifBytes: 1015674`.
  - Real non-`?demo` Playwright playtest (`scratch/playtest_jelly-lab.mjs`) at **`1280x720` desktop** and **`390x844` mobile (`hasTouch: true`)**: exited `0`, **`errors: []`**, **`warnings: []`**, **`failed: []`**, `lucideSvgs: 6`, `hasTp: true`, `tpCol: true`, `hasZz: true`, `spawnPopoverBtns: 12`, verified Slice (`X`), Fuse (`F`), Shake (`Space` → `BOING!`), Mute (`M`), Reset (`R`), Candy Hoop, Stack 5, Tweakpane expand/collapse, and **zero mobile overlaps** (`hdr_tp: false`, `hdr_rail: false`, `tp_rail: false`, `rail_zz: false`, `zz_hc: false`, `stackOverlapZzHc: false`).

## AAA Review Critique & Polish Passes

### Pass 0 (Initial AAA Build) → Issues Found
1. Duplicate `bL` identifier (bounce light vs burst life) blocked boot — renamed `bnL`.
2. Numeric `0`/`1` passed to Three.js boolean props (`visible`, `depthWrite`, `depthTest`, `frustumCulled`, `transparent`, `needsUpdate`) caused `stkG`, `hoopG`, and `orb` to stay visible in sandbox/`?demo` because `Object3D` checks `visible === false` strictly!
3. Over-bright `PMREM` (`0.42`) + `HalfFloatType` `samples: 4` MSAA washed out pastel tones and dropped integrated AMD iGPU fps to `34.3 fps`.
4. Blue Gem overlapped behind Bear in initial `seed()`; Donut white frosting hid its hole.

### Polish Pass 1
- Introduced strict boolean aliases `const F=false, Y=true` and verified `BOOL_NUM: 0` across every Three.js/DOM boolean flag (fixing hidden `stkG`, `hoopG`, `orb`, `tth`, `rgs`, `arcD`).
- Lowered `samples: 4` → `0` on `HalfFloatType` RT and SDF grid `N: 21` → `19` (jumped AMD iGPU from **34.3 fps → 59.2 fps**, `worstFrameMs` 161.8 → 35.5 ms!).
- Colored Donut icing vivid strawberry (`vec3(1, .28, .58)`), widened Donut hole (`R=0.40, r=0.205`), deepened Purin caramel (`vec3(.24, .045, .004)`), deepened candy flavor saturation & terrazzo contrast, throttled `?demo` HUD redraw.

### Polish Pass 2 (Final)
- Playtest caught **mobile `calc(var(--st)+50px)` missing spaces** causing rail `y=0` overlap with `JELLY LAB` header — fixed to `calc(var(--st) + 52px)` (`hdr_rail: false`).
- Playtest screenshots caught **low-contrast Tweakpane white-on-pale-pink labels**, **blank yellow `#cm` chip** (`.chip{display:inline-flex}` overriding `[hidden]`), **side acrylic rails overshooting short front posts**, **Bear/Cube partially occluding Gem/Octopus**, and **tight portrait framing on `390x844`**.
- Fixed all 5: added `[hidden]{display:none!important}`, darkened Tweakpane foreground/groove/input tokens, aligned side rails (`h=0.22`) flush with front (`0.26`) & back (`0.48`) rose-gold corner posts, arranged all 7 shapes in a zero-occlusion alternating 3+4 stagger, added a balanced `Random` button (`2×4` grid), boosted `AgX` exposure (`1.0`) & sky gradient saturation, and widened portrait camera framing.
- Replaced redundant font shorthand lists with `--f` CSS var and stripped single-line JS comments to hold **`htmlGzip = 30,536` B** (`29.8 KB`, strictly `<= 30,720` B).

### Final Rubric Scores
- **Hook in 5 s**: 4.8 / 5 — All 7 distinct glossy shapes (including Octopus, Donut, Faceted Gem, Caramel Purin) + elastic stretch + mid-air Slice + confetti shower in a clean `?demo` frame.
- **Feel / juice**: 4.8 / 5 — Pitch/scale-scaled squelch SFX, Slice laser, Fuse color-blend merge, ballistic Hoop preview arc, confetti bursts, caustics, `> <` / `O` kawaii reactions, gamepad support.
- **Clarity**: 4.7 / 5 — Minimal Krea icon rail + crisp Tweakpane v4 inspector + clean mode/tool chips + zero mobile overlap.
- **Performance / robustness**: 4.7 / 5 — 0 errors, 0 warnings, 0 failed requests, 54.9–59.2 fps on integrated AMD Radeon Graphics, `htmlGzip = 30,536` B.
- **Craft**: 4.8 / 5 — `AgXToneMapping`, softbox PMREM IBL with negative fill, flush `RoundedBoxGeometry` acrylic tray & rose-gold corner hardware, vivid pastel terrazzo & jewel candy shaders.
- **Average**: **4.76 / 5** — **Status: `shipped`**

## Techniques & Historical Notes
- **Strict Three.js boolean rule**: Never pass `0`/`1` to `Object3D.visible` (`projectObject` uses `=== false`). Aliasing `F=false, Y=true` saves gzip bytes while keeping strict booleans.
- **Tweakpane v4 Pastel Milk-Glass Theme**: Override `--tp-container-foreground-color`, `--tp-groove-foreground-color`, and `.tp-rotv_t/.tp-lblv_l` explicitly when using a light translucent panel background.
- **Key Conflict Prevention**: `shared/studio-capture.js` owns `P` for Photo Mode; rebinding Pyramid to `Y` keeps both clean.
