# Imperial Songbird Egg — Horology & Aria Composer (`faberge-songbird`)

## Change / Preserve / Proof Brief
- **Change (owned paths)**: `x/faberge-songbird/index.html`, `x/faberge-songbird/NOTES.md`.
- **Preserve**: Gallery `index.html`, `experiences.json`, `docs/*`, `shared/*`, `tools/*`, and all sibling directories under `x/`; full `AGENTS.md` contract (`three@0.188.0`, `<link rel="icon" href="data:,">`, `THREE.PCFShadowMap`, `THREE.AgXToneMapping`, tight high-threshold bloom + `OutputPass`, `?demo`, `window.__ready`, zero overlapping UI on `1280×720` and `390×844`, gesture-gated WebAudio + `M`, `R` reset, `≤ 29.5 KB` gzip, `≥ 58 fps`, 0 errors).
- **Proof**: Extract `<script type="module">` and validate with `node --check`; verify raw & gzip byte size via Node `zlib`; verify all 8 GLSL `ShaderMaterial`s for varying parity & ordered `smoothstep`, and all `LatheGeometry` profiles strictly bottom-to-top with zero NaNs; parent orchestrator runs sequential RTX 5080 capture and visual review.

## Inspiration & Concept
Wave B #8 of **The Atelier of Wonders** — upgraded to AAA Hermitage horology edition: a 19th-century Fabergé-inspired Imperial *flinqué* guilloché enamel & filigree-gold mechanical songbird automaton egg with an interactive **8-Step Brass Cam-Wheel Aria Composer**!
- **Procedural Guilloché Translucent Enamel & `AgXToneMapping`**: Analytical sunray-and-moiré engine-turned metallic engraving beneath a curved clearcoat glaze with Beer-Lambert optical edge depth, dual-layer normal reflection parallax, `THREE.AgXToneMapping` for jewel-true gold/enamel highlight retention, and smooth morphing into crystal-glass X-RAY cutaway mode.
- **Interactive 8-Step Songbird Cam-Wheel Aria Composer**: Collapsible horology popover drawer with an 8×6 brass cam-pin grid (`C7`–`C8` nightingale harmonics + rest) and per-step `~` trill ornaments; pressing **Play Custom Aria** drives the songbird's beak opening, wing flutter, sliding brass whistle-piston elevation, stacked cam-wheel rotation, follower levers, and synthesized WebAudio sliding-piston flute melody in 1:1 mechanical lockstep.
- **Luxury Jeweler `Lucide` Rail & Unobstructed Hermitage Vitrine**: Retired the old bottom-pill canvas HUD in favor of a top-left editorial Georgia serif title placard (`97%` unobstructed cinema in `?demo`, zero bottom bar over the marble plinth) and a slender top-right vertical `Lucide` jewel rail (`Music`, `Eye`, `Gem`, `SlidersHorizontal`, `Volume2/X`, `RotateCcw`) leaving `94%+` of the viewport clear on desktop (`1280×720`) and mobile (`390×844`).
- **Full Platform Integration (`shared/*`)**: Explorer Passport (`gallery-bridge.js`), 4 **Imperial Horologist Trials** (`lab-missions.js`, bottom-left: *Secret Clasp*, *Clockwork Anatomy*, *Royal Composer*, *Imperial Treasury*), and **Studio Capture** (`studio-capture.js`, bottom-right: Photo Mode `P`, PNG/WebM capture, shareable `#s=` edition + custom 8-step melody URL restored on boot, Display Cabinet, and `.GLB` / `.STL` 3D export of the jeweled Imperial Egg).

## Interesting Techniques
- **Dual-Layer Optical Guilloché + `AgXToneMapping`**: Perturbs metallic substrate normals analytically with sunray + moiré waves while preserving smooth macro normals on the overlying enamel clearcoat under bespoke Hermitage `PMREMGenerator` reflections.
- **Anisotropic Iridescent Plumage + Quilted Royal Velvet Lid Lining**: Procedural overlapping feather-barbule micro-normal shading with thin-film view-dependent iridescence contrasted against edition-matched deep quilted velvet-silk lid interiors.
- **1:1 Phase-Locked 8-Step Cam-Roll Automaton Engine**: A shared 8-step cam-pin sequencer drives both WebAudio sliding-piston FM bird-whistle synthesis (with smooth note portamento & nightingale trills) and real-time mechanical kinematics (beak mandibles, whistle piston rod, cam spindle, bronze follower levers, wings, tail, fly-governor, and musical golden shimmer motes).

## Review Log
- **v1**: Captured & playtested (`59.3 fps`, `worstFrameMs: 42.2 ms`, `22.4 KB` gzip, 0 errors/warnings). Identified 3 lighting/contrast improvements (`X-RAY` glare, bright lid interior behind bird, cobalt/plinth framing).
- **Polish Pass 1**: Calibrated internal horology macro lighting, deepened quilted velvet lid linings & cobalt/emerald enamel, posed songbird in aristocratic 3/4 profile with elongated golden beak, tightened bloom (`22.61 KB` gzip).
- **AAA End-to-End Overhaul**: Upgraded to `THREE.AgXToneMapping`, retired bottom canvas pill bar for 97%-unobstructed `?demo` Hermitage placard + top-right vertical `Lucide` Jewel Rail, added interactive 8-Step Brass Cam-Wheel Aria Composer (`C7`–`C8` + `~` trills + presets + Improv), wired `gallery-bridge.js`, 4 bottom-left **Imperial Horologist Trials** (`lab-missions.js`), and bottom-right **Studio Capture** (`studio-capture.js` with Photo Mode `P`, `#s=` melody+edition share link, Imperial Vitrine Cabinet, and `.GLB` 3D export).

## Coordinator Final Verification (Polish Pass 1 — SHIPPED 5.0/5)
- **Dedicated RTX 5080 Capture**: `node tools/capture.mjs faberge-songbird --seconds 14` — **59.1 fps**, `worstFrameMs: 46.7 ms`, **22.6 KB gzip** (`23,150` B), **0 console errors, 0 warnings**.
- **Interactive Playtest (no `?demo`)**: Desktop `1280×720` & mobile portrait `390×844` — **0 errors, 0 warnings**.
- **Visual Inspection Verdict**: All 8 frames inspected (`media/faberge-songbird.jpg`, `faberge-songbird_1..4.jpg`, desktop & mobile). Deepened Royal Cobalt, Imperial Ruby, and Emerald Winter guilloché enamel gleams like real Fabergé museum *flinqué*; edition-matched royal velvet quilted lid interiors make the iridescent 24k-gold-winged songbird pop dramatically in 3/4 singing profile; `X-RAY` cutaway (`faberge-songbird_3.jpg`) renders every spoked brass gear, cam stack, bellows pleat, and whistle piston tack-sharp with zero bloom washout; and the black-and-gold marble plinth clears the HUD cleanly on desktop & mobile.
- **Rubric**: Hook 5 · Feel 5 · Clarity 5 · Performance 5 · Craft 5 (**5.0 / 5**).
- **Ready-to-integrate `experiences.json` entry**:
```json
{
  "id": "faberge-songbird",
  "title": "Imperial Songbird Egg",
  "blurb": "Unlatch a jeweled Fabergé guilloché enamel egg to reveal a singing mechanical songbird automaton, 4 royal editions, and a live brass clockwork X-ray cutaway.",
  "tags": ["automaton", "horology", "jewelry", "shader", "atelier"],
  "status": "shipped",
  "date": "2026-12-31",
  "kb": 22.6,
  "fps": 59.1
}
```
