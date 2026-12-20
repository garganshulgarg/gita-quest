// Original block-style characters, drawn as SVG in code.
const INK = '#1d1410';

export const box = (x, y, width, height, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" ${extra}/>`;
const limb = (d, width, colour) =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="butt"/>`;

const PEOPLE = {
  aarav: { skin: '#c98a5e', shirt: '#f5b301', trim: '#fff3c4', hair: '#2b1d14', legs: '#2d4a8a' },
  kabir: { skin: '#b97a50', shirt: '#2f9e63', trim: '#bdf0d4', hair: '#160f0a', legs: '#3d3550' },
  meera: { skin: '#d29a6e', shirt: '#8e4fd1', trim: '#ffd6f0', hair: '#231209', legs: '#47306e' },
  maa: { skin: '#c68b62', shirt: '#d9486e', trim: '#ffd23f', hair: '#1b0f0a', legs: '#a92f52', size: 1.16 },
  dada: { skin: '#bd845c', shirt: '#f1e6cc', trim: '#c7a45a', hair: '#e9e9ee', legs: '#8d8272', size: 1.14 },
  pihu: { skin: '#d6a074', shirt: '#ff7eb6', trim: '#fff0a8', hair: '#2a160c', legs: '#c2558a', size: 0.72 },
};
export const CHARACTERS = [...Object.keys(PEOPLE), 'sakha'];

// The player may pick the hero's shirt.
export const SHIRTS = [PEOPLE.aarav.shirt, '#e5484d', '#2f6fed', '#12a5a0', '#ff7a1a', '#6b4eff'];
let heroShirt = SHIRTS[0];
export const setHeroShirt = (colour) => { heroShirt = SHIRTS.includes(colour) ? colour : SHIRTS[0]; };

const HAIR = {
  aarav: (c) => box(-23, -114, 46, 13, c) + box(-23, -103, 11, 9, c) + box(2, -119, 17, 6, c),
  kabir: (c) => box(-23, -103, 6, 14, c) + box(-23, -116, 46, 15, '#d63a2a') + box(8, -105, 27, 5, '#a82a1d'),
  meera: (c) => box(-23, -115, 46, 14, c) + box(-28, -108, 9, 42, c) + box(19, -108, 9, 42, c) +
    box(10, -121, 14, 8, '#ff7eb6'),
  maa: (c) => box(-13, -128, 26, 13, c) + box(-24, -115, 48, 14, c) + box(-26, -108, 8, 30, c) +
    box(18, -108, 8, 30, c) + box(-2.5, -100, 5, 5, '#c0262c'),
  dada: (c) => box(-26, -106, 8, 24, c) + box(18, -106, 8, 24, c) + box(-20, -114, 40, 6, c),
  pihu: (c) => box(-23, -115, 46, 14, c) + box(-34, -108, 12, 18, c) + box(22, -108, 12, 18, c) +
    box(-33, -112, 10, 6, '#ffd23f') + box(23, -112, 10, 6, '#ffd23f'),
};

// Things worn on top of the face.
const frame = (x) => `<rect x="${x}" y="-96" width="15" height="14" fill="none" stroke="#4a4f63" stroke-width="2.5"/>`;
const OVER_FACE = {
  dada: frame(-17) + frame(2) + box(-2, -91, 4, 3, '#4a4f63') + box(-12, -85, 24, 4, '#e9e9ee'),
};

const eye = (x) => box(x, -93, 9, 8, '#fff') + box(x + 3, -93, 5, 8, INK);
const eyes = eye(-14) + eye(5);
const shut = box(-14, -90, 9, 3, INK) + box(5, -90, 9, 3, INK);
const smile = box(-7, -76, 14, 4, INK) + box(-11, -80, 4, 4, INK) + box(7, -80, 4, 4, INK);
const frown = box(-7, -79, 14, 4, INK) + box(-11, -75, 4, 4, INK) + box(7, -75, 4, 4, INK);
const steam = [[-34, -118], [-42, -128], [28, -118], [36, -128]]
  .map(([x, y]) => box(x, y, 7, 7, '#fff', 'opacity="0.85"')).join('');

const FACES = {
  happy: eyes + smile,
  calm: shut + smile,
  sleepy: shut + box(-4, -79, 8, 7, INK),
  sad: eyes + limb('M-15 -96 L-5 -100 M15 -96 L5 -100', 3, INK) + frown +
    box(10, -84, 5, 8, '#7cc9f5', 'class="tear"'),
  angry: eyes + limb('M-15 -101 L-4 -95 M15 -101 L4 -95', 4, INK) + frown + `<g class="steam">${steam}</g>`,
  shy: eyes + box(-6, -76, 12, 3, INK) + box(-19, -83, 8, 5, '#e4574f', 'opacity="0.75"') +
    box(11, -83, 8, 5, '#e4574f', 'opacity="0.75"'),
  surprised: eyes + box(-5, -81, 10, 11, INK),
  laugh: shut + box(-11, -80, 22, 12, '#6d1f1f') + box(-11, -80, 22, 4, '#fff'),
};
export const MOODS = Object.keys(FACES);

// Hand positions for each pose.
const ARMS = {
  stand: [[-24, -34], [24, -34]],
  slump: [[-19, -28], [19, -28]],
  sit: [[-18, -34], [28, -38]],
  cheer: [[-32, -104], [32, -104]],
  reach: [[10, -122], [36, -110]],
  point: [[-23, -34], [48, -62]],
  offer: [[-23, -34], [46, -46]],
};
export const POSES = Object.keys(ARMS);

function person(who, mood, pose) {
  const c = who === 'aarav' ? { ...PEOPLE.aarav, shirt: heroShirt } : PEOPLE[who];
  const sitting = pose === 'sit';
  const arms = ARMS[pose].map(([x, y], i) => {
    const from = i === 0 ? -15 : 15;
    return limb(`M${from} -60 L${x} ${y}`, 11, c.skin) + limb(`M${from} -60 L${(from + x) / 2} ${(-60 + y) / 2}`, 12, c.shirt);
  }).join('');
  const legs = sitting
    ? limb('M-9 -26 L-34 -20 L-30 -2 M9 -26 L34 -20 L30 -2', 12, c.legs)
    : box(-14, -32, 12, 32, c.legs) + box(2, -32, 12, 32, c.legs);
  const drop = pose === 'slump' ? 7 : 0;
  return `${box(-28, -3, 56, 6, '#000', 'opacity="0.18"')}
    <g transform="scale(${c.size ?? 1})">${legs}<g transform="translate(0 ${sitting ? 6 : 0})"><g class="bob">
      ${box(-17, -66, 34, 37, c.shirt)}${box(-17, -48, 34, 6, c.trim)}${box(9, -66, 8, 37, '#000', 'opacity="0.14"')}
      ${arms}
      <g transform="translate(0 ${drop})">
        ${box(-22, -110, 44, 44, c.skin, 'rx="3"')}${box(15, -110, 7, 44, '#000', 'opacity="0.12"')}
        ${HAIR[who](c.hair)}${FACES[mood]}${OVER_FACE[who] ?? ''}
      </g>
    </g></g></g>`;
}

// Sakha, the guide: a peacock feather made of little blocks.
function sakhaArt() {
  const size = 8;
  const rings = [[0.36, '#23306e'], [0.58, '#1c8fb8'], [0.8, '#e8b53a'], [1.05, '#1f9d6b']];
  let blocks = '';
  for (let row = -6; row <= 5; row += 1) {
    for (let col = -5; col <= 4; col += 1) {
      const x = (col + 0.5) * size;
      const y = (row + 0.5) * size;
      const distance = Math.hypot(x / 36, y / 46);
      const ring = rings.find(([limit]) => distance <= limit);
      if (ring) blocks += box(col * size, -106 + row * size, size, size, ring[1]);
    }
  }
  return `<g class="float">
    ${box(-52, -160, 104, 108, '#ffe08a', 'class="glow" rx="24" opacity="0.25"')}
    ${limb('M0 -62 L0 -40 L-8 -40 L-8 -18', 6, '#e9d9a0')}${blocks}
    ${box(-9, -111, 6, 6, '#fff')}${box(3, -111, 6, 6, '#fff')}
    ${box(-6, -99, 12, 4, '#fff')}${box(-10, -103, 4, 4, '#fff')}${box(6, -103, 4, 4, '#fff')}
  </g>`;
}

export function characterArt(who, mood, pose) {
  return who === 'sakha' ? sakhaArt() : person(who, mood, pose);
}
