// The peacock feather as a page element.
import { el } from './dom.js';
import { featherSvg } from './feather.js';

export function feather(style = '') {
  const node = el('span', { class: style, 'aria-hidden': 'true' });
  node.innerHTML = featherSvg();
  return node;
}
