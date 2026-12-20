// One story scene in 3D: the place, the characters and a slowly moving camera.
import { buildPlace, SKY } from './sets.js';
import { buildProp } from './props.js';
import { buildPerson } from './person.js';
import { buildSakha } from './sakha.js';
import { styleFor } from './cast.js';
import { worldX } from './kit.js';
import { release } from './stage.js';

export function storyView(THREE, avatar) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1.6, 0.5, 80);
  const hemisphere = new THREE.HemisphereLight('#ffffff', '#7a5a7a', 2.2);
  const sun = new THREE.DirectionalLight('#ffe2b8', 2);
  sun.position.set(3, 7, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 6, bottom: -3 });
  sun.shadow.camera.updateProjectionMatrix();
  const rim = new THREE.DirectionalLight('#ff5fa2', 1.1);
  rim.position.set(-6, 3, -2);
  scene.add(hemisphere, sun, rim);

  const sky = document.createElement('canvas');
  sky.width = 4;
  sky.height = 128;
  const backdrop = new THREE.CanvasTexture(sky);
  backdrop.colorSpace = THREE.SRGBColorSpace;
  scene.background = backdrop;

  const actors = new Map();
  let place = null;
  let placeKey = '';
  let prop = null;
  let propName = null;
  let half = 3.5; // half the width the camera frames
  let halfWanted = 3.5;
  let lens = 1.6;
  let focus = 0;
  let wanted = 0;
  let since = 0;
  let side = 1;
  let orbit = 0;
  let hop = 9;
  let talker = null;
  let first = true;

  function paintSky(time) {
    const context = sky.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, 0, 128);
    SKY[time].forEach((colour, i) => gradient.addColorStop(i, colour));
    context.fillStyle = gradient;
    context.fillRect(0, 0, 4, 128);
    backdrop.needsUpdate = true;
  }

  function show({ place: name, time, actors: cast, prop: object }) {
    const moved = placeKey !== `${name}:${time}`;
    if (moved) {
      placeKey = `${name}:${time}`;
      if (place) { scene.remove(place); release(place); }
      place = buildPlace(THREE, name, time);
      scene.add(place);
      paintSky(name === 'sky' ? 'night' : time);
      sun.intensity = time === 'night' ? 1.1 : 2;
      hemisphere.intensity = time === 'night' ? 1.5 : 2.2;
    }
    if (object !== propName) {
      if (prop) { scene.remove(prop.group); release(prop.group); }
      propName = object;
      prop = object ? buildProp(THREE, object) : null;
      if (prop) scene.add(prop.group);
    }
    const present = new Set(cast.map((actor) => actor.who));
    for (const [who, actor] of actors) {
      if (!present.has(who)) { scene.remove(actor.person.group); release(actor.person.group); actors.delete(who); }
    }
    const middle = cast.reduce((sum, a) => sum + worldX(a.x), 0) / (cast.length || 1);
    for (const { who, x, mood, pose, flip } of cast) {
      let actor = actors.get(who);
      const target = worldX(x);
      if (!actor) {
        const person = who === 'sakha' ? buildSakha(THREE) : buildPerson(THREE, styleFor(who, avatar));
        // Someone new walks in from the side, unless the whole scene is new.
        actor = { person, x: first || moved ? target : target + (target < 0 ? -2.5 : 2.5) };
        actors.set(who, actor);
        scene.add(person.group);
      }
      actor.target = target;
      actor.facing = cast.length > 1 ? Math.max(-0.55, Math.min(0.55, (middle - target) * 0.5)) : 0;
      // On the bed, the hero sits up on the mattress.
      actor.lift = object === 'bed' && target < 0 && pose === 'sit' ? 0.42 : 0;
      actor.person.setPose(pose, flip);
      actor.person.setMood(mood);
    }
    // Frame the characters closely, stepping back for things that fly or spread out.
    const reach = Math.max(...cast.map((a) => Math.abs(worldX(a.x) - middle)), 0);
    const roomy = /^(ball|kite-flying)/.test(object ?? '') || name === 'school';
    halfWanted = Math.min(4.1, Math.max(reach + 1.25, roomy ? 3.6 : 2.65));
    wanted = middle * 0.85;
    if (first) { focus = wanted; half = halfWanted; }
    first = false;
    since = 0;
    side = -side;
  }

  return {
    scene,
    camera,
    show,
    talk(who) { talker = who; },
    resize(aspect) {
      camera.aspect = aspect;
      lens = Math.min(aspect, 1.9);
      camera.updateProjectionMatrix();
    },
    frame(time, dt) {
      since += dt;
      hop += dt;
      const jump = hop < 0.5 ? Math.sin((hop / 0.5) * Math.PI) * 0.35 : 0;
      for (const [who, actor] of actors) {
        const gap = actor.target - actor.x;
        const step = dt ? Math.sign(gap) * Math.min(Math.abs(gap), dt * 2.4) : gap;
        actor.x += step;
        const walk = dt && Math.abs(gap) > 0.08 ? 1 : 0;
        actor.person.group.position.set(actor.x, actor.lift, 0);
        actor.person.group.rotation.y = walk ? Math.sign(gap) * 1.1 : actor.facing;
        actor.person.frame(time, dt, { walk, hop: jump, talking: talker === who });
      }
      prop?.frame(time, dt ? since : 100);
      // Each new line starts a little to one side and glides in, like a film shot.
      const settle = dt ? Math.min(since / 2.5, 1) : 1;
      const eased = 1 - (1 - settle) ** 3;
      focus += (wanted - focus) * (dt ? Math.min(dt * 2.5, 1) : 1);
      const angle = orbit + side * (1 - eased) * 0.14 + Math.sin(time * 0.25) * 0.025;
      half += (halfWanted - half) * (dt ? Math.min(dt * 2.5, 1) : 1);
      const far = (half / (Math.tan((camera.fov * Math.PI) / 360) * lens)) * (1.08 - eased * 0.08 - Math.min(since / 20, 0.05));
      camera.position.set(focus + Math.sin(angle) * far, 2.25, Math.cos(angle) * far);
      camera.lookAt(focus, 1.4, 0);
    },
    drag(dx) { orbit = Math.max(-0.6, Math.min(0.6, orbit - dx * 0.006)); },
    tap() { hop = 0; },
  };
}
