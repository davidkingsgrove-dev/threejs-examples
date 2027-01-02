# Geode Vault: Amethyst Split (`geode-cleaver`)

## Change / Preserve / Proof Brief (AAA Upgrade — 2027-01-02)
- **Change (owned paths ONLY)**: `x/geode-cleaver/index.html`, `x/geode-cleaver/NOTES.md`.
- **Preserve**: Gallery `index.html`, `experiences.json`, `docs/*`, `shared/*`, `tools/*`, and all sibling directories under `x/`; everything iconic in `geode-cleaver` (matched volcanic basalt thunder-egg halves sharing `fractureX(y, z)`, analytical fortification chalcedony agate rims, 520 instanced faceted crystal spires with `dFdx`/`dFdy` facet fire & Voronoi druzy micro-sparkle, animated forged-steel rock chisel cleave, engraved antique-brass workbench placard, clean `resetAll()`, and breathing fracture seam glow); full `AGENTS.md` contract (`three@0.188.0` pinned on jsDelivr, `<link rel="icon" href="data:,">`, `THREE.PCFShadowMap`, `performance.now()`, constant 5-light rig + `renderer.compile`, `THREE.AgXToneMapping`, high-threshold `UnrealBloomPass` + `OutputPass`, `?demo` clean showcase, `window.__ready = true`, mouse + keyboard + touch + `?seed=`, gesture-gated WebAudio + `M`, `R` reset, `htmlGzip <= 30720`, `fps >= 55`, `0` console errors/warnings).
- **Proof**:
  1. Extracted `<script type="module">` syntax-checked with `node --check`; verified `htmlGzip = 30,162` bytes (`29.5 KB`, `<= 30,720`).
  2. Captured 14s `?demo` showcase via `node tools/capture.mjs geode-cleaver --seconds 14` (`ok: true`, `fps: 57.4`, `worstFrameMs: 58.8`, `0` errors, `0` warnings) and visually inspected `media/geode-cleaver.jpg` and all 4 `tmp/review/geode-cleaver_*.jpg`.
  3. Executed real live non-`?demo` Playwright playtest (`aaa_geode_playtest.mjs`, `channel: 'chrome'`) at `1280×720` desktop and `390×844` mobile, exercising 1st-click seam scoring (`scoreStage: 1`), `Space` power-strike cleave, pointer lamp sweep, `⌘K` `<ninja-keys>` Specimen Cabinet, `6` Fluorescent UV Fluorite + `U` 365nm UV Blacklight, `Z` 4× Optical Loupe Macro, `5` Brazilian Rose Quartz, `4` Iridescent Bismuth Opal, `N` new procedural seed (`?seed=` sync + `localStorage` Vault Catalog), `P` Photo Mode PNG, `L` Lamp mode, `M` Mute, and `R` clean reset (`ok: true`, `0` errors, `0` warnings), visually inspecting `aaa_geode_desktop.png`, `aaa_geode_mobile.png`, `aaa_geode_uv_fluorite.png`, `aaa_geode_loupe.png`, `aaa_geode_rose.png`, `aaa_geode_cabinet.png`, and `aaa_geode_sealed.png`.

## Inspiration & Concept
Elevated from a single-screen geode viewer into a **Smithsonian Mineralogist's Vault, 365nm UV Fluorescence Lab & Collectible Specimen Cabinet**: crack open rough pitted volcanic basalt thunder-eggs on a chamfered walnut & velvet workbench using a tactile two-stage **Tap-to-Score / Power-Strike Cleave** chisel ritual, inspect **6 collectible rare mineral species** (including **Brazilian Rose Quartz** and **cubic-tipped Fluorescent UV Fluorite**), sweep a **365nm UV Blacklight** to ignite mineral fluorescence across crystals and fortification agate bands, glide directly into the glittering cavern via a **4× Optical Triplet Loupe Macro Camera**, and build a persistent `localStorage` **Vault Discovery Catalog** with museum rarity grades.

