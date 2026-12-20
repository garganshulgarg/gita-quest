import { el, button } from './dom.js';
import { picture, card } from './widgets.js';
import { say, fill } from './i18n.js';
import { nameFor } from './profile.js';
import { worldArt } from './scenery.js';
import { BLUEPRINT, earnedBlocks } from './game.js';
import { THEMES } from './episodes/index.js';

const THEME_ICONS = { routine: '⏰', self: '💭', friends: '🧑‍🤝‍🧑', conflict: '🤝', family: '🏡' };

// A heading that uses the child's name once one has been added.
export function titled(ctx, plain, named) {
  const { lang } = ctx.store.data;
  const name = nameFor(ctx.store.data, lang);
  return name ? fill(named, lang, name) : say(plain, lang);
}

export function worldCard(ctx, episodes) {
  const { lang } = ctx.store.data;
  const blocks = Math.min(earnedBlocks(ctx.store.data, episodes), BLUEPRINT.length);
  const art = el('div', { class: 'world-box' });
  art.innerHTML = worldArt(blocks);
  return el('section', { class: 'card world-card' },
    el('h2', {}, titled(ctx, 'worldTitle', 'worldTitleNamed')),
    art,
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
    button(`🧱 ${say('didTry', lang)}`, () => { ctx.store.complete(episode.id); ctx.render(); })));

  const name = nameFor(ctx.store.data, lang);
  const player = name
    ? el('div', { class: 'player' },
      el('h2', {}, fill('greeting', lang, name)),
      button(`✏️ ${say('profileEdit', lang)}`, ctx.openProfile, 'quiet'))
    : button(`👤 ${say('profileAdd', lang)}`, ctx.openProfile, 'secondary');

  return [
    player,
    el('p', { class: 'tagline' }, say('tagline', lang)),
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
