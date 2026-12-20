// The world the child picks. It changes colours, artwork and 3D scenes, never the stories.
export const LOOKS = ['blocks', 'city'];
export const LOOK_ICONS = { blocks: '🧱', city: '🌇' };
export const lookOf = (value) => (LOOKS.includes(value) ? value : 'blocks');

const BAR = { blocks: '#5b3fd6', city: '#1a0b3b' };

export function applyLook(look, page) {
  page.documentElement.dataset.look = lookOf(look);
  page.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[lookOf(look)]);
}
