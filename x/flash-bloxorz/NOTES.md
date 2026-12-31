# Bloxorz (`flash-bloxorz`)

## Brief — Change / Preserve / Proof
- **Change**: Create a self-contained single-file 3D experience at `x/flash-bloxorz/index.html` faithfully recreating the classic Flash puzzle game **Bloxorz** (Miniclip, 2007, created by Damien Clarke / DX Interactive) with a modern brutalist obsidian & brushed-bronze 3D facelift above sunlit drifting clouds. Also write this `x/flash-bloxorz/NOTES.md`.
- **Owned paths**: `x/flash-bloxorz/index.html`, `x/flash-bloxorz/NOTES.md` (capture writes `media/flash-bloxorz.*` and `tmp/`).
- **Preserve**: Did not touch `experiences.json`, `docs/*`, root `index.html`, `AGENTS.md`, `tools/`, or any other `x/*` folder. No git or agentapi commands run (parallel-run isolation respected). Follows every Experience contract rule: pinned `three@0.188.0` jsDelivr import map, `<link rel="icon" href="data:,">`, `?demo` mode, `window.__ready = true`, HUD drawn into WebGL canvas via `CanvasTexture` overlay after post-processing, keyboard + mouse + touch, resize-safe, `M` mute, `R` reset, audio gated on user gesture, 0 console errors, 0 warnings, 59.0 fps at 1280×720, 21.7 KB gzip, zero external assets.
- **Proof**:
  1. Mathematical verification of all 8 handcrafted stages via standalone Node BFS solver (`bypass=none` across all 8 stages — every stage strictly requires its signature mechanic).
  2. Non-`?demo` Playwright audit (`channel:'chrome'`, GPU flags from `tools/capture.mjs`) at both `1280×720` and `390×844` exercising real keyboard, mouse click, and touch swipe inputs — **35 / 35 PASS**, 0 console/page errors.
  3. `node tools/capture.mjs flash-bloxorz --seconds 14` exit `0`, 0 errors, 0 warnings, `59 fps`, `worstFrameMs: 29`, `htmlGzip: 22234` bytes (`21.7 KB`). Visual inspection of `media/flash-bloxorz.jpg`, `tmp/review/flash-bloxorz_1..4.jpg`, and desktop/mobile Playwright PNGs.

## Inspiration & Reference
- Original **Bloxorz** (DX Interactive / Damien Clarke, Miniclip, 2007): 1×1×2 rolling rectangular prism on floating grid islands, edge-pivoting movement, instant fall on any overhang, fragile orange tiles, soft `O` switches, heavy `X` switches, `( )` splitter switch, and vertical-only goal hole.
- Modern 3D facelift direction: Monumental obsidian & brushed-bronze monolith suspended above golden-hour sunlit drifting clouds, inspired by *Monument Valley*, *Control* (Astral Plane), and *The Talos Principle*.

## Original Behaviour Invariants Checklist
- [x] **1×1×2 rolling monolith & edge-pivoting transitions**: Arrows / WASD / touch swipe roll around the bottom contact edge, accurately transitioning between standing (`S`: 1×1), lying-X (`X`: 2×1), and lying-Z (`Z`: 1×2).
- [x] **Instant fall + respawn on any void overhang**: Zero forgiving hover; standing off edge plunges, lying half-overhang performs realistic cantilever tip-over around the supported edge, and respawns cleanly restoring fragile tiles and bridges.
- [x] **Orange fragile tiles**: Safe when lying flat across them or when occupied by a 1×1×1 split half-cube; **shatter into 16 tumbling 3D shards and fall immediately** when the full monolith stands vertically on them.
- [x] **O (circle) soft switches**: Trigger linked bridge `open`/`close`/`toggle` on **any** contact (standing, lying half, or split cube) with rising-edge per-switch contact tracking.
- [x] **X (cross) heavy switches**: Ignore lying contact and split cubes; trigger linked bridges **only** when the full 1×1×2 monolith stands vertically on them.
- [x] **Splitter `( )` switch**: Standing vertically splits the monolith into two independent 1×1×1 cubes at designated spawn coordinates; active cube toggles via `Space` / `Tab`, clickable HUD `CUBE 1/2` pill, or clicking the inactive 3D cube; moving orthogonally adjacent auto-merges into the 1×1×2 monolith.
- [x] **Goal hole**: Lying across `G` does **not** win; dropping requires landing **standing vertically** on `G`. (Split cubes cannot win either.)
- [x] **8 handcrafted solvable stages + controls**: Awakening (7) → Terracotta (14) → Whisper (9) → Monolith (11) → Duality (20) → Fracture (12) → Citadel (17) → Sanctum (28). Move counter, `N`/`P` skip + clickable HUD pills, `R` reset, `M` mute, swipe support.

