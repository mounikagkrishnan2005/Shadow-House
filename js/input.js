(function (global) {
  const SH = (global.ShadowHouse = global.ShadowHouse || {});

  const PREVENT_KEYS = new Set([
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'Space',
    ' ',
  ]);

  class InputManager {
    constructor() {
      this.keys = new Set();
      this.justPressed = new Set();
      this.virtualDir = { x: 0, y: 0 };
      this.virtualAction = false;
      this.onKeyDown = this.handleKeyDown.bind(this);
      this.onKeyUp = this.handleKeyUp.bind(this);
      this.onBlur = this.clear.bind(this);
    }

    attach() {
      global.addEventListener('keydown', this.onKeyDown, { passive: false });
      global.addEventListener('keyup', this.onKeyUp);
      global.addEventListener('blur', this.onBlur);
    }

    handleKeyDown(e) {
      if (PREVENT_KEYS.has(e.key) || PREVENT_KEYS.has(e.code)) {
        e.preventDefault();
      }
      SH.audio.unlock();
      const code = e.code || e.key;
      if (!this.keys.has(code)) {
        this.justPressed.add(code);
      }
      this.keys.add(code);
    }

    handleKeyUp(e) {
      const code = e.code || e.key;
      this.keys.delete(code);
    }

    clear() {
      this.keys.clear();
      this.justPressed.clear();
      this.virtualDir.x = 0;
      this.virtualDir.y = 0;
      this.virtualAction = false;
    }

    consumePress(codes) {
      const list = Array.isArray(codes) ? codes : [codes];
      for (const code of list) {
        if (this.justPressed.has(code)) {
          this.justPressed.delete(code);
          return true;
        }
      }
      return false;
    }

    endFrame() {
      this.justPressed.clear();
    }

    getMoveVector() {
      let x = this.virtualDir.x;
      let y = this.virtualDir.y;

      if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) x -= 1;
      if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) x += 1;
      if (this.keys.has('ArrowUp') || this.keys.has('KeyW')) y -= 1;
      if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) y += 1;

      const len = Math.hypot(x, y);
      if (len > 1) {
        x /= len;
        y /= len;
      }
      return { x, y };
    }

    isActionHeld() {
      return (
        this.virtualAction ||
        this.keys.has('Space') ||
        this.keys.has('KeyE')
      );
    }
  }

  SH.input = new InputManager();
})(window);
