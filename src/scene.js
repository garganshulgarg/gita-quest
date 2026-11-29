import { characterArt } from './art.js';
import { WIDTH, HEIGHT, FLOOR, backgroundArt, propArt } from './scenery.js';

const NS = 'http://www.w3.org/2000/svg';
let count = 0;

const layer = (parent, name) => {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', name);
  parent.appendChild(g);
  return g;
};

// Keeps characters on stage between beats so they glide instead of jumping.
export function createScene() {
  const uid = `sky-${count += 1}`;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${WIDTH} ${HEIGHT}`);
  svg.setAttribute('class', 'scene');
  svg.setAttribute('aria-hidden', 'true');
  const back = layer(svg, 'back');
  const cast = layer(svg, 'cast');
  const front = layer(svg, 'front');
  const actors = new Map();
  let backKey = '';

  function show({ place, time, actors: wanted, prop }) {
    if (backKey !== `${place}:${time}`) {
      backKey = `${place}:${time}`;
      back.innerHTML = backgroundArt(place, time, uid);
    }
    const present = new Set(wanted.map((a) => a.who));
    for (const [who, node] of actors) {
      if (!present.has(who)) {
        node.outer.remove();
        actors.delete(who);
      }
    }
    for (const { who, x, mood, pose, flip } of wanted) {
      let node = actors.get(who);
      if (!node) {
        const outer = layer(cast, 'actor');
        node = { outer, inner: layer(outer, 'turn'), key: '' };
        actors.set(who, node);
      }
      node.outer.style.transform = `translate(${x}px, ${FLOOR}px)`;
      node.inner.setAttribute('transform', flip ? 'scale(-1 1)' : 'scale(1 1)');
      if (node.key !== `${mood}:${pose}`) {
        node.key = `${mood}:${pose}`;
        node.inner.innerHTML = characterArt(who, mood, pose);
      }
    }
    front.innerHTML = prop ? propArt(prop) : '';
  }

  return { element: svg, show };
}
