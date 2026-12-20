// Sunset City places in 3D. Each keeps what its stories need.
import { tools } from './kit.js';

export const SKY = { day: ['#3fb4ff', '#ffe3c2'], evening: ['#5b2a86', '#ff8a5c'], night: ['#0d0826', '#4b1d6e'] };

function skyline({ box }, time, z, base = 0) {
  const lit = time !== 'day';
  for (let i = 0; i < 15; i += 1) {
    const height = 2.2 + ((i * 7) % 5) * 0.75;
    const x = -14 + i * 2;
    box(1.6, height, 1, lit ? ['#2a1a58', '#35206b'][i % 2] : ['#7a86b8', '#93a0cf'][i % 2], x, base + height / 2, z - (i % 3));
    for (let y = 0.5; y < height - 0.3; y += 0.55) {
      for (const dx of [-0.45, 0, 0.45]) {
        if ((i + Math.round(y * 3) + Math.round(dx * 4)) % 3) box(0.2, 0.24, 0.02, lit ? '#ffd86b' : '#dff1ff', x + dx, base + y, z - (i % 3) + 0.52, { glow: true });
      }
    }
  }
}

function palm({ box, tube, ball }, x, z, height = 3.2) {
  tube(0.12, height, '#8a5a36', x, height / 2, z);
  for (let i = 0; i < 7; i += 1) {
    const angle = (i / 7) * Math.PI * 2;
    const leaf = box(1.3, 0.05, 0.34, '#22b877', x + Math.cos(angle) * 0.55, height - 0.05, z + Math.sin(angle) * 0.55);
    leaf.rotation.set(0, -angle, -0.38);
  }
  ball(0.18, '#5e3c22', x, height, z);
}

const floor = ({ box }, colour, other) => {
  box(30, 0.2, 14, colour, 0, -0.1, -2);
  for (let x = -12; x <= 12; x += 2) box(1, 0.01, 14, other, x, 0.001, -2);
};

