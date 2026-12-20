// Runs one small three.js scene inside a box on the page. If three.js or WebGL
// is not available, whatever the box already shows simply stays.
import { canDraw3d } from './support.js';

const renderers = new Map(); // one per slot, reused so phones do not run out of 3D contexts

export function release(scene) {
  scene.traverse((node) => {
    node.geometry?.dispose();
    for (const material of [node.material].flat()) {
      material?.map?.dispose();
      material?.dispose();
    }
  });
}

// `build(THREE)` returns { scene, camera, resize, frame, drag, tap }.
export function mount(box, slot, build, { shadows = false, animate = false } = {}) {
  let stopped = false;
  let cleanup = () => {};
  if (!canDraw3d()) return () => {};

  import('../vendor/three.module.min.js').then((THREE) => {
    if (stopped) return;
    let renderer = renderers.get(slot);
    if (!renderer) {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.shadowMap.enabled = shadows;
      renderers.set(slot, renderer);
    }
    const view = build(THREE);
    const canvas = renderer.domElement;
    canvas.className = 'three';
    canvas.setAttribute('aria-hidden', 'true');
    box.replaceChildren(canvas);
    box.classList.add('live');

    // A game has to keep moving even when less motion is asked for.
    const still = !animate && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let time = still ? 100 : 0;
    let last = null;
    const draw = () => renderer.render(view.scene, view.camera);
    const tick = (now) => {
      const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      view.frame(time, dt);
      draw();
    };
    const refresh = () => { if (still) { view.frame(time, 0); draw(); } };
    view.refresh = refresh;

    const sizes = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = box;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      view.resize(width / height);
      view.frame(time, 0);
      draw();
    });
    sizes.observe(box);

    // Only animate while the scene is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      last = null;
      renderer.setAnimationLoop(!still && entry.isIntersecting ? tick : null);
    });
    seen.observe(box);

    let start = null;
    let previous = 0;
    canvas.onpointerdown = (event) => {
      start = previous = event.clientX;
      canvas.setPointerCapture(event.pointerId); // so a drag still ends if it leaves the picture
    };
    canvas.onpointermove = (event) => {
      if (start === null) return;
      view.drag?.(event.clientX - previous);
      previous = event.clientX;
      refresh();
    };
    canvas.onpointerup = (event) => {
      if (start !== null && Math.abs(event.clientX - start) < 8) {
        const { left, width } = canvas.getBoundingClientRect();
        view.tap?.((event.clientX - left) / width);
        refresh();
      }
      start = null;
    };
    canvas.onpointercancel = () => { start = null; };

    cleanup = () => {
      renderer.setAnimationLoop(null);
      sizes.disconnect();
      seen.disconnect();
      release(view.scene);
    };
  }).catch((error) => console.warn('3D is unavailable, showing flat pictures.', error));

  return () => { stopped = true; cleanup(); };
}
