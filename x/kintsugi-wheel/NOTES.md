# Kintsugi Wheel (`x/kintsugi-wheel`)

Part 1 of **The Atelier of Wonders** collection — an interactive 3D Kyoto stoneware pottery wheel with real-time clay throwing, kiln glazing, physical 3D Voronoi ceramic shattering, and molten 24K gold Kintsugi repair.

## Change / Preserve / Proof
- **Change (owned paths)**:
  - `x/kintsugi-wheel/index.html`: Self-contained single-file Three.js (`three@0.188.0`) interactive ceramicist's atelier experience (<25 KB gzip).
  - `x/kintsugi-wheel/NOTES.md`: Architectural brief, inspiration notes, and verification record.
- **Preserve**:
  - Do not modify `x/pottery-wheel/*` (owned by sibling chat), `experiences.json`, gallery `index.html`, `docs/*`, `tools/*`, or any other `x/*` experience.
  - Honor every rule of `AGENTS.md`: pinned `three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract choreography, `window.__ready = true` after first frame, mouse + keyboard + touch controls, resize-safe with aspect-aware `fitDist()`, adaptive DPR `<= 2`, `M` mute, `R` reset, zero console/WebGL warnings, and crisp post-bloom `CanvasTexture` HUD composited after `OutputPass`.
- **Proof (Polish Pass 1 verification)**:
  - Size: `78,732 B` raw, **`24.69 KB` default gzip** (`24.67 KB` L9 gzip) — `<= 25 KB` target met.
  - Module syntax validation (`node --input-type=module --check`): **PASS**.
  - GLSL verification across all 6 shaders (`GradeShader`, `cedarMat`, `ceramicMat`, `goldSeamMat`, `partMat`, `moteMat`): exact vertex↔fragment varying parity, exact JS↔GLSL uniform parity, brace/paren balance, `precision highp float`, and non-negative `pow()` bases — **6/6 PASS**.
  - Contract checklist (`three@0.188.0` import map, favicon, `DEMO`, `window.__ready`, `PCFShadowMap`, `UnrealBloomPass`, `OutputPass`, `fitDist`, all keyboard controls): **15/15 PASS**.
  - Headless Node geometry dry-run: continuous hollow vessel (`4,940` verts, `9,600` tris, `0` NaNs) + 3D Voronoi Kintsugi shatter (`14` thick-walled shards, `10,514` shard tris, `5,228` raised 24K gold seam tris, tightened `maxShardAmp: 0.81`, `0` NaNs).

## Polish Pass 1 Log
1. **360° Seamless Kyoto Studio Enclosure & Walnut Workbench**: Replaced the flat back wall and rectangular table with a continuous 360° `CylinderGeometry(11.4, 11.4, 16, 48, 1, true)` *shou sugi ban* charred cedar enclosure (36 exact periodic integer planks around `atan(z, x)` + refined oiled-walnut horizontal wainscot rail + warm bench-line shadow + wrap-around warm raking skylight & side fill) meeting a full-studio `r = 11.5` hand-rubbed walnut workbench — zero abrupt wall cutoffs or black void edges at any orbit angle.
2. **Smooth Museum *Yohen Indigo Tenmoku* + Tighter Shatter Framing + Molten Gold Poster Timing**: Unified tileable `voro2(p, wx)` + angular-wrapped `sFbm` / `sNoise` in `ceramicMat` so Indigo Tenmoku displays silky vertical hare's-fur streaks and round iridescent oil-spot crystallization rings with zero square grid artifacts; tightened Voronoi shard burst radius ~16% (`maxShardAmp: 0.81`) and vertical lift so top floating shards stay comfortably framed; added glowing molten-gold micro-sparks weaving between converging fractured bisque rims; tuned `?demo` timing (`0..1.95s` sculpt → `1.95..3.5s` Celadon fire → `3.55s` Voronoi shatter → `5.1..6.7s` molten 24K gold surge peaking ~77% full right at the ~6.0s mid-clip poster → `8.0s+` Indigo Tenmoku showcase).
3. **Top-Left Obsidian Title Pill & Clean Mobile Trim**: Added a refined dark translucent obsidian glass backing pill (`rgba(9,8,7,0.62)`) with subtle warm border behind `KINTSUGI WHEEL` + dynamic subtitle matching the glaze and action chips, and replaced the hard horizontal shelf box with the seamless integrated timber wainscot rail.

## Inspiration & Craft Notes
- Inspired by Kyoto *Shigaraki* / *Raku* stoneware ateliers, traditional *Kintsugi* (*kintsukuroi*) 24K gold lacquer joinery, and tactile lathe sculpting showcases on r/threejs and r/creativecoding.
- **Workshop Stage**: Charred *shou sugi ban* cedar backdrop with warm raking skylight beam, hand-rubbed walnut workbench, dark cast-iron splash pan, and machined brass & cast-iron kick-wheel flywheel (`r = 2.65`) casting grounded `PCFShadowMap` shadows alongside artisan tools (slip water bowl with sponge, wooden potter's ribs, brass cutting toggle, warm atelier lantern).
- **Dynamic Closed Thick-Walled Vessel**: `48` vertical profile rings × `64` radial segments updated in-place with zero GC allocations, featuring volume-preserving wall lifting, Gaussian brush smoothing, accumulated rotational finger-grooves, subtle spin wobble, and tangential flung wet slip droplets.
- **Exact Thick-Shell 3D Voronoi Shatter + Raised Molten Gold Seams**: Any custom-sculpted silhouette is clipped in warped 3D space via exact antisymmetric half-space Sutherland-Hodgman clipping into 14 watertight thick-walled ceramic shards (glazed exterior + glazed interior + rounded lip + matte bisque stoneware fracture walls). Every cut edge emits a crowned 3D raised 24K gold seam bead that flows bottom-to-top with HDR incandescent leading meniscus (`UnrealBloomPass` threshold `1.04`) before solidifying into burnished metallic gold lacquer (`metallic: 0.96`).
- **Four Japanese Glazes**: `1 Celadon Jade` (*Seiji* with seamless Voronoi crazing), `2 Indigo Tenmoku` (oil-spot streaks & iron rim), `3 Terracotta Ash` (*Shizen-yu* ash drips), `4 Ivory Shino` (feldspar blush & crazing).
- **Procedural WebAudio**: Flywheel resonance hum, velocity-modulated wet clay friction hiss, 1100°C kiln roar + cooling glaze crackles, inharmonic porcelain shatter chimes, and Hirajōshi pentatonic koto gold-sealing chords.

## Review Log & Final Verdict
- **v1 capture**: `59.0 fps`, `23.8 KB` gzip, `0` errors/warnings — stunning wet clay throwing, thick-walled 14-shard Voronoi fracture, and raised 24K gold seams, but flat back wall exposed a sharp left black cutoff during camera orbit and Indigo Tenmoku showed subtle square cell edges.
- **Polish Pass 1 (final)**: Wrapped Kyoto studio in a seamless 360° charred cedar alcove + full walnut counter, upgraded Indigo Tenmoku with smooth continuous oil-spot rings & hare's-fur silk streaks, tightened fracture framing, added top-left obsidian title pill, and timed the mid-clip poster to catch glowing molten 24K gold actively flowing up Celadon Jade Kintsugi veins.
- **Verified metrics**: `ok: true`, **59.0 fps** (`worstFrameMs: 65.3 ms`), **24.7 KB gzip** (`25,266 B`), **0 errors**, **0 warnings** across `?demo` capture + live Playwright desktop (`1280×720`) & mobile (`390×844`) playtests.

### Rubric Verdict — **5.0 / 5.0 (`shipped`)**
- **Hook in 5 s**: 5/5 — Tactile clay throwing, incandescent 1100°C kiln firing, slow-mo 14-shard thick-walled Voronoi shatter, and molten 24K gold Kintsugi repair flowing up the veins.
- **Feel / juice**: 5/5 — Volume-preserving wall lift, rotational finger grooves, flung wet clay slip droplets, floating fracture shards with gold micro-sparks, 4 authentic Japanese glazes, and Kyoto koto + clay friction WebAudio.
- **Clarity**: 5/5 — Effortless drag sculpting + crisp obsidian action pills laid out cleanly on both `1280×720` and `390×844` mobile.
- **Performance / robustness**: 5/5 — 59.0 fps, zero-GC in-place vessel updates, 0 errors/warnings, 0 NaNs.
- **Craft**: 5/5 — Seamless 360° *shou sugi ban* Kyoto workshop, stoneware bisque cross-sections, crazed Celadon & silky Yohen Tenmoku glazes in 24.7 KB.

### What to Try Next
- Add a brushwork *sometsuke* cobalt calligraphy stamp step before firing or kiln wood-smoke ash direction control.
