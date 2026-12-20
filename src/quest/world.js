// The playable city: the child's character, the car, the people with problems.
import { buildPerson } from '../three/person.js';
import { styleFor } from '../three/cast.js';
import { randomAvatar } from '../avatar.js';
import { tools } from '../three/kit.js';
import { buildTown, emojiSprite } from './town.js';
import { SPOTS, STARS, BODY, move, route, heading as toward } from './map.js';

const SPEED = { walk: 6.5, car: 12 };
const SKIES = ['#9fdcff', '#63c2ff', '#ffc48a', '#e08ac0', '#6a5ab0'];
const CAR_COLOURS = ['#ff3d7f', '#2de2e6', '#7b2ff7', '#ffcf33'];

// `session` is shared with the page: position, input and whether a card is open.
export function cityWorld(THREE, { avatar, session, onArrive, onStar, onTick }) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKIES[0]);
  scene.fog = new THREE.Fog(SKIES[0], 35, 75);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 140);
  scene.add(new THREE.HemisphereLight('#ffffff', '#6a5a7a', 2.3));
  const sun = new THREE.DirectionalLight('#ffe2b8', 1.7);
  sun.position.set(8, 16, 10);
  scene.add(sun);
  scene.add(buildTown(THREE));

  const shadow = () => {
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20),
      new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.25, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.04;
    return disc;
  };
  const character = (style) => {
    const person = buildPerson(THREE, style);
    person.group.add(shadow());
    scene.add(person.group);
    return person;
  };

  const hero = character(styleFor('aarav', avatar));
  const car = new THREE.Group();
  const { box, tube } = tools(THREE, car);
  const paint = box(1.8, 0.55, 3.2, CAR_COLOURS[0], 0, 0.65, 0);
  paint.material = paint.material.clone();
  box(1.6, 0.45, 0.12, '#bfe9ff', 0, 1.15, 0.75);
  box(1.82, 0.16, 0.12, '#fff3a0', 0, 0.68, 1.62, { glow: true });
  for (const x of [-0.95, 0.95]) for (const z of [-1, 1]) tube(0.36, 0.3, '#14121f', x, 0.36, z).rotation.z = Math.PI / 2;
  scene.add(car);
  const driver = buildPerson(THREE, styleFor('aarav', avatar));
  driver.setPose('sit');
  driver.setMood('happy');
  driver.group.position.set(0, 0.55, -0.2);
  driver.group.scale.setScalar(0.85);
  car.add(driver.group);

  // A few neighbours strolling the pavements.
  let seed = 7;
  const random = () => { seed = (seed * 137 + 41) % 1009; return seed / 1009; };
  const walkers = [[-5.7, -20, 20], [5.7, 18, -18], [-12.3, -22, 4], [12.3, 6, 24]].map(([x, from, to], i) => {
    const person = character({ ...randomAvatar(random), size: 0.95 });
    return { person, x, from, to, t: i * 0.27 };
  });

  const stars = STARS.map(({ id, x, z }) => {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), new THREE.MeshBasicMaterial({ color: '#ffe45c' }));
    star.position.set(x, 1.1, z);
    scene.add(star);
    return { id, star };
  });

  const beacon = new THREE.Group();
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 7, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
  pillar.position.y = 3.5;
  const mark = emojiSprite(THREE, '❗', 1.6);
  beacon.add(pillar, mark);
  scene.add(beacon);

  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.1, 4), new THREE.MeshBasicMaterial({ color: '#ffd23f' }));
  arrow.scale.z = 0.3;
  scene.add(arrow);

  const people = new Map();
  let target = null;
  let path = [];
  let pathAge = 9;
  let heading = 0;
  let aspect = 1;
  const look = new THREE.Vector3(session.pos.x, 1, session.pos.z);
  const wanted = new THREE.Vector3();
  camera.position.set(session.pos.x, 12, session.pos.z + 13);

  return {
    scene,
    camera,
    // `shown` are the people on the streets; `next` is the problem to walk to.
    update({ shown, next, sky, rank, collected }) {
      for (const [id, entry] of people) {
        if (!shown.some((h) => h.id === id)) { scene.remove(entry.person.group); people.delete(id); }
      }
      const perSpot = new Map();
      for (const item of shown) perSpot.set(item.spot, item);
      for (const item of shown) {
        if (perSpot.get(item.spot) !== item) continue;
        if (!people.has(item.id)) {
          const person = character(styleFor(item.who, avatar));
          person.group.position.set(SPOTS[item.spot].x, 0, SPOTS[item.spot].z);
          people.set(item.id, { person });
        }
        const entry = people.get(item.id);
        entry.waiting = item.id === next?.id;
        entry.person.setMood(entry.waiting ? 'sad' : 'happy');
        entry.person.setPose(entry.waiting ? 'stand' : 'cheer');
      }
      target = next;
      pathAge = 9;
      beacon.visible = Boolean(next);
      if (next) beacon.position.set(SPOTS[next.spot].x, 0, SPOTS[next.spot].z);
      scene.background.set(SKIES[sky]);
      scene.fog.color.set(SKIES[sky]);
      paint.material.color.set(CAR_COLOURS[rank]);
      for (const { id, star } of stars) star.visible = !collected.includes(id);
    },
    resize(value) {
      aspect = value;
      camera.aspect = value;
      camera.updateProjectionMatrix();
    },
    frame(time, dt) {
      const { pos, input, open, inCar } = session;
      const spot = target && SPOTS[target.spot];
      pathAge += dt;
      const body = inCar ? BODY.car : BODY.walk;
      if (spot && pathAge > 0.4) { path = route(pos, spot, body); pathAge = 0; }
      const onward = toward(pos, path);

      let { x: vx, z: vz } = input;
      if (Math.hypot(vx, vz) > 0.15) session.auto = false;
      else if (session.auto) ({ x: vx, z: vz } = onward);
      const push = open ? 0 : Math.min(Math.hypot(vx, vz), 1);
      if (push > 0.15) {
        const speed = (inCar ? SPEED.car : SPEED.walk) * dt * push;
        const length = Math.hypot(vx, vz);
        Object.assign(pos, move(pos, (vx / length) * speed, (vz / length) * speed, body.radius));
        heading = Math.atan2(vx, vz);
      }
      const walking = push > 0.15 ? 1 : 0;

      hero.group.visible = !inCar;
      driver.group.visible = inCar;
      if (!inCar) {
        session.car ??= { x: pos.x + 4, z: pos.z };
        hero.group.position.set(pos.x, 0, pos.z);
      } else {
        session.car = { x: pos.x, z: pos.z };
      }
      car.position.set(session.car.x, 0, session.car.z);
      const turn = (node) => { node.rotation.y += Math.atan2(Math.sin(heading - node.rotation.y), Math.cos(heading - node.rotation.y)) * Math.min(dt * 10, 1); };
      turn(inCar ? car : hero.group);
      hero.setPose(open === 'happy' ? 'cheer' : 'stand');
      hero.setMood(open === 'sad' ? 'sad' : 'happy');
      hero.frame(time, dt, { walk: walking });
      if (inCar) driver.frame(time, dt);

      for (const { id, person } of [...people].map(([key, value]) => ({ id: key, ...value }))) {
        const node = person.group;
        const near = Math.hypot(pos.x - node.position.x, pos.z - node.position.z) < 9;
        node.rotation.y = near ? Math.atan2(pos.x - node.position.x, pos.z - node.position.z) : 0;
        person.frame(time, dt, { talking: Boolean(open) && people.get(id).waiting });
      }
      for (const walker of walkers) {
        walker.t = (walker.t + dt / 22) % 2;
        const forward = walker.t < 1;
        const along = forward ? walker.t : 2 - walker.t;
        walker.person.group.position.set(walker.x, 0, walker.from + (walker.to - walker.from) * along);
        walker.person.group.rotation.y = (walker.to > walker.from) === forward ? 0 : Math.PI;
        walker.person.frame(time, dt, { walk: 1 });
      }
      for (const { id, star } of stars) {
        star.rotation.y += dt * 2.5;
        if (star.visible && Math.hypot(pos.x - star.position.x, pos.z - star.position.z) < 1.5) {
          star.visible = false;
          onStar(id);
        }
      }

      mark.position.y = 4.4 + Math.sin(time * 4) * 0.25;
      pillar.material.opacity = 0.18 + Math.sin(time * 3) * 0.07;
      const far = spot && Math.hypot(spot.x - pos.x, spot.z - pos.z) > 4;
      arrow.visible = Boolean(far && path.length && !open);
      if (arrow.visible) {
        const step = path[Math.min(2, path.length - 1)];
        const angle = Math.atan2(step.x - pos.x, step.z - pos.z);
        arrow.position.set(pos.x + Math.sin(angle) * 2, 0.5 + Math.sin(time * 5) * 0.1, pos.z + Math.cos(angle) * 2);
        arrow.rotation.set(Math.PI / 2, 0, -angle);
      }
      if (spot && !open && Math.hypot(spot.x - pos.x, spot.z - pos.z) < body.reach) {
        session.auto = false;
        onArrive();
      }

      // Close-up while talking; otherwise follow from above and behind.
      const close = Boolean(open) && spot;
      const portrait = Math.max(1, 1 / aspect);
      // Look a little south while a card is up, so the two characters show above it.
      // On a wide screen the card sits on the right, so frame the pair on the left instead.
      const wide = aspect > 1.3;
      wanted.set(close ? (pos.x + spot.x) / 2 + (wide ? 4.6 : 0) : pos.x, close ? 0 : 1,
        close ? (pos.z + spot.z) / 2 + (wide ? 0.5 : 3.4) : pos.z);
      const ease = dt ? Math.min(dt * 4, 1) : 1;
      look.lerp(wanted, ease);
      // Steep enough that buildings in front never hide the player.
      const height = close ? 9 : 16 * Math.min(portrait, 1.25);
      const back = close ? 7.5 * Math.min(portrait, 1.25) : 9.5 * Math.min(portrait, 1.25);
      camera.position.lerp(wanted.set(look.x, look.y + height, look.z + back), ease);
      camera.lookAt(look);
      onTick();
    },
  };
}
