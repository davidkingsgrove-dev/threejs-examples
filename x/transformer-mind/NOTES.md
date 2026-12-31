# Glass Mind (`transformer-mind`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Single-file Three.js experience `x/transformer-mind/index.html` (+ this `NOTES.md`) implementing **"Glass Mind"** — a sculptural nocturnal obsidian-and-frosted-glass 3D Transformer inference cathedral inspired by Brendan Bycroft's `bbycroft.net/llm`.
  - Genuine in-browser 4-layer, 4-head causal Transformer forward pass (`d_model = 16`, `d_k = 4`, RoPE sinusoidal positional channels, asymmetric head-specialized `W_Q / W_K / W_V` scaled dot-product causal self-attention `softmax(Q·Kᵀ / √d_k)`, LayerNorm, SwiGLU MLP, and live temperature-scaled next-token Softmax across 8 candidate words).
  - 3D architectural layout:
    1. Front runway of frosted-crystal input token plinths (`6–10` pooled slots) with tilted clickable 3D label plates and rising vertical `d_model` glowing embedding vector bar columns (cyan positive / rose negative).
    2. 4 ascending smoked-sapphire glass decks (`L1 · ATTN`, `L2 · QKV + MLP`, `L3 · SEMANTIC`, `L4 · LOGIT`) framed by brushed champagne-gold columns, each rendering animated translucent **Q (cyan) / K (amber) / V (magenta)** projection matrix slabs, a rear **SwiGLU MLP** crystal chamber with 20 instanced hidden-neuron filaments, per-token activation crystals, and pooled single-draw-call 5-sided volumetric 3D Bézier attention ribbons with streaming diamond photons colored by head (`H1 SYN`, `H2 ENT`, `H3 CTX`, `H4 FLW`).
    3. Right-hand stepped 2-tier octagonal obsidian-and-gold Softmax Dais linked from `L4` by a pre-allocated golden Logit conduit and rotating Temperature Prism Core, fanning optical buses to **8 staggered crystal probability spires** that morph live with Temperature (`T = 0.20 ↔ 2.00`).
  - Controls: `1–4` curated prompt domains (`Poetic`, `Sci-Fi`, `Code`, `Riddle`), `Space` / `STEP TOKEN` real autoregressive forward-pass cascade & sampling, `H` head isolation (`ALL → H1..H4`), `T` temperature preset cycle (`0.30 / 0.80 / 1.60`) + `[` `]` / `T−` `T+` / Shift+Wheel fine scrub, click any token plinth (or `←`/`→`/`Tab`) to isolate its causal attention arcs, click any spire to sample that candidate, drag/pinch orbit & zoom, `R` reset without reload, `M` mute. WebAudio crystalline glass-arp cascade unlocked strictly on user gesture.
  - Post-bloom crisp in-canvas `CanvasTexture` HUD (`toneMapped: false`) featuring spaced-caps `GLASS MIND`, live prompt bar with highlighted active token + top prediction pill, live top-right **`N×N` Causal Attention Heatmap Matrix** synchronized to the active wave layer and isolated head, tactile bottom control dock, and responsive `390×844` mobile layout.
  - Owned paths ONLY: `x/transformer-mind/index.html`, `x/transformer-mind/NOTES.md`.
