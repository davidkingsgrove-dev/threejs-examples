# Rain Courtyard GI (`ssgi-courtyard`) — notes

Frontier Demo 3 of 5 (`docs/FRONTIER_RESEARCH_2026.md` Pillar C / `docs/BACKLOG.md` `#185`): **verified `three@0.188.0` WebGPU `RenderPipeline` showcasing live `SSGINode` colored bounce-light GI + `SSRNode` (r188 options-object signature, `reflectNonMetals: true`!) wet-puddle reflections + `BloomNode` + `AgXToneMapping`!**

## Brief (Change / Preserve / Proof)
- **Change**: new single-file `x/ssgi-courtyard/index.html` (+ `NOTES.md`; capture writes `media/ssgi-courtyard.*`).
  - **Architecture**: beveled `RoundedBoxGeometry` carved basalt colonnades & side sanctuary walls (open south side so camera never collides with pillars), wet-base procedural ashlar veining, roughness-mapped rain puddles (`0.025` mirror puddles vs `0.62` damp honed slate), central bronze torus-knot sculpture & shallow basin, fine translucent rain filaments.
  - **Interactive Colored Bounce Orbs**: 3 floating glowing shrine lanterns (**Amber**, **Cyan**, **Crimson**) — orbit automatically in `?demo` and **draggable across the wet floor** in live play so viewers see **real-time `SSGINode` indirect color bleed** sweeping across the stone arches!
  - **UI Archetype**: **Editorial Museum Placard** + **`ninja-keys` `Cmd/Ctrl+K` Command Palette** (collapsed to a single subtle `⌘K` button; zero bottom pills; hidden in `?demo`).
- **Preserve**: Strict parallel-run isolation (no edits to existing files, `experiences.json`, `docs/BACKLOG.md`, `index.html`, or other `x/*`).
- **Proof**: `node tools/capture.mjs ssgi-courtyard --seconds 14` exits 0 (`0 errors`, `0 warnings`); live Playwright playtest at `1280×720` and `390×844` exercising mood switches, `⌘K` palette, drag orbit, reset, mute.

## Review log
- **v1** (`capture.mjs`): failed WebGPU pipeline creation due to 2 validation errors: (1) 5 × `RGBA16Float` MRT attachments (`output`, `diffuseColor`, `normal`, `metalrough`, `velocity`) = `40 bytes/sample` > WebGPU default `32 bytes/sample` limit; (2) `TRAANode` requires `MSAA` disabled (`Pass / Depth` sample count 4 vs `TRAA / Previous Depth` sample count 1). Also `.cmd-chip{display:flex}` overrode `[hidden]` in `?demo`.
- **v2**: dropped `velocity` + `TRAANode` (keeping hardware MSAA `antialias: true` + exact `4 × RGBA16Float = 32 bytes/sample` universal limit), added `[hidden]{display:none !important}`. Verified `ok: true`, `19232 B` / `7283 B` gz, `59.2 fps`, `0 errors`, `0 warnings` — real cyan/magenta SSGI bounce & mirror puddles worked immediately! Visual critique caught front colonnade blocking the sculpture, thick chalky rain sticks, and flat gray stone.
- **v3 (capture)**: removed front colonnade blocking view (open south cutaway, camera inside at `dist: 8.8`), thinned rain (`0.0032` radius, `0.14` opacity, wind slant), added procedural wet-base basalt veining, sharpened puddles (`0.025`). Verified `ok: true`, `19903 B` / `7497 B` gz, `readyMs: 1502`, `59.2 fps`, `worstFrameMs: 43.2`, `0 errors`, `0 warnings`.
- **v3.1 (final playtest fix)**: live horizontal drag (`v2_desk_golden.jpg`) moved camera behind the solid east wall at `±1.27 rad` → clamped `cam.tAz` to `[-0.78, 0.78]`. Re-verified via `playtest_ssgi_courtyard.mjs v3` (`ok: true`, `0 errors`, `0 warnings`, `v3_desk_golden.jpg` completely unobstructed). Final size: `19933 B` raw / `7514 B` gz (`7.3 KB`).

## Scores (final rubric, 1–5)
- **Hook in 5 s:** 5 — wet basalt courtyard bathed in live cyan/amber/crimson SSGI bounce & sharp puddle reflections inside 1 second.
- **Feel/juice:** 4 — draggable glowing lantern orbs, 3 distinct rain moods, subtle rain filaments, bandpass-filtered procedural rain audio (`M` mutes).
- **Clarity:** 5 — clean editorial placard + `⌘K` `ninja-keys` command palette (no bottom pill bars), smooth mobile framing.
- **Performance/robustness:** 5 — `59.2 fps` (`worstFrameMs: 43.2`), `7.3 KB` gz, `0 errors`, `0 warnings`, universal 32-byte MRT budget.
- **Craft:** 4 — chamfered basalt colonnades & golden torus-knot basin; could add expanding concentric rain ripples inside the reflecting pool next.
- **Average:** **4.6 / 5** (`shipped` candidate; left untracked in parallel-run isolation).

## Discoveries & next steps
- Keep WebGPU `RenderPipeline` MRTs to **`≤ 4` `RGBA16Float` attachments (`≤ 32 bytes/sample`)** so they never fail default `maxColorAttachmentBytesPerSample` across GPUs/browsers; `TRAANode` also requires `antialias: false` (MSAA disabled).
- Always add `[hidden]{display:none !important}` when buttons/rails declare `display: flex`.
- Next steps: concentric ripple rings on the basin water and a draggable split-screen Moebius ink ↔ wet SSR lens.
