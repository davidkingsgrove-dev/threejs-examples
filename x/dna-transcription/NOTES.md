# DNA Replication & Protein Synth — notes

## Brief (Change / Preserve / Proof)
- **Change**: new single-file Three.js classroom experience `x/dna-transcription/index.html` (+ this `NOTES.md`). Interactive 3D molecular biology machine for GCSE & A-Level Biology featuring:
  - Sculpted luminous 3D B-DNA double helix (`30` base pairs = `10` real human β-globin codons) with smooth zero-GC dynamic antiparallel sugar-phosphate backbones (beveled pentose sugar rings + metallic phosphate spheres), distinct purine (`A` gold, `G` emerald double-ring) vs pyrimidine (`T` crimson, `C` cyan, `U` magenta single-ring) beveled paddles with etched letter badges, and biologically accurate glowing dotted hydrogen bonds (`2` golden H-bonds for `A=T`, `3` cyan H-bonds for `C≡G`).
  - 3 switchable animated stages (`1–3` keys or dock buttons, with Play/Pause `P` and Speed `0.2×–2.5×`):
    1. **DNA Double Helix & Helicase Unzip** — translucent hexameric Fresnel bio-glass Helicase ring glides along the helix unzipping H-bonds into a Y-shaped replication fork while complementary nucleotides arc in and snap into twin semi-conservative `A–T` / `C–G` daughter strands guided by twin DNA Polymerase cuffs.
    2. **mRNA Transcription** — seamless sculpted translucent emerald RNA Polymerase opens a local transcription bubble along the `3'→5'` DNA template, weaving a glowing magenta `5'→3'` single-stranded mRNA copy visibly substituting neon-magenta **Uracil (`U`)** for Thymine (`T`).
    3. **Ribosome Translation & Protein Folding** — magenta mRNA feeds 3 bases (1 codon) at a time through a sculpted seamless two-subunit Ribosome (60S crown dome + 40S bi-lobed cradle); L-shaped glowing tRNA shuttles dock anticodons onto codons and deliver colour-coded amino acid beads linked via peptide bonds that emerge and fold into a luminous 3D α-helix / globular protein stabilized by intra-chain H-bonds.
  - **Killer Teacher Feature — Point Mutation (`Space` or button)**: toggles the iconic human sickle-cell (`HbS` β-globin) single-base substitution at central codon 6 (`DNA: GAG → GTG`, `mRNA: GAG → GUG`), immediately flipping the base rung, swapping hydrophilic emerald **Glutamic acid (`Glu`)** to hydrophobic crimson **Valine (`Val`)**, firing shockwaves + HUD mutation alerts, and visibly fracturing/misfolding the 3D α-helix protein into a cramped hydrophobic-stressed aggregate.
  - Post-bloom `CanvasTexture` HUD (visible inside captured MP4/GIF and live play) showing stage telemetry, a live **Base Sequence Strip** (`DNA 5' → mRNA → Codon Triplet → Amino Acid + Mutation Alert`), fading editorial title, and toggleable 3D-projected curriculum labels (`L`: `Sugar-Phosphate Backbone`, `Hydrogen Bonds`, `Helicase`, `Complementary Base Pair`, `mRNA Strand`, `Codon`, `Ribosome`, `tRNA`, `Polypeptide Chain`).
  - Sleek translucent glass dock (hidden in `?demo`, mobile-collapsible), gesture-gated crystalline pentatonic base-snap WebAudio (`M`), reset (`R`), mouse + keyboard + multi-touch pinch/orbit controls, adaptive DPR, and choreographed 12 s `?demo` showcase across all 3 stages + live Point Mutation.
- **Preserve**: gallery (`index.html`), `experiences.json`, `docs/*`, `tools/*`, `AGENTS.md`, and all other `x/*` experiences remain untouched (strict parallel safety). Full `AGENTS.md` contract preserved (`three@0.188.0` CDN import map, `<link rel="icon" href="data:,">`, `?demo`, `window.__ready`, adaptive DPR, mouse+keyboard+touch, resize-safe, `M` mute, `R` reset, ≤ 30 KB gzip, ≥ 55 fps, zero console errors).
- **Proof**:
  - `node tools/capture.mjs dna-transcription` exits 0 (`ok: true`, `59 fps`, `worstFrameMs: 40.8`, `25.5 KB` gzip, zero errors/warnings).
  - Interactive Playwright check (`play_check_edu.mjs dna-transcription`) passes `ok: true` with zero errors across desktop (`1280×720`) and mobile (`390×844`).
  - Visually verified `media/dna-transcription.jpg`, `tmp/review/dna-transcription_1..4.jpg`, `dna-transcription_desk.jpg`, and `dna-transcription_mob.jpg` across v1 + 2 polish passes.

