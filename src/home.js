import { el, button } from './dom.js';
import { picture, card } from './widgets.js';
import { say, fill } from './i18n.js';
import { nameFor } from './profile.js';
import { worldArt } from './scenery.js';
import { BLUEPRINT, earnedBlocks } from './game.js';
import { THEMES } from './episodes/index.js';
import { LOOKS, LOOK_ICONS } from './look.js';
import { celebrate } from './effects.js';
import { feather } from './feather-icon.js';
import { canDraw3d } from './three/support.js';
import { mount } from './three/stage.js';
import { house } from './three/house.js';
import { cityDrive } from './three/city.js';
import { island } from './three/island.js';

const THEME_ICONS = { routine: '⏰', self: '💭', friends: '🧑‍🤝‍🧑', conflict: '🤝', family: '🏡' };

// A heading that uses the child's name once one has been added.
export function titled(ctx, plain, named) {
  const { lang } = ctx.store.data;
  const name = nameFor(ctx.store.data, lang);
  return name ? fill(named, lang, name) : say(plain, lang);
}

// Puts a 3D scene into a box once the box is on the page, and stops it on leaving.
function live(ctx, box, slot, build) {
  ctx.afterRender(() => ctx.onLeave(mount(box, slot, build)));
  return box;
}

function heroCard(ctx) {
  const { lang, look } = ctx.store.data;
  const city = look === 'city';
  const box = el('div', { class: 'hero', 'aria-hidden': 'true' }, city ? '🚗' : feather('big-feather'));
  return [button(`🎮 ${say('playQuest', lang)}`, ctx.openQuest, 'quest-button'),
    live(ctx, box, 'hero', city ? cityDrive(ctx.store.data.avatar) : island),
    el('p', { class: 'hint' }, say(canDraw3d() ? (city ? 'heroHintCity' : 'heroHintBlocks') : 'threeOff', lang)),
    city ? button(`🧢 ${say('avatarMake', lang)}`, ctx.openAvatar) : null];
}

function lookPicker(ctx) {
  const { lang, look } = ctx.store.data;
  return [el('h2', {}, say('lookTitle', lang)),
    el('div', { class: 'looks', role: 'group', 'aria-label': say('lookTitle', lang) }, LOOKS.map((name) => button(
      [el('span', { class: 'emoji', 'aria-hidden': 'true' }, LOOK_ICONS[name]), el('span', {}, say(`look_${name}`, lang))],
      () => { ctx.store.set({ look: name }); ctx.render(); },
      `look look-${name}`, { 'aria-pressed': String(name === look) })))];
}

export function worldCard(ctx, episodes) {
  const { lang, look } = ctx.store.data;
  const blocks = Math.min(earnedBlocks(ctx.store.data, episodes), BLUEPRINT.length);
  const art = el('div', { class: 'world-box' });
  art.innerHTML = worldArt(blocks);
  return el('section', { class: 'card world-card' },
    el('h2', {}, titled(ctx, 'worldTitle', 'worldTitleNamed')),
    live(ctx, art, 'house', house(blocks, look)),
    el('p', { class: 'hint' }, say('houseHint', lang)),
    el('p', { class: 'meta' }, `🧱 ${say('blocks', lang)}: ${blocks}/${BLUEPRINT.length}`),
    el('p', { class: 'meta' }, say(blocks === BLUEPRINT.length ? 'built' : 'howToEarn', lang)));
}

function powersCard(ctx, episodes) {
  const { lang, done } = ctx.store.data;
  return card(el('h2', {}, titled(ctx, 'powersTitle', 'powersTitleNamed')),
    el('ul', { class: 'hotbar' }, episodes.map((episode) => {
      const has = done.includes(episode.id);
      return el('li', { class: has ? 'slot has' : 'slot' },
        el('span', { class: 'emoji', 'aria-hidden': 'true' }, has ? episode.power.emoji : '🔒'),
        el('span', {}, has ? episode.power.name[lang] : '?'));
    })));
}

export function homeScreen(ctx, episodes) {
  const { lang, tried, done, together, pending } = ctx.store.data;
  const next = episodes.find((e) => !done.includes(e.id));

  const stop = (episode, i) => {
    const seen = (tried[episode.id] ?? []).length;
    const finished = done.includes(episode.id);
    return el('li', { class: `stop${finished ? ' finished' : ''}${episode === next ? ' next' : ''}` },
      el('span', { class: 'marker', 'aria-hidden': 'true' }, finished ? '✓' : String(i + 1)),
      el('article', { class: 'card story' },
        picture(episode.cover),
        el('h3', {}, `${episode.emoji} ${episode.title[lang]}`),
        el('p', {}, episode.summary[lang]),
        el('p', { class: 'meta' }, `${say('explored', lang)}: ${'⭐'.repeat(seen)}${'☆'.repeat(episode.choices.length - seen)}`),
        button(`▶ ${say(finished ? 'playAgain' : 'play', lang)}`, () => ctx.open(episode),
          episode === next ? 'primary' : 'secondary')));
  };

  const heading = (theme) => `${THEME_ICONS[theme]} ${say(`theme_${theme}`, lang)}`;
  const sections = THEMES.map((theme) => el('section', { class: 'theme', id: `theme-${theme}` },
    el('h3', {}, heading(theme)),
    el('ol', { class: 'map' }, episodes.map((e, i) => (e.theme === theme ? stop(e, i) : null)))));
  const topics = el('nav', { class: 'topics', 'aria-label': say('themes', lang) }, THEMES.map((theme) =>
    button(heading(theme), () => document.getElementById(`theme-${theme}`).scrollIntoView({ behavior: 'smooth' }), 'secondary')));

  const missions = episodes.filter((e) => pending.includes(e.id)).map((episode) => card(
    el('h2', {}, `${episode.emoji} ${say('waiting', lang)}`),
    el('p', {}, episode.mission[lang]),
    button(`🧱 ${say('didTry', lang)}`, () => { ctx.store.complete(episode.id); ctx.render(); celebrate(); })));

  const name = nameFor(ctx.store.data, lang);
  const player = name
    ? el('div', { class: 'player' },
      el('h2', {}, fill('greeting', lang, name)),
      button(`✏️ ${say('profileEdit', lang)}`, ctx.openProfile, 'quiet'))
    : button(`👤 ${say('profileAdd', lang)}`, ctx.openProfile, 'secondary');

  return [
    ...heroCard(ctx),
    player,
    el('p', { class: 'tagline' }, say('tagline', lang)),
    ...lookPicker(ctx),
    el('label', { class: 'switch' },
      el('input', { type: 'checkbox', checked: together, onchange: (e) => ctx.store.set({ together: e.target.checked }) }),
      el('span', {}, `👨‍👩‍👦 ${say('together', lang)}`)),
    el('p', { class: 'status' },
      `🧱 ${Math.min(earnedBlocks(ctx.store.data, episodes), BLUEPRINT.length)}/${BLUEPRINT.length}   `,
      `🏅 ${episodes.filter((e) => done.includes(e.id)).length}/${episodes.length}`),
    ...missions,
    el('h2', {}, `🗺️ ${say('mapTitle', lang)}`),
    topics,
    ...sections,
    worldCard(ctx, episodes),
    powersCard(ctx, episodes),
    el('details', { class: 'card' }, el('summary', {}, say('grownupsTitle', lang)), el('p', {}, say('grownups', lang))),
  ];
}
