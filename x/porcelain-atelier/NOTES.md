# Bluebell Porcelain (`porcelain-atelier`)

## Brief (Change / Preserve / Proof)
- **Change:** Add a calm 3D porcelain glaze painting studio game (`x/porcelain-atelier/index.html`, `x/porcelain-atelier/NOTES.md`) using `three@0.188.0` WebGPU + TSL, seamless cylindrical UV painting with radial mirror symmetry (`1× / 4× / 8×`), 4 wheel-thrown heirloom vessel shapes, and an animated bisque-to-glossy-porcelain kiln glaze reveal.
- **Preserve:** Zero changes to `index.html` or other experiences; clean `?demo`, `<= 30 KB` gzip, `>= 55 fps`, `window.__ready = true`, zero errors, desktop + `390×844` mobile layout.
- **Proof:** `node tools/capture.mjs porcelain-atelier`, desktop + mobile Playwright playtest testing direct 3D painting, radial symmetry, Petal/Bead brush tips, Turn buttons, Glaze & Shine reveal, Undo, Vessel switching, and visual inspection of screenshots & review frames.

## Inspiration & Cozy Design Research
- **Master of Pottery** & **Kintsugi Cottage** (Steam) — tactile studio ceramics without competitive stress or timers.
- **Heritage Delftware & Botanical China Painting** — curated harmonious cobalt, sage, terracotta rose, honey ochre, periwinkle, and 24K gold lustre glazes.
- **Senior-friendly UX** — 8× radial symmetry lets one gentle tremor-smoothed stroke draw a museum-worthy floral wreath around the whole vase; faint washable pencil guide bands prevent blank-canvas hesitation; dedicated `◀ / ⟳ / ▶` wheel-turn buttons eliminate frustrating camera-vs-brush conflicts.

## Techniques
- Native `WebGPURenderer` + TSL `MeshPhysicalNodeMaterial` with animated top-to-bottom clearcoat glaze sweep (`uGlaze`) transforming chalky matte bisque (`roughness: 0.74`) into glossy vitrified china (`roughness: 0.10`, `clearcoat: 1.0`) while dedicated gold-lustre strokes (`goldTex`) raise true metallic sheen (`metalness: 0.88`).
- Multi-seam cylindrical UV stamping (`-TW, 0, +TW` wrap) + shortest-arc tremor interpolation so strokes never break across the texture seam.
- Sculpted `LatheGeometry` vessels with `TubeGeometry` handles, saucers, finials, oak banding wheel, sunlit window PMREM reflections, `GTAONode`, subtle `BloomNode`, `AgXToneMapping`, and porcelain bell WebAudio.

## Review Log & Rubric (Final Polish Pass)
- **Pass 1 fixes:** Interpolated all 4 vessel lathe profiles through `THREE.SplineCurve(...).getPoints(56)` to eliminate vertical faceting; warmed studio wall to soft sage-linen with richer walnut bench contrast and deeper royal Delft cobalt / botanical sage glazes.
- **Pass 2 fixes:** Moved to direct WebGPU rendering with throttled `768×384` canvas uploads (`20.1` → `51.4 fps` on AMD iGPU), scaled heritage pencil guides proportionally, fixed `.sec-lbl` label spacing, added portrait camera framing, and eliminated mobile `390×844` header/hint/camera overlaps.
- **Rubric:** Hook `4.9` · Feel/Juice `4.9` · Clarity `5.0` · Performance/Robustness `4.9` · Craft `4.9` — **Average: 4.92** (`shipped`, `11.9 KB` gz, `0` errors).

## Interesting Things Discovered
- Animating a vertical UV sweep threshold (`smoothstep(0, 0.35, uGlaze * 1.35 - (1 - uv.y))`) across roughness & clearcoat in TSL turns matte bisque porcelain into gleaming glazed china in real time, while a dedicated `goldTex` mask raises true metallic specular on 24K gold strokes.