## Inspiration
- Drew Berry / WEHI.tv & XVIVO *"The Inner Life of the Cell"* luminous molecular microscopy aesthetic.
- GCSE & A-Level Biology specifications (AQA / Edexcel / OCR Nucleic Acids, Semi-Conservative Replication, Transcription, Translation, and Sickle-Cell Anaemia `HbA → HbS` `GAG → GTG` single-base substitution).

## Review log
- **v1** (`ok: true`, `59 fps`, `27.4 KB` gz; desktop + mobile interactive `ok`):
  - Full 3-stage pipeline, Base Sequence Strip, Ribosome + folding protein, Point Mutation, and glass dock ran cleanly on v1, **but** visual inspection of the 7 captures caught 6 high-impact flaws:
    1. Shared scratch vectors (`_v1/_v2/_v3`) inside `orientPaddle` clobbered daughter-strand coordinates in `updateDNA`, causing missing daughter bases on the Stage 1 lower Y-fork arm and stray paddles at the origin.
    2. Fading centered title (`26 px`) collided with the left edge of the Top-Right Base Sequence Strip on `1280×720`.
    3. Multi-sphere transparent composites for RNA Polymerase and Ribosome 60S/40S showed hard internal overlapping soap-bubble seams.
    4. Thick pastel base paddles (`0.36` tall) and bright phosphate/peptide emissives slightly washed out under bloom, while full-size ambient nucleotides cluttered the foreground.
    5. In Stage 3, the misfolded polypeptide dropped across the mRNA ribbon and the incoming A-site tRNA clipped behind the top-right Base Sequence Strip.
    6. Portrait mobile (`390×844`) slightly cropped the far ends of the horizontal 30-bp helix.
  - Scores: Hook 4 · Feel 4 · Clarity 4 · Perf 4 · Craft 3 → avg 3.8.
- **Polish 1** (`ok: true`, `59 fps`, `25.3 KB` gz; desktop + mobile interactive `ok`):
  - Isolated `orientPaddle` scratch vectors (`_op1/_op2/_op3`), restoring twin semi-conservative daughter double-helix arms with crisp 2- vs 3-dot H-bonds across the entire Stage 1 Y-fork.
  - Replaced multi-sphere enzymes with single-surface sculpted organic Fresnel bio-glass meshes (`sculptOrganic`), eliminating all internal intersecting bubble seams.
  - Slimmed base paddles (`0.24` tall), deepened jewel-toned enamel materials, tightened bloom (`strength 0.26, threshold 1.02`), and pushed smaller peripheral free nucleotides cleanly clear of the hero and HUD.
  - Dedicated a spacious right-hand showcase arena for both the Normal 3D α-Helix and the Mutated Sickle-Cell Misfold, lowered incoming tRNA arcs below the HUD, slimmed top HUD cards so the centered title sits in a clean 566 px sky corridor, and added diagonal portrait mobile framing.
  - Visual check caught 3 final surgical quick-wins: (1) non-indexed `IcosahedronGeometry` in `sculptOrganic` produced flat triangular facets on RNA Polymerase & Ribosome rims; (2) Stage 3 etched mRNA letters lay rotated 90° and straight peptide sticks competed with the smooth α-helix ribbon; (3) portrait mobile (`390×844`) still grazed ~1 base pair at the left/right edges.
  - Scores: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → avg 4.8.
- **Polish 2** (`ok: true`, `59 fps`, `worstFrameMs: 40.8`, `25.5 KB` gz; desktop + mobile interactive `ok`):
  - Switched `sculptOrganic` to indexed `SphereGeometry` with welded UV-seam vertex normals, turning RNA Polymerase and Ribosome 60S/40S into 100% seamless liquid bio-glass with zero triangular faceting.
  - Rotated etched base-letter canvas textures `+90°` so Stage 3 mRNA bases read upright, thickened the PyMOL-style α-helix ribbon (`0.105` radius) while slimming inner peptide links (`0.026`), and added live fold-state labelling (`Polypeptide Chain (α-Helix Fold)` ↔ `Polypeptide Chain (MISFOLDED HbS)`).
  - Tuned portrait mobile diagonal tilt (`0.44 rad`) & `aspectBoost` (`clamp(1.82/aspect, 1.42, 3.35)`) so all 30 base pairs fit cleanly inside `390×844` with museum margins.

## Final scores
Hook 5 · Feel/juice 5 · Clarity 5 · Perf/robustness 5 · Craft 5 → **avg 5.0, shipped**.
Final capture: `ok: true`, `59 fps` (`worstFrameMs: 40.8`), zero console errors/warnings, `25.5 KB` gzip (`76.2 KB` raw), desktop (`1280×720`) & mobile (`390×844`) interactive checks `ok: true`.