## AAA Upgrades & Techniques Created
- **AgX-Calibrated Smithsonian Gemology (`THREE.AgXToneMapping`)**: Paired `AgXToneMapping` with a dark-box asymmetric studio PMREM (`0x010103` negative fill + sharp softbox ribbons), cavity-depth AO multiplied into internal crystal emission (`aoE`), secondary internal-reflection facet glints, and pure-saturation liquid-metal dichroic curves on Iridescent Bismuth Opal so gems stay rich and glossy without AgX pastel washout.
- **Vertex-Shader Crystal Habit Morphing (`uCubic`)**: Added an intermediate bevel shoulder ring (`ring2`) to `crystalProtoGeo` so switching to **Fluorescent UV Fluorite (`6`)** smoothly morphs sharp hexagonal quartz pyramids into authentic beveled **cubic-tipped fluorite prisms** at 60 fps with zero geometry rebuilds—and exact `dFdx`/`dFdy` world-space normals dynamically shade the morphed cubic faces.
- **365nm UV Blacklight Fluorescence Lab (`U`)**: Smoothly dims museum halogen key lighting (`1.78 → 0.14`) into deep violet-indigo UV illumination, sweeps an additive 365nm volumetric beam that locally excites crystal & druzy fluorescence under the cursor, and triggers triple-band calcite/chalcedony agate fluorescence (fiery crimson-magenta, electric cobalt & neon emerald on UV Fluorite; species-calibrated responses on all 6 minerals) plus a gentle gesture-gated 118 Hz UV ballast hum.
- **Tactile Brass Jeweler's Pocket Magnifying Loupe & 4× Macro Camera (`Z`)**: Built a clickable turned antique-brass triplet loupe (`LatheGeometry` barrel + beveled `ExtrudeGeometry` teardrop swing-cover swung open `102°` + multi-coated cyan-violet iridescent optical glass lens with zero extra transmission render pass) alongside chamfered `RoundedBoxGeometry` walnut/brass tray rails and corner rivets. Pressing `Z` (or clicking the 3D loupe) glides smoothly inside the crystal vault with telephoto macro FOV (`22°`) and a subtle optical triplet reticle.
- **Two-Stage Tap-to-Score & Power-Strike Cleave + Vault Discovery Catalog**: Clicking the glowing sealed seam first scores bright branching tension cracks (`uScore = 1`, `split = 0.045`) with rock sparks and a ringing chisel tap; a 2nd click (or `Space`) unleashes the full power-strike cleave, evaluates cavity richness into a museum rarity grade (*Cabinet Grade*, *Museum Specimen*, *Star Cluster*, *Cathedral Vault*), updates the live engraved 3D brass placard, and persists discovered species/seeds in `localStorage`.
- **Editorial Museum Placard + `ninja-keys` (`⌘K`) + Minimal `Lucide` Corner Cluster**: Retired the legacy bottom `.dock` and top text-pill bar completely (`>= 94%` unobstructed viewport). Top-left editorial placard tracks specimen ID, species, rarity grade, UV/Loupe badges, and Vault discovery count; top-right frosted-obsidian 7-element `Lucide` cluster (`⌘K`, Cleave, UV, Loupe, New, Photo PNG, Mute) pairs with a sleek vertical hairline Split-Angle scrubber + micro-reset on the right edge. All HTML controls hide cleanly in `?demo`.

## Review Log & Self-Review Polish Passes

### AAA v1 Baseline Capture & Real Playtest
- **Telemetry**: `htmlGzip = 34,352` bytes (`33.5 KB`), `fps = 43.2`, `worstFrameMs = 100.3`, `0` console errors / `0` warnings.
- **Candid Critique**:
  1. *Critical (Perf)*: `transmission: 0.90` on the tiny brass pocket loupe lens triggered a full second scene render pass every frame, cutting FPS from `59` to `43.2` and causing `100.3 ms` frame spikes.
  2. *Critical (Budget)*: `htmlGzip = 34,352` exceeded the `30,720` (`30 KB`) ceiling.
  3. *High (AgX Gem Optics)*: Unattenuated internal emission pushed Amethyst, UV Fluorite, and Bismuth Opal into AgX's highlight rolloff—producing milky pastel lilac Amethyst, chalky mint-white UV Fluorite (plus muddy beige secondary spires from RGB-mixing red + cyan), and matte pastel Bismuth Opal in 4× macro.
  4. *Medium (Prop Silhouette)*: Loupe swing-cover (`coverPlate` + `coverBase`) looked slightly stacked/heavy and tucked slightly beneath the lens barrel.
  5. *Low (Macro Framing)*: 4× Loupe macro camera at `z = 2.22` sat slightly tight against a single foreground spire.

