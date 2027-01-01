# Automaton Jacquard Loom (`x/jacquard-loom`)

## Change / Preserve / Proof
- **Change**: Built a self-contained single-file Three.js (`three@0.188.0`) interactive 3D Jacquard silk weaving loom in `x/jacquard-loom/index.html` (#6 of the **Cabinet of Impossible Instruments** collection):
  - **Authentic Mahogany & Brass Loom Architecture**: Batched `InstancedMesh` mahogany & dark-walnut side frames, turned brass finials, engraved `JACQUARD · LYON 1804` overhead crown plaque, rocking wooden foot treadles coupled via a vertical brass pull-rod to the overhead cast-brass Griff rocker lever, rotating brass-capped cloth take-up roller with extruded 22-tooth ratchet gear & pawl, rear warp supply roller with hanging cast-brass tension counterweight, swinging overhead mahogany beater batten with 65 brass reed dents, and a sculpted honey-pearwood boat shuttle with polished brass prow tips & spinning silk pirn bobbin.
  - **Live Binary Jacquard Mechanism**: Overhead open-frame Jacquard headbox housing 16 rising/falling brass hooks & 16 horizontal brass sensing needles probing a rotating 4-sided square brass card prism on the left flank, wrapped by a continuous **14-card stitched parchment punch-card waterfall belt** laced together with twin `TubeGeometry` crimson silk cords and cascading into a carved mahogany card cradle. All 64 harness cords fan symmetrically through a walnut comberboard to 64 brass heddle eyes & bobbing brass lingoes, physically opening the 64 shimmering warp filaments into a glowing binary diamond warp shed.
  - **Live 3D Interlaced Woven Silk Tapestry Shader (`64×128` RGBA `DataTexture`, 32 KB)**: Custom GLSL woven micro-relief & orthogonal Kajiya-Kay anisotropic silk sheen shader rendering cylindrical warp/weft yarn cross-sections, neighbor-aware satin float crimp, dark inter-thread micro-shadow troughs, spun-silk fiber striations, orthogonal warp-vs-weft anisotropic reflections, and per-row remembered silk palettes so switching palettes mid-weave leaves multi-chapter brocade sections scrolling continuously onto the front cloth roller.
  - **Interactive Punch-Card Matrix & Controls**: Clickable on-canvas `16×12` binary punch-card card (top-right on desktop, cleanly collapsible drawer on mobile `390×844`) toggling individual holes `0 ↔ 1` live across 3D prism, hooks, warp shed, and woven silk; 4 iconic patterns (`1 HOUNDSTOOTH`, `2 DAMASK ROSE`, `3 RULE-30 CA`, `4 PERSIAN DIAMOND`), 4 silk brocade palettes (`C`), speed control (`S` `1× / 2× / 4×`), Play/Pause (`Space`), cloth reset (`R`), procedural WebAudio mechanical loom cadence (`M`, strict user-gesture gate, silent in `?demo`), `?seed=`, mouse orbit/zoom + touch pinch-zoom.
- **Preserve**: Strictly isolated to `x/jacquard-loom/index.html`, `x/jacquard-loom/NOTES.md`, and `tools/capture.mjs` outputs (`media/jacquard-loom.*`, `tmp/`). Zero edits to `experiences.json`, `docs/*`, gallery `index.html`, `tools/*`, or any sibling `x/*` folder. Zero `PCFSoftShadowMap` usage (`THREE.PCFShadowMap` only).
- **Proof**:
  - `node tools/capture.mjs jacquard-loom --seconds 14` exited `0` with `0 errors`, `0 warnings`, `htmlGzip: 25355 B (24.8 KB)`, `fps: 58.9`, `worstFrameMs: 23.2 ms`.
  - Live non-`?demo` Playwright playtest at `1280×720` and `390×844` verified live punch-card hole editing (`cardEdits: 3` desktop, `1` mobile), all 4 patterns, palette cycling, `1×/2×/4×` speeds, pause/resume, cloth reset, mute toggle, mouse orbit/zoom, mobile drawer toggle, `fps: 60.0–60.5`, `sceneCalls: 162–163`, `jsHeapMB: 11.3–18.2 MB`, `0 errors`, `0 warnings`.
  - Visually inspected `media/jacquard-loom.jpg`, all 4 `tmp/review/jacquard-loom_*.jpg` frames, and all desktop/mobile live playtest screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration
- Joseph Marie Jacquard's 1804 Lyon silk-weaving loom — the world's first programmable binary punched-card computer — and museum silk brocade weaving at Maison des Canuts, Lyon.
- Orthogonal Kajiya-Kay anisotropic textile reflectance and warm sunlit atelier horological-automaton staging.

## Review Log & Polish Passes

### v1 Critique (after initial 14s capture + live desktop/mobile playtest)
- Metrics: `27.4 KB` gz (`85.2 KB` raw), `58.6 fps`, `sceneCalls: 275`, `jsHeapMB: 10.6–18.5 MB`, `0 errors / 0 warnings`.
- Candid r/threejs visual defects caught by inspecting all 9 screenshots:
  1. **Silk specular bloom blowout** (`media/jacquard-loom.jpg`, frame 2): shallow grazing key light pushed gold weft radiance past the `1.15` bloom threshold, washing out the Damask Rose bed into chalky white glow.
  2. **Blank grey unwoven front apron** on frame 1 (`VIS_ROWS = 52` with 28 pre-woven rows left a large empty grey slab below the breast beam).
  3. **Front brass maker's plaque clipping directly through the cascading cloth** at the breast beam (`z = 1.625`).
  4. **Top Jacquard castle finials & rocker lever clipped** off the upper edge of the 16:9 viewport.
  5. **Floating air gaps between the 12 3D punch cards** on the left flank (no connecting silk lacing cords).
  6. **Dark mahogany boat shuttle blended** into the dark mahogany race-board and brass reed dents.
  7. **High static draw calls (`275`)** from unbatched frame timbers & brass corner brackets.

### Polish Pass 1
- Soft-knee compressed silk radiance below the `1.16` bloom threshold (`peak > 0.86`) and deepened all 4 silk brocade palettes so Damask Rose, Rule-30, and Emerald Persian Diamond stay rich & tactile at every camera angle.
- Replaced the blank grey starter apron with an **ornate woven royal starter hem & gold Greek-key border** (`gy < 0`), eliminating any flat grey surface from frame 1.
- Relocated the maker's plaque onto the overhead mahogany castle crown (`JACQUARD · LYON 1804` procedural brass engraving), completely clear of the cloth.
- Rebuilt the left-flank punch-card belt as a **snug 14-card stitched waterfall** threaded by **twin continuous crimson silk lacing cords (`TubeGeometry`)** cascading smoothly into a wider carved mahogany cradle.
- Upgraded the flying boat shuttle to warm contrasting **honey-pearwood** with larger gleaming brass prow cones, brighter spun-silk pirn bobbin, luminous weft filament, wider diamond warp shed (`+0.30 / -0.22`), and 48 fell-line beater-strike silk-glint sparks.
- Batched static mahogany, dark-timber, and brass fittings into 3 `InstancedMesh` batches (`sceneCalls: 275 → 163`, `htmlGzip: 27.4 KB → 24.5 KB`, `fps: 58.9`).

### Polish Pass 2 (Final)
- Tuned silk specular sheen tint (`mix(baseCol * 1.65, gold, (1 - acc) * 0.38)`) so Venetian crimson Damask accent rows retain deep jewel-ruby saturation rather than shifting dusty pink under key light.
- Raised `crownPlaque` clarity with satin-gold engraving & gentle emissive warmth; adjusted mid-demo camera distance (`7.95–8.70`) so both top brass crown finials and the overhead rocker lever stay framed with clean headroom throughout `media/jacquard-loom.jpg` and all review frames.
- Brightened `KYOTO OBI` (`#ff7d6b`) and `EMERALD DAMASK` (`#5ce3ae`) HUD pill typography for crisp contrast on dark glass.
- Added a subtle golden sunlit Lyon factory-window mullion light pool across the walnut parquet floor and warmed the cool rim light to eliminate icy grey floor casts.
- Extended shuttle flight phase (`0.20..0.66`) and started the `PERSIAN DIAMOND` (`EMERALD DAMASK`) chapter at `8.6s` so the final close-up displays all 3 silk brocade chapters (Emerald Diamond → Kyoto Rule-30 → Royal Damask Rose) cascading simultaneously across the loom.

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Instant museum-grade sunlit Lyon loom silhouette with pre-woven Royal Damask Rose silk, 16 rising brass hooks, crimson-laced 3D punch-card waterfall, diamond warp shed, and flying boat shuttle visible in frame 1.
2. **Feel / Juice**: **5 / 5** — 4-phase physically synchronized weaving cycle (prism rotation + needle probe + Griff lift + shuttle zip + heavy beater thump + fell-line sparks + micro-shake + cloth ratchet roll + rocking foot treadles + WebAudio mechanical wood/brass cadence).
3. **Clarity**: **5 / 5** — Cause-and-effect from the clickable top-right `16×12` punch-card matrix → 3D punch-card belt → 16 brass needles/hooks → 64 warp shed → woven silk tapestry is immediately legible without reading docs; crisp single-row desktop and collapsible 2-row mobile HUD.
4. **Performance / Robustness**: **5 / 5** — `58.9 fps` capture (`60.0–60.5 fps` live), `23.2 ms` worst frame, `24.8 KB` gzip (`<= 28 KB`), `11.3–18.2 MB` JS heap (`< 25 MB`), `162–163` scene draw calls, `0 errors`, `0 warnings`, responsive desktop `1280×720` & mobile `390×844` with touch pinch-zoom.
5. **Craft**: **5 / 5** — Custom orthogonal anisotropic silk relief shader, procedural mahogany & walnut parquet PBR textures, sunlit Lyon atelier atmosphere, rich multi-chapter heirloom tapestry scrolling continuously onto the cloth roller.
- **Average**: **5.0 / 5.0** — Status: **shipped** (ready for collection integrator).

## Interesting Techniques Discovered / Created
- **32 KB Multi-Chapter Circular Tapestry `DataTexture`**: Encoding `{ R: binary bit, G: silk palette index (0..3), B: brocade accent stripe, A: woven mask }` in a `64×128` `NearestFilter` RGBA `DataTexture` lets the loom preserve every row's original woven silk palette even when the user switches palettes mid-weave, creating continuous multi-chapter brocade scrolls at zero extra memory cost.
- **Bloom-Safe Soft-Knee Orthogonal Anisotropic Silk Shader**: Evaluating orthogonal Kajiya-Kay cylindrical tangents (`B` for warp, `T` for weft) with neighbor-aware float crimp and a soft radiance knee (`peak > 0.86`) prevents grazing-angle silk highlights from blooming into chalky white under HDR `UnrealBloomPass` (`threshold = 1.16`) while keeping brass specular glints crisp.
- **Instanced 5-Sided Filament Rods vs. WebGL 1px `LineSegments`**: Rendering all 64 dynamic warp threads (192 rods) and 64 fanned Jacquard harness cords (128 rods) as slim 5-sided `InstancedMesh` cylinders with per-instance lifted/lowered silk colors stays cleanly anti-aliased and bright under H.264 video compression (unlike 1px ANGLE/D3D11 `gl.lineWidth` lines).
- **Exact 1-to-1 Left-Flank Catenary Laced Punch-Card Belt**: Positioning the rotating square brass prism outside the left mahogany castle frame (matching historic 1804 Lyon looms) eliminates all frame/hook collisions while letting twin `TubeGeometry` crimson lacing cords and 14 textured cards cascade cleanly into view.

## What to Try Next
- Optional **custom text / monogram punch-card generator** (`?text=LYON`) that converts short uppercase words into `16×12` Jacquard weave cards.
- **Dual-shuttle brocade mode** where a second parked crimson/gold shuttle throws supplemental inlay weft passes on ornate medallion rows.