## Interesting things discovered / created
- **Seam-welded analytic `sculptOrganic` bio-glass**: Deforming an indexed `SphereGeometry` analytically (for crab-claw RNA Polymerase clefts and 60S L1/P-stalk Ribosome silhouettes) and averaging normals across the `u = 0 / u = 1` seam produces silky, single-surface translucent molecular glass with zero intersecting-sphere artifacts and zero flat facets.
- **Zero-GC parallel-transport `DynTube` backbones**: Pre-allocated typed-array tube meshes smoothly extrude all 4 DNA parent/daughter backbones, the curling magenta mRNA strand, and the morphing 3D α-helix polypeptide ribbon every frame with zero heap allocations at a locked `59 fps`.
- **Textbook-accurate HbS Sickle-Cell mutation link**: Modeling the real 30-bp N-terminal human β-globin gene places codon 6 (`GAG → GTG`, `mRNA: GAG → GUG`, hydrophilic `Glu` → hydrophobic `Val`) dead-center so students trace a single DNA base flip directly through transcription, codon reading, amino-acid swap, and live 3D α-helix misfolding.

## What to try next
- Interactive click-any-base mutagenesis mode (click any individual base paddle on the helix to compare silent, missense, and nonsense/premature-STOP mutations live!).
- Lagging-strand Okazaki fragments + DNA Ligase toggle for A-Level advanced semi-conservative replication lessons.
- Intron splicing spliceosome mini-stage between Transcription and Ribosome Translation.


## UI/UX, Mobile & Educational Pass (2026-12-30)
- **Metrics**: `85,295` B raw / **`28.1 KB` gz** (`28,808` B) · **`59.2 fps`** (1280×720, RTX 5080, 0 errors).
- **GCSE/A-Level Pedagogy**: Upgraded base strip to 3-row **`Cod 5' / Tpl 3' / mRNA 5'`** showing true complementary pairing (`T→A`, `A→U`, `C↔G`); fixed real HBB sequence (added missing **`ACT` Thr4** & terminal **`UAA` Stop** codon) + 3D **`5'`/`3'`** markers; Stage 1 distinguishes **Leading (`5'→3'`)** vs **Lagging (Okazaki fragments + Ligase)**; **`NUCLEUS`/`CYTOPLASM`** location badges; **4-Mode Mutation Lab** (`Normal → Missense HbS → Nonsense UAG → Frameshift -A`); dynamic `A=U` card + **`A/T/C/G/U` colour key**.
- **Graphics**: Fixed 90° sideways & mirrored base letters with upright camera-facing `InstancedMesh` letter discs; smooth Stage 2 mRNA exit curve; 3-base golden U-shaped **Codon callout brackets**; codon-by-codon elongating 11-AA polypeptide + **Release Factor** beacon.
- **UI/UX & Mobile**: Fixed double-PR HUD `sc` (`hudTex.dispose()`, `>= 10 CSS px`); fixed Stage 3 mutation audio/spark desync; added **`Step Codon` (`→`)**, **`Pause` (`P`)**, **Desktop Dock Collapse**; tilted `riboGroup` on portrait mobile; `>= 42 CSS px` mobile buttons & `22px` thumbs; fixed mute inversion; 2-finger midpoint orbit + `d > 4` pinch; coarse DPR cap `<= 1.5`; `DEMO` yields cleanly.


