// The objects a story needs, placed where the flat artwork puts them.
import { tools, worldX, worldY } from './kit.js';

const BLOCKS = ['#d9573f', '#2f6fed', '#ffcf33', '#2f9e63'];

export function buildProp(THREE, name) {
  const group = new THREE.Group();
  const { box, ball, tube } = tools(THREE, group);
  let frame = () => {};

  if (name.startsWith('ball-')) {
    const red = ball(0.17, '#c0262c', 0, 0, 0.3);
    red.add(new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.014, 6, 24), new THREE.MeshBasicMaterial({ color: '#ffffff' })));
    const spot = (x, y) => red.position.set(worldX(x), worldY(y), 0.3);
    frame = (time, since) => {
      const u = Math.min(since / 2, 1);
      if (name === 'ball-high') spot(20 + 242 * u, 150 - 88 * u - Math.sin(u * Math.PI) * 60);
      else if (name === 'ball-drop') spot(276 + 16 * u, 80 + 126 * Math.min(u * 1.8, 1) - (u > 0.55 ? Math.sin(((u - 0.55) / 0.45) * Math.PI) * 30 : 0));
      else if (name === 'ball-ground') spot(310, 206);
      else spot(200 + Math.sin(time * 1.4) * 62, 145 - Math.cos(time * 1.4) ** 2 * 100);
      red.rotation.z = -time * 4;
    };
  }
  if (name === 'tablet') {
    box(0.66, 0.46, 0.06, '#222a3d', worldX(236), 0.82, 0.55).rotation.x = -0.45;
    box(0.54, 0.34, 0.02, '#7ee0ff', worldX(236), 0.835, 0.585, { glow: true }).rotation.x = -0.45;
  }
  if (name === 'books') {
    box(1.4, 0.08, 0.8, '#8a5a36', 0.8, 0.72, 0.35);
    for (const x of [0.2, 1.4]) box(0.1, 0.72, 0.6, '#6d4326', x, 0.36, 0.35);
    box(0.5, 0.07, 0.38, '#2f6fed', 0.45, 0.8, 0.35);
    box(0.5, 0.02, 0.36, '#ffffff', 1.05, 0.77, 0.4);
    tube(0.025, 0.4, '#ffd23f', 1.1, 0.8, 0.45).rotation.z = 1.3;
  }
  if (name === 'bed') {
    box(2.7, 0.34, 1.5, '#8a5a36', -1.45, 0.17, 0.15);
    box(0.16, 1.2, 1.6, '#6d4326', -2.85, 0.6, 0.15);
    box(2.6, 0.14, 1.45, '#f4f4f8', -1.45, 0.4, 0.15);
    box(0.55, 0.2, 1, '#ffffff', -2.45, 0.55, 0);
    box(1.9, 0.17, 1.2, '#5c8ee0', -1.1, 0.53, 0.45);
  }
  if (name === 'tiffin') {
    tube(0.28, 0.36, '#c3ced6', worldX(265), 0.18, 0.35);
    tube(0.3, 0.08, '#8a99a6', worldX(265), 0.4, 0.35);
  }
  if (name === 'bat') {
    box(0.26, 0.75, 0.1, '#e0bd7a', 0, 0.38, 0.35);
    tube(0.05, 0.4, '#8a5a36', 0, 0.94, 0.35);
  }
  if (name === 'kite' || name === 'kite-flying') {
    const flying = name === 'kite-flying';
    const kite = new THREE.Group();
    box(0.66, 0.66, 0.04, '#ff7247', 0, 0, 0, { parent: kite }).rotation.z = Math.PI / 4;
    box(0.04, 0.9, 0.05, '#7a2e18', 0, 0, 0.01, { parent: kite });
    box(0.9, 0.04, 0.05, '#7a2e18', 0, 0, 0.01, { parent: kite });
    group.add(kite);
    const home = flying ? [worldX(210), 3.2] : [worldX(238), 0.48];
    kite.position.set(...home, flying ? -0.6 : 0.3);
    if (flying) {
      const string = tube(0.008, 2.6, '#ffffff', -0.35, 2.15, -0.6, { glow: true });
      string.rotation.z = -0.55;
      frame = (time) => {
        kite.position.set(home[0] + Math.sin(time * 1.3) * 0.25, home[1] + Math.cos(time * 1.7) * 0.12, -0.6);
        kite.rotation.z = Math.sin(time * 1.3) * 0.2;
      };
    }
  }
  if (name === 'tower') {
    for (let i = 0; i < 6; i += 1) box(0.66, 0.32, 0.5, BLOCKS[i % 4], 0.82 + (i % 2) * 0.07, 0.16 + i * 0.32, 0.2);
  }
  if (name === 'tower-fallen') {
    [[185, 201], [214, 196], [236, 202], [262, 190], [268, 204], [292, 200]].forEach(([x, y], i) => {
      const block = box(0.54, 0.28, 0.45, BLOCKS[i % 4], worldX(x + 14), Math.max(0.16, worldY(y + 7) * 0.6), 0.35 + (i % 3) * 0.2);
      block.rotation.set(0, i * 0.5, ((i % 3) - 1) * 0.3);
    });
  }
  return { group, frame };
}
