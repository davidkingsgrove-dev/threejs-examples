# Backlog — experience concepts

Source: Reddit/Vibe Jam/js13k trend research, 2026-12-30 (search-summary based; upvote counts unverified).
Complexity: S = comfortable in one run, M = full run, L = must cut scope.
Status: `todo` · `wip (run date)` · `shipped` · `parked (reason)`. Pick the highest-ranked `todo` unless HANDOFF says otherwise.
Refresh this list (web search r/threejs, r/WebGames, r/aigamedev, r/proceduralgeneration, r/creativecoding, js13k, Vibe Jam) when fewer than 5 `todo` items remain, or every ~8 shipped experiences.

**Celestial series** (user request 2026-12-30, after Black Hole Lens): items marked ☄ are a themed series. Interleave them with other categories (ranking already alternates). Each should feel like a sibling of `x/black-hole` — physically-inspired shader work, cinematic demo camera, the same restrained HUD style (spaced caps title, small hint line), and one hands-on interaction (drop/trigger/steer something). Tag them `celestial`. Reuse techniques from `x/black-hole/NOTES.md` where they fit (geodesic march, Planck colour, flow-map advection, HDR soft-knee + bloom).

**Flash Classics series** (user request 2026-12-30, `#66`–`#75`): items marked 🕹 are faithful replicas of iconic Flash games, audited against the original game's core behaviour invariants before receiving a modern 3D Three.js facelift. Tag them `flash-classic`.

