// Turns a story scene into a still 3D picture, using one shared renderer.
const cache = new Map();
let queue = Promise.resolve();
let renderer = null;

export function snapshot(data, avatar) {
  const key = JSON.stringify([data, avatar]);
  if (!cache.has(key)) {
    const job = queue.then(async () => {
      // Let the page breathe between pictures.
      await new Promise((resolve) => setTimeout(resolve));
      const [THREE, { storyView }, { release }] = await Promise.all(
        [import('../vendor/three.module.min.js'), import('./story.js'), import('./stage.js')]);
      if (!renderer) {
        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.shadowMap.enabled = true;
        renderer.setSize(560, 350, false);
      }
      const view = storyView(THREE, avatar);
      view.show(data);
      view.resize(1.6);
      view.frame(1, 0);
      renderer.render(view.scene, view.camera);
      const url = renderer.domElement.toDataURL('image/jpeg', 0.86);
      release(view.scene);
      view.scene.background?.dispose();
      return url;
    });
    queue = job.catch(() => cache.delete(key));
    cache.set(key, job);
  }
  return cache.get(key);
}