- **Preserve**: Gallery (`index.html`, `experiences.json`), `docs/*`, `tools/*`, and all other `x/*` folders left untouched; all experience contract musts satisfied (`three@0.188.0`, `data:,` favicon, `window.__ready = true`, `THREE.PCFShadowMap`, pre-allocated geometry/arc/particle pools, constant light `.visible`, one-time `renderer.compile`, `htmlGzip ≤ 28 KB`, 0 errors, 0 warnings, ≥ 55 fps).
- **Proof**:
  - Final capture `node tools/capture.mjs transformer-mind --seconds 14`: `ok: true`, **57.0 fps** at `1280×720` (`worstFrameMs: 91.2`, Pass 1 clean-GPU capture hit **59.0 fps** / `24.9 ms`), `htmlGzip: 27907` (**27.3 KB**), `errors: []`, `warnings: []`.
  - Final live Playwright playtest (without `?demo`) at desktop `1280×720` (**61.2 fps**, `19.1 ms` worst, 0 errors, 0 warnings) and mobile portrait `390×844` (**61.2 fps**, `18.0 ms` worst, 0 errors, 0 warnings), exercising `Space` autoregressive generation, `1–4` prompts, `H` head isolation, `T` temperature morphing, token focus & click, orbit/zoom, `M` mute, and `R` reset.
  - Full visual inspection of `media/transformer-mind.jpg`, all 4 `tmp/review/transformer-mind_*.jpg` frames, and live desktop + mobile screenshots across v1, Polish Pass 1, and Polish Pass 2.

## Inspiration & Research Pattern
- Brendan Bycroft's viral `bbycroft.net/llm` 3D Transformer visualization reimagined as a museum-grade obsidian, brushed-champagne-gold, and smoked-glass optical-computing cathedral with real-time temperature-morphing probability spires and a live `N×N` causal attention matrix.

## Review Log
- **v1** (`59.1 fps`, `29.2 KB gz` [over 28 KB cap], 0 errors, 0 warnings; live playtest `60.8` desktop / `60.9` mobile):
  Core 4-layer / 4-head math, Q/K/V slabs, MLP blocks, 8 spires, top-right causal heatmap, and `?demo` waves all worked cleanly on first try, but visual inspection exposed 7 clear defects:
  1. Overlapping additive attention arcs + white-emissive voxel/embedding instanced bars blew out into blinding white glare whenever `ALL HEADS` were active.
  2. Back-row probability spire badges overlapped front-row badges (`garden` covered `spire`/`courtyard`, `velvet` covered `crystal`/`midnight`).
  3. Bottom control dock and hint bar partially overlapped the front row of input token plinths on desktop.
  4. Left layer nameplates sat behind the glass & arcs and read faintly.
  5. Mobile `390×844` clipped the heatmap header text (`ALL HEAD`) and the outer tower/spire edges.
  6. Self-attention diagonal dominated the `N×N` heatmap instead of displaying vivid off-diagonal cross-token patterns.
  7. `htmlGzip` was `29.2 KB` (exceeding the `≤ 28 KB` budget).
  Scores: Hook 3 · Feel 4 · Clarity 3 · Perf 5 · Craft 3 → **avg 3.6**.
- **Polish Pass 1** (`59.0 fps`, `24.9 ms` worst, `27.3 KB gz`, 0 errors, 0 warnings; live playtest `61.1` desktop / `61.2` mobile):
  Switched attention ribbons from additive wash-out to alpha-blended jewel-saturated 5-sided tubes + raised bloom threshold (`1.08`, strength `0.22`) and calibrated `embedMesh` / `voxelMesh` / `mlpMesh` colors so all 4 heads (`Cyan`, `Amber`, `Rose`, `Emerald`) read sharply with zero glare; redesigned the Softmax Dais into a stepped 2-tier obsidian amphitheater (`+1.01u` raised rear mezzanine + optical bus connectors) eliminating spire badge collisions even at `T = 1.60`; lowered `camLook.y` (`2.05`) lifting all input token plinths cleanly above the bottom dock; introduced asymmetric `W_Q/W_K` projections and causal self-suppression so the live `N×N` heatmap displays clear off-diagonal entity/syntax stripes; compacted `NEXT_MAP` into shared continuation groups bringing `htmlGzip` below `28 KB`.
  Remaining issues spotted in Pass 1 review: outer left-mounted `L1..L4` badges clipped off the left viewport edge, `SwiGLU MLP` touched the right column, desktop/mobile horizontal centering favored the right slightly, and `?demo` orbit swing clipped left tokens on Prompt 2.
  Scores: Hook 5 · Feel 5 · Clarity 4 · Perf 5 · Craft 4 → **avg 4.6**.
