// Block-style backgrounds, objects, and the world the child builds.
import { box } from './art.js';
import { BLUEPRINT } from './game.js';
import { CITY_ART, CITY_SKIES } from './scenery-city.js';

export const WIDTH = 400;
export const HEIGHT = 250;
export const FLOOR = 215;

const SKIES = { day: ['#7ec8ff', '#d9f1ff'], evening: ['#ff8f66', '#ffdca0'], night: ['#121846', '#3a2a68'] };

const row = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

const clouds = [[40, 34], [215, 22]].map(([x, y]) =>
  `<g class="cloud">${box(x, y, 50, 14, '#fff', 'opacity="0.9"')}${box(x + 12, y - 10, 24, 10, '#fff', 'opacity="0.9"')}</g>`).join('');

const sun = (time) => (time === 'night'
  ? box(330, 26, 34, 34, '#e8ecff')
  : box(328, time === 'day' ? 24 : 92, 40, 40, time === 'day' ? '#ffd23f' : '#ff6a3d'));

const grassBlocks = row(16, (i) =>
  box(i * 25, 190, 25, 13, i % 2 ? '#5cbb4f' : '#52ad47') +
  box(i * 25, 203, 25, 24, i % 2 ? '#8b5a34' : '#7d4f2d') +
  box(i * 25, 227, 25, 23, i % 2 ? '#744829' : '#81532f'));

const hills = [[0, 160, 75], [50, 140, 50], [175, 168, 90], [290, 148, 60], [330, 165, 70]]
  .map(([x, y, w]) => box(x, y, w, 190 - y, '#86cf77')).join('');

const PLACE_ART = {
  ground: (time) => `${sun(time)}${time === 'night' ? '' : clouds}${hills}${grassBlocks}
    ${box(24, 176, 6, 39, '#f2d9a0')}${box(36, 176, 6, 39, '#f2d9a0')}${box(48, 176, 6, 39, '#f2d9a0')}${box(22, 171, 34, 6, '#e0bd7a')}`,
  garden: (time) => `${sun(time)}${grassBlocks}
    ${box(66, 92, 20, 103, '#7a4f2c')}${box(22, 40, 112, 62, '#3f9a45')}${box(46, 22, 66, 20, '#4fae52')}
    ${[[34, 66], [66, 84], [104, 58], [118, 86], [56, 48]].map(([x, y]) => box(x, y, 11, 14, '#ffb11f', 'rx="3"')).join('')}
    ${row(4, (level) => row(7, (i) => box(i * 26 - (level % 2) * 13, 139 + level * 14, 24, 12, level % 2 ? '#b8664a' : '#c97457')))}
    ${box(0, 132, 176, 7, '#8f4a33')}`,
  school: (time) => `${sun(time)}${box(34, 70, 230, 125, '#d9825b')}${box(24, 56, 250, 18, '#8f4a33')}
    ${row(3, (i) => box(54 + i * 70, 92, 40, 38, '#bfe6ff') + box(72 + i * 70, 92, 4, 38, '#8f4a33'))}
    ${box(128, 148, 42, 47, '#6d4326')}${row(16, (i) => box(i * 25, 195, 25, 55, i % 2 ? '#c9c2b5' : '#bdb5a6'))}`,
  home: (time) => `${box(0, 0, WIDTH, HEIGHT, time === 'night' ? '#6d5a86' : time === 'evening' ? '#dcb9a0' : '#ffe9c7')}
    ${box(36, 30, 112, 92, '#8a5a36')}<rect x="44" y="38" width="96" height="76" fill="url(#UID)"/>
    ${box(89, 38, 6, 76, '#8a5a36')}${box(44, 73, 96, 6, '#8a5a36')}
    ${row(8, (i) => box(i * 50, 195, 50, 55, i % 2 ? '#b07a4f' : '#a16d45'))}
    ${box(282, 132, 106, 66, '#6c8ed4')}${box(272, 170, 126, 36, '#5575bd')}`,
  sky: () => `${row(14, (i) => box((i * 97) % 390, 12 + ((i * 53) % 150), 5, 5, '#fff', `class="star" style="animation-delay:${(i % 6) * 0.35}s"`))}
    ${row(16, (i) => box(i * 25, 214, 25, 36, i % 2 ? '#2b2360' : '#241d52'))}`,
};
export const PLACES = Object.keys(PLACE_ART);

let city = false;
export const setSceneLook = (look) => { city = look === 'city'; };