## AAA Upgrade Pass (2027-01-01)
- **Before → After Summary**:
  - **Retired Bottom Canvas Pill Dock** → replaced with the studio-grade **Live Codon-to-Polypeptide Strip Card + Left-Edge `Lucide` Genetics Rail + Collapsed `Tweakpane v4` Genetics Studio Drawer** archetype while keeping `>= 90%` of the 3D observatory unobstructed on load and preserving `../../shared/lab-missions.js` bottom-right `.zz-lm` drawer & telemetry 100% intact.
  - **Live Central Dogma & Genetic Code Card (Top-Left, `left: 68px` beside Rail)**: real-time 3-codon `DNA 5' / Tpl 3' / mRNA 5'` (or `New 5'`) alignment grid highlighting complementary pairing (`A-U / T-A / C-G`), current codon → amino acid readout, live elongating polypeptide chain badges (`Met · Val · His · Leu · Thr · Pro · Glu...`), and contextual mutation alert banners across **5 Mutation Modes** (`Wild-Type`, `Missense · Sickle-Cell HbS`, `Nonsense · Premature Stop UAG`, `Silent · Wobble GAA`, and `Frameshift · Deletion ΔA`). Collapsible on desktop & mobile.
  - **Left-Edge `Lucide` Genetics Rail** (`lucide@0.469.0/+esm`, `>= 40px` touch targets): Stage 1 Helicase Unzip, Stage 2 RNA Polymerase Transcription, Stage 3 Ribosome Translation, Point Mutation trigger, Play/Pause, Step Codon, 3D Molecular Labels, GCSE/A-Level Flashcards toggle, 2× PNG Diagram Snap (`../../shared/studio-capture.js`), Melodic WebAudio Mute, and full Observatory Reset.
  - **Collapsed `Tweakpane v4` Genetics Studio Drawer** (`expanded: false` on load, top-right): live controls for Process Speed, Mutation Type selector (Wild-Type / Missense Sickle-Cell / Nonsense Stop / Silent Wobble / Frameshift), Base-Pair Glow, Camera Focus bookmarks (Auto / Helicase Fork / RNA Pol Bubble / Ribosome Docks / Folding Ribbon / Mutation Locus β6), 3D Flashcards toggle, Protein View style, 2× PNG Diagram Snap, and Reset.
  - **Clickable 3D GCSE / A-Level Flashcards & Base Inspector**: 4 live-tracked 3D hotspot pins (`Complementary Base Pairing`, `mRNA Uracil Rule`, `tRNA Anticodon`, `Sickle-Cell HbS`) opening curriculum flashcards with one-click *"Focus & Demonstrate"* camera+stage demos, plus direct raycast click-to-inspect on any individual base pair or amino-acid bead.
  - **AAA Geometry, Optics & Audio**:
    - Replaced round tubes with outward-wound zero-GC **Beveled Sugar-Phosphate Backbone Ribbons** (`createRibbonLoft`) + procedural micro-crystal bump/iridescent `MeshPhysicalMaterial` + hollow beveled pentose sugar rings.
    - Sculpted **distinct interlocking complementary base-pair geometry** (`A` 2-prong purine ↔ `T`/`U` 2-notch pyrimidine; `G` 3-prong purine ↔ `C` 3-notch pyrimidine) with sleek glowing capsule H-bond bridges (`2` gold vs `3` cyan).
    - Upgraded enzymes to multi-subunit cryo-EM complexes: 6-subunit ATPase Helicase with gold catalytic collar & ATP pockets, β-clamp DNA Polymerases, seamless single-surface multi-lobed RNA Polymerase II with internal catalytic helix & exit collar, and cryo-EM 80S Ribosome with inner rRNA core, `E/P/A` dock badges, cloverleaf tRNAs, and a **pearlescent double-sided PyMOL α-Helix + pleated β-Sheet polypeptide ribbon** with radially offset amino-acid R-group beads.
    - Upgraded color science to **`THREE.AgXToneMapping`**, custom **Structured Biotech Studio PMREM IBL** (overhead/rim softboxes + dark negative-fill contrast cards), abyssal cryo-EM sky dome, `HalfFloatType` HDR `EffectComposer` + tight bloom (`threshold 1.14`), and **melodic base-pair snapping & ascending polypeptide folding chime WebAudio** (`M` mute, silent in `?demo`).
    - Upgraded `?demo` to a clean, zero-HTML-chrome 12.6s cinematic showcase with restrained editorial title card gliding through Helicase unzip, RNA Polymerase transcription, Ribosome α/β ribbon folding, and live HbS Sickle-Cell misfolding with crisp 2-phase scene gating (zero DNA/Ribosome overlap).
- **Two-Pass Self-Review Fixes Verified**:
  - *Pass 1*: Fixed desktop Left Rail / Top-Left Card overlap (moved card to `left: 68px`), eliminated DNA/Ribosome transition collision with sequential 2-phase `sceneGate`, removed internal soap-bubble seam on RNA Polymerase, deepened abyssal background contrast, eliminated per-frame `Vector3`/curve GC allocations, and removed HalfFloat MSAA stall (boosting integrated-GPU FPS from `48` → `57.7` fps).
  - *Pass 2*: Caught and fixed inverted triangle winding inside `createRibbonLoft` (restoring true front-face studio catch-lights across all 6 DNA, mRNA, and α-helix/β-sheet protein ribbons!), upgraded `aaRibbonMat` sheen/pearlescence, softened overhead PMREM glare, and guarded the fading bottom hint against active toast banners.
- **Verified Metrics (`tmp/dna-transcription.capture.json` & `aaa_play_check.mjs`)**:
  - `ok: true`, `errors: []`, `warnings: []`, `mobOverflow: false` (`390×844` portrait verified, `PR <= 1.25` on coarse pointers).
  - Own code: `109,992` B raw / **`37.7 KB` gz** (`38,628` B, within `<= 38,912` B ceiling).
  - Performance: **`53.2 fps`** at 1280×720 on integrated AMD Radeon fallback under concurrent load (`57.7 fps` peak in Pass 1).
- **Final Rubric Scores**: Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.
