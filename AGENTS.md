# ThreeJS Experiments — Agent Guide

Small, high-quality, single-file three.js browser experiences inspired by what's popular on r/threejs, r/WebGames, r/aigamedev, r/proceduralgeneration, r/creativecoding, js13k and Vibe Jam. Everything is built **in code**: procedural geometry, procedural textures/shaders, synthesized audio. No model/texture/audio files unless a note justifies it.

Live gallery: https://davidkingsgrove-dev.github.io/threejs-examples/ (GitHub Pages from `main`, repo root).

## Read first (every run)
1. This file. 2. `docs/QUALITY_UPGRADE_GUIDE.md` + `docs/VERIFIED_TECH_PLAYBOOK.md` (mandatory UI diversity, photorealistic procedural geometry, live-verified `three@0.188.0` WebGPU/TSL signatures & safe zero-build CDN imports, added 2026-12-31). 3. `docs/HANDOFF.md` (current state — resume anything `wip`). 4. `docs/BACKLOG.md`. 5. `experiences.json`.

## Layout
```
index.html              gallery (reads experiences.json) — don't restyle unless asked
experiences.json        manifest, newest first
x/<id>/index.html       the experience (self-contained; three.js via CDN import map)
x/<id>/NOTES.md         brief, inspiration, interesting techniques, review log, good-enough verdict
media/<id>.mp4|.jpg     capture outputs (committed); media/<id>.gif local only (chat preview)
tools/capture.mjs       records ?demo mode → mp4/gif/poster + health JSON (tmp/<id>.capture.json)
docs/                   BACKLOG.md, HANDOFF.md, LOG.md
```

## Experience contract (must)
- One `index.html`, no build step. Import map pinned to **three@0.188.0** from jsDelivr:
  - **WebGPU + TSL (preferred for new/upgraded experiences; auto-falls back to WebGL2 via `await renderer.init()`):**
    `{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.webgpu.js","three/webgpu":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.webgpu.js","three/tsl":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.tsl.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/"}}`
  - **WebGL2 (when WebGL-only GLSL is needed):**
    `{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/"}}`
  Addons (post-processing, OrbitControls, TSL display nodes, etc.) and vetted ESM CDN libs (UI, CSG, subdivision, AO, physics) are fine; they don't count toward own-code size.
- `<link rel="icon" href="data:,">` (avoid favicon 404).
- `const DEMO = new URLSearchParams(location.search).has('demo');` — **demo/attract mode** plays itself convincingly (autopilot, scripted camera, auto-interactions), hides "click to start" gates, and shows only a clean title card / essential game telemetry (never cluttered button rows). It's what the video shows, so make it look great in the first 2 seconds.
- Set `window.__ready = true` after the first rendered frame.
- **UI diversity (updated 2026-12-31):** Do **NOT** default to identical dark rounded text-pill bars along the bottom edge. Choose an experience-matched UI archetype from `docs/QUALITY_UPGRADE_GUIDE.md` & `docs/VERIFIED_TECH_PLAYBOOK.md` (Krea/Runway minimal `Lucide` icon rail + popover, Teenage Engineering `NexusUI` hardware rack, diegetic 3D / `@pmndrs/uikit` spatial UI, editorial museum placard + `ninja-keys` `Cmd+K`, cockpit telemetry + radial wheel, or collapsible `Tweakpane v4` / `Shoelace` inspector — note `dialkit` UI is React-only). Keep `>= 90%` of the viewport unobstructed on load. For `?demo` video capture (`tools/capture.mjs` records only the largest WebGL/WebGPU canvas; the poster JPG includes HTML), draw only a clean title card (or `@pmndrs/uikit` spatial UI) into the canvas, and keep full interactive HTML/CDN panels cleanly hidden or collapsed in `?demo`. Very fine additive particles blur under H.264; keep them a little brighter/larger in demo mode.
- **Geometry & photorealism craft (updated 2026-12-31):** Unless targeting an explicit stylized look, aim for **photorealism** while keeping own code small (`<= 30 KB` gzip) and VRAM light. Ban raw un-beveled `Box`/`Cylinder`/`Sphere` primitive stacks on hero subjects — use built-in `three@0.188.0` `LoftGeometry` / `RoundedBoxGeometry` / `DecalGeometry` / `Sculptor` / `Impostor` / `GaussianSplat`, `three-subdivide`, watertight booleans (`manifold-3d` WASM or `three-bvh-csg` via `esm.sh?external=three,three-mesh-bvh`), `@dgreenheck/ez-tree` (`?external=three`), SDF-to-mesh extraction with baked vertex AO, 1-draw-call instanced micro-detail, POM/Interior Mapping, 4-channel zero-VRAM TSL `MeshPhysicalNodeMaterial` (EON rough diffuse), structured PMREM IBL, `AgXToneMapping`, and native WebGPU/TSL `RenderPipeline` nodes (`GTAONode`, `SSGINode`, `VXGINode`, `SSRNode` options-object signature, `SSSNode` contact shadows, `GodraysNode`, `ClusteredLighting`, `OITPassNode`, `TRAANode`). See `docs/VERIFIED_TECH_PLAYBOOK.md` for live-tested zero-error recipes.
- Mouse + keyboard **and** touch. Resize-safe. `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`.
- Title + one-line controls hint visible on load (fades after a few seconds), restart without reload, `M` mutes if there's audio. Audio only starts after a user gesture (demo mode may stay silent).
- No console errors. Target ≥ 55 fps at 1280×720 on the capture machine (RTX-class GPU), and keep it sensible for laptops (quality scales down if fps drops is a nice-to-have).
- Size: own code ideally ≤ 30 KB (gzip reported by capture). Hard cap 20 MB per experience including any assets. Smaller is better — prefer generating over shipping. Golfed showpieces (≤ 2–4 KB) are welcome when the concept suits.

