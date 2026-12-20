// Swaps the flat story artwork for 3D in Sunset City. The flat artwork stays
// underneath, so it still shows wherever 3D is not available.
import { createScene } from './scene.js';
import { canDraw3d } from './three/support.js';
import { snapshot } from './three/snapshot.js';
import { mount } from './three/stage.js';
import { el } from './dom.js';

let cast = { on: false, avatar: {} };
export const setCast = (look, avatar) => { cast = { on: look === 'city', avatar }; };
const enabled = () => cast.on && canDraw3d();

export function picture(data) {
  const flat = createScene();
  flat.show(data);
  if (!enabled()) return flat.element;
  const holder = el('div', { class: 'shot' }, flat.element);
  snapshot(data, cast.avatar).then((url) => {
    holder.replaceChildren(el('img', { class: 'scene', src: url, alt: '' }));
  }).catch(() => { /* the flat picture stays */ });
  return holder;
}

// The moving scene used while a story plays.
export function storyScene(ctx) {
  const flat = createScene();
  if (!enabled()) return { element: flat.element, show: flat.show, talk() {} };
  const element = el('div', { class: 'shot stage3d' }, flat.element);
  let view = null;
  let latest = null;
  let speaker = null;
  const { avatar } = cast;
  ctx.afterRender(() => {
    let stop = () => {};
    let left = false;
    ctx.onLeave(() => { left = true; stop(); });
    import('./three/story.js').then(({ storyView }) => {
      if (left) return;
      stop = mount(element, 'story', (THREE) => {
        view = storyView(THREE, avatar);
        if (latest) view.show(latest);
        view.talk(speaker);
        return view;
      }, { shadows: true });
    }).catch(() => { /* the flat picture stays */ });
  });
  return {
    element,
    show(data) { latest = data; flat.show(data); view?.show(data); view?.refresh?.(); },
    talk(who) { speaker = who; view?.talk(who); },
  };
}
