// Small page pieces shared by several screens.
import { el } from './dom.js';
import { createScene } from './scene.js';
import { say } from './i18n.js';
import { METERS } from './game.js';

export const picture = (data) => {
  const scene = createScene();
  scene.show(data);
  return scene.element;
};

export const card = (...children) => el('section', { class: 'card' }, ...children);

const METER_ICONS = { calm: '🧘', friends: '🤝', grow: '🌱' };

// Shows how a path turned out, so paths can be compared.
export const meters = (effects, lang) => el('dl', { class: 'meters' }, METERS.map((key) => el('div', {},
  el('dt', {}, `${METER_ICONS[key]} ${say(key, lang)}`),
  el('dd', { 'aria-label': `${effects[key]}/3` },
    [1, 2, 3].map((n) => el('span', { class: n <= effects[key] ? 'pip on' : 'pip' }))))));