## Budget and "good enough" (experiment, don't gold-plate)
Each experience gets **one run**: build v1 → capture → review → **at most 2 polish passes** → ship. Stop as soon as the must-haves pass and the quick-win list is exhausted or the cap is hit.

Review rubric (score 1–5 each, note in NOTES.md):
1. **Hook in 5 s** — would this get upvoted from a 10 s clip?
2. **Feel/juice** — at least two of: bloom/post, particles, screenshake/impact, procedural audio, easing, camera motion.
3. **Clarity** — goal/controls obvious without reading docs.
4. **Performance/robustness** — fps, no errors, resize, touch.
5. **Craft** — colour/lighting/composition; no placeholder look.

**Good enough** = all contract musts pass AND every rubric score ≥ 3 AND average ≥ 3.8. If still below after 2 polish passes, ship anyway with status `rough` and write what would fix it. If it fundamentally doesn't work, mark `parked` in the backlog with the reason and move on next run.

Quick wins to consider each review: bloom + tone mapping (ACES/AgX), fog/atmosphere, vignette, colour grade, camera shake on impacts, eased transitions, particle bursts, synthesized SFX (WebAudio oscillators/noise), a score/high-score (localStorage), a shareable `?seed=`, a cleaner title card.

## Per-run workflow (automation)
1. **Resume or pick**: if HANDOFF shows a `wip` experience, finish it. Otherwise take the highest-ranked `todo` in BACKLOG; mark it `wip (<date>)` in BACKLOG + HANDOFF.
2. **Brief** in `x/<id>/NOTES.md`: Change / Preserve / Proof (what it is & owned paths; what must not break — gallery, other experiences, contract; how it'll be verified), plus inspiration source.
3. **Build v1**.
4. **Capture**: `node tools/capture.mjs <id>` (add `--seconds 15` if needed). Must exit 0 (no console errors). Read `tmp/<id>.capture.json`, and **look at** the 4 frames in `tmp/review/` and `media/<id>.jpg` to judge visuals.
5. **Review + polish** (≤ 2 passes): first **play it for real** — a throwaway Playwright script (outside the repo, playwright-core `channel:'chrome'`) that loads it *without* `?demo`, drives the real controls, and takes full-res screenshots at 1280×720 and 390×844; look at them. Then write a candid critique as a demanding r/threejs viewer (top 5–8 issues ranked by visible impact/effort — typical culprits: washed-out/over-bloomed image, low contrast, hero object not readable, fuzzy particles, flat lighting, weak feedback), score the rubric, implement the best fixes, re-capture. (Added 2026-12-30 after the user asked for higher quality on batch 1.)
6. **Ship**: update `experiences.json` (newest first: id, title, blurb, tags, status `shipped`|`rough`, date, kb = htmlGzip/1024 rounded 1dp, fps), BACKLOG status, NOTES.md (final scores, **interesting things discovered/created**, what to try next), `docs/LOG.md` (one line), `docs/HANDOFF.md` (next action). Then `git add -A; git commit -m "ship: <id> — <title>"; git push`.
7. **Notify** the main chat so the user sees a video:
   `agentapi send-message --title="Shipped: <Title>" d1919bf6-e863-4e61-b33e-d0cccd95a3fa "SHIPPED <id> | <Title> | status <shipped|rough> | gif C:\Src\ThreeJSExamples\media\<id>.gif | mp4 C:\Src\ThreeJSExamples\media\<id>.mp4 | play https://davidkingsgrove-dev.github.io/threejs-examples/x/<id>/ | <one-line highlight>"`

## Usage discipline
- One experience per run. Commit after v1 works (`wip: <id>`) so nothing is lost if the run is cut short.
- If a quota/rate-limit/model error appears, immediately commit WIP, set HANDOFF to `wip — paused (quota) at step N`, and end the run. The next run resumes.
- Don't refactor other experiences, the gallery or tools unless a bug blocks shipping (record any tool fix in LOG.md).
- Never force-push, never rewrite history, never delete shipped experiences.

## Backlog refresh
When fewer than 5 `todo` items remain (or every ~8 ships), web-search recent popular posts (r/threejs, r/WebGames, r/aigamedev, r/proceduralgeneration, r/creativecoding, js13k, Vibe Jam) and append new ranked concepts. Vary categories: games, visual/shader toys, simulations, novel interaction (webcam/mic/gesture).
