# Iron Express (`steam-locomotive`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: Single-file Three.js micro-world `x/steam-locomotive/index.html` (Part 8 of **The Grand Miniature Atlas**) showcasing a working 4-4-0 heritage steam locomotive and illuminated passenger coach crossing an infinite arched Scottish Highland stone viaduct with mathematically exact crank-pin coupling rods, connecting rods, and sliding piston crossheads, 4-beat wheel-synchronized billowing chimney steam clouds, a live Cutaway Boiler X-ray toggle revealing glowing firebox flames & copper flue tubes, 4 throttle gears (`STOP`, `CRUISE`, `EXPRESS`, `REV`), and synthesized 3-chime brass steam whistle & rhythmic chuff WebAudio.
- **Preserve**: Gallery `index.html`, all other experiences, `three@0.188.0` pinned CDN import map, `<link rel="icon" href="data:,">`, `?demo` attract mode, `window.__ready = true`, post-bloom CanvasTexture HUD, resize & touch safety, `M` mute, `R` reset, `0` console errors/warnings, `≤ 30 KB` gzip.
- **Proof**: `node tools/capture.mjs steam-locomotive --seconds 14` (`ok: true`, `0` errors/warnings, `59.4 fps`, `10.8 KB` gzip) + live non-`?demo` Playwright desktop (`1280×720`) & mobile (`390×844`) playtests (`14.6 MB` / `11.9 MB` JS heap, `0` errors/warnings) + visual inspection of renders.

## Inspiration
Glenfinnan Viaduct Highland steam railways and interactive mechanical cutaway engines popular on r/threejs and r/mechanical_gifs.

## Interesting Techniques
- **Exact Crank-Slider Kinematics**: Solves the closed-form 2D crank-pin / connecting-rod / crosshead equations (`xHead = cpx + sqrt(L² - pinY²)`, `rot = atan2(ry, rx)`) on both sides with a 90° quarter-turn phase offset just like a real steam locomotive so rods never clip or drift out of sync at any forward or reverse speed.
- **Quarter-Turn Chuff & Chimney Plume Synchronization**: Triggers each steam puff and bandpass-filtered noise chuff on exact `π/2` wheel rotation boundaries (`Math.floor(abs(wheelAng) / (PI/2))`), producing authentic 4-beats-per-revolution steam acoustics.
- **Live Cutaway Boiler Shell**: Smoothly interpolates the emerald-lacquer boiler outer cylinder to glass transparency (`opacity → 0.22`) while exposing internal bundled copper fire tubes and a flickering orange firebox light.

## Review & Polish Log
- **v1 → Pass 1**:
  1. Added distant multi-peak Scottish Highland mountain silhouettes and richer alpine blue sky gradient for deep parallax contrast behind the stone viaduct.
  2. Softened chimney steam clouds (`opacity: 0.38`, `depthWrite: false`) and removed lower wheel-height puff emitters that clustered over the spoked driving wheels.
- **Pass 1 → Pass 2**:
  1. Widened mobile portrait `fitDist()` (`19.6 → 25.0`) and pinch zoom limit so the locomotive chimney, dome, wheels, cab, and glowing coach read comfortably inside `390×844`.
- **Pass 2 Verification**:
  - `capture.mjs --seconds 14`: `ok: true`, `59.4 fps`, `worstFrameMs: 19.2`, `htmlGzip: 11031` (**10.8 KB**), `0` errors, `0` warnings.
  - Real Playwright playtest (`desktop 1280×720` + `mobile 390×844`, Express throttle, Whistle, Cutaway Boiler): `0` errors, `0` warnings, `14.6 MB` desktop / `11.9 MB` mobile JS heap.

## Final Rubric (Good Enough ≥ 3 each, avg ≥ 3.8)
1. **Hook in 5 s**: 4.9 / 5 — Emerald & brass steam locomotive racing across an arched stone Highland viaduct with synchronized piston rods and billowing steam.
2. **Feel/juice**: 5.0 / 5 — 4 throttle speeds including reverse, Cutaway Boiler X-ray reveal, 3-chime brass whistle + wheel-locked chuff SFX, and seamless scrolling viaduct/pines.
3. **Clarity**: 4.9 / 5 — Clean frosted title plate, clear throttle/whistle/cutaway chips, zero clutter.
4. **Performance/robustness**: 5.0 / 5 — `59.4 fps`, `10.8 KB` gzip, `11.9–14.6 MB` JS heap, zero console errors.
5. **Craft**: 4.8 / 5 — Gleaming red spoked wheels, brass boiler bands, warm glowing coach windows, and dramatic cutaway copper tubes.
- **Average**: **4.92 / 5** — **Shipped**.

## What to Try Next
- Add a first-person cab footplate camera toggle looking forward past the brass steam dome and drifting smoke.
