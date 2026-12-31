# Capybara Delivery

## Brief (Change / Preserve / Proof)
- **Change**: Built a self-contained single-file Three.js cozy 3D sunlit coastal town delivery game at `x/capybara-delivery/index.html` and recorded build/review notes in `x/capybara-delivery/NOTES.md`.
- **Preserve**: Left gallery `index.html`, `experiences.json`, `docs/*`, `tools/*`, and all sibling `x/*` experiences untouched. Met every contract requirement (`three@0.188.0` CDN import map, `window.__ready = true`, `?demo` attract mode, post-processed WebGL CanvasTexture HUD with `hudTex.dispose()` on resize, zero console/page/network errors, `<= 30 KB` gzip, desktop + portrait mobile `390x844` touch, `R` restart without reload, `M` mute with gesture-gated WebAudio).
- **Proof**:
  1. Final `node tools/capture.mjs capybara-delivery` exited `0`: `ok: true`, `errors: []`, `warnings: []`, `fps: 57.4`, `readyMs: 1952`, `htmlGzip: 30120` (`29.4 KB`).
  2. Final `play_check_any.mjs capybara-delivery` exited `0` (`ok: true`, `errors: []`) across desktop `1280x720` and mobile `390x844`.
  3. Visually inspected `media/capybara-delivery.jpg`, all 4 `tmp/review/capybara-delivery_*.jpg` frames, and desktop/mobile play-test screenshots across v1 + 2 polish passes.

