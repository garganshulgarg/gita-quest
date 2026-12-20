// Sunset City header: an endless evening drive. Tap a side of the road to steer
// and drive through the golden stars. No score and no crashes: just a drive.
const LANES = [-2.2, 0, 2.2];
const FAR = -70;
const NEAR = 10;

import { buildPerson } from './person.js';
import { styleFor } from './cast.js';

export const cityDrive = (avatar) => (THREE) => {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#7a2f7d', 25, 70);
  const camera = new THREE.PerspectiveCamera(55, 2, 0.5, 200);
  scene.add(new THREE.HemisphereLight('#ffd0e8', '#1a0b3b', 2));
  const light = new THREE.DirectionalLight('#ffb36b', 1.8);
  light.position.set(-4, 8, 6);
  scene.add(light);

  const paint = (color) => new THREE.MeshLambertMaterial({ color });
  const glow = (color) => new THREE.MeshBasicMaterial({ color });
  const cuboid = (w, h, d, material, x = 0, y = 0, z = 0, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  const sun = new THREE.Mesh(new THREE.CircleGeometry(12, 40), new THREE.MeshBasicMaterial({ color: '#ff5f8f', fog: false }));
  sun.position.set(0, 6, -90);
  scene.add(sun);
  for (let i = 0; i < 5; i += 1) cuboid(26, 0.35 + i * 0.18, 0.1, new THREE.MeshBasicMaterial({ color: '#4a1b6d', fog: false }), 0, 4.5 - i * 1.7, -89);

  cuboid(9, 0.2, 100, paint('#2a2440'), 0, -0.1, -35);
  cuboid(60, 0.1, 100, paint('#3a1f5c'), 0, -0.2, -35);

  const moving = []; // everything that rushes past and wraps to the horizon
  const flow = (node, z) => { node.position.z = z; moving.push(node); return node; };
  for (let z = FAR; z < NEAR; z += 5) {
    for (const x of [-1.1, 1.1]) flow(cuboid(0.16, 0.04, 2, glow('#ffd86b'), x, 0.03), z);
    for (const x of [-4.6, 4.6]) flow(cuboid(0.18, 0.08, 3.6, glow(x < 0 ? '#2de2e6' : '#ff3d7f'), x, 0.05), z);
  }

  const tower = (i, x) => {
    const group = new THREE.Group();
    const height = 4 + ((i * 7) % 8);
    cuboid(3, height, 3, paint(['#35206b', '#4a2378', '#24164f'][i % 3]), 0, height / 2, 0, group);
    for (let y = 1; y < height - 0.5; y += 1.3) {
      for (let k = -1; k <= 1; k += 1) {
        if ((i + k + Math.round(y)) % 3) cuboid(0.45, 0.55, 0.05, glow(i % 2 ? '#ffd86b' : '#8ff3ff'), k * 0.9, y, 1.53, group);
      }
    }
    group.position.x = x;
    scene.add(group);
    return group;
  };
  const palm = (x) => {
    const group = new THREE.Group();
    cuboid(0.3, 3.4, 0.3, paint('#8a5a36'), 0, 1.7, 0, group);
    for (let k = 0; k < 6; k += 1) {
      const leaf = new THREE.Group();
      cuboid(1.6, 0.1, 0.45, paint('#22c58a'), 0.8, 0, 0, leaf);
      leaf.position.y = 3.4;
      leaf.rotation.set(0, (k * Math.PI) / 3, -0.35);
      group.add(leaf);
    }
    group.position.x = x;
    scene.add(group);
    return group;
  };
  let i = 0;
  for (let z = FAR; z < NEAR; z += 8) {
    for (const side of [-1, 1]) {
      flow(tower(i += 1, side * (10 + (i % 3))), z);
      flow(palm(side * 6), z + 4);
    }
  }

  const car = new THREE.Group();
  cuboid(1.5, 0.45, 2.7, paint('#ff3d7f'), 0, 0.55, 0, car);
  cuboid(1.3, 0.4, 1.2, paint('#bfe9ff'), 0, 0.95, 0.15, car);
  // His character rides in the open car.
  const driver = buildPerson(THREE, styleFor('aarav', avatar));
  driver.setPose('sit');
  driver.setMood('happy');
  driver.group.position.set(0, 0.42, 0.45);
  driver.group.rotation.y = Math.PI;
  driver.group.scale.setScalar(0.72);
  car.add(driver.group);
  cuboid(1.5, 0.12, 0.12, glow('#ffd23f'), 0, 0.55, 1.37, car);
  const wheels = [-0.82, 0.82].flatMap((x) => [-0.85, 0.85].map(
    (z) => cuboid(0.25, 0.55, 0.55, paint('#120d26'), x, 0.3, z, car)));
  scene.add(car);

  const stars = [-18, -36, -54].map((z, n) => {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.5), glow('#ffe45c'));
    star.position.set(LANES[(n * 2) % 3], 1, z);
    scene.add(star);
    return star;
  });
  const sparks = Array.from({ length: 14 }, () => cuboid(0.14, 0.14, 0.14, glow('#fff3a0'), 0, -5, 0));
  let burst = 9;
  let lane = 1;
  let hop = 9;
  let look = 0;

  return {
    scene,
    camera,
    resize(aspect) {
      camera.aspect = aspect;
      camera.fov = aspect < 1.6 ? 66 : 52;
      camera.updateProjectionMatrix();
    },
    frame(time, dt) {
      const step = dt * 14;
      for (const node of moving) {
        node.position.z += step;
        if (node.position.z > NEAR) node.position.z -= NEAR - FAR;
      }
      const shift = (LANES[lane] - car.position.x) * Math.min(dt * 7, 1);
      car.position.x += shift;
      car.rotation.y = -shift * 1.6;
      hop += dt;
      car.position.y = hop < 0.5 ? Math.sin((hop / 0.5) * Math.PI) * 0.8 : Math.sin(time * 18) * 0.012;
      for (const wheel of wheels) wheel.rotation.x -= step * 2;
      driver.frame(time, dt);
      driver.group.rotation.y = Math.PI - shift * 6;
      for (const star of stars) {
        star.position.z += step;
        star.rotation.y += dt * 3;
        const caught = Math.abs(star.position.z) < 1.2 && Math.abs(star.position.x - car.position.x) < 1.1;
        if (caught) burst = 0;
        if (caught || star.position.z > NEAR) {
          star.position.set(LANES[Math.floor(Math.random() * 3)], 1, -54);
        }
      }
      burst += dt;
      sparks.forEach((spark, n) => {
        const angle = (n / sparks.length) * Math.PI * 2;
        const out = burst * 6;
        spark.visible = burst < 0.6;
        spark.position.set(car.position.x + Math.cos(angle) * out, 1.2 + Math.sin(angle) * out, 0);
      });
      camera.position.set(car.position.x * 0.35 + look, 3.4, 7);
      camera.lookAt(car.position.x * 0.2, 1.4, -8);
    },
    drag(dx) { look = Math.max(-4, Math.min(4, look - dx * 0.02)); },
    tap(x) {
      const wanted = x < 0.4 ? Math.max(lane - 1, 0) : x > 0.6 ? Math.min(lane + 1, 2) : lane;
      if (wanted === lane) hop = 0;
      lane = wanted;
    },
  };
};