| # | id | Title | Hook / technique | Cx | Status |
|---|---|---|---|---|---|
| 1 | black-hole | Black Hole Lens | Raymarched gravitational lensing, Doppler-bright accretion disk, starfield; orbit camera | S | shipped (2026-12-30) |
| 2 | particle-morph | Particle Morph + Sound | ~100k particles morph text→shapes with curl noise; mic/synth bass bursts | S | shipped (2026-12-30) |
| 3 | unicorn-runner | Rainbow Unicorn Runner | js13k-style lane runner, rainbow ribbon trail, synth SFX | S | shipped (2026-12-30) |
| 4 | wormhole | ☄ Wormhole | Ellis-wormhole ray tracing: a sphere showing a second lensed universe; fly through it (scroll/hold) and arrive on the other side; Interstellar vibe | S–M | shipped (2026-12-30) |
| 5 | neon-city-drive | Neon Infinite City Drive | Endless instanced cyberpunk city, shader-lit windows, fog, bloom; drive/hover | S–M | shipped (2026-12-30) |
| 6 | pulsar | ☄ Pulsar / Magnetar | Spinning neutron star, dipole magnetic field lines, sweeping lighthouse beams, pulse clicks sonified in sync; spin-up/glitch & magnetar flare on click | S | wip (2026-12-30, main chat) |
| 7 | tiny-planet | Tiny Planet Walker | Spherical gravity walker, light stars to form constellations | S–M | shipped (2026-12-30) |
| 8 | sun-surface | ☄ Living Star | Close-up star: granulation convection shader, limb darkening, prominence loops along magnetic arcs, click to trigger a flare + coronal mass ejection | M | shipped (2026-12-30) |
| 9 | cymatics | Cymatics Plate | Particles settle to Chladni nodal lines; frequency slider / mic | S | shipped (2026-12-30) |
| 10 | galaxy-collision | ☄ Galaxy Collision | GPU restricted N-body (Toomre-style): two spiral galaxies merge with tidal tails/bridges; drag to aim the second galaxy, time scrub | M | shipped (2026-12-30) |
| 11 | voxel-wrecker | Voxel Wrecker | Instanced voxel building, wrecking ball/rockets, debris + falling chunks | M | shipped (2026-12-30) |
| 12 | gas-giant | ☄ Gas Giant | Jupiter-like flow-advected bands, Great-Red-Spot vortex, particle-shaded rings casting shadows, transiting moons; fly-by camera | M | shipped (2026-12-30) |
| 13 | seed-planet | Seed Planet Generator | Seeded noise planet, biomes, atmosphere rim, moons | M | shipped (2026-12-30) |
| 14 | supernova | ☄ Supernova | Star core collapse → flash → volumetric expanding shock shell → Crab-like filament remnant; click to detonate, scrub time | M | shipped (2026-12-30) |
| 15 | grass-field | Grass Field | 100k instanced blades, vertex-shader wind, bend around cursor/player | S–M | shipped (2026-12-30) |
| 16 | nebula-flight | ☄ Nebula Fly-through | Raymarched emission + dust clouds (Pillars-of-Creation palette), embedded young stars, free-fly camera | M | shipped (2026-12-30) |
| 17 | flight-sim | Vibe Flight Sim | Arcade flight model, procedural terrain/clouds, HUD, rings | M | shipped (2026-12-30) |
| 18 | comet | ☄ Comet | Keplerian orbit speeding up at perihelion; ion tail anti-sunward + curved dust tail, coma glow, outgassing jets; drag to set orbit | S | wip (2026-12-30, main chat) |
| 19 | ocean-boat | Gerstner Ocean + Boat | Sum-of-Gerstner waves, buoyant boat, foam, storm slider | M | shipped (2026-12-30) |
| 20 | eclipse | ☄ Total Eclipse | Moon slides over the sun: corona streamers, Baily's beads, diamond ring, sky darkens over a procedural landscape | S | wip (2026-12-30, main chat) |
| 21 | hand-particles | Hand-Tracked Particles | MediaPipe Hands (CDN) push/pull particles; mouse fallback; builds on #2 | S–M | shipped (2026-12-30) |
| 22 | aurora | ☄ Aurora | Curtains of aurora (ray-marched sheets) over a snowy procedural landscape, solar-wind strength control; view from orbit toggle | S–M | wip (2026-12-30, main chat) |
| 23 | slow-roads | Slow Roads Lite | Endless noise terrain + spline road, relaxing drive | M | shipped (2026-12-30) |
| 24 | binary-accretion | ☄ Binary Mass Transfer | Roche-lobe overflow stream spiralling onto a white dwarf's accretion disk; accumulate → nova flash | M | wip (2026-12-30, main chat) |
| 25 | sdf-tiny | Tiny SDF Demo (≤2 KB) | Golfed raymarch scene: soft shadows, domain repetition | S | shipped (2026-12-30) |
| 26 | tank-arena | Tank Arena | Primitive tanks, bouncing shells, destructible crates, bots | S–M | shipped (2026-12-30) |
| 27 | mesh-slicer | Mesh Slicer | Swipe to slice meshes along a plane, cap & separate halves | M–L | shipped (2026-12-30) |
| 28 | domino-chain | Domino / Marble Chain | Chain reaction physics (custom solver or cannon-es CDN) | M | wip (2026-12-30, chat 5122d2a0) |
| 29 | capybara-delivery | Capybara Delivery | Cozy low-poly town delivery loop with timer | M | wip (2026-12-30, chat 5122d2a0) |
| 30 | clay-boulder | Clay Terrain + Boulder | Sculpt terrain, boulder rolls along slope | M | wip (2026-12-30, chat 5122d2a0) |
| 31 | island-god | Island God Game | Hex island reshaped by choice cards | M | wip (2026-12-30, chat 5122d2a0) |
| 32 | mini-rts | Mini RTS (cut scope) | Select/move units, gather, one bot | L | wip (2026-12-30, chat 5122d2a0) |
| 33 | scale-zoom | ☄ Ocean Floor → Black Hole | Powers-of-ten scroll journey reusing black-hole / seed-planet / ocean / nebula | L | wip (2026-12-30, main chat) |
| 34 | shadow-play | Shadow Play | Shadowmatic-style puzzle: rotate a procedurally generated abstract sculpture under a spotlight until its shadow snaps into a recognisable silhouette; seeded levels | S–M | shipped (2026-12-30) |
| 35 | jelly-lab | Jelly Lab | Soft-body (Verlet + pressure/shape-matching) jelly creatures you poke, squish, fling and stack; wobbly shading, squelch audio | M | shipped (2026-12-30) |
| 36 | cloud-sculpt | Volumetric Cloud Playground | Interactive raymarched 3D volumetric cumulus/anvil/sunset clouds: fly through, sculpt/carve with wind & updrafts, paint puffs, sun angle, silver lining & lightning | S–M | shipped (2026-12-30) |
| 37 | water-cycle-river | 🎓 Watershed & River Erosion Lab | Geography GCSE/A-Level dream: living 3D terrain block from peak to sea with live evaporation, relief rainfall, hydraulic erosion (V-valley, waterfall, meanders, oxbow, delta), rainfall/slope/rock/urban sliders & live storm hydrograph | M | shipped (2026-12-30) |
| 38 | plate-tectonics | 🎓 Plate Tectonics & Quake Lab | Geography/Geology GCSE/A-Level: cutaway 3D crust + mantle convection; switch Destructive Subduction, Constructive Ridge, Conservative Transform & Collision; volcanic eruption, fold mountains, P/S seismic waves & seismograph | S–M | shipped (2026-12-30) |
| 39 | coastal-landforms | 🎓 Coastal Erosion & Longshore Drift | Geography GCSE/A-Level: 3D chalk headland & bay with Gerstner waves eroding crack→cave→arch→stack→stump, longshore drift sand building a curved spit & salt marsh, toggleable groynes/sea walls | S–M | shipped (2026-12-30) |
| 40 | em-wave-optics | 🎓 Optics, Lenses & Prism Lab | Physics GCSE/A-Level: 3D optical bench with ray-traced glass prism dispersing rainbow spectrum, convex/concave lenses forming live real/virtual images, Snell's Law protractor & TIR fiber waveguide | S–M | shipped (2026-12-30) |
| 41 | wave-interference | 🎓 Ripple Tank & Double-Slit Lab | Physics GCSE/A-Level: 2D GPU wave-equation 3D reflective ripple tank; Young's double slit, single-slit diffraction, phased array, Doppler source, refraction & live interference screen graph | S–M | shipped (2026-12-30) |
| 42 | electric-fields | 🎓 3D Electric & Magnetic Fields | Physics A-Level/GCSE: place +/- charges, dipoles, bar magnets & Helmholtz coils; live 3D field lines & iron filings; launch test charges spiralling under Lorentz force F=q(E+v×B) | S–M | shipped (2026-12-30) |
| 43 | orbital-mechanics | 🎓 Kepler & Gravity Sandbox | Physics/Astronomy GCSE/A-Level: 3D spacetime gravity well + N-body sandbox; drag to launch planets/comets with velocity vectors, Kepler equal-area sweep wedges, Hohmann transfers & slingshot | S–M | shipped (2026-12-30) |
| 44 | molecular-vsepr | 🎓 3D Molecules & VSEPR Lab | Chemistry GCSE/A-Level: interactive 3D molecules (H2O, CH4, NH3, CO2, SF6, benzene, diamond/graphite); drag lone pairs & bonds to see electrostatic repulsion snap to exact angles + heat phase change | S–M | shipped (2026-12-30) |
| 45 | cell-explorer | 🎓 Living 3D Cell Explorer | Biology KS3/GCSE/A-Level: translucent cutaway 3D Animal↔Plant cell morphing with pulsing mitochondria, rough ER, Golgi vesicles trafficking along cytoskeleton, chloroplasts, vacuole & organelle inspector | M | shipped (2026-12-30) |
| 46 | dna-transcription | 🎓 DNA Replication & Protein Synth | Biology GCSE/A-Level: glowing 3D double helix unzipping via Helicase, live A-T/C-G base-pair snapping, mRNA transcription, Ribosome codon translation into folding 3D polypeptide + point mutations | M | shipped (2026-12-30) |
| 47 | heart-circulation | 🎓 Beating 3D Heart & Circulation | Biology GCSE/A-Level: sculpted translucent 4-chamber 3D heart beating with valve snaps, red oxygenated & blue deoxygenated blood streams in pulmonary/systemic loops, live ECG + exercise BPM slider | M | shipped (2026-12-30) |
| 48 | fluid-ink | Fluid Ink | GPU Navier-Stokes fluid ink on a 3D specular relief surface; swirl vortices, colour jets & presets | M | shipped (2026-12-30) |
| 49 | slime-mold | Slime Mold | 262k GPU Physarum agents forming glowing 3D bioluminescent neural webs; place attractors/repulsors | M | shipped (2026-12-30) |
| 50 | reaction-diffusion | Morphogenesis | Live GPU Gray-Scott Turing patterns growing in 3D relief on sculptures; paint seeds directly on the mesh | M | shipped (2026-12-30) |
| 51 | boids-murmuration | Murmuration | 3k–5k instanced flapping 3D starlings in golden twilight; cursor steers hawk predator / vortex | M | shipped (2026-12-30) |
| 52 | nuclear-fission | 🎓 Nuclear Fission & Chain Reaction Lab | Physics GCSE/A-Level: 3D Cherenkov-lit reactor core with U-235/U-238 fuel rods, thermal neutron firing, Boron control rods & graphite moderator controlling subcritical→critical→meltdown + live neutron-flux graph | S–M | shipped (2026-12-30) |
| 53 | earth-seasons | 🎓 Earth Seasons, Tides & Moon Phases | Geography/Physics KS3–GCSE: 3D tilted Earth (axial-tilt slider) orbiting Sun with terminator, polar day/night, subsolar beam flux, orbiting Moon eclipses & live Spring/Neap ocean tidal bulges | S–M | shipped (2026-12-30) |
| 54 | enzyme-kinetics | 🎓 Enzyme Lock-and-Key & Kinetics Lab | Biology/Chemistry GCSE/A-Level: 3D colliding substrates & induced-fit enzyme active sites; heat visibly denatures active site, pH + competitive/non-competitive inhibitors + live Michaelis–Menten rate graph | S–M | shipped (2026-12-30) |
| 55 | projectile-motion | 🎓 Ballistics, Drag & Vectors Lab | Physics/Maths GCSE/A-Level: 3D physics range cannon with angle/velocity/gravity/air-drag/Magnus spin controls, live vx/vy vector arrows, vacuum vs drag arcs & live kinematics equations | S–M | shipped (2026-12-30) |
| 56 | chronos-echo | Chronos Echo | Time-loop co-op heist with your own past ghosts: 10s loops spawn golden ghost echoes holding switches & blocking lasers while you solve multi-switch marble vaults | M | shipped (2026-12-30) |
| 57 | grav-flip-cube | Gravity Architect | 6-direction wall-walking 3D Escher cube puzzle: rotate gravity onto any face, quaternion-roll the camera & push gravity-blocks onto switches | M | shipped (2026-12-30) |
| 58 | katamari-roll | Cosmic Clump | Katamari-style exponential growth roller: stick coins & dice → benches & cars → trees & houses across a sunlit toy town as camera zooms out | M | shipped (2026-12-30) |
| 59 | echo-blind | Sonar Abyss | Pitch-black 3D echolocation stealth: emit spherical cyan sonar shaders to reveal sunken ruins & relics while avoiding noise-sensitive deep-sea Leviathans | M | shipped (2026-12-30) |
| 60 | ricochet-billiards | Neon Prism Sniper | One-shot 3D trick-shot ricochet puzzle: rotate mirrors, splitters & warp portals with live bounce preview + slow-mo shatter cam across 8 arenas | S–M | shipped (2026-12-30) |
| 61 | tether-swing | Skyhook Grapple | 3D pendulum momentum grapple-swinging across floating sky-islands: hold to tether stone arches, build arc speed & launch through golden wind rings | M | shipped (2026-12-30) |
| 62 | rhythm-tunnel | Hyperbeat Slash | WebAudio beat-synced 3D cyber-katana tunnel slicer: swipe/tap on the beat to physically split neon blocks in half + overdrive Fever Mode | S–M | shipped (2026-12-30) |
| 63 | magnet-puck | Polarity Striker | Magnetic N/S polarity-flip 3D arena sport vs smart AI: attract pucks into whip-orbits around your striker, then flip polarity to railgun-blast past bumpers | S–M | shipped (2026-12-30) |
| 64 | shadow-stealth | Umbra Thief | Real-time shadow-line stealth heist: vanish inside dynamic wall/pillar shadows, snuff torches & toss decoy chimes to slip past golden spotlights | M | shipped (2026-12-30) |
| 65 | stack-balance | Sky Crane Architect | Center-of-mass torque counterweight tower builder: drop asymmetric 3D brutalist modules onto a swaying tower fighting real torque tilt & wind gusts | S–M | shipped (2026-12-30) |
| 66 | flash-bloxorz | 🕹 Bloxorz | Authentic 1×1×2 rolling monolith grid puzzle (fragile orange tiles, O/X switches, splitter, standing goal) with sunlit brutalist 3D facelift | M | shipped (2026-12-30) |
| 67 | flash-curveball | 🕹 Curveball | Authentic 3D corridor spin-pong (Magnus curve spin, Z-depth ring, 10 AI levels, 3 lives) with neon glass cyber-corridor facelift | S–M | shipped (2026-12-30) |
| 68 | flash-bloons-td | 🕹 Bloons TD | Authentic bloon layer hierarchy (Lead/Black/White/Ceramic), 5 classic towers, upgrades, sell & target modes on a 3D meadow diorama | M | shipped (2026-12-30) |
| 69 | flash-worlds-hardest | 🕹 World's Hardest Game | Zero-inertia dodge maze, deterministic blue spheres, checkpoints, coins & instant respawn in a sleek glass-ceramic 3D diorama | S–M | shipped (2026-12-30) |
| 70 | flash-line-rider | 🕹 Line Rider | 3-line Verlet sled & ragdoll physics (Blue/Red boost/Green scenery) extruded into a glowing alpine 3D sketchbook with scarf physics | M | shipped (2026-12-30) |
| 71 | flash-age-of-war | 🕹 Age of War | 5-era base tug-of-war (Stone→Future), turrets, unit queue & era specials with evolving stylized 2.5D battlefield facelift | M | shipped (2026-12-30) |
| 72 | flash-crush-castle | 🕹 Crush the Castle | Authentic 2-click timing trebuchet siege, Wood/Stone/Glass castles, 4 ammo types & royals in a painterly 3D medieval hillside | M | shipped (2026-12-30) |
| 73 | flash-run-tunnel | 🕹 Run | Auto-run space tunnel with 90° gravity-flip walls, crumbling orange tiles, variable jump & Infinite Mode in a nebula sci-fi corridor | S–M | shipped (2026-12-30) |
| 74 | flash-motherload | 🕹 Motherload | Mars underground digging sim (cannot drill up!), 4 surface bays, depth ores, hazards & fall damage in a lit 2.5D geological diorama | M | shipped (2026-12-30) |
| 75 | flash-qwop | 🕹 QWOP | 4-muscle Q/W/O/P Olympic ragdoll runner, 50m hurdle & sand pit in a floodlit 3D twilight Olympic stadium | M | shipped (2026-12-30) |
| 76 | koi-pond | Sakura Koi Sanctuary | Floating Ghibli cutaway diorama: Voronoi caustics, live 16-slot ripple buffer, 16 articulated Nishikigoi, sakura cloud canopy & 3 moods | M | shipped (2026-12-30) |
| 77 | particle-life-3d | Primordial Soup | 3D Particle Life emergent ecosystem (1,800 cells, 6,500 membrane bond filaments) with live clickable 6×6 DNA matrix | S–M | shipped (2026-12-30) |
| 78 | portal-gallery | Impossible Monoliths | Zero-FBO hardware stencil-buffered non-Euclidean monolith v2: walk-through glides, click-on-doorway raycasting, curved Torii, Reef, Dune & Aurora tarn | M | shipped (2026-12-30, v2) |

