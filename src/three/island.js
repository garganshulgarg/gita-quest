// Block World header: a floating island with Sakha's peacock feather.
// Drag to spin it; tap to send a wave through the blocks.
export const island = (THREE) => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 2, 1, 100);
  scene.add(new THREE.HemisphereLight('#ffffff', '#6a4a8a', 2.2));
  const sun = new THREE.DirectionalLight('#fff1d0', 1.6);
  sun.position.set(5, 9, 6);
  scene.add(sun);

  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const materials = new Map();
  const block = (color, x, y, z, parent, size = 1) => {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    const mesh = new THREE.Mesh(geometry, materials.get(color));
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(size);
    parent.add(mesh);
    return mesh;
  };

  const land = new THREE.Group();
  scene.add(land);
  const tops = [];
  for (let x = -4; x <= 4; x += 1) {
    for (let z = -3; z <= 3; z += 1) {
      const edge = Math.hypot(x / 4.6, z / 3.6);
      if (edge > 1) continue;
      tops.push({ mesh: block((x + z) % 2 ? '#5cbb4f' : '#52ad47', x, 0, z, land), x, z });
      for (let y = 1; y <= Math.round((1 - edge) * 4); y += 1) block(y > 1 ? '#9aa3ad' : '#8b5a34', x, -y, z, land);
    }
  }
  for (let y = 1; y <= 3; y += 1) block('#7a4f2c', -2.6, y, -1, land, 0.7);
  for (const [x, y, z] of [[0, 4, 0], [1, 3.6, 0], [-1, 3.6, 0], [0, 3.6, 1], [0, 3.6, -1], [0, 4.8, 0]]) {
    block(y > 4 ? '#4fae52' : '#3f9a45', -2.6 + x, y, -1 + z, land, 1.1);
  }
  [[-1, 0.8, 1], [1, 0.8, 0.8], [0.4, 0.8, -1.6]].forEach(([x, y, z]) => block('#ffb627', x, y, z, land, 0.45));

  const feather = new THREE.Group();
  const rings = [[0.36, '#23306e'], [0.58, '#1c8fb8'], [0.8, '#e8b53a'], [1.05, '#1f9d6b']];
  for (let row = -6; row <= 5; row += 1) {
    for (let col = -5; col <= 4; col += 1) {
      const distance = Math.hypot((col + 0.5) / 4.5, (row + 0.5) / 5.75);
      const ring = rings.find(([limit]) => distance <= limit);
      if (ring) block(ring[1], (col + 0.5) * 0.26, -(row + 0.5) * 0.26, 0, feather, 0.26);
    }
  }
  feather.position.set(1.8, 3.2, 0);
  land.add(feather);

  const floaters = Array.from({ length: 16 }, (_, i) => block(['#ffffff', '#ffcf33', '#8fd8ff', '#ff7eb6'][i % 4], 0, 0, 0, scene, 0.3));

  let spin = 0;
  let speed = 0.25;
  let wave = 9;
  return {
    scene,
    camera,
    resize(aspect) {
      camera.aspect = aspect;
      const distance = Math.max(16, 23 / aspect);
      camera.position.set(0, distance * 0.36, distance);
      camera.lookAt(0, 0.8, 0);
      camera.updateProjectionMatrix();
    },
    frame(time, dt) {
      spin += dt * speed;
      speed += (0.25 - speed) * Math.min(dt * 2, 1);
      land.rotation.y = spin;
      land.position.y = Math.sin(time * 1.3) * 0.2;
      feather.rotation.y = -spin + Math.sin(time) * 0.4;
      wave += dt;
      for (const { mesh, x, z } of tops) {
        const lag = wave - Math.hypot(x, z) * 0.1;
        mesh.position.y = lag > 0 && lag < 0.5 ? Math.sin((lag / 0.5) * Math.PI) * 0.7 : 0;
      }
      floaters.forEach((cube, i) => {
        const angle = i * 0.4 + time * 0.15;
        cube.position.set(Math.cos(angle) * (6 + (i % 3)), 1 + Math.sin(time + i) * 0.5 + (i % 4), Math.sin(angle) * 5);
        cube.rotation.set(time + i, time * 0.7, 0);
      });
    },
    drag(dx) { spin += dx * 0.01; speed = 0; },
    tap() { wave = 0; speed = 2.5; },
  };
};
