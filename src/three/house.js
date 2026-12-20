// The wisdom house in 3D: earned blocks drop into place, the rest wait as outlines.
import { BLUEPRINT } from '../game.js';

const COLOURS = {
  blocks: { stone: '#9aa3ad', wall: '#e8b96a', wood: '#8a5a36', glass: '#8fd8ff', roof: '#d9573f', gold: '#ffcf33' },
  city: { stone: '#4a4f7d', wall: '#ff5fa2', wood: '#2de2e6', glass: '#fff3a0', roof: '#7b2ff7', gold: '#ffd23f' },
};

export const house = (count, look) => (THREE) => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 4 / 3, 1, 200);
  scene.add(new THREE.HemisphereLight('#ffffff', '#4a3a6a', 2.2));
  const sun = new THREE.DirectionalLight('#fff1d0', 1.6);
  sun.position.set(5, 10, 8);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);
  const ground = new THREE.Mesh(new THREE.BoxGeometry(18, 0.6, 6),
    new THREE.MeshLambertMaterial({ color: look === 'city' ? '#2b2350' : '#52ad47' }));
  ground.position.y = -0.3;
  world.add(ground);

  const cube = new THREE.BoxGeometry(0.94, 0.94, 1.6);
  const edges = new THREE.EdgesGeometry(cube);
  const outline = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 });
  const dark = new THREE.LineBasicMaterial({ color: '#000000', transparent: true, opacity: 0.3 });
  const materials = Object.fromEntries(Object.entries(COLOURS[look]).map(
    ([kind, color]) => [kind, new THREE.MeshLambertMaterial({ color })]));

  const falling = [];
  BLUEPRINT.forEach(([col, level, kind], i) => {
    const earned = i < count;
    const block = earned ? new THREE.Mesh(cube, materials[kind]) : new THREE.LineSegments(edges, outline);
    block.position.set(col - 5.5, level + 0.5, 0);
    if (earned) {
      block.add(new THREE.LineSegments(edges, dark));
      falling.push({ block, home: level + 0.5, delay: i * 0.025 });
    }
    world.add(block);
  });

  let turn = 0;
  let touched = false;
  return {
    scene,
    camera,
    resize(aspect) {
      camera.aspect = aspect;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const distance = Math.max(9.5 / (half * aspect), 6.5 / half);
      camera.position.set(0, 4 + distance * 0.22, distance);
      camera.lookAt(0, 4, 0);
      camera.updateProjectionMatrix();
    },
    frame(time) {
      for (const { block, home, delay } of falling) {
        const progress = Math.min(Math.max((time - delay) / 0.5, 0), 1);
        block.visible = progress > 0;
        block.position.y = home + (1 - progress) ** 2 * 9;
      }
      world.rotation.y = turn + (touched ? 0 : Math.sin(time * 0.5) * 0.35);
    },
    drag(dx) {
      if (!touched) turn = world.rotation.y;
      touched = true;
      turn += dx * 0.012;
    },
  };
};