### 2026-12-30 AI + Three.js Research Refresh (new viral patterns)
| 79 | wfc-cliff-town | Terracotta Tide | Townscaper-style constraint-solved coastal cliff town builder: click to snap arches, domes, stairs, awnings, lanterns & gulls over sunlit sea | M | shipped (2026-12-30) |
| 80 | lenia-nca | Self-Healing Coral | Continuous 256² GPU Lenia & self-healing morphogenesis coral relief (Brain Coral, Orbium Gliders, Anemone Mandala, Mycelial Reef): laser-slice wounds & watch cyan stem fronts regrow in 3D | M | shipped (2026-12-30) |
| 81 | biolum-jellyfish | Abyssal Medusae | Translucent pulsing jellyfish with subsurface bell scatter, Verlet tentacles, marine snow & volumetric ocean god-rays | S–M | shipped (2026-12-30) |
| 82 | ghibli-meadow | Wind Meadow | 100k GPU-instanced wind-rippling grass blades, rolling cloud shadows, wildflowers & cursor parting | S–M | queued (2026-12-30, chat 5122d2a0) |
| 83 | neural-reef | Neural Abyss | Evolving CTRNN artificial-life reef inside a GPU wave-caustics glass aquarium with clickable live firing Brain X-Ray HUD | M | shipped (2026-12-30) |
| 84 | ik-strider | Obsidian Strider | Zero-keyframe 3-DOF analytical IK 8-legged biomechanical spider climbing sculpted stone ruins & arches with live IK gait telemetry | M | shipped (2026-12-30) |
| 85 | ferrofluid-lab | Ferrofluid Studio | 14 KB raymarched SDF magnetic liquid metal: conformal 3D Rosensweig spikes, necking orbiting droplets, thin-film bismuth, dual-pole & mic FFT | S–M | shipped (2026-12-30) |
| 86 | neural-creatures | Genesis Pool | Live 3D neuroevolution: 32 articulated bioluminescent Fresnel swimmers with real 9→8→3 recurrent neural brains, 3D sightlines & live Neural Cortex HUD | M | shipped (2026-12-30) |
| 87 | transformer-mind | Glass Mind | Live 4-layer 4-head 3D Transformer inference cathedral (Bycroft-inspired): trace Q·K·V attention arcs, SwiGLU MLP, causal heatmap & temperature-scaled Softmax spires across 4 prompt domains | M | shipped (2026-12-30) |
| 88 | kinetic-orchestra | Kinetic Polyphony | Procedural 3D marble-and-pendulum Euclidean rhythm music machine with physical bounces, WebAudio chimes & live chord evolution | S–M | shipped (2026-12-30) |

