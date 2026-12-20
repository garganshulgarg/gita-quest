// Draws the city: roads, buildings, trees and the things that make it lively.
import { tools } from '../three/kit.js';
import { BUILDINGS, FOUNTAIN, TREE, ROADS, ROAD_WIDTH, BOUNDS } from './map.js';

export function emojiSprite(THREE, text, size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const pen = canvas.getContext('2d');
  pen.font = '100px system-ui';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillText(text, 64, 72);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthWrite: false }));
  sprite.scale.setScalar(size);
  return sprite;
}

export function buildTown(THREE) {
  const group = new THREE.Group();
  const { box, ball, tube } = tools(THREE, group);
  const flat = { glow: false };
  const length = BOUNDS * 2 + 4;

  box(90, 0.2, 90, '#58ab5c', 0, -0.15, 0);
  for (const at of ROADS) {
    box(ROAD_WIDTH + 1.6, 0.02, length, '#d8c9ae', at, -0.03, 0);
    box(length, 0.02, ROAD_WIDTH + 1.6, '#d8c9ae', 0, -0.025, at);
  }
  for (const at of ROADS) {
    box(ROAD_WIDTH, 0.02, length, '#3b3654', at, -0.005, 0, flat);
    box(length, 0.02, ROAD_WIDTH, '#3b3654', 0, 0, at, flat);
    for (let i = -BOUNDS; i <= BOUNDS; i += 3) {
      if (ROADS.every((road) => Math.abs(i - road) > ROAD_WIDTH / 2)) {
        box(0.18, 0.02, 1.4, '#ffd86b', at, 0.02, i, { glow: true });
        box(1.4, 0.02, 0.18, '#ffd86b', i, 0.02, at, { glow: true });
      }
    }
  }

  for (const { x, z, w, d, colour, sign } of BUILDINGS) {
    box(w, 2.6, d, colour, x, 1.3, z);
    box(w + 0.5, 0.35, d + 0.5, '#8f4a33', x, 2.75, z);
    box(1.2, 1.7, 0.1, '#6d4326', x, 0.85, z + d / 2 + 0.02);
    for (const dx of [-2.8, -1.5, 1.5, 2.8]) box(0.9, 0.9, 0.08, '#cdeeff', x + dx, 1.6, z + d / 2 + 0.02, { glow: true });
    const label = emojiSprite(THREE, sign, 1.5);
    label.position.set(x, 3.8, z);
    group.add(label);
  }

  // Park fountain.
  tube(1.6, 0.5, '#c9c2b5', FOUNTAIN.x, 0.25, FOUNTAIN.z);
  tube(1.3, 0.1, '#62c4ff', FOUNTAIN.x, 0.52, FOUNTAIN.z, { glow: true });
  tube(0.2, 1.2, '#c9c2b5', FOUNTAIN.x, 1, FOUNTAIN.z);
  ball(0.45, '#bfe9ff', FOUNTAIN.x, 1.7, FOUNTAIN.z, { glow: true });

  // Playground, running track and mango garden.
  box(13, 0.03, 11, '#e0a867', 18, -0.02, -18);
  for (let i = 0; i < 4; i += 1) box(10, 0.02, 0.12, '#ffffff', 19, 0.01, -14 - i * 0.9, { glow: true });
  for (const x of [13.4, 13.7, 14]) tube(0.07, 1.3, '#f2d9a0', x, 0.65, -19);
  tube(0.45, 3, '#7a4f2c', TREE.x, 1.5, TREE.z);
  [[0, 4, 0, 1.8], [-1.3, 3.5, 0.2, 1.2], [1.3, 3.6, 0, 1.3], [0, 5.1, 0, 1]].forEach(
    ([x, y, z, r]) => ball(r, '#3f9a45', TREE.x + x, y, TREE.z + z));
  [[-1.6, 3.2], [-0.5, 3], [0.8, 3.1], [1.7, 3.4], [0.2, 4.6]].forEach(([x, y]) => ball(0.24, '#ffb11f', TREE.x + x, y, TREE.z + 1.5));

  const palm = (x, z) => {
    tube(0.18, 3.6, '#8a5a36', x, 1.8, z);
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      box(1.8, 0.07, 0.5, '#22b877', x + Math.cos(angle) * 0.8, 3.5, z + Math.sin(angle) * 0.8).rotation.set(0, -angle, -0.35);
    }
  };
  for (const [x, z] of [[-25, -12.5], [-12.5, -12.5], [12.5, -12.5], [-12.5, 12.5], [12.5, 12.5], [25, 12.5], [-25, 25], [25, -4], [-6, 5.5], [6, -5.5], [-6, -5.5], [6, 25]]) palm(x, z);
  for (let i = 0; i < 34; i += 1) {
    const x = ((i * 17) % 50) - 25;
    const z = ((i * 29) % 50) - 25;
    if (ROADS.every((road) => Math.abs(x - road) > 4 && Math.abs(z - road) > 4)) {
      ball(0.16, ['#ff7eb6', '#ffd23f', '#ffffff', '#ff5a6e'][i % 4], x, 0.1, z);
    }
  }

  // The skyline around the edge of town.
  for (let i = -5; i <= 5; i += 1) {
    const height = 6 + ((i * i * 7) % 9);
    for (const [x, z] of [[i * 6, -34], [-36, i * 6], [36, i * 6]]) {
      box(4, height, 4, ['#35206b', '#4a2378', '#2a3b7a'][Math.abs(i) % 3], x, height / 2, z);
      for (let y = 1.5; y < height - 0.5; y += 1.6) {
        box(2.6, 0.5, 4.1, '#ffd86b', x, y, z, { glow: true });
      }
    }
  }
  return group;
}