const PLACES = {
  home(t, time) {
    floor(t, '#b07a4f', '#a16d45');
    const { box, tube, ball } = t;
    const wall = time === 'night' ? '#6d5a86' : time === 'evening' ? '#d9ab93' : '#ffe6c2';
    box(16, 6, 0.3, wall, 0, 3, -2.7);
    // A window looking out over the city.
    box(2.5, 2.1, 0.1, '#8a5a36', -2.1, 2.3, -2.5);
    box(2.25, 1.85, 0.02, SKY[time][0], -2.1, 2.3, -2.43, { glow: true });
    [[-2.95, 0.8], [-2.55, 1.35], [-2.1, 0.65], [-1.65, 1.1], [-1.25, 0.75]].forEach(([x, h]) => {
      box(0.34, h, 0.02, '#2a1a58', x, 1.38 + h / 2, -2.41, { glow: true });
      box(0.09, 0.1, 0.02, '#ffd86b', x, 1.2 + h, -2.39, { glow: true });
    });
    box(0.08, 1.9, 0.06, '#8a5a36', -2.1, 2.3, -2.37);
    box(2.3, 0.08, 0.06, '#8a5a36', -2.1, 2.3, -2.37);
    box(1.9, 0.1, 0.05, '#ff3d7f', 1.2, 3.05, -2.5, { glow: true });
    box(1.2, 0.08, 0.05, '#2de2e6', 1.2, 2.8, -2.5, { glow: true });
    box(2.5, 0.55, 1, '#4b6fd0', 2.9, 0.4, -1.8);
    box(2.5, 0.9, 0.35, '#5c82e0', 2.9, 0.95, -2.3);
    for (const x of [1.7, 4.1]) box(0.3, 0.8, 1.05, '#3e5cb4', x, 0.55, -1.8);
    tube(0.04, 1.6, '#20202c', -4, 0.8, -1.8);
    ball(0.3, time === 'day' ? '#f4e3b0' : '#ffe08a', -4, 1.75, -1.8, { glow: true });
    box(4.4, 0.02, 2.2, '#c2367f', 0, 0.02, 0.2);
  },
  ground(t, time) {
    floor(t, '#4f9f52', '#468f49');
    const { box, tube, ball } = t;
    for (let x = -10; x <= 10; x += 0.45) box(0.09, 0.7, 0.06, '#f1ecfa', x, 0.35, -3.2);
    box(20, 0.08, 0.05, '#f1ecfa', 0, 0.55, -3.16);
    box(30, 0.04, 2, '#3b3654', 0, 0.01, -4.6);
    for (let x = -12; x <= 12; x += 2) box(0.8, 0.02, 0.1, '#ffd86b', x, 0.04, -4.6);
    box(1.8, 0.45, 0.8, '#ff3d7f', 2.4, 0.45, -4.6);
    box(0.9, 0.35, 0.75, '#bfe9ff', 2.25, 0.82, -4.6);
    for (const x of [1.75, 3.05]) tube(0.24, 0.9, '#14121f', x, 0.24, -4.6).rotation.x = Math.PI / 2;
    for (const x of [-3, -2.82, -2.64]) tube(0.045, 0.85, '#f2d9a0', x, 0.42, -0.2);
    box(0.55, 0.06, 0.1, '#e0bd7a', -2.82, 0.88, -0.2);
    ball(0.12, '#c0262c', -2.5, 0.12, 0.4);
    skyline(t, time, -9);
    palm(t, 4.6, -2.8, 3.6);
    palm(t, -5, -3.6, 3);
  },
  garden(t, time) {
    floor(t, '#5cbb4f', '#52ad47');
    const { box, tube, ball } = t;
    for (let row = 0; row < 4; row += 1) {
      for (let i = 0; i < 8; i += 1) box(0.54, 0.27, 0.35, row % 2 ? '#b8664a' : '#c97457', -4.6 + i * 0.57 + (row % 2) * 0.28, 0.14 + row * 0.29, -2);
    }
    box(4.7, 0.1, 0.45, '#8f4a33', -2.5, 1.22, -2);
    tube(0.24, 2.4, '#7a4f2c', -2.6, 1.2, -3);
    [[0, 3.2, 0, 1.1], [-0.9, 2.8, 0.2, 0.8], [0.9, 2.9, 0.1, 0.85], [0.1, 3.9, -0.1, 0.7]].forEach(([x, y, z, r]) => ball(r, '#3f9a45', -2.6 + x, y, -3 + z));
    [[-3.3, 2.5], [-2.3, 2.3], [-1.7, 2.9], [-3, 3.3], [-2, 3.6]].forEach(([x, y]) => ball(0.14, '#ffb11f', x, y, -2.05).scale.set(1, 1.3, 1));
    for (let i = 0; i < 16; i += 1) ball(0.07, ['#ff7eb6', '#ffd23f', '#ffffff'][i % 3], -5 + i * 0.66, 0.08, -1.2 - (i % 3) * 0.2);
    skyline(t, time, -10);
    palm(t, 4.4, -2.6, 3.8);
  },
  school(t, time) {
    floor(t, '#c9c2b5', '#bdb5a6');
    const { box } = t;
    box(6.6, 3.2, 0.8, '#d9825b', -1.2, 1.6, -4);
    box(7.1, 0.35, 1, '#8f4a33', -1.2, 3.35, -4);
    for (const x of [-3.5, -2, 0.9, 2.2]) {
      for (const y of [1.1, 2.4]) {
        box(0.75, 0.7, 0.05, '#bfe6ff', x, y, -3.57, { glow: time !== 'day' });
        box(0.05, 0.7, 0.06, '#8f4a33', x, y, -3.55);
      }
    }
    box(0.95, 1.6, 0.08, '#6d4326', -0.55, 0.8, -3.57);
    box(1.8, 0.35, 0.08, '#2f6fed', -0.55, 2, -3.55);
    box(1.2, 0.08, 0.1, '#ffffff', -0.55, 2, -3.5, { glow: true });
    skyline(t, time, -11);
    palm(t, 3.6, -2.6, 3.4);
    palm(t, -5.2, -2.4, 2.8);
  },
  sky(t) {
    const { box, tube, ball } = t;
    tube(4.6, 0.12, '#2b2360', 0, -0.06, -0.4);
    tube(4.75, 0.04, '#ff3d7f', 0, -0.1, -0.4, { glow: true });
    for (let i = 0; i < 70; i += 1) ball(0.02 + (i % 3) * 0.012, '#ffffff', ((i * 37) % 160) / 10 - 8, ((i * 53) % 60) / 10, -5 - (i % 4), { glow: true });
    skyline(t, 'night', -11, -2.6);
    box(30, 0.04, 0.04, '#2de2e6', 0, -0.55, -8, { glow: true });
  },
};

export function buildPlace(THREE, place, time) {
  const group = new THREE.Group();
  PLACES[place](tools(THREE, group), time);
  return group;
}