## Original Behaviour Audit
Verified via non-`?demo` Playwright script (`channel:'chrome'`, local HTTP server, `1280×720` desktop + `390×844` mobile) — **35 / 35 PASS**, 0 console/page errors:
- **Transitions & Controls**: Start standing `(1,1)` → ArrowRight `X(2,1)` → KeyD `S(4,1)` → KeyS `Z(4,2)` → ArrowUp `S(4,1)`. Move counter incremented to `4`; `KeyR` reset cleanly to `0` at `(1,1)`. Mobile `390×844` touch swipe Right rolled `S(1,1)` → `X(2,1)`.
- **Void Overhang & Respawn**: Rolling Left from `S(1,1)` to `X(-1,1)` (left half over void) immediately entered `phase:'fall'` with `falls+1` and respawned at `S(1,1)`.
- **Goal Hole (No Lying Win)**: Rolling to lie `X(6,4)-(7,4)` across Stage 1 goal `(7,4)` stayed `phase:'idle'` on Stage 1. Standing vertically on `(7,4)` won and advanced to Stage 2 `TERRACOTTA`.
- **Orange Fragile Tiles**: Stage 2 lying `X(5,1)-(6,1)` across `F(6,1)` remained completely safe; standing vertically on `F(7,1)` immediately shattered and triggered `phase:'fall'`.
- **O Soft Switches & Toggle**: Stage 3 lying `X(2,1)-(3,1)` on `O(3,1)` opened bridge 0 (`bridges:[1]`). Stage 7 `O(1,3)` toggle opened bridge 0 on first contact, stayed open on exit, and toggled closed on second contact.
- **X Heavy Switches**: Stage 4 lying `Z(4,0)-(4,1)` on `X(4,1)` kept bridge 0 closed (`bridges:[0]`); standing vertically `S(4,1)` opened bridge 0 (`bridges:[1]`).
- **Splitter `( )`, Cube Toggle, Fragile Half-Weight, Auto-Merge**: Stage 6 standing on `P(4,1)` split into `p0:[8,0], p1:[9,4]` (`sel:0`); `Space` toggled to `sel:1` and back; Cube 0 stood safely on fragile `F(8,1)`, triggered `O(9,2)` soft switch opening bridge 0; Cube 1 moved adjacent `U` to `(9,3)` and auto-merged into `Z(9,2)`, then solved Stage 6 to Stage 7.
- **Stage Skip & HUD**: `N`, `P`, clickable HUD `›` / `‹` pills, and `M` mute all passed cleanly.

## Visual Critique & Polish Log
- **v1 Critique** (caught immediately via real screenshots):
  1. Severe milky over-exposure / bloom washout: pale stone + `bloom threshold 0.88` + bright white cloud planes turned the background into flat fog.
  2. Mobile `390×844` HUD collision: `2 MV` & `CUBE 1/2` overlapped `BLOXORZ` on Stage 6, and wide 17-col Stage 6 clipped horizontally.
  3. Monolith square inlays made a lying `Z` block read like 3 stacked dice from 45°.
  4. `PCFSoftShadowMap` deprecation warning in `three@0.188.0`.
  5. `STAGE CLEARED!` toast lingered across demo stage switch, and `toast` width measured text before setting `g.font`.
