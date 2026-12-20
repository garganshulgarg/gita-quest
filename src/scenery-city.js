// Sunset City versions of the story places. Each keeps the things a story
// needs (stumps, mango tree, school door, sofa) and adds the city around them.
import { box } from './art.js';

export const CITY_SKIES = { day: ['#35b8ff', '#ffe0c2'], evening: ['#6a2c91', '#ff8a5c'], night: ['#0d0826', '#4b1d6e'] };

const row = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

const TOWERS = [[0, 46, 70], [44, 34, 104], [82, 52, 58], [138, 30, 122], [170, 48, 82],
  [222, 36, 98], [262, 56, 64], [322, 32, 112], [356, 44, 76]];

const skyline = (base, time) => TOWERS.map(([x, w, h], i) => {
  const lit = time !== 'day';
  return box(x, base - h, w, h, lit ? (i % 2 ? '#2a1a58' : '#35206b') : (i % 2 ? '#7a86b8' : '#93a0cf')) +
    row(Math.floor(h / 16), (r) => row(Math.floor(w / 14), (c) => ((r * 3 + c + i) % 4
      ? box(x + 5 + c * 14, base - h + 7 + r * 16, 6, 7, lit ? '#ffd86b' : '#d6ecff', lit && (r + c) % 3 === 0 ? 'class="star"' : '')
      : '')));
}).join('');

const sunset = (time) => (time === 'night'
  ? box(330, 22, 30, 30, '#e8ecff')
  : `<circle cx="318" cy="${time === 'day' ? 46 : 92}" r="34" fill="${time === 'day' ? '#ffe45c' : '#ff4f8b'}"/>`);

const palm = (x, height) => {
  const top = 196 - height;
  return box(x - 4, top, 8, height, '#8a5a36') +
    row(4, (i) => box(x - 2, top + 12 + i * 18, 8, 3, '#5e3c22')) +
    `<g fill="#1fa46a">${[[-34, 4], [-22, -10], [0, -16], [22, -10], [34, 4]].map(([dx, dy]) =>
      `<path d="M${x} ${top} Q${x + dx / 2} ${top + dy - 12} ${x + dx} ${top + dy + 8} Q${x + dx / 2} ${top + dy} ${x} ${top + 7} Z"/>`).join('')}</g>`;
};

const car = (y, colour) => `<g class="drive">
  ${box(14, y - 16, 34, 12, '#bfe9ff')}${box(0, y - 6, 66, 14, colour, 'rx="3"')}${box(58, y - 3, 8, 5, '#fff3a0')}
  ${box(8, y + 5, 13, 10, '#17132b', 'rx="4"')}${box(46, y + 5, 13, 10, '#17132b', 'rx="4"')}</g>`;

// A play park with the road safely behind a fence.
const road = `${box(0, 164, 400, 22, '#3b3654')}
  ${row(9, (i) => box(i * 48 + 8, 174, 22, 3, '#ffd86b'))}`;
const park = `${row(34, (i) => box(i * 12 + 2, 184, 4, 14, '#e9e2f5'))}${box(0, 187, 400, 3, '#e9e2f5')}
  ${row(16, (i) => box(i * 25, 196, 25, 54, i % 2 ? '#4f9f52' : '#468f49'))}`;

export const CITY_ART = {
  ground: (time) => `${sunset(time)}${skyline(164, time)}${road}${car(164, '#ff3d7f')}${park}${palm(366, 120)}
    ${box(24, 176, 6, 39, '#f2d9a0')}${box(36, 176, 6, 39, '#f2d9a0')}${box(48, 176, 6, 39, '#f2d9a0')}${box(22, 171, 34, 6, '#e0bd7a')}`,
  garden: (time, base) => `${skyline(150, time)}${base.garden(time)}${palm(372, 130)}`,
  school: (time, base) => `${skyline(195, time)}${base.school(time)}${palm(330, 128)}${palm(380, 96)}`,
  home: (time, base) => `${base.home(time)}
    ${[[46, 18, 34], [66, 14, 56], [84, 22, 26], [108, 14, 46], [124, 14, 30]].map(([x, w, h]) =>
      box(x, 114 - h, w, h, '#2a1a58') + box(x + 4, 120 - h, 5, 5, '#ffd86b') + box(x + 4, 134 - h, 5, 5, '#2de2e6')).join('')}
    ${box(89, 38, 6, 76, '#8a5a36')}${box(44, 73, 96, 6, '#8a5a36')}
    ${box(176, 44, 96, 8, '#ff3d7f', 'rx="4" class="glow-soft"')}${box(194, 58, 60, 6, '#2de2e6', 'rx="3"')}`,
  sky: (time, base) => `${skyline(214, 'night')}${base.sky(time)}${box(0, 212, 400, 3, '#ff3d7f')}`,
};
