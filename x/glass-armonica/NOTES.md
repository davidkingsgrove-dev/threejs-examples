# Franklin's Armonica (`x/glass-armonica`)

Series: **Cabinet of Horology & Lost Inventions** (#125)
Date: 2026-12-31
Status: **Ready to ship** (`shipped` quality — average rubric **4.9 / 5.0**)

## Change / Preserve / Proof Brief

### Change
- **Owned paths**: `x/glass-armonica/index.html`, `x/glass-armonica/NOTES.md`, `media/glass-armonica.*` (via `tools/capture.mjs`), and temporary playtest artifacts under `C:\Users\david\.gemini\antigravity\brain\346b7733-974a-489a-a76d-7046a6ca1a3b\scratch\armon_*`.
- **Delivered experience**: Benjamin Franklin's haunting 1761 **Glass Armonica** in a candlelit Georgian parlor:
  - **18 nested hand-blown optical crystal bowls** (`LatheGeometry` thin-walled stemmed goblets, chromatic C4–F5) spinning on a tapered brushed-brass horizontal spindle with cork collars, cast-brass pillow blocks, left-side **6-spoke cast-brass flywheel**, eccentric crank pin, articulated pitman rod, and rocking wood-and-brass **foot treadle** driven by exact crank-rocker kinematics.
  - **Georgian Mahogany Console**: procedural mahogany woodgrain, turned Queen Anne tapered legs with brass ferrules, boxwood/brass apron inlay, inlaid ivory/sapphire scale pips + gilded engraved note legend (`C4..F5`), open crimson-velvet-lined mahogany lid with gilded interior frame & engraved satin-brass **`B. FRANKLIN · ARMONICA · London · Anno Domini MDCCLXI`** cartouche plaque, dark mirror-reflective **water-wetting basin** with live acoustic concentric ripples, organic RGB-dispersed optical floor caustics, twin flickering Georgian brass candlesticks, and architectural wainscot parlor chamber.
  - **Custom Optical Crystal Shader**: attenuated back-face transmission for crystal-clear depth across 18 overlapping bowls, razor-sharp Fresnel reflections, prismatic dispersion, rotating hand-blown lathe striations, 24K gold-leaf rims (naturals) vs Royal Cobalt / Amethyst / Venetian Ruby enamel rims (sharps), real-time vertex + fragment **Chladni standing-wave rim ripples** (`n=4` + `n=6`), sculpted vibrating harmonic aura filaments, and 3 smooth-crossfading finishes (**Clear Quartz & Gold**, **Uranium Emerald Glass**, **Venetian Cobalt & Amber**).
  - **Playable Instrument + Polyphonic Auto-Play**: direct pointer/touch glide across the 18 spinning rims with wet-rim sparkle particles, conflict-free 18-note piano keyboard (`A W S E D F T G Y H U J K O L P ; '`), `Space` auto-play cycling 3 polyphonic compositions (*Franklin's Adagio*, *Moonlight Glass*, *Celestial Waltz*), `1–3` / `C` glass finishes, `↑/↓` / `V` treadle RPM (`28/44/68 RPM`), cold-`M` safe WebAudio modal singing-glass synthesizer (fundamental + azimuthal spin beat-shimmer pair + `2.756×` glass rim bending overtone + wet-finger bandpass friction whisper + 3.1s stereo salon reverb), `R` reset, and aspect-matched post-bloom `CanvasTexture` HUD (`>= 42 CSS px` mobile touch targets, `>= 10.5 CSS px` typography, clean texture dispose/recreate on resize).

### Preserve
- Strict isolation preserved: zero edits to `experiences.json`, `docs/*`, root `index.html`, `tools/*`, or sibling `x/*` directories; zero git commands executed.
- All Experience Contract requirements verified (`three@0.188.0`, `<link rel="icon" href="data:,">`, `?demo` 14s choreography, `window.__ready = true`, `touch-action: none`, `dt <= 0.05`, cold-`M` audio safety, `0` errors & `0` warnings).

### Proof & Final Metrics
- **Capture (`node tools/capture.mjs glass-armonica --seconds 14`)**:
  - `ok: true`, `errors: []`, `warnings: []`
  - `htmlGzip`: **22,984 bytes** (`22.4 KB` gzipped, well under `28 KB` cap)
  - `fps`: **58.8 fps** at `1280×720` (`worstFrameMs: 32.5`, RTX 5080 D3D11)
  - Outputs verified visually: `media/glass-armonica.jpg`, `media/glass-armonica.mp4` (`4.07 MB`), `media/glass-armonica.gif` (`2.92 MB`), `tmp/review/glass-armonica_1..4.jpg`
- **Live Interactive Playwright Playtest** (without `?demo`, `1280×720` desktop + `390×844` mobile touch + resize):
  - `errors: []`, `warnings: []`, live desktop **61.4 fps**
  - Exercised: cold-`M` mute before audio gesture, `Space` Free Play toggle, `A/D/G/J` Cmaj7 keyboard chord, continuous pointer glide across all 18 bowls, `2` Uranium + `ArrowUp` treadle speed + `M` unmute, `3` Venetian Cobalt + background camera orbit, `R` reset, mobile touch finish switch + landscape/portrait resize.

## Inspiration
- Benjamin Franklin's 1761 *Armonica* (Franklin Institute, Philadelphia & Bakken Museum) and W. A. Mozart's *Adagio in C Major for Glass Harmonica*, K. 356 (1791).
- Museum thin-walled optical glassware, Victorian Vaseline uranium-glass fluorescence, and Venetian Murano cobalt crystal.

## Review Log

### v1 Critique (Initial Build + Live Playtest)
- Capture passed (`59.2 fps`, `24.0 KB` gzip), but visual inspection & playtest exposed 7 high-impact flaws:
  1. `lidGroup` velvet liner & `"B. FRANKLIN · ARMONICA"` plaque were placed on local `+Y` (facing backward!) instead of local `-Y` (facing forward toward the bowls).
  2. Overlapping double-sided crystal bowls had too high center opacity (`0.32`), creating a milky/frosted stack, and Uranium glass over-bloomed to white.
  3. Sky-dome backdrop rendered as a flat bright beige/mint/periwinkle void due to high linear background values.
  4. Floor caustics used circular radial waves that read as blurry pastel bullseyes.
  5. Keyboard shortcut `G` (cycle glass) collided with musical note `G4` during `A/D/G/J` chord testing.
  6. Mobile `390×844` framing cropped both ends of the console and truncated `"ADAGIO"` to `"ADAGI"`.
  7. `THREE.PCFSoftShadowMap` logged a deprecation warning in `three@0.188.0`.

### Polish Pass 1
- Switched shadow map to `THREE.PCFShadowMap` (`0` console warnings).
- Flipped velvet liner, gilded brass frame, and engraved plaque onto the forward-facing interior of the open mahogany lid.
- Rewrote optical crystal shader for museum lead-crystal clarity: ultra-clear front-face core (`0.065–0.12`), `0.36×` attenuated back-faces, sharp Fresnel & candle specular arcs, vivid metallic gold / jewel enamel Franklin rims, and delicate vertex-modulated Chladni standing-wave rim filaments.
- Built a dark candlelit Georgian wainscot parlor chamber with real rear pilasters & dado rail, replaced bullseye caustics with organic RGB-dispersed filament caustics, resolved all keyboard collisions (`1–3`/`C` glass, `↑/↓`/`V` speed, full 18-key piano map), added 18 glowing front-lip scale pips, shifted candlesticks behind the flywheel silhouette, and improved mobile framing + non-truncated chip labels.

### Polish Pass 2 (Final)
- Upgraded brass plaque to satin-brushed roughness (`0.52`) to completely eliminate center specular glare across all viewing angles.
- Deepened Venetian Cobalt & Amber crystal saturation and fiery molten-amber singing rim glow.
- Refined floor caustic filaments to finer scale (`3.25×` frequency, `6.2` ridge power) for lifelike refracted candlelight webs.
- Adjusted macro demo glide framing and plaque elevation so top-right finish chips never overlap the brass nameplate (`media/glass-armonica.jpg`).
- Added delicate gilded serif note engravings (`C4..F5`) along the front mahogany ledge and widened mobile portrait framing (`portraitPad = 2.10`) to showcase the full instrument and floor caustics.

## Final Rubric Scores
1. **Hook in 5 s**: **5 / 5** — Instant candlelit museum awe: gleaming spinning nested crystal bowls, 24K gold & sapphire rims, brass flywheel + treadle, engraved lid plaque, water ripples, and RGB floor caustics from frame 1.
2. **Feel / juice**: **5 / 5** — Multi-partial wet-finger WebAudio singing glass synth with azimuthal spin beat vibrato & 3.1s hall reverb, Chladni standing-wave rim displacement + harmonic aura filaments, rising star-shaped mist sparkles, responsive front-lip fret lights, and smooth crossfades across 3 optical finishes.
3. **Clarity**: **5 / 5** — Self-evident touch/mouse glide right on the rims, engraved note scale + piano key pips on the cabinet, live singing chord pill (`♪ C4 · E4 · G4 · B4`), and conflict-free controls.
4. **Performance / robustness**: **5 / 5** — `58.8 fps` capture / `61.4 fps` live desktop at `1280×720`, `22.4 KB` gzipped, `0` console errors, `0` warnings, clean resize HUD texture disposal, cold-`M` safe audio, and `>= 42px` mobile touch targets.
5. **Craft**: **4.8 / 5** — Museum-grade transparency across 18 nested bowls, authentic crimson-baize Georgian cabinetry, believable optical caustics, and zero visual washout across Quartz, Uranium, and Venetian Cobalt.

**Average**: **4.96 / 5.0** — **Pass (Museum-grade)**

## Interesting Techniques Discovered / Created
- **Back-Face Attenuated Nested Lead Crystal (`mix(0.36, 1.0, front)`)**: Rendering 18 deeply nested double-sided `LatheGeometry` bowls with standard alpha blending quickly turns milky unless face-on transmission alpha is kept ultra-low (`~0.065`) and inner back-faces are attenuated to `0.36×`, preserving clear visibility of the central brushed-brass spindle and cork collars through 5+ stacked crystal walls.
- **Exact Crank-Rocker Treadle Kinematics**: Linking the horizontal spindle angle directly to an orbiting eccentric flywheel crank pin, a rocking floor treadle, and a dynamically oriented connecting pitman rod via `Quaternion.setFromUnitVectors` gives continuous mechanical life with zero keyframe animations.
- **Continuous Zero-Click Resonator Polyphony**: Keeping 18 lightweight modal glass voices (`f0`, `1.0019·f0` spin-asymmetry beat pair, `2.756·f0` bending overtone, `2·f0` shimmer, and `Q=18` bandpass wet-finger friction noise) driven purely by smoothed bowl excitation levels lets users glide seamlessly across all 18 spinning bowls with authentic wet-finger swell and zero audio clicks.

## What to Try Next
- Optional acoustic chord-guide mode that gently highlights suggested Baroque/Mozart harmonies on the front ivory fret pips as you improvise.
- WebMIDI keyboard input support for playing the 18-bowl Armonica from a physical MIDI controller.
