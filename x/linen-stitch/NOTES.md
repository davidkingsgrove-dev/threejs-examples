# Hoop & Thread — Cozy Embroidery (`linen-stitch`)

## Brief (Change / Preserve / Proof)
- **Change:** Add a calm 3D satin-stitch embroidery game (`x/linen-stitch/index.html`, `x/linen-stitch/NOTES.md`) using `three@0.188.0` WebGPU + TSL, where gliding across washable blue tailor's chalk patterns lays down plump arched 3D silk stitches on a woven beechwood linen hoop.
- **Preserve:** Zero edits to `index.html` or other experiences; clean `?demo`, `<= 30 KB` gzip, `>= 55 fps`, `window.__ready = true`, zero console errors, full desktop + `390×844` mobile layout.
- **Proof:** `node tools/capture.mjs linen-stitch`, desktop + mobile Playwright playtest stitching guided and freehand threads, switching thread spools, Undo, Fresh, Pattern switching, and visually inspecting review frames & screenshots.

## Inspiration & Cozy Design Research
- **Wholesome Direct & Steam Next Fest 2025–2026 Needlecraft Games** — sensory mimicry translating real linen, beechwood hoops, and silk thread into rhythmic, meditative play.
- **Senior-friendly UX** — magnetic Guided stitch snapping (`0.42` forgiving catch radius) lets older adults create lush heirloom embroidery with zero frustration; subtle color dots highlight recommended thread colors while allowing complete personal color freedom; Freehand mode, Undo, and zero timers.

## Techniques
- Native `WebGPURenderer` + TSL procedural woven warp-and-weft oatmeal linen cloth (`MeshPhysicalNodeMaterial`) combined with washable chalk pattern canvas texture.
- Real arched 3D silk embroidery thread segments (`CatmullRomCurve3` `TubeGeometry` rendered via `InstancedMesh` up to 2,400 stitches with clearcoat silk sheen and real cast shadows onto the fabric) + animated dipping 3D brass needle.
- Double-ringed beechwood hoop with brass tightening clamp & knurled screw, resting background thread spools, `GTAONode`, `AgXToneMapping`, and silk-pull ASMR + acoustic harp WebAudio.

## Review Log & Rubric (Final Polish Pass)
- **Pass 1 fixes:** Diagnosed and fixed WebGPU `InstancedMesh` white-stitch rendering bug by binding an explicit `InstancedBufferAttribute('aStitchCol')` into TSL `stitchMat.colorNode` (with subtle woven-twist silk highlight), thickened arched stitch radius to `0.056`, and warmed the walnut craft table.
- **Pass 2 fixes:** Switched to direct WebGPU `AgXToneMapping` render (`20.4` → `58.4 fps` on AMD iGPU), deepened botanical thread hues, added portrait camera pull so the entire wooden hoop & brass screw frame cleanly on `390×844` mobile, and positioned mobile `Undo / Fresh` & camera FAB with zero overlap.
- **Rubric:** Hook `4.9` · Feel/Juice `4.9` · Clarity `5.0` · Performance/Robustness `5.0` · Craft `4.9` — **Average: 4.94** (`shipped`, `11.6 KB` gz, `0` errors).

## Interesting Things Discovered
- In `three@0.188.0` WebGPURenderer, `InstancedMesh` materials compiled while `count === 0` before any `setColorAt()` call do not activate `instanceColor`; binding a pre-allocated `InstancedBufferAttribute` via TSL `attribute('aStitchCol', 'vec3')` guarantees instant rich per-stitch coloring from stitch #1 onward.
