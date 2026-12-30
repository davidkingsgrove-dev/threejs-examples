# Tank Arena (`tank-arena`)

## Brief — Change / Preserve / Proof
- **Change**: Built a self-contained single-file Three.js experience at `x/tank-arena/index.html` (plus this `NOTES.md`): a punchy sunlit miniature Wii-Play-Tanks-inspired 3D tabletop Tank Arena with articulated procedural tanks, walnut-framed oak parquet diorama, carved sandstone ricochet walls, destructible wooden crates shattering into tumbling 3D physics planks, signature bank-shot ricocheting shells with live dark-cased dashed laser bounce preview, proximity mines, wall-aligned & ground shockwave rings, subtle hitstop & camera shake, 5 escalating bot waves (Scout, Bank-Sniper, Heavy Twin-Shot), score + localStorage high score, responsive mouse/keyboard/touch controls (with 90°-rotated lengthwise portrait framing on mobile), and gesture-gated synthesized WebAudio SFX.
- **Preserve**: Left gallery (`index.html`), manifest (`experiences.json`), docs (`docs/*`), tools (`tools/*`), and all sibling `x/*` folders untouched. Verified every Experience Contract must-have: `three@0.188.0` static CDN import map, zero external asset files, `<link rel="icon" href="data:,">`, `touch-action: none`, `?demo` autopilot with immediate hook & graceful user handoff, `window.__ready = true` after first rendered frame, post-processed CanvasTexture HUD with `hudTex.dispose()` on resize, desktop + 390×844 portrait mobile touch support (`DPR <= 1.25` on coarse pointers), `R` restart without reload, `M` mute (silent in `?demo`), zero console/page/request errors, 58.9 fps at 1280×720, and 26.1 KB gzipped (`26728` bytes <= 30 KB).
- **Proof**:
  1. Final `node tools/capture.mjs tank-arena` exited 0 (`ok: true`, `errors: []`, `warnings: []`, `fps: 58.9`, `htmlGzip: 26728` = `26.1 KB`).
  2. Final interactive play-test (`play_check_any.mjs tank-arena`, without `?demo`) exited 0 (`{"id":"tank-arena","ok":true,"errors":[]}`) across 1280×720 desktop and 390×844 mobile.
  3. Direct visual inspection of `media/tank-arena.jpg`, `tmp/review/tank-arena_1..4.jpg`, `tank-arena_desk.jpg`, and `tank-arena_mob.jpg` after v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- **Wii Play: Tanks!** (Nintendo, 2006) — miniature wooden tabletop diorama aesthetic, readable painted toy tanks, wall-ricochet bank shots, destructible wooden cover, proximity mines, and escalating enemy tank classes.
- Tactile r/threejs miniature workshop dioramas (sunlit studio key + sky hemisphere lighting, tight HDR bloom restricted to shells/lasers/sparks, workbench storytelling props).

## Review Log

### v1 Critique (Captured: 59.0 fps, 28.1 KB gz, 0 errors)
- **Scores**: Hook 4 · Feel/juice 4 · Clarity 3 · Performance/robustness 4 · Craft 4 (avg **3.8**)
- **Top issues identified on real frames (`media/tank-arena.jpg`, `tmp/review/*`, desktop & mobile)**:
  1. **Sniper telegraph laser clipped outside walnut frame** when firing near an outer rail because raycast started at the extended barrel tip instead of tank center.
  2. **Portrait mobile (390×844) cropped ~45% of the arena**, hiding both red enemy tanks off-screen to the right.
  3. **Stone wall top caps blew out nearly flat white** under directional sun, and pale oak planks lowered contrast for glowing yellow/cyan bounce lasers.
  4. **Tread stamps looked like scattered muddy rectangles** when bots rotated in place, and workbench ruler/dice props lacked surface detail.
  5. **Demo Wave 1 lacked Heavy Twin-Shot variety** and aggressive bot dodging prevented bank shots from landing enough kills inside the 12 s clip.

