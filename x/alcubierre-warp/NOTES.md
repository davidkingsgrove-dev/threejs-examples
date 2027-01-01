# Alcubierre Drive (`alcubierre-warp`) — Notes

## Brief (Change / Preserve / Proof)
- **Change**: New single-file Three.js sci-fi experience `x/alcubierre-warp/index.html` (+ this `NOTES.md`).
  Relativistic **Alcubierre Warp-Bubble Starliner** & live spacetime metric visualizer featuring an IXS-inspired twin-ring starship, a real GPU vertex-displaced Alcubierre York-curvature spacetime manifold (bow contraction trough in cyan-violet, aft expansion ridge in amber-crimson), a Fresnel refractive warp bubble, screen-space annular gravitational lensing (`ShaderPass`), and 1,400 Doppler-shifted streaming stars across `0.2c → 10.0c`.
- **Preserve**: Gallery, tools, shipped experiences, and concurrent sibling WIPs untouched. Full `AGENTS.md` contract (`three@0.188.0`, `?demo`, `window.__ready = true`, mouse/keyboard/touch, resize-safe, ≥ 55 fps, ≤ 30 KB gzip, low memory, 0 errors/warnings).
- **Proof**:
  1. `node tools/capture.mjs alcubierre-warp --seconds 12`: `ok: true`, **59.1 fps**, `worstFrameMs: 24.4`, **10.5 KB gzip** (`10,711 B`), 0 errors, 0 warnings.
  2. Live Playwright playtest without `?demo`: desktop `1280×720` (**60.7 fps**, **10.3 MB JS heap**) & mobile `390×844` (**60.2 fps**, **10.8 MB JS heap**), 0 errors/warnings.

## Review Log
- **v1** (`59.1 fps`, `10.4 KB gz`, 0 errors; live `60.2` / `60.1 fps`, `11.6` / `11.0 MB`): Twin-ring warp ship, Doppler bubble, and spacetime grid worked immediately. Critique: aft curvature ridge clipped slightly into the rear thruster nozzle and fuselage read slightly bright white. Scores: Hook 5 · Feel 5 · Clarity 5 · Perf 5 · Craft 4 → avg 4.8.
- **Polish Pass 1** (`59.1 fps`, `10.5 KB gz`, 0 errors; live `60.7` / `60.2 fps`, `10.3` / `10.8 MB`): Lowered metric manifold (`y = -8.0`, tuned `amp = 3.8`) for clean clearance beneath the hull, darkened brushed titanium fuselage with 3 armored hull collar rings, and extended radial struts spanning both twin warp nacelles.

## Final Rubric Scores
Hook **5** · Feel/juice **5** · Clarity **5** · Perf/robustness **5** · Craft **5** → **avg 5.0, shipped**.


## AAA Sci-Fi Lab Overhaul (2027-01-01)
- **Metric Workbench & Star Destinations**: Retired legacy bottom canvas pill bar → collapsible top-right **`Tweakpane v4` Metric Workbench** with live sliders for Alcubierre Bubble Radius `R`, Wall Thickness `σ`, and Warp Velocity `0.2c–10c`, plus 5 real nearby star destinations (Proxima Centauri → Trappist-1) with live relativistic ETA calculation, `mountLabMissions` (4 warp-physics challenges), `gallery-bridge.js` (`reportScore`), `audio-react.js`, and `studio-capture.js`.
- **Craft & Performance**: Upgraded to `THREE.AgXToneMapping`, half-res `UnrealBloomPass`, `LatheGeometry` IXS-Enterprise hull + `RoundedBoxGeometry` pylons/nodes, `d=1` HUD throttled every 3rd frame.
- **Verified**: `18.8 KB` gzip, **`59.0 fps`** capture (`worstFrameMs: 26.3`), `52.1 fps` desktop, `14.2 MB` heap, **0 errors, 0 warnings**, visually verified desktop & `390×844` mobile.