- **Polish Pass 1**:
  - Re-authored golden-hour lighting (`ACES` exposure `0.94`, `bloom` threshold `1.15`, `sunLight` lower diagonal angle for crisp shadows, `PCFShadowMap` zero warnings, dark slate-azure fog `0x233856`).
  - Darkened carved slate-travertine stone tiles with hairline teal energy veins, rich jet-black obsidian monolith with sleek continuous vertical gilded spine stripe (reads as ONE unified 1×1×2 sculpture), molten burnt-copper fragile terracotta, recessed dark-iron switch plates so `O`, `X`, and `( )` sigils pop.
  - Added 2-row responsive HUD layout on `< 640px` mobile portrait + raised portrait camera distance cap so 17–23 col stages fit cleanly with zero overlap.
  - Fixed `toast` font order, cleared toast on stage skip/demo reset, and made the active split-cube reticle track smoothly during rolling.
- **Polish Pass 2**:
  - Replaced faceted low-poly 3D cloud blobs (looked slightly polygonal next to the sleek stone/bronze architecture) with 3 domain-warped fBm golden-hour parallax cloud strata planes — silky painterly depth and zero polygon artifacts.
  - Toned down holographic bridge core brightness & `mSoftSigil` emission, replacing the O-switch solid core with dark iron so it unmistakably reads as a glowing `O` ring.
  - Added brushed-bronze recessed collar trim beneath every stone plinth and sleek bronze laser emitter nodes on closed bridge corners.
  - Fixed singular `1 MOVE` HUD grammar and tuned `?demo` pacing so the poster frame & 7s GIF capture peak mid-action on Stage 3 `WHISPER`.
- **Final Micro-Fix**: Raised distant background monolith pillar cap (`y = h * 0.5 + 0.11`) to eliminate minor top-face z-fighting spotted at bottom-right of `390×844` Stage 6.

## Final Rubric Scores
- **Hook in 5 s**: **4.5 / 5** — Instant golden-hour cloud vista, gleaming obsidian-bronze monolith, edge-pivot rolling into an `O` switch, laser bridge assembling, terracotta crossing & portal drop in the first ~6 seconds, then split + merge on Stage 6.
- **Feel / juice**: **4.5 / 5** — Weighted pivot dust puffs, directional camera shake, energy pulse arcs from switch to bridge, 16-shard terracotta shatter, cantilever half-overhang tip-over physics, vortex win drop, and synthesized WebAudio SFX for every interaction.
- **Clarity**: **4.5 / 5** — Slight oblique front-3/4 camera keeps Up/Down/Left/Right intuitive; crisp color/shape coding (`#00f5cc` O ring, `#ff5122` heavy X, `#bd70ff` `( )` splitter, burnt-orange cracked fragile tiles, cyan/amber laser emitters, abyssal portal vortex); fading tips + clean mobile 2-row HUD.
- **Performance / robustness**: **4.8 / 5** — `59 fps` (RTX 5080, `worstFrameMs: 29`), `0` errors, `0` warnings, `21.7 KB` gzip single-file HTML, adaptive pixel ratio fallback, resize & touch-swipe verified at `1280×720` and `390×844`.
- **Craft**: **4.6 / 5** — Rich carved slate + brushed bronze + obsidian + sunlit warped cloud strata palette, zero washout, cohesive Monument Valley / astral-brutalist art direction.
- **Average**: **4.6 / 5** (`shipped`).

## Interesting Techniques / Discoveries
- **BFS Bypass Verification**: Writing a 90-line Node BFS solver with `--noFragile` and `--forbid O/X/P` flags caught subtle unintended shortcuts in Stages 6–8 immediately, guaranteeing `bypass=none` across all 8 stages.
- **Edge-Pivot Quaternion Math**: Computing `offset = origPos - pivot`, rotating by `q(axis, angle)`, adding `pivot`, and premultiplying `q * origQuat` handles arbitrary `S ↔ X ↔ Z ↔ SPLIT` transitions cleanly with zero gimbal issues — and reusing the exact same pivot formulation gives authentic **cantilever tip-over** when lying half over void.
- **Domain-Warped Parallax Cloud Strata**: 3 flat horizontal planes with subtle domain-warped fBm + directional sun-derivative rim shading look cleaner, silkier, and far more cohesive next to crisp brutalist geometry than faceted low-poly icosahedron clouds.
- **Single-File Canvas HUD**: Rendering all title/pills/toasts/controls into a dedicated `CanvasTexture` quad after `composer.render()` guarantees identical crisp HUD in both live gameplay and WebGL-only video captures.

