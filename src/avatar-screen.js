// "Make your character": a turning 3D preview and big buttons for each choice.
import { el, button } from './dom.js';
import { card } from './widgets.js';
import { say } from './i18n.js';
import { AVATAR, AVATAR_KEYS, randomAvatar } from './avatar.js';
import { mount } from './three/stage.js';
import { canDraw3d } from './three/support.js';

const preview = (draft, shown) => (THREE, { buildPerson, styleFor }) => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1.4, 0.5, 40);
  scene.add(new THREE.HemisphereLight('#ffffff', '#5a3a6a', 2.1));
  const sun = new THREE.DirectionalLight('#ffe2b8', 2);
  sun.position.set(3, 6, 5);
  sun.castShadow = true;
  scene.add(sun);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.18, 40), new THREE.MeshStandardMaterial({ color: '#7b2ff7' }));
  stand.position.y = -0.14;
  stand.receiveShadow = true;
  scene.add(stand);
  let person = null;
  let turn = 0;
  let held = false;
  let cheer = 9;
  const dress = () => {
    if (person) scene.remove(person.group);
    person = buildPerson(THREE, styleFor('aarav', draft));
    person.setMood('happy');
    scene.add(person.group);
    cheer = 0;
  };
  dress();
  shown.dress = dress;
  return {
    scene,
    camera,
    resize(aspect) {
      camera.aspect = aspect;
      camera.position.set(0, 1.9, 6.2);
      camera.lookAt(0, 1.15, 0);
      camera.updateProjectionMatrix();
    },
    frame(time, dt) {
      cheer += dt;
      person.setPose(cheer < 1.2 ? 'cheer' : 'stand');
      person.group.rotation.y = held ? turn : Math.sin(time * 0.6) * 0.6;
      person.frame(time, dt);
    },
    drag(dx) { if (!held) turn = person.group.rotation.y; held = true; turn += dx * 0.014; },
    tap() { cheer = 0; },
  };
};

// `ctx.avatarDraft` holds unsaved choices so that switching language keeps them.
export function avatarScreen(ctx) {
  const { lang } = ctx.store.data;
  const draft = ctx.avatarDraft;
  const shown = {};
  const box = el('div', { class: 'hero tall' }, canDraw3d() ? '' : el('p', { class: 'hint' }, say('threeOff', lang)));
  ctx.afterRender(() => {
    let stop = () => {};
    let left = false;
    ctx.onLeave(() => { left = true; stop(); });
    if (!canDraw3d()) return;
    Promise.all([import('./three/person.js'), import('./three/cast.js')]).then(([person, cast]) => {
      if (!left) stop = mount(box, 'avatar', (THREE) => (shown.view = preview(draft, shown)(THREE, { ...person, ...cast })), { shadows: true });
    });
  });

  const redraw = () => {
    for (const node of rows) {
      for (const choice of node.querySelectorAll('[data-value]')) {
        choice.setAttribute('aria-pressed', String(draft[node.dataset.key] === choice.dataset.value));
      }
    }
    shown.dress?.();
    shown.view?.refresh?.();
  };
  const rows = AVATAR_KEYS.map((key) => {
    const colours = AVATAR[key][0].startsWith('#');
    return el('div', { class: 'choice-row', 'data-key': key, role: 'group', 'aria-label': say(`part_${key}`, lang) },
      el('h3', {}, say(`part_${key}`, lang)),
      el('div', { class: colours ? 'swatches' : 'chips' }, AVATAR[key].map((value, i) => button(
        colours ? '' : say(`style_${value}`, lang),
        () => { draft[key] = value; redraw(); },
        colours ? 'swatch' : 'secondary pick',
        {
          'data-value': value,
          'aria-pressed': String(draft[key] === value),
          ...(colours ? { style: `background: ${value}`, 'aria-label': `${say('colour', lang)} ${i + 1}` } : {}),
        }))));
  });

  return [
    box,
    el('p', { class: 'hint' }, say('avatarHint', lang)),
    button(`🎲 ${say('surprise', lang)}`, () => { Object.assign(draft, randomAvatar()); redraw(); }, 'secondary'),
    button(`✓ ${say('save', lang)}`, () => { ctx.store.set({ avatar: { ...draft } }); ctx.goHome(); }),
    card(...rows),
  ];
}
