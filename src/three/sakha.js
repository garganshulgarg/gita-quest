// Sakha, the guide: a glowing, floating peacock feather with a friendly face.
import { drawFeather } from '../feather.js';

export function featherSprite(THREE, height) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 512;
  drawFeather(canvas.getContext('2d'), 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(height * 0.625, height),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
}

export function buildSakha(THREE) {
  const group = new THREE.Group();
  const feather = featherSprite(THREE, 2.7);
  group.add(feather);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(0.95, 40),
    new THREE.MeshBasicMaterial({ color: '#ffe08a', transparent: true, opacity: 0.16, depthWrite: false }));
  halo.position.set(0, 0.55, -0.05);
  group.add(halo);
  const sparks = Array.from({ length: 10 }, () => {
    const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.05), new THREE.MeshBasicMaterial({ color: '#fff3a0' }));
    group.add(spark);
    return spark;
  });
  return {
    group,
    setPose() {},
    setMood() {},
    frame(time, dt, { talking = false } = {}) {
      feather.position.y = 1.5 + Math.sin(time * 1.6) * 0.12;
      feather.rotation.z = Math.sin(time * 1.1) * 0.08 + (talking ? Math.sin(time * 9) * 0.04 : 0);
      halo.position.y = feather.position.y + 0.55;
      halo.scale.setScalar(1 + Math.sin(time * (talking ? 9 : 2)) * 0.07);
      sparks.forEach((spark, i) => {
        const angle = time * 0.8 + (i / sparks.length) * Math.PI * 2;
        spark.position.set(Math.cos(angle) * 1.1, 1.8 + Math.sin(angle * 2 + i) * 0.6, Math.sin(angle) * 0.5);
      });
    },
  };
}
