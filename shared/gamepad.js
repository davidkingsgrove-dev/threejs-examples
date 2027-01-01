// Zero-dependency HTML5 Gamepad API polling helper with deadzones & edge-triggered button presses.

export function createGamepad({ deadzone = 0.16 } = {}) {
  const prev = new Uint8Array(18);
  const curr = new Uint8Array(18);
  const state = {
    connected: false,
    name: '',
    lx: 0, ly: 0, rx: 0, ry: 0,
    lt: 0, rt: 0,
    dpadX: 0, dpadY: 0,
    a: false, b: false, x: false, y: false,
    lb: false, rb: false, start: false, select: false,
    poll() {
      let gp = null;
      try {
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        for (let i = 0; i < pads.length; i++) {
          if (pads[i] && pads[i].connected) { gp = pads[i]; break; }
        }
      } catch {}
      for (let i = 0; i < 18; i++) prev[i] = curr[i];
      if (!gp) {
        state.connected = false;
        state.lx = state.ly = state.rx = state.ry = state.lt = state.rt = state.dpadX = state.dpadY = 0;
        for (let i = 0; i < 18; i++) curr[i] = 0;
        state.a = state.b = state.x = state.y = state.lb = state.rb = state.start = state.select = false;
        return state;
      }
      state.connected = true;
      state.name = gp.id || 'Gamepad';
      const dz = v => Math.abs(v || 0) < deadzone ? 0 : (v - Math.sign(v) * deadzone) / (1 - deadzone);
      state.lx = dz(gp.axes[0]);
      state.ly = dz(gp.axes[1]);
      state.rx = dz(gp.axes[2]);
      state.ry = dz(gp.axes[3]);
      const btn = i => !!(gp.buttons[i] && gp.buttons[i].pressed);
      const val = i => gp.buttons[i] ? (gp.buttons[i].value || (gp.buttons[i].pressed ? 1 : 0)) : 0;
      for (let i = 0; i < 18; i++) curr[i] = btn(i) ? 1 : 0;
      state.a = !!curr[0];
      state.b = !!curr[1];
      state.x = !!curr[2];
      state.y = !!curr[3];
      state.lb = !!curr[4];
      state.rb = !!curr[5];
      state.lt = val(6);
      state.rt = val(7);
      state.select = !!curr[8];
      state.start = !!curr[9];
      state.dpadY = (curr[13] ? 1 : 0) - (curr[12] ? 1 : 0);
      state.dpadX = (curr[15] ? 1 : 0) - (curr[14] ? 1 : 0);
      return state;
    },
    pressed(nameOrIdx) {
      const map = { a: 0, b: 1, x: 2, y: 3, lb: 4, rb: 5, lt: 6, rt: 7, select: 8, start: 9, up: 12, down: 13, left: 14, right: 15 };
      const idx = typeof nameOrIdx === 'number' ? nameOrIdx : (map[nameOrIdx] ?? -1);
      return idx >= 0 && curr[idx] === 1 && prev[idx] === 0;
    }
  };
  return state;
}