### Polish Pass 1 (Captured: 58.9 fps, 25.8 KB gz, 0 errors)
- Traced all ricochet previews, sniper telegraphs, bank-shot solvers, and shell spawn probes strictly from tank center with clamped safe muzzle offsets — completely eliminated wall-clipping lasers/shells.
- Rotated the portrait (`aspect < 0.88`) tabletop camera 90° lengthwise so the entire 23×15 board fits edge-to-edge on 390×844 with player tank at bottom, enemies ahead at top, and screen-aligned virtual joystick input.
- Upgraded dashed laser ribbons to a dark-ink-cased HDR shader + spherical bounce nodes; deepened honey-oak floor planks; added carved limestone paver `stoneCapTex` with brass corner rivets; replaced rectangle tread marks with cleated rubber tread prints stamped strictly on translation; added graduated ruler ticks, Heavy Twin-Shot floating HP pips, and all 3 enemy classes in `?demo`.

### Polish Pass 2 — Final (Captured: 58.9 fps, 26.1 KB gz, 0 errors)
- Added 6-face procedural pip textures to the miniature workbench dice and slightly higher brass rail roughness (`0.38`) to prevent specular blowout on portrait mobile.
- Added normal-aligned vertical wall ricochet shockwave rings alongside floor rings on every wall bounce.
- Tuned enemy shell dodging (`sh.bouncesDone === 0`) so bots sidestep naive direct shots while clever wall-ricochet bank shots reliably catch them off-guard (showcasing multiple live bank-shot kills & Heavy Twin-Shot destruction in the 12 s demo!).
- Gave the mobile `DRIVE` virtual stick label extra bottom margin (`H - 76 * dpr`).

### Final Rubric Scores
- **Hook in 5 s**: `5/5` — Sunlit miniature workbench diorama, live dark-cased multi-bounce lasers, shattering crates with tumbling physics planks, and bank-shot kills land immediately.
- **Feel / juice**: `5/5` — Barrel recoil + hull pitch kick + springy antenna jiggle, hitstop, damped camera shake, dual floor+wall shockwave rings, soft-core circular sparks, mid-air shell interception, and full synthesized WebAudio SFX suite.
- **Clarity**: `5/5` — Crisp dark-outlined lasers, color-coded lock-on states, crimson Bank-Sniper telegraph beams, Heavy HP bar, clean post-process HUD, and edge-to-edge 90°-rotated portrait mobile framing.
- **Performance / robustness**: `5/5` — 58.9 fps at 1280×720, zero console/page/request errors on desktop & mobile, `HalfFloatType` EffectComposer, `frustumCulled = false` on all instanced pools, `hudTex.dispose()` on resize, adaptive DPR.
- **Craft**: `4/5` — Articulated beveled tanks, honey-oak floorboards, carved limestone walls, iron-cornered wooden crates, carpenter pencil, graduated ruler, and pip-dotted wooden dice; subtle normal/roughness maps could elevate macro-relief even further.
- **Final Average**: **4.8 / 5.0** — **Status: `shipped`**

## Interesting Techniques Discovered / Created
- **Center-anchored analytical ricochet tracing**: Running both the live dashed preview, Bank-Sniper solver, and sub-stepped shell spawn probe from the tank center (while visually trimming segment 0 to the clamped barrel tip) guarantees 100% parity between preview and shell trajectory and prevents muzzle-through-wall leaks when hugging borders.
- **Dark-cased HDR dashed laser shader**: Blending a dark charcoal outer casing (`vec3(0.06, 0.08, 0.12)`) directly into the ribbon fragment shader around an HDR emissive dash core keeps ricochet lines razor-sharp over sunlit wooden floors even under heavy H.264/GIF compression.
- **90° lengthwise portrait camera rotation**: Rotating the tabletop diorama camera onto the `-X -> +X` axis in portrait viewports (`aspect < 0.88`) matches the 23×15 arena to 390×844 phones edge-to-edge, placing the player naturally at the bottom and enemies ahead while remapping screen-space stick inputs seamlessly.
- **Bank-shot rewarding AI dodge rule**: Limiting bot shell-dodging to unbounced direct shells (`sh.bouncesDone === 0`) makes wall-ricochet bank shots genuinely superior tactically, echoing the soul of *Wii Play: Tanks!*.

## What to Try Next
- Add procedural normal/roughness maps for wood grain and carved limestone masonry.
- Add conveyor belts, steel breakable blocks, or a 2-player local hotseat / custom tabletop level editor with shareable `?seed=` layouts.