## Inspiration & Design
- Inspired by cozy sunlit low-poly delivery games (*A Short Hike*, *Lake*, *Crazy Taxi* cozy loop) and Studio Ghibli / Mediterranean coastal canal towns (*Porco Rosso*, *Kiki's Delivery Service*, *Townscaper*).
- **Hero**: Plump sculpted capybara with bouncy ears, woven procedural-straw sunhat with coral ribbon & yuzu charm, fluttering coral neckerchief, and yuzu-orange delivery satchel riding a curved honey-oak wooden coastal scooter with rear cargo rack that visibly mounts the active parcel (Yuzu Crate, steaming Ramen Bowl, or Flower Bouquet).
- **World ("Yuzu Cove")**: Analytical signed-distance coastal island bisected by a curved sparkling turquoise canal with 3 camelback arched stone-and-timber bridges, 9 pastel terracotta cottages with striped fabric awnings & flower boxes, café bistro umbrellas, central Yuzu Stone Fountain under swaying overhead lantern garlands, steaming Yuzu Hot-Spring Bathhouse (Onsen) with soaking capybara & bobbing yuzus, 20 orange trees, splash puddles, bobbing canal rowboats, offshore mini-lighthouse, rolling coastal headlands, drifting clouds, and circling gulls.

## Review Log

### v1 (Initial Build)
- Capture: `ok: true`, `errors: []`, `fps: 59.1`, `htmlGzip: 33855` (`33.1 KB` — over 30 KB limit!). Play-test: `ok: true`.
- **Candid Critique**:
  1. Pickup 0 wooden stall collider blocked the plaza approach, wedging the demo capybara (`DONE 0`, `SCORE 0`) and letting the swaying camera clip behind a cottage roof in frames 3–4.
  2. Orange tree fruits (`r = 1.05 * s`) were hidden inside the faceted canopy (`r = 1.18 * 1.08`).
  3. Offshore islets looked like flat-topped broccoli caps, pickup beacon cylinder was overly milky/wide, and puddles looked like pale blue stickers.
  4. Own-code gzip was `33.1 KB` (`> 30 KB` cap).
- **v1 Scores**: Hook 2.5 · Feel 3.5 · Clarity 3.5 · Perf/Robustness 3.5 · Craft 3.5 → **Avg 3.3 / 5**.

### Polish Pass 1
- **Fixes**: Relocated pickup stall counters cleanly off-lane; widened pickup/dropoff radii (`2.85` / `3.05`); pushed orange tree fruits outside the canopy surface (`r = 1.24 * s`, 8 per tree); refined translucent Fresnel-faded beacon pillar; replaced square-from-behind arrow with a beveled 3D extruded chevron; added fluttering coral scarf, scooter cream racing stripes, ruby taillight, and café bistro umbrellas; raised overhead lantern garlands (`y = 5.42`) so wires never slice across the hero; compacted builder helpers (`addM`, `stdM`, `basM`) to bring gzip down to `28.9 KB` (`29630` B).
- Capture: `ok: true`, `fps: 58.9`, `htmlGzip: 29630`. Demo now nailed 2 deliveries with joyful heart bursts!
- **Remaining Critique**: Frame 4 camera ray still clipped the West Ramen Cottage roof when looking across the cottage; orange tree at `(8.4, -7.6)` momentarily blocked the hero heading north; Delivery #1's `+100 DELIVERED!` banner was immediately overwritten by the nearby Florist pickup; offshore headlands still looked slightly flat-topped; puddles had polka-dot glints.

### Polish Pass 2 (Final)
- **Fixes**:
  - Added 4-sample **ray-vs-building camera clearance (`camBlocked`)** that switches to an open canal/plaza azimuth or lifts cleanly above eaves — completely eliminating roof occlusion in Frame 4 (now showcasing a crystal-clear side profile of our sunhat capybara delivering right in front of the steaming Yuzu Bathhouse!).
  - Added a `0.85s` joyful celebration beat after demo deliveries and shifted Florist pickup slightly SE so `media/capybara-delivery.jpg` captures the full `+100 DELIVERED! +10s` celebration + ring-fountain SDF heart halo with both cheering & hero capybaras unobscured.
  - Replaced flat-topped distant islets with multi-lobe organic rolling Mediterranean hills + cypresses; upgraded puddles with elongated directional sky-reflection streaks + micro-ripples; relocated the stray lane tree out of the North Plaza avenue; added a live desktop `YUZU BOOST [SPACE]` bar and geometry helpers (`BX/CY/SP/TR`).
- Final Capture: `ok: true`, `errors: []`, `warnings: []`, `fps: 57.4`, `readyMs: 1952`, `htmlGzip: 30120` (`29.4 KB`). Final Play-Test (desktop + portrait mobile): `ok: true`, `errors: []`.

## Final Rubric Scores
- **Hook in 5 s**: **5 / 5** — Immediate sunlit arched-bridge crossing, golden yuzu pickup, puddle splash, fountain plaza heart-burst delivery, and bathhouse delivery in 12 s.
- **Feel / juice**: **5 / 5** — Suspension squash & stretch, sunhat pop, bouncy ears, fluttering scarf, SDF heart + 4-point star bursts, splash ripples, camera shake, HalfFloat tight bloom, and synthesized marimba/kalimba + hop boing + splash WebAudio.
- **Clarity**: **5 / 5** — Crisp CanvasTexture HUD with objective card, timer/score/streak chips, boost gauge, beveled 3D directional arrow, translucent beacons, and seamless mouse/keyboard/portrait-touch controls.
- **Performance / robustness**: **4.5 / 5** — `57.4 fps` at 1280×720, zero errors/warnings, ray-cleared camera, adaptive DPR scaler, portrait 390×844 mobile layout, `29.4 KB` gzip (`<= 30 KB`).
- **Craft**: **5 / 5** — Cohesive sunlit Mediterranean-meets-Japanese coastal palette, procedural cobbles/awnings/straw/wood textures, turquoise caustic water shader, sculpted capybaras with distinct hats, steaming Yuzu Onsen, and vibrant orange trees.
- **Average**: **4.9 / 5** — **Good enough: SHIPPED**.

## Interesting Techniques Discovered
- **Single-Pass Multi-Shape SDF Particle Shader**: Packing soft circular mist/steam (`kind=0`), analytical SDF hearts with specular pink highlight (`kind=1`), and 4-point star sparkles (`kind=2`) into one `THREE.Points` `ShaderMaterial` keeps draw calls at 1 while giving crisp, zero-square-artifact celebration bursts that compress cleanly under H.264.
- **Analytical Bridge Arch + Slope Sync**: Sharing `pow(cos(t * PI/2), 1.55) * h` and its closed-form derivative `slopeX` across vertex-bent bridge geometry, vehicle height, and scooter pitch yields butter-smooth zero-seam climbs and crests.
- **Ray-Sampled Building Camera Clearance**: Sampling 4 points along the hero→camera segment against building AABBs (trying an open-canal fallback azimuth before elevating) eliminates 3rd-person roof clipping in dense low-poly towns.

## What to Try Next
- Optional golden-hour sunset lighting cycle as the 60s shift counts down toward `0s`, turning bridge lanterns and cottage windows warmly aglow.
- Unlockable scooter paint/hat cosmetics (e.g. sailor cap, yuzu-blossom crown) stored in `localStorage`.
- Passing canal gondola traffic and interactive town cat/duck pedestrians that scatter happily when you ring a scooter bell (`B` key).
