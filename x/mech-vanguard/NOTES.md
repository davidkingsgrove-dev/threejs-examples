# Titan Strider (`mech-vanguard`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/mech-vanguard/index.html` (+ this `NOTES.md`).
  Playable **18m Bipedal Combat Mech with Analytical 2-Bone Reverse-Joint Leg IK** striding across sunset Martian basalt mesas:
  - **Real Procedural 2-Bone Leg IK + Ground-Adaptive Stride**: Left and right articulated reverse-joint legs compute live cosine-law hip/knee/ankle angles over a procedural canyon heightfield (`terrainY(x,z)`), stepping alternately with parabolic lift arcs, steel hydraulic pistons, chassis bob/pitch, footstep impact dust clouds, ground contact shadow, and subtle camera thump.
  - **Decoupled Upper Torso & Heavy Arsenal**: Sculpted beveled armored hull with glowing cyan dorsal fusion core vents, copper-gold pauldrons, 6-tube angled shoulder missile pod, and twin back Jump-Jet thrusters (`WASD`/Arrows stride, `Shift` sprint, `Space` Jump-Jets hover/vault). Left-click/`F` fires twin rapid-fire rotary plasma autocannons; Right-click/`E`/`MISSILE SALVO` launches curling 6-tube homing missile swarms with cyan vapor trails locking onto orbiting red Recon Skiffs!
  - **Chase / Armored Cockpit Visor Camera (`C`) & Synthesized WebAudio**: Switch between heroic 3/4 action chase cam and cockpit visor cam with live target lock-on brackets, hydraulic thuds, autocannon bursts, missile whooshes, and explosion booms (`M` mute, `R` reset, `?seed=`).
  - **Owned paths**: `x/mech-vanguard/index.html`, `x/mech-vanguard/NOTES.md`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**: `node tools/capture.mjs mech-vanguard --seconds 12` + live desktop/mobile playtest + visual inspection & polish.

## Review Log & Polish Pass
### v1 Capture & Live Playtest Critique
- Capture v1: `13.1 KB` gz, `59.1 fps`, 0 errors/warnings; live desktop `60.2 fps / 12.0 MB`, mobile `60.3 fps / 13.6 MB`.
- **Issues identified from visual inspection**:
  1. Mech torso/back thruster packs and shoulder pauldrons read blocky from behind (`BoxGeometry` silhouette).
  2. Dodecahedron rocks perched slightly above sloped canyon floor.
  3. Chase cam was positioned slightly close behind the mech's back.

### Polish Pass 1 (Verified)
- Sculpted chamfered octagonal armored torso with glowing cyan dorsal fusion spine vents, beveled hexagonal copper-gold shoulder pauldrons, twin angled thruster pods with glowing pilot nozzles, steel hydraulic thigh/shin pistons, and glowing cyan knee joint caps.
- Replaced perched boulders with deeply grounded flat-top stratified Martian basalt mesa pillars, industrial canyon comms pylons with cyan aviation beacons, and a dynamic ground contact shadow disc beneath the mech.
- Pulled chase camera to a heroic 3/4 action angle (`18.2` dist, `4.8` side offset) showing the reverse-joint IK stride, blazing autocannon tracers, and curling homing missiles simultaneously.
- Re-capture & live playtest verified: **`14.0 KB` gz (`14,323 B`)**, **`59.0 fps`** capture (`worstFrameMs: 30.5`), live **`60.7 fps / 14.5 MB`** desktop & **`60.2 fps / 12.4 MB`** mobile, 0 errors/warnings.

## Final Rubric (Good Enough = PASS)
1. **Hook in 5 s**: 5/5 — Heroic 18m reverse-joint mech striding across sunlit Martian mesas firing rotary tracers & curling homing missiles at Recon Skiffs.
2. **Feel/juice**: 5/5 — True analytical 2-bone leg IK, footstep dust & camera thump, recoil kick, curling missile trails, Jump-Jet hover, WebAudio impacts.
3. **Clarity**: 5/5 — Live red HUD lock-on brackets on every Recon Skiff, jump-jet charge bar, score readout, clean tactical chips.
4. **Performance/robustness**: 5/5 — 59.0 fps capture, 60.7 fps live, low 12.4–14.5 MB heap, 14.0 KB gzip, crisp mobile framing.
5. **Craft**: 5/5 — Sculpted chamfered mech architecture, hydraulic pistons, glowing dorsal core, warm sunset canyon rim-lighting.
- **Average**: **5.0 / 5.0** — Status: `shipped`.

## Interesting Techniques Discovered
- Analytical 2-bone reverse-joint IK (`solveLegIK` with backward-upward bend pole) paired with alternating foot target prediction (`vel * 0.32`) creates unmistakable weighty chicken-walker mech locomotion in ~30 lines of code with zero animation clips.

## AAA v3 Overhaul Pass (2027-01-01)
- **Wave 2+ Siege Boss & Real Combat Stakes**: Added the **IRON SERAPH Heavy Siege VTOL Gunship** boss (twin spinning ducted rotors, armored fuselage, ventral cannon volleys, top-center boss health bar, `68ms` hit-stop kill freeze), enemy return-fire plasma bolts, regenerating Shield + Armor integrity bars, and Game Over / Redeploy loop.
- **Live Tactical Liveries & UI Polish**: Added 3 swappable 4-channel PBR armor liveries (`DESERT OLIVE`, `ARCTIC AEGIS`, `OBSIDIAN REAPER`) bound to `L` and the Hold-`Tab` SVG Radial Wheel; resolved 390px mobile button spacing next to the studio camera button.
- **Performance Optimization**: Tightened `PCFShadowMap` to `512×512` (`SCAM = 28`) and `hudCanvas` to `d = 1` every 4th frame — jumped to **`59.1 fps` capture (`worstFrameMs: 32.2 ms`), `60.1 fps` desktop / `60.1 fps` mobile**, `26.3 KB` gz, 0 errors/warnings.