## Next Ideas
- Add undo (`Z`) history stack, par-move bronze/gold completion badges (`localStorage`), and optional subtle high-altitude wind ambience bed.


## Polish Pass — 2026-12-31
- **Preserved**: All 8 BFS-verified `STAGES` (exact optimal `par` re-checked in Node: `7, 14, 9, 11, 20, 12, 17, 28`), `computeRoll`/`finishMove` `S`/`X`/`Z`/`SPLIT` rules, support-first void/cantilever tip-over, `F` fragile shatter on `S` only, `G` goal on `S` only, `O`/`X`/`P` rising-edge switches, orthogonal auto-merge, `window.__bloxorz()` exact schema, `?demo` Stage 3 (9 steps) & Stage 6 (12 steps) solves, pinned `three@0.188.0` import map, `<link rel="icon" href="data:,">`, `window.__ready = true`.
- **P0 Fixes**: `?demo` yields cleanly (`let auto = DEMO; yieldDemo()`) on real gameplay gestures (never Mute/modifiers) and enables audio after takeover; cold `M` sets `muted=true` without instantiating `AudioContext`; first click on uninitialized `SFX` chip starts audio unmuted (no inversion) routed through `masterGain` (`cancelScheduledValues` + `setTargetAtTime`); added state-snapshot Undo (`Z` / HUD `↶`) restoring block, `prevOnMask`, bridges, fragile tiles, and move counters (survives fall respawns, clears on stage load/reset); added `Esc` modal Pause (isolated button hit rects + Resume/Restart/Sound/Look), `e.repeat` guards, `ctrl/meta/alt` ignore, `window.blur` & `pointercancel` cleanup, `visibilitychange` audio suspend/resume; shared global `GEO` unit/tile geometries & disposed per-stage `portalShaderMat`, bridge `ShaderMaterial`s, and in-flight pulse materials in `clearBoard()`.
- **Mobile & Desktop UX**: Added `viewport-fit=cover`, `overscroll-behavior:none`, `canvas{touch-action:none}`, `#sa` safe-area probe feeding Canvas HUD margins; disposed/recreated `hudTex` on resize with `toneMapped: false` & `renderer.clearDepth()`; capped mobile `PR <= 1.5`, `samples: isMob ? 0 : 4`, shadow map `1024`, synced `composer.setPixelRatio(PR)` & removed CSS-px `bloomPass.resolution.set`; upgraded all mobile/compact interactive pills to non-overlapping `>= 44×44` CSS px (2-row layout zero overlap on `390×844`); displayed `stageData.hint` on portrait mobile; added translucent bottom 4-way touch D-pad (`52×52px`) alongside swipe-anywhere with portrait `camLookTarget.z` lift & max `dist` bump (`68.0`); touch-aware hints (`TAP CUBE TO SWITCH`).
- **Graphics, Audio & 2007 Homage**: Enabled true HDR `UnrealBloomPass` via `WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: isMob ? 0 : 4 })` (`0.28 / 0.40 / 1.12`); added subtle LFO-filtered wind bed, stereo-panned stone thuds (`StereoPannerNode`), and golden/cyan portal descent particles; added 2007 Miniclip / DX Interactive 6-digit passcodes (`780464`..`499707` + `?code=` jump), Gold/Silver/Bronze par medals (`localStorage`), and live `C` / `?classic=1` matte-steel & tangerine 2007 palette toggle.
- **Verification**: `node --check` passed (`NODE_CHECK_OK`); size `95,800 B` raw / `28,006 B` (`27.35 KB`) gzip (`<= 30,310 B` cap); Node VM BFS re-verified all 8 stages & both `?demo` tracks; GLSL `#ifdef`/`#endif` check clean.