### 2026-12-30 Atelier Beauté Series (Luxury Beauty + Low-Memory Three.js)
| 89 | parfum-atelier | Maison Lumière | Bespoke crystal parfum atelier: 3 procedural crystal flacons, sloshing Beer-Lambert elixir, 2D chromatic caustics, press-to-spray gossamer mist & petals, accord composer & `?monogram=` gold crest engraving | M | shipped (2026-12-30) |
| 90 | velvet-swatch | Atelier Teint | Tactile 3D impasto cosmetics studio: dual 512×512 FBO height+finish marbling, 3D gold spatula, 5 luxury finishes (velvet matte, mirror lacquer, duochrome pearl, Voronoi diamond mica, foil), 3 slabs, 4 lamps & PNG flat-lay export | M | shipped (2026-12-30) |
| 91 | pearl-serum | Éclat Elixir | 12.8 KB / 2-triangle pure-GLSL raymarched skincare studio: borosilicate glass dropper pipette, 14 chromatic-dispersed serum metaballs, 7 iridescent nacre pearls, fluted caustics & spa breath/live mic FFT pulse | S–M | shipped (2026-12-30) |
| 92 | silk-bloom | Fleur de Soie | Procedural crystal-glass peony, orchid & camellia blooming amidst real-time Catmull-Rom Verlet anisotropic silk ribbons, refractive dewdrops & floor caustics | S–M | shipped (2026-12-30) |
| 93 | chroma-vanity | L'Atelier Lumière | AI seasonal color-harmony & analytical 2700K–6500K Kelvin vanity studio: sculpted Parisian couture bust, arched gold LED mirror, 6 inclusive skin tones & embossed 3D cosmetic compacts | M | shipped (2026-12-30) |

