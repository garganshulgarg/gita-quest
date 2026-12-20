// A rounded, game-style character built from simple shapes. Feet at y = 0,
// facing the camera. Poses move smoothly from one to the next.
import { drawFace, EMOTES } from './face.js';

// Hand positions for each pose, matching the flat artwork (y grows downwards).
const HANDS = {
  stand: [[-24, -34], [24, -34]],
  slump: [[-19, -28], [19, -28]],
  sit: [[-18, -34], [28, -38]],
  cheer: [[-34, -106], [34, -106]],
  reach: [[10, -124], [38, -110]],
  point: [[-23, -34], [50, -62]],
  offer: [[-23, -34], [46, -48]],
};

export function buildPerson(THREE, style) {
  const group = new THREE.Group();
  const materials = new Map();
  const material = (color) => {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.72 }));
    return materials.get(color);
  };
  const add = (geometry, color, parent, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const ball = (radius, color, parent, x, y, z) => add(new THREE.SphereGeometry(radius, 20, 16), color, parent, x, y, z);
  const up = new THREE.Vector3(0, 1, 0);
  // A limb is a tube stretched between two points, with a round joint at the end.
  const limb = (radius, color, parent) => {
    const tube = add(new THREE.CylinderGeometry(radius, radius, 1, 12), color, parent);
    const joint = ball(radius, color, parent);
    return (from, to) => {
      const span = new THREE.Vector3().subVectors(to, from);
      tube.position.copy(from).addScaledVector(span, 0.5);
      tube.scale.y = span.length();
      tube.quaternion.setFromUnitVectors(up, span.normalize());
      joint.position.copy(to);
    };
  };

  const { skin, top, topColour, pants, shoes } = style;
  const body = new THREE.Group();
  group.add(body);
  const torso = add(new THREE.CylinderGeometry(0.25, 0.3, 0.64, 24), topColour, body, 0, 0.98, 0);
  torso.scale.z = 0.78;
  ball(0.27, topColour, body, 0, 1.29, 0).scale.set(1.12, 0.5, 0.82);
  ball(0.29, pants, body, 0, 0.68, 0).scale.set(1, 0.55, 0.8);
  add(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 14), skin, body, 0, 1.42, 0);
  if (top === 'hoodie') {
    add(new THREE.TorusGeometry(0.19, 0.075, 10, 24), topColour, body, 0, 1.37, -0.04).rotation.x = Math.PI / 2.2;
    add(new THREE.BoxGeometry(0.3, 0.17, 0.06), topColour, body, 0, 0.84, 0.23);
    for (const x of [-0.07, 0.07]) add(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), '#ffffff', body, x, 1.18, 0.235);
  } else if (top === 'jacket') {
    add(new THREE.BoxGeometry(0.13, 0.6, 0.04), '#f4f4f8', body, 0, 0.99, 0.215);
    for (const x of [-0.11, 0.11]) add(new THREE.BoxGeometry(0.1, 0.2, 0.05), '#20202c', body, x, 1.23, 0.22).rotation.z = x * 3;
  } else if (top === 'kurta') {
    add(new THREE.CylinderGeometry(0.3, style.flare ?? 0.45, 0.5, 24), topColour, body, 0, 0.56, 0).scale.z = 0.78;
    add(new THREE.BoxGeometry(0.06, 0.5, 0.04), style.trim ?? '#ffd23f', body, 0, 1.03, 0.22);
  } else {
    add(new THREE.BoxGeometry(0.34, 0.1, 0.04), style.trim ?? '#ffffff', body, 0, 1.06, 0.225);
  }

  const sleeve = top === 'tee' ? skin : topColour;
  const arms = [-1, 1].map((side) => ({
    side, upper: limb(0.095, topColour, body), lower: limb(0.078, sleeve, body), hand: ball(0.095, skin, body),
  }));
  const legs = [-1, 1].map((side) => {
    const shoe = new THREE.Group();
    group.add(shoe);
    ball(0.13, shoes, shoe, 0, 0.03, 0.05).scale.set(1, 0.7, 1.45);
    add(new THREE.BoxGeometry(0.25, 0.05, 0.36), '#f4f4f8', shoe, 0, -0.045, 0.05);
    return { side, upper: limb(0.11, pants, group), lower: limb(0.1, pants, group), shoe };
  });

  const head = new THREE.Group();
  head.position.y = 1.82;
  body.add(head);
  ball(0.42, skin, head).scale.set(1, 1.02, 0.96);
  for (const x of [-0.42, 0.42]) ball(0.08, skin, head, x, -0.02, 0);

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.424, 32, 24, Math.PI / 2 - 0.95, 1.9, 0.75, 1.7),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true }));
  face.scale.set(1, 1.02, 0.97);
  head.add(face);
  dress(THREE, style, head, ball, add);

  const bubble = document.createElement('canvas');
  bubble.width = bubble.height = 128;
  const bubbleTexture = new THREE.CanvasTexture(bubble);
  bubbleTexture.colorSpace = THREE.SRGBColorSpace;
  const emote = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTexture }));
  emote.scale.setScalar(0.55);
  group.add(emote);

  const vector = () => new THREE.Vector3();
  const now = { hands: [vector(), vector()], knees: [vector(), vector()], feet: [vector(), vector()], hips: 0, lean: 0 };
  const goal = { hands: [vector(), vector()], knees: [vector(), vector()], feet: [vector(), vector()], hips: 0, lean: 0 };
  let mood = 'calm';
  let pose = 'stand';
  let painted = '';
  let first = true;

  function setPose(name, flip = false) {
    pose = name;
    const hands = HANDS[name].map(([x, y]) => [x * (flip ? -1 : 1), y]);
    if (flip) hands.reverse();
    const sitting = name === 'sit';
    goal.hips = sitting ? -0.4 : name === 'slump' ? -0.05 : 0;
    goal.lean = name === 'slump' ? 0.22 : 0;
    hands.forEach(([x, y], i) => {
      const forward = name === 'offer' || name === 'point' ? (Math.abs(x) > 40 ? 0.34 : 0.1) : 0.14;
      goal.hands[i].set(x / 56 + (i ? 0.08 : -0.08), 1.22 - (y + 60) / 52, forward);
    });
    legs.forEach(({ side }, i) => {
      goal.knees[i].set(side * (sitting ? 0.46 : 0.16), sitting ? 0.16 : 0.34, sitting ? 0.3 : 0.02);
      goal.feet[i].set(side * (sitting ? 0.14 : 0.17), 0.075, sitting ? 0.46 : 0);
    });
  }

  function setMood(name) {
    mood = name;
    const symbol = EMOTES[name];
    emote.visible = Boolean(symbol);
    if (symbol) {
      const pen = bubble.getContext('2d');
      pen.clearRect(0, 0, 128, 128);
      pen.font = '96px system-ui';
      pen.textAlign = 'center';
      pen.textBaseline = 'middle';
      pen.fillText(symbol, 64, 70);
      bubbleTexture.needsUpdate = true;
    }
  }

  // `walk` is 0 when standing still and 1 at full stride.
  function frame(time, dt, { talking = false, walk = 0, hop = 0 } = {}) {
    const ease = first || !dt ? 1 : Math.min(dt * 8, 1);
    first = false;
    for (const key of ['hands', 'knees', 'feet']) now[key].forEach((point, i) => point.lerp(goal[key][i], ease));
    now.hips += (goal.hips - now.hips) * ease;
    now.lean += (goal.lean - now.lean) * ease;

    const breath = Math.sin(time * 2.2) * 0.012;
    body.position.y = now.hips + breath + hop + walk * Math.abs(Math.sin(time * 9)) * 0.06;
    body.rotation.x = now.lean;
    head.rotation.set(pose === 'slump' ? 0.18 : 0, Math.sin(time * 0.8) * 0.08, talking ? Math.sin(time * 7) * 0.05 : mood === 'sleepy' ? 0.16 : 0);

    for (const [i, { side, upper, lower, hand }] of arms.entries()) {
      const shoulder = new THREE.Vector3(side * 0.3, 1.25, 0);
      const end = now.hands[i].clone();
      end.z += walk * Math.sin(time * 9) * 0.25 * side;
      if (mood === 'laugh' || pose === 'cheer') end.y += Math.sin(time * 8 + i) * 0.05;
      const elbow = shoulder.clone().lerp(end, 0.5);
      elbow.x += side * 0.09;
      upper(shoulder, elbow);
      lower(elbow, end);
      hand.position.copy(end);
    }
    for (const [i, { side, upper, lower, shoe }] of legs.entries()) {
      const swing = walk * Math.sin(time * 9) * side;
      const hip = new THREE.Vector3(side * 0.14, 0.66 + now.hips + hop, 0);
      const knee = now.knees[i].clone();
      const foot = now.feet[i].clone();
      knee.z += swing * 0.14;
      foot.z += swing * 0.3;
      foot.y += Math.max(0, swing) * 0.12 + hop;
      knee.y += hop;
      upper(hip, knee);
      lower(knee, foot);
      shoe.position.copy(foot);
    }

    emote.position.set(0.46, 2.45 + body.position.y + Math.sin(time * 3) * 0.05, 0.2);
    const blink = (time + style.size * 7) % 3.7 < 0.12;
    const open = talking && Math.sin(time * 17) > -0.1;
    const state = `${mood}:${blink}:${open}`;
    if (state !== painted) {
      painted = state;
      drawFace(context, { mood, blink, open });
      texture.needsUpdate = true;
    }
  }

  group.scale.setScalar(style.size);
  setPose('stand');
  setMood('calm');
  return { group, setPose, setMood, frame };
}

