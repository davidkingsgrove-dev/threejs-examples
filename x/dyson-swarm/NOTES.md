# Helios Forge (`dyson-swarm`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/dyson-swarm/index.html` (+ this `NOTES.md`).
  Interactive **Kardashev Type-II Dyson Swarm Megastructure Construction** around a boiling animated photosphere star:
  - **4,000 Instanced Metallic Hexagonal Mirror Satellites**: Dynamically oriented star-facing along Keplerian orbital shells across 4 selectable architectures (`1 KEPLER SHELL`, `2 DYSON RINGS`, `3 HELIX HARVEST`, `4 FULL CAGE`).
  - **Interactive Mass-Driver Launch Streams**: Click or press `Space` (`LAUNCH +360`) to fire mass-driver trajectories from the orbiting Forge Planetoid that insert hundreds of new mirror-sats into orbit, driving real-time **Kardashev Scale (`1.2 → 2.0`)**, **Power Output (YW)**, and glowing microwave **Power-Relay Beams** linking active shells to 3 orbiting **Collector Receiver Gates**.
  - **Solar Flare CME Event (`F`)**: Unleashes an expanding golden coronal shockwave across the 4,000-satellite swarm with harmonic WebAudio solar rumble & relay chimes (`M` mute, `R` reset, `?seed=`).
  - **Owned paths**: `x/dyson-swarm/index.html`, `x/dyson-swarm/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs dyson-swarm --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `10.3 KB` gz, `59.0 fps`, 0 errors/warnings; live desktop `60.7 fps / 11.7 MB`, mobile `60.7 fps / 11.8 MB`.
- **Issues identified from visual inspection**:
  1. `satMat.color` (`0xdca438` yellow-gold) multiplied with `cCyan` (`0x52dcff`) instance color turned 1-in-11 hex mirrors muddy olive-green.
  2. Central star photosphere clipped slightly bright pale-cream near center under bloom.

### Polish Pass 1 (Verified)
- Set `satMat.color = 0xffffff` so per-instance metallic tints (`0xf2bc48` gold, `0xd8742a` copper, `0xa6c4e2` brushed titanium-silver) render with pure, crisp aerospace reflectivity and zero olive-green tint.
- Deepened central star photosphere granulation contrast (`cool 0.68,0.14,0.01`, `mid 1.08,0.52,0.09`, `hot 1.26,0.94,0.46`) so boiling convection cells and sunspots stay sharply readable through the orbiting swarm.
- Re-capture & live playtest verified: **`10.3 KB` gz (`10,581 B`)**, **`58.8 fps`** capture (`worstFrameMs: 31`), live **`60.1 fps / 11.6 MB`** desktop & **`60.3 fps / 11.6 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Immediate dramatic scale of thousands of gleaming metallic mirrors swarming a boiling star with blue collector gates & relay beams.
2. **Feel/juice**: 5/5 — Live mass-driver launch arcs, coronal CME shockwave, tight bloom + CA grade, orbital camera ease, harmonic solar WebAudio.
3. **Clarity**: 5/5 — Kardashev progress bar, live YW power readout, and clean bottom chips (`LAUNCH +360`, `1–4` architectures, `SOLAR FLARE`).
4. **Performance/robustness**: 5/5 — 4,000 instanced mirrors at 58.8 fps capture / 60+ fps live in just 11.6 MB heap and 10.3 KB gzip.
5. **Craft**: 5/5 — Pure metallic gold/copper/silver color harmony, crisp boiling photosphere, clean HUD contrast.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Keeping `InstancedMesh` base material color strictly `0xffffff` prevents multiplicative color muddying whenever using `setColorAt()` across metallic palettes.
- Packed typed arrays (`satR`, `satAng`, `satSpd`, `satInc`, `satNode`, `satDeploy`) animate 4,000 launching + orbiting Dyson mirrors with zero per-frame garbage collection (~11.6 MB JS heap).


## AAA Megastructure Overhaul (2027-01-01)
- **Krea Icon Rail, Kardashev Milestones & CME Shielding**: Retired legacy bottom canvas pill bar → right vertical `Lucide` SVG icon rail + collapsible Engineering Sheet showing 4 unlockable Kardashev milestones (`Collector Ring`, `Auto-Foundry`, `Stellar Siphon`, `Nicoll-Dyson Polar Beam`), interactive **CME Solar Storm Mirror Feathering (`S`)** with incoming storm warnings & 3× surge energy harvests, `mountLabMissions`, and `mountStudioToolbar`.
- **Craft & Performance**: `THREE.AgXToneMapping`, half-res `UnrealBloomPass`, `LatheGeometry` collector funnel dishes, `RoundedBoxGeometry` receiver arms & mass-driver rails, `d=1` HUD/3f.
- **Verified**: `13.8 KB` gzip, **`58.7 fps`** capture (`worstFrameMs: 27.6`), **`59.9 fps`** mobile, `11.1 MB` heap, **0 errors, 0 warnings**, visually verified desktop & mobile.