### 2026-12-30 Cozy Auto-Adapting & Browser-AI Wave (r/threejs + Vibe Jam + r/aigamedev Research)
| 94 | glade-craft | Sunlit Glade | Tiny Glade-inspired auto-adapting diorama: curved stone walls, flared conical towers, paths auto-carving vaulted pitched lantern archways & pond footbridges, 18k wind grass, sheep, 4 moods & Moebius ink | M | shipped (2026-12-30) |
| 95 | evo-walkers | Darwin's Foundry | Live 3D AI neuroevolution lab: 12 articulated PBD biomechanical walkers across 4 morphologies evolving real gaits & hurdle bounds with time-sliced Turbo Evolve & live firing Neural Brain X-Ray | M | shipped (2026-12-30) |
| 96 | crystal-chime | Chromatic Glass Loom | Maxime Heckel Cauchy-dispersion crystal glass + Codrops glass xylophone: drop glowing marbles across Cathedral Spiral, Prism Cascade & Orrery generating rainbow floor caustics & FM crystal harp | S–M | shipped (2026-12-30) |
| 97 | bonsai-garden | Living Zen Bonsai | Sunlit tokonoma alcove L-system bonsai sanctuary: prune, copper wire-bend & water Momiji maple / Sakura / Winter Pine with live 256² 5-prong raked karesansui Zen sand & shoji sunbeams | S–M | shipped (2026-12-30) |
| 98 | paper-origami | Kinetic Origami | Closed-form rigid-fold origami studio (Miura-ori, Orizuru crane, Waterbomb dome, Lotus) in dual-sided gold-flecked kozo washi with live fold scrubber, synchronized 2D/3D crease diagram & raking studio light | S–M | shipped (2026-12-30) |
| 99 | datamosh-sculpture | Signal Drift | Pure-code sculpted Carrara marble bust + liquid-chrome Möbius ribbons with real GPU motion-vector MPEG macroblock datamosh, interactive smear brush, split curtain & 6-region shape-aware ASCII | S–M | shipped (2026-12-30) |
| 100 | neural-abyss | Pelagic Neural Abyss | Bioluminescent deep-sea CTRNN neuroevolution cathedral: translucent obsidian-glass Mantas, Eels & Ctenophores with 6 pulsing dorsal ganglia, holographic sonar lure & live Brain Inspector | M | shipped (2026-12-30) |
| 101 | ferrofluid-synth | Ferrofluid Sculpture | 15.3 KB raymarched SDF magnetic liquid-metal studio: radially-fanned hexagonal Rosensweig cone forest, magnetic air-gap probe, Obsidian/Mercury/Bismuth/Gold fluids & sub-bass EM synth | S–M | shipped (2026-12-30) |
| 102 | koi-caustics | Koi & Caustics Sanctuary | GPGPU shallow-water Kyoto Koi pond: 512² Snell-refracted RGB Jacobian caustics, two-pass refractive crystal water, 11 spine-kinematic Koi with 3-lobe & lily-pad shadows, Karesansui raked gravel & moonlit Toro lanterns | M | shipped (2026-12-30) |
| 103 | koi-sanctuary | Koi Sanctuary | Kyoto temple koi & rain sanctuary: 256² GPU wave-equation refraction, wave-lensed chromatic caustics, 14 Nishikigoi with analytical floor shadows, bamboo shishi-odoshi, floating paper lanterns & 4 moods | M | shipped (2026-12-30) |
| 104 | velvet-nail | Nacre Magnétique | Interactive 3D magnetic cat-eye & velvet-glass gel nail studio: 512² magnetic dipole FBO, 3-stratum optical parallax velvet shader, 3D gold bar magnet wand, 5 magnetic jewel shades & 365nm UV Cure beam | S–M | shipped (2026-12-30) |
| 105 | ai-depth-relief | Depth Forge | Client-side AI photo-to-3D parallax relief studio: 4 instant procedural artworks, lazy Transformers.js (`depth-anything-v2-small`) upload, 6-step horizon shadows & Inferno X-Ray scan | S–M | shipped (2026-12-30) |
| 106 | webgpu-swarm | TSL Prism Tide | Native `WebGPURenderer` + pure `three/tsl` (zero raw GLSL): 12,000 faceted dichroic crystal prisms & molten core morphing across Torus, Helix, Vortex & Lotus with automatic WebGL2 fallback | S–M | shipped (2026-12-30) |
| 107 | diffusion-sculpt | Latent Dreamer | 131k GPU flow-matching 3D diffusion sculpture: scrub Step 50→0 denoising across 5 manifolds (Torii, Crane, Nautilus, Astrolabe, Helix), live local Gaussian noise brush & CFG guidance | M | shipped (2026-12-30) |
| 108 | poincare-vault | Hyperbolic Escher | Pure-GLSL unified constant-curvature raymarcher ($\kappa \in [-1,+1]$): Coxeter `{4,3,5}` hyperbolic cathedral, `S³` closed universe, hovering Poincaré Crystal Orb (`P`), geodesic light waves & 3 palettes | M | shipped (2026-12-30) |
| 109 | fractal-reliquary | Fractal Reliquary | 15.9 KB pure-GLSL 3D fractal gallery: Gilded Mandelbulb, 4D Quaternion Julia, Mandelbox Reliquary & Apollonian Crystal with analytical laser cross-section slice & 3 mineral palettes | S–M | shipped (2026-12-30) |
| 113 | ferrofluid-core | Ferrofluid Core | 12.4 KB interactive Faraday magnetic dish lab: uniform Cartesian disc with hexagonal Rosensweig spikes, hovering neodymium chrome magnets, surf-riding steel ball bearings, 4 EM modes & 4 optical finishes | S–M | shipped (2026-12-30) |
| 114 | coral-regrow | Morphogenetic Coral | 12.7 KB GPU 256² continuous Lenia & stem-cell self-healing coral relic: laser-slice deep wounds exposing a faceted inner sapphire crystal core and watch autonomous stem-cell regeneration | S–M | shipped (2026-12-30) |
| 115 | neural-manifold | Neural Manifold | 11.7 KB real-time 60 fps 3→12→12→1 Adam MLP backpropagation sculpting a 3D Marching-Tetrahedra translucent glass decision manifold across Twin Helix, Hopf Rings, Core Shell & 3D XOR with clickable 3D point injection | S–M | shipped (2026-12-30) |
| 116 | amalfi-tide | Amalfi Tide | 15.4 KB Townscaper-inspired Mediterranean coastal cliff town builder: zero-asset procedural stucco/limestone/Majolica textures, curved stone arches, lateen-sail harbor boats, 5-octave sea & 3 lighting moods | M | shipped (2026-12-30) |
| 110 | glass-mind | Glass Mind: 3D Transformer | Live 3-layer 4-head causal Transformer in smoked obsidian & gold: traceable multi-head Bézier attention arcs, custom prompt input & live Temperature probability spires | M | shipped (2026-12-30) |
| 111 | coral-nca | Self-Healing Coral 3D | 18.3 KB 32³ volumetric GPU Neural Cellular Automata (256×128 atlas): surgical laser ablation, live microscopic stem-cell bead regeneration across Coral, Medusa, Gyroid & Symbiote | M | shipped (2026-12-30) |
| 112 | terracotta-tide | Terracotta Tide: Amalfi | Cozy sunlit Mediterranean coastal builder: 9×9 constraint-solved cottages, auto-carved Roman lantern archways over paths, rotating lighthouse beams, sailboats & 4 moods | M | shipped (2026-12-30) |