// Hair and the things worn on the head.
function dress(THREE, { hair, hairColour, extra, extraColour, bindi, moustache }, head, ball, add) {
  const dome = (radius, sweep, tilt) => {
    const cap = add(new THREE.SphereGeometry(radius, 28, 16, 0, Math.PI * 2, 0, sweep), hairColour, head, 0, 0.02, -0.02);
    cap.rotation.x = tilt;
    return cap;
  };
  if (hair === 'buzz') dome(0.432, 1.15, -0.35);
  else if (hair === 'sides') for (const x of [-0.36, 0.36]) ball(0.17, hairColour, head, x, 0.06, -0.1);
  else dome(0.452, 1.3, -0.42);
  if (hair === 'swoop') ball(0.2, hairColour, head, 0.1, 0.36, 0.2).scale.set(1.5, 0.65, 1);
  if (hair === 'spiky') {
    for (let i = -2; i <= 2; i += 1) {
      for (const z of [-0.12, 0.14]) add(new THREE.ConeGeometry(0.1, 0.26, 8), hairColour, head, i * 0.14, 0.46 - Math.abs(i) * 0.05, z).rotation.z = -i * 0.28;
    }
  }
  if (hair === 'curly') {
    for (let i = 0; i < 18; i += 1) {
      const angle = i * 2.4;
      const radius = 0.34 * Math.sqrt(i / 18);
      ball(0.13, hairColour, head, Math.cos(angle) * radius, 0.43 - radius * 0.35, Math.sin(angle) * radius);
    }
  }
  if (hair === 'bun') ball(0.19, hairColour, head, 0, 0.42, -0.22);
  if (hair === 'long' || hair === 'pigtails') {
    if (hair === 'long') ball(0.36, hairColour, head, 0, -0.14, -0.22).scale.set(1.15, 1.35, 0.6);
    else for (const x of [-0.52, 0.52]) { ball(0.18, hairColour, head, x, 0.02, -0.06); ball(0.07, '#ffd23f', head, x * 0.82, 0.14, 0); }
  }
  if (extra === 'cap') {
    const colour = extraColour ?? '#e5484d';
    add(new THREE.SphereGeometry(0.47, 28, 14, 0, Math.PI * 2, 0, 1), colour, head, 0, 0.09, -0.02).rotation.x = -0.3;
    add(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20), colour, head, 0, 0.34, 0.39).scale.z = 1.1;
  }
  if (extra === 'shades' || extra === 'glasses') {
    const lens = extra === 'shades' ? '#14141f' : '#bfe9ff';
    for (const x of [-0.15, 0.15]) {
      // Shades sit on the forehead so his eyes and feelings stay visible.
      const y = extra === 'shades' ? 0.24 : 0.01;
      const z = extra === 'shades' ? 0.39 : 0.43;
      add(new THREE.TorusGeometry(0.105, 0.018, 8, 20), '#20202c', head, x, y, z);
      if (extra === 'shades') add(new THREE.CircleGeometry(0.1, 20), lens, head, x, y, z + 0.002);
    }
    add(new THREE.BoxGeometry(0.1, 0.02, 0.02), '#20202c', head, 0, extra === 'shades' ? 0.25 : 0.02, 0.43);
  }
  if (extra === 'headphones') {
    add(new THREE.TorusGeometry(0.47, 0.04, 8, 32, Math.PI), '#20202c', head, 0, 0.03, 0);
    for (const x of [-0.46, 0.46]) ball(0.15, '#2de2e6', head, x, 0, 0).scale.x = 0.6;
  }
  if (bindi) ball(0.025, '#c0262c', head, 0, 0.14, 0.41);
  if (moustache) add(new THREE.BoxGeometry(0.24, 0.05, 0.05), '#eeeef2', head, 0, -0.11, 0.41);
}