- **Polish Pass 2** (`57.0 fps` capture / `61.2 fps` live desktop & mobile, `27.3 KB gz`, 0 errors, 0 warnings):
  Mounted all 4 crisp layer nameplates (`L1 · ATTN`, `L2 · QKV + MLP`, `L3 · SEMANTIC`, `L4 · LOGIT`) and `SwiGLU MLP` cleanly along the front gold deck rails (zero edge clipping, zero arc occlusion); re-centered desktop (`camLook.x = 0.55`, `camDist = 14.9`) and mobile portrait (`lx = 0.52`, `effDist * 3.05`) framing and tightened `?demo` orbit amplitude so every token plinth, deck badge, and all 8 probability spires stay symmetrically framed across the full 14s clip and at `390×844`; slightly offset the back spire mezzanine (`+0.72`) so the tall golden `#1` spire stands in pure silhouette.
  Result: museum-grade clarity, contrast, and framing on both desktop and mobile.

## Final Rubric Scores
- **Hook in 5 s**: **5** — Instant mid-inference obsidian-and-glass cathedral with jewel-toned 4-head volumetric arcs across 4 decks, shimmering Q/K/V crystal slabs, live `N×N` heatmap, and golden rising probability spires.
- **Feel / juice**: **5** — Calibrated high-threshold bloom, PCF shadows, ascending layer wave rings & travelling diamond photons, dramatic real-time Temperature spire morphing, smooth eased camera & pedestal animations, and crystalline WebAudio glass-arp cascades.
- **Clarity**: **5** — Every layer (`L1–L4`), `Q/K/V MAT`, `SwiGLU MLP`, token plinth, 4-head legend, `N×N` causal matrix, and all 8 next-token probability spires + `%` bars are readable without overlap on both desktop and mobile.
- **Performance / robustness**: **5** — Zero runtime geometry allocations (pre-allocated arc/conduit/instance pools), one-time `renderer.compile`, `57.0 fps` capture / `61.2 fps` live desktop & mobile, `27.3 KB` gzip, 0 errors, 0 warnings, resize- and touch-safe.
- **Craft**: **5** — Cohesive nocturnal slate-navy, obsidian, champagne-gold, and jewel-toned glass material palette with zero white-out glare and balanced architectural framing.
- **Average**: **5.0** — **shipped**.

## Interesting Techniques Discovered / Created
- **Alpha-Blended Jewel Volumetric Bezier Tubes + Additive Photons**: Switching dense multi-head 3D attention arches from pure additive blending (which blows out to white haze when 4 heads overlap) to alpha-blended jewel-saturated 5-sided tubular ribbons paired with high-threshold bloom (`1.08`) and additive travelling diamond photons preserves distinct cyan/amber/rose/emerald legibility across all 4 stacked decks.
- **Pre-Allocated In-Place Tube Conduit**: Writing the dynamic L4→Softmax Bézier curve directly into a pre-allocated vertex buffer (`writeTube`) avoids `TubeGeometry` allocation/disposal spikes whenever new tokens append during autoregressive stepping.
- **Dual-Tier Staggered Screen-Projected Amphitheater Dais**: Elevating candidate spires `#5–#8` on a `+1.01u` obsidian mezzanine offset along the camera's screen-right vector guarantees zero floating-badge overlap across all 8 next-token candidates even when high Temperature (`T = 1.60`) equalizes spire heights.
- **ShadowMaterial Contact Overlay over Custom Procedural Floor**: Layering a lightweight `THREE.ShadowMaterial` receiver at `y = 0.004` atop a custom GLSL brushed-slate grid & spotlight shader delivers genuine `PCFShadowMap` architectural shadows while retaining crisp procedural reflections and crosshairs.

## What to Try Next
- Interactive custom prompt typing overlay (`/`) to test arbitrary user sentences live through the 4-layer network.
- Clickable cells directly inside the top-right `N×N` causal attention heatmap to spotlight an exact `(Query_i, Key_j)` single attention arc and numerical dot-product score `Q_i · K_j / √d_k`.