### 2026-12-30 Sci-Fi Showcase Quartet (Low-Memory AI + Procedural Sci-Fi Series)
| 117 | aegis-orbital | Aegis Orbital | Orbital bastion defense over a Rayleigh-lit twilight exoplanet: 12-slot geodesic hex-shield ripple shader, autonomous AI fighter/gunship swarm combat, gimbaled railguns & EMP shockwave | M | shipped (2026-12-30) |
| 118 | dyson-trench | Dyson Trench | High-speed procedural Dyson megastructure trench run plunging toward a caged star: brutalist armor plating, plasma barrier gates, sweep-to-lock homing missile salvos & Fresnel barrel-roll deflection | M | shipped (2026-12-30) |
| 119 | exo-drop | Exo-Drop | Seamless 180 km orbit-to-surface atmospheric re-entry across 4 seeded exoplanets: bow-shock plasma flames, cloud punch-through, GPU canyon terrain, hyperdrive planet warp & 3D holographic cockpit | M | shipped (2026-12-30) |
| 120 | neural-biome | Neural Biome | Obsidian sci-fi containment cathedral housing a levitating faceted Alien Tesseract surrounded by 1,400 O(N) spatial-hash Particle-Life nano-agents firing 5.2k live synaptic axons + clickable 5×5 DNA matrix | S–M | shipped (2026-12-30) |
