# Backlog â€” experience concepts

Source: Reddit/Vibe Jam/js13k trend research, 2026-12-30 (search-summary based; upvote counts unverified).
Complexity: S = comfortable in one run, M = full run, L = must cut scope.
Status: `todo` Â· `wip (run date)` Â· `shipped` Â· `parked (reason)`. Pick the highest-ranked `todo` unless HANDOFF says otherwise.
Refresh this list (web search r/threejs, r/WebGames, r/aigamedev, r/proceduralgeneration, r/creativecoding, js13k, Vibe Jam) when fewer than 5 `todo` items remain, or every ~8 shipped experiences.

**Celestial series** (user request 2026-12-30, after Black Hole Lens): items marked â˜„ are a themed series. Interleave them with other categories (ranking already alternates). Each should feel like a sibling of `x/black-hole` â€” physically-inspired shader work, cinematic demo camera, the same restrained HUD style (spaced caps title, small hint line), and one hands-on interaction (drop/trigger/steer something). Tag them `celestial`. Reuse techniques from `x/black-hole/NOTES.md` where they fit (geodesic march, Planck colour, flow-map advection, HDR soft-knee + bloom).

| # | id | Title | Hook / technique | Cx | Status |
|---|---|---|---|---|---|
| 1 | black-hole | Black Hole Lens | Raymarched gravitational lensing, Doppler-bright accretion disk, starfield; orbit camera | S | shipped (2026-12-30) |
| 2 | particle-morph | Particle Morph + Sound | ~100k particles morph textâ†’shapes with curl noise; mic/synth bass bursts | S | shipped (2026-12-30) |
| 3 | unicorn-runner | Rainbow Unicorn Runner | js13k-style lane runner, rainbow ribbon trail, synth SFX | S | shipped (2026-12-30) |
| 4 | wormhole | â˜„ Wormhole | Ellis-wormhole ray tracing: a sphere showing a second lensed universe; fly through it (scroll/hold) and arrive on the other side; Interstellar vibe | Sâ€“M | shipped (2026-12-30) |
| 5 | neon-city-drive | Neon Infinite City Drive | Endless instanced cyberpunk city, shader-lit windows, fog, bloom; drive/hover | Sâ€“M | shipped (2026-12-30) |
| 6 | pulsar | â˜„ Pulsar / Magnetar | Spinning neutron star, dipole magnetic field lines, sweeping lighthouse beams, pulse clicks sonified in sync; spin-up/glitch & magnetar flare on click | S | todo |
| 7 | tiny-planet | Tiny Planet Walker | Spherical gravity walker, light stars to form constellations | Sâ€“M | todo |
| 8 | sun-surface | â˜„ Living Star | Close-up star: granulation convection shader, limb darkening, prominence loops along magnetic arcs, click to trigger a flare + coronal mass ejection | M | todo |
| 9 | cymatics | Cymatics Plate | Particles settle to Chladni nodal lines; frequency slider / mic | S | shipped (2026-12-30) |
| 10 | galaxy-collision | â˜„ Galaxy Collision | GPU restricted N-body (Toomre-style): two spiral galaxies merge with tidal tails/bridges; drag to aim the second galaxy, time scrub | M | todo |
| 11 | voxel-wrecker | Voxel Wrecker | Instanced voxel building, wrecking ball/rockets, debris + falling chunks | M | wip (2026-12-30, main chat) |
| 12 | gas-giant | â˜„ Gas Giant | Jupiter-like flow-advected bands, Great-Red-Spot vortex, particle-shaded rings casting shadows, transiting moons; fly-by camera | M | todo |
| 13 | seed-planet | Seed Planet Generator | Seeded noise planet, biomes, atmosphere rim, moons | M | todo |
| 14 | supernova | â˜„ Supernova | Star core collapse â†’ flash â†’ volumetric expanding shock shell â†’ Crab-like filament remnant; click to detonate, scrub time | M | todo |
| 15 | grass-field | Grass Field | 100k instanced blades, vertex-shader wind, bend around cursor/player | Sâ€“M | todo |
| 16 | nebula-flight | â˜„ Nebula Fly-through | Raymarched emission + dust clouds (Pillars-of-Creation palette), embedded young stars, free-fly camera | M | todo |
| 17 | flight-sim | Vibe Flight Sim | Arcade flight model, procedural terrain/clouds, HUD, rings | M | todo |
| 18 | comet | â˜„ Comet | Keplerian orbit speeding up at perihelion; ion tail anti-sunward + curved dust tail, coma glow, outgassing jets; drag to set orbit | S | todo |
| 19 | ocean-boat | Gerstner Ocean + Boat | Sum-of-Gerstner waves, buoyant boat, foam, storm slider | M | todo |
| 20 | eclipse | â˜„ Total Eclipse | Moon slides over the sun: corona streamers, Baily's beads, diamond ring, sky darkens over a procedural landscape | S | todo |
| 21 | hand-particles | Hand-Tracked Particles | MediaPipe Hands (CDN) push/pull particles; mouse fallback; builds on #2 | Sâ€“M | todo |
| 22 | aurora | â˜„ Aurora | Curtains of aurora (ray-marched sheets) over a snowy procedural landscape, solar-wind strength control; view from orbit toggle | Sâ€“M | todo |
| 23 | slow-roads | Slow Roads Lite | Endless noise terrain + spline road, relaxing drive | M | todo |
| 24 | binary-accretion | â˜„ Binary Mass Transfer | Roche-lobe overflow stream spiralling onto a white dwarf's accretion disk; accumulate â†’ nova flash | M | todo |
| 25 | sdf-tiny | Tiny SDF Demo (â‰¤2 KB) | Golfed raymarch scene: soft shadows, domain repetition | S | todo |
| 26 | tank-arena | Tank Arena | Primitive tanks, bouncing shells, destructible crates, bots | Sâ€“M | todo |
| 27 | mesh-slicer | Mesh Slicer | Swipe to slice meshes along a plane, cap & separate halves | Mâ€“L | todo |
| 28 | domino-chain | Domino / Marble Chain | Chain reaction physics (custom solver or cannon-es CDN) | M | todo |
| 29 | capybara-delivery | Capybara Delivery | Cozy low-poly town delivery loop with timer | M | todo |
| 30 | clay-boulder | Clay Terrain + Boulder | Sculpt terrain, boulder rolls along slope | M | todo |
| 31 | island-god | Island God Game | Hex island reshaped by choice cards | M | todo |
| 32 | mini-rts | Mini RTS (cut scope) | Select/move units, gather, one bot | L | todo |
| 33 | scale-zoom | â˜„ Ocean Floor â†’ Black Hole | Powers-of-ten scroll journey reusing black-hole / seed-planet / ocean / nebula | L | todo |
| 34 | shadow-play | Shadow Play | Shadowmatic-style puzzle: rotate a procedurally generated abstract sculpture under a spotlight until its shadow snaps into a recognisable silhouette; seeded levels | S–M | wip (2026-12-30, main chat) |
| 35 | jelly-lab | Jelly Lab | Soft-body (Verlet + pressure/shape-matching) jelly creatures you poke, squish, fling and stack; wobbly shading, squelch audio | M | wip (2026-12-30, main chat) |
