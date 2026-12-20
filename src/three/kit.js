// Small shared builders for the 3D story places.
export function tools(THREE, group) {
  const materials = new Map();
  const material = (color, glow = false) => {
    const key = `${color}:${glow}`;
    if (!materials.has(key)) {
      materials.set(key, glow ? new THREE.MeshBasicMaterial({ color })
        : new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
    }
    return materials.get(key);
  };
  const add = (geometry, color, x, y, z, { glow = false, parent = group } = {}) => {
    const mesh = new THREE.Mesh(geometry, material(color, glow));
    mesh.position.set(x, y, z);
    mesh.castShadow = !glow;
    mesh.receiveShadow = !glow;
    parent.add(mesh);
    return mesh;
  };
  return {
    add,
    box: (w, h, d, color, x, y, z, options) => add(new THREE.BoxGeometry(w, h, d), color, x, y, z, options),
    ball: (r, color, x, y, z, options) => add(new THREE.SphereGeometry(r, 18, 14), color, x, y, z, options),
    tube: (r, h, color, x, y, z, options) => add(new THREE.CylinderGeometry(r, r, h, 16), color, x, y, z, options),
  };
}

// The flat artwork is 400 wide with the floor at 215: the same spot in 3D.
export const worldX = (x) => (x - 200) / 50;
export const worldY = (y) => (215 - y) / 50;