### Polish Pass 1
- Eliminated the redundant transmission pass on the loupe lens using an iridescent multi-coated transparent physical optical glass material over a dark optical well (**FPS jumped `43.2 → 57.4 fps`**, `worstFrameMs: 100.3 → 57.6`).
- Recalibrated all 6 mineral palettes and `crystalMat` / `agateMat` shaders for `AgXToneMapping`: deep `aoE` crevice contrast, internal-reflection facet glints, pure-saturation obsidian dichroism (`pow(..., 2.35)`) for Bismuth Opal, and electric cobalt-violet + vivid cyan-emerald + violet-magenta secondary spires (zero beige mixing!) framed by triple-band crimson/cobalt/emerald fluorescent agate on UV Fluorite.
- Rebuilt the loupe swing-cover as a single beveled teardrop plate with brass medallion ring, pulled 4× Loupe camera to `z = 2.52` for a wider cathedral amphitheater macro view, and compacted code to `30,769` bytes gzip.
- **Telemetry**: `htmlGzip = 30,769`, `fps = 57.4`, `worstFrameMs = 57.6`, `0` errors / `0` warnings.

### Polish Pass 2 (Final)
- Swung the brass pocket loupe teardrop cover open to `-1.78 rad` (`~102°`) at `(-1.60, 0.06, 1.18)` so the optical glass barrel and beveled brass swing-case sit with zero overlap beside the engraved placard.
- Boosted Bismuth Opal directional specular sparkle in 4× Loupe Macro (`fire1 * (2.05 + 0.45 * uIrid)`).
- Factored concise geometry/material/CSS/cabinet helpers (`addM`, `Cyl`, `RBox`, tuple-mapped `MINERALS` & `ninja.data`), bringing `htmlGzip` cleanly under the 30 KB cap.
- **Final Verified Telemetry**: `htmlGzip = 30,162` bytes (`29.5 KB`), `fps = 57.4`, `worstFrameMs = 58.8`, `0` console errors, `0` warnings across both 14s capture (`tmp/geode-cleaver.capture.json`) and live desktop (`1280×720`) + mobile (`390×844`) Playwright playtests.

## Final Rubric Scores
| Criterion | Score | Notes |
| --- | --- | --- |
| **1. Hook in 5 s** | **5.0 / 5** | Glowing volcanic basalt seam cracks under forged chisel strike by t=1.6s into deep AgX Uruguayan Amethyst, erupting into neon triple-band 365nm UV Fluorite and gliding into 4× Optical Loupe Bismuth Opal macro. |
| **2. Feel / Juice** | **5.0 / 5** | 2-stage tap-to-score tension cracks + power-strike cleave kinematics, bouncing basalt chips, 4-point star dust, live 365nm UV excitation beam, smooth 4× Loupe macro camera glide, shutter-flash Photo PNG, and synthesized granite/glass-harp/UV-hum WebAudio. |
| **3. Clarity** | **4.9 / 5** | Editorial Smithsonian placard, zero bottom dock / zero top pill row (`>= 94%` unobstructed canvas), minimal `Lucide` icon rail, `⌘K` `<ninja-keys>` Specimen Cabinet with live Vault Discovery Ledger, sleek vertical hairline Split scrubber, and clean `390×844` mobile layout. |
| **4. Performance / Robustness** | **4.9 / 5** | `57.4 fps` at `1280×720` (`29.5 KB` gzip, `0` errors, `0` warnings), zero extra transmission pass, clean geometry disposal on `N` new seeds, persistent `localStorage` catalog, and complete `R` reset. |
| **5. Craft** | **5.0 / 5** | `AgXToneMapping` deep jewel saturation across 6 species (including Brazilian Rose Quartz & vertex-morphed cubic UV Fluorite), triple-band fluorescent fortification agate, chamfered `RoundedBoxGeometry` museum tray, and heirloom brass pocket loupe prop. |
| **Average** | **4.96 / 5** | **AAA Smithsonian Gallery Standard — PASS.** |