export function backgroundArt(place, time, uid) {
  const [top, bottom] = (city ? CITY_SKIES : SKIES)[time];
  const art = city ? CITY_ART[place](time, PLACE_ART) : PLACE_ART[place](time);
  return `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#${uid})"/>
    ${art.replaceAll('UID', uid)}`;
}

const ball = (state) => `<g class="ball ball-${state}">${box(-9, -9, 18, 18, '#c0262c', 'rx="3"')}${box(-2, -9, 4, 18, '#fff')}</g>`;

const BLOCK_COLOURS = ['#d9573f', '#2f6fed', '#ffcf33', '#2f9e63'];
const kite = (x, y) => `<path d="M${x} ${y - 24} L${x + 22} ${y} L${x} ${y + 24} L${x - 22} ${y} Z" fill="#ff7247"/>
  <path d="M${x} ${y - 24} V${y + 24} M${x - 22} ${y} H${x + 22}" stroke="#7a2e18" stroke-width="2" fill="none"/>`;

const PROP_ART = {
  // Drawn in front of a child sitting at x = 130, so the blanket covers the legs.
  bed: () => box(58, 148, 12, 67, '#8a5a36') + box(70, 172, 22, 16, '#fff') +
    box(70, 188, 126, 22, '#7aa7e8') + box(70, 188, 126, 5, '#fff') + box(190, 180, 10, 35, '#8a5a36'),
  'ball-high': () => ball('high'),
  'ball-drop': () => ball('drop'),
  'ball-ground': () => ball('ground'),
  'ball-toss': () => ball('toss'),
  tablet: () => box(222, 168, 34, 24, '#222a3d') + box(226, 172, 26, 16, '#7ee0ff', 'class="glow-soft"'),
  books: () => box(205, 178, 70, 8, '#8a5a36') + box(211, 186, 7, 29, '#8a5a36') + box(262, 186, 7, 29, '#8a5a36') +
    box(214, 171, 30, 7, '#2f6fed') + box(246, 173, 24, 5, '#fff'),
  tiffin: () => box(250, 196, 30, 19, '#b9c4cc') + box(250, 196, 30, 5, '#8a99a6') + box(261, 191, 8, 5, '#8a99a6'),
  bat: () => box(199, 160, 6, 22, '#8a5a36') + box(194, 182, 16, 33, '#e0bd7a'),
  kite: () => kite(238, 190),
  'kite-flying': () => `<g class="float"><path d="M150 140 L210 62" stroke="#ffffff" stroke-width="2" fill="none"/>${kite(210, 50)}</g>`,
  tower: () => row(6, (i) => box(222 + (i % 2) * 4, 199 - i * 16, 34, 16, BLOCK_COLOURS[i % 4], 'stroke="#00000040" stroke-width="1.5"')),
  'tower-fallen': () => [[185, 201], [214, 196], [236, 202], [262, 190], [268, 204], [292, 200]]
    .map(([x, y], i) => box(x, y, 28, 14, BLOCK_COLOURS[i % 4], `stroke="#00000040" stroke-width="1.5" transform="rotate(${(i % 3) * 14 - 14} ${x + 14} ${y + 7})"`)).join(''),
};
export const PROPS = Object.keys(PROP_ART);
export const propArt = (name) => PROP_ART[name]();

const MATERIALS = { stone: '#9aa3ad', wall: '#e8b96a', wood: '#8a5a36', glass: '#8fd8ff', roof: '#d9573f', gold: '#ffcf33' };

// The house the child builds: filled blocks are earned, outlines are still to come.
export function worldArt(count) {
  const size = 12;
  const blocks = BLUEPRINT.map(([col, level, kind], i) => {
    const x = 32 + col * size;
    const y = 118 - level * size;
    return i < count
      ? box(x, y, size, size, MATERIALS[kind], 'stroke="#00000040" stroke-width="1.5"')
      : box(x + 1, y + 1, size - 2, size - 2, 'none', 'stroke="#ffffffb0" stroke-width="1" stroke-dasharray="3 3"');
  }).join('');
  const done = count >= BLUEPRINT.length
    ? box(102.5, 2, 3, 20, '#8a5a36') + box(105.5, 2, 20, 11, '#ff8a1f', 'class="float"')
    : '';
  return `<svg viewBox="0 0 208 142" class="world" aria-hidden="true">${box(0, 0, 208, 142, '#6fb8f0')}
    ${box(0, 130, 208, 12, '#52ad47')}${blocks}${done}</svg>`;
}
