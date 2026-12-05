export class Input {
  constructor(canvas) {
    this.keys = new Set();
    this.virtualKeys = new Set();
    this.pointer = { x: 480, y: 300, down: false };
    this.canvas = canvas;
    this.paused = false;
    this.tap = false;

    window.addEventListener('keydown', event => {
      const key = event.key.toLowerCase();
      this.keys.add(key);
      if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        event.preventDefault();
      }
      if (key === 'escape' && !event.repeat) this.paused = !this.paused;
    });

    window.addEventListener('keyup', event => this.keys.delete(event.key.toLowerCase()));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.virtualKeys.clear();
      this.pointer.down = false;
      document.querySelectorAll('[data-key].pressed').forEach(button => button.classList.remove('pressed'));
    });

    const updatePointer = event => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      this.pointer.x = (event.clientX - bounds.left) * canvas.width / bounds.width;
      this.pointer.y = (event.clientY - bounds.top) * canvas.height / bounds.height;
    };

    canvas.addEventListener('pointermove', updatePointer);
    canvas.addEventListener('pointerdown', event => {
      updatePointer(event);
      this.pointer.down = true;
      this.tap = true;
    });
    window.addEventListener('pointerup', () => { this.pointer.down = false; });
    window.addEventListener('pointercancel', () => { this.pointer.down = false; });

    document.querySelectorAll('[data-key]').forEach(button => {
      const key = button.dataset.key;
      const press = event => {
        event.preventDefault();
        this.virtualKeys.add(key);
        button.classList.add('pressed');
      };
      const release = event => {
        if (event) event.preventDefault();
        this.virtualKeys.delete(key);
        button.classList.remove('pressed');
      };
      button.addEventListener('pointerdown', event => {
        if (button.setPointerCapture) button.setPointerCapture(event.pointerId);
        press(event);
      });
      button.addEventListener('pointerup', release);
      button.addEventListener('pointercancel', release);
      button.addEventListener('lostpointercapture', release);
    });

    document.querySelector('[data-action="pause"]')?.addEventListener('click', () => {
      this.paused = !this.paused;
    });
    document.querySelector('[data-action="start"]')?.addEventListener('click', () => {
      this.tap = true;
    });
  }

  down(...keys) {
    return keys.some(key => this.keys.has(key) || this.virtualKeys.has(key));
  }

  get moveX() {
    return (this.down('d', 'arrowright') ? 1 : 0) - (this.down('a', 'arrowleft') ? 1 : 0);
  }

  get moveY() {
    return (this.down('s', 'arrowdown') ? 1 : 0) - (this.down('w', 'arrowup') ? 1 : 0);
  }

  get dash() { return this.down('shift'); }
  get align() { return this.down('e'); }
  get restart() { return this.down('r', 'enter') || this.tap; }

  endFrame() {
    this.tap = false;
  }
}
