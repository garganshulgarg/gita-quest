// A thumb joystick that appears where the child touches, plus arrow keys.
import { el } from '../dom.js';

const KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
const REACH = 46;

export function joystick(ctx, input, label) {
  const knob = el('span', { class: 'knob' });
  const ring = el('span', { class: 'ring', hidden: true }, knob);
  const pad = el('div', { class: 'quest-pad', 'aria-label': label }, ring);
  let origin = null;
  const set = (x, z) => { input.x = x; input.z = z; };

  pad.addEventListener('pointerdown', (event) => {
    const box = pad.getBoundingClientRect();
    origin = { x: event.clientX, y: event.clientY };
    pad.setPointerCapture(event.pointerId);
    ring.hidden = false;
    ring.style.left = `${event.clientX - box.left}px`;
    ring.style.top = `${event.clientY - box.top}px`;
    knob.style.transform = '';
  });
  pad.addEventListener('pointermove', (event) => {
    if (!origin) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    const scale = Math.min(1, REACH / (Math.hypot(dx, dy) || 1));
    knob.style.transform = `translate(${dx * scale}px, ${dy * scale}px)`;
    set((dx * scale) / REACH, (dy * scale) / REACH);
  });
  const release = () => { origin = null; ring.hidden = true; set(0, 0); };
  pad.addEventListener('pointerup', release);
  pad.addEventListener('pointercancel', release);

  const held = new Set();
  const key = (down) => (event) => {
    if (!KEYS[event.key]) return;
    event.preventDefault();
    if (down) held.add(event.key);
    else held.delete(event.key);
    set(...[0, 1].map((axis) => [...held].reduce((sum, k) => sum + KEYS[k][axis], 0)));
  };
  const press = key(true);
  const lift = key(false);
  ctx.afterRender(() => {
    window.addEventListener('keydown', press);
    window.addEventListener('keyup', lift);
    ctx.onLeave(() => {
      window.removeEventListener('keydown', press);
      window.removeEventListener('keyup', lift);
      set(0, 0);
    });
  });
  return pad;
}
