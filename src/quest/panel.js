// The cards that pop up: a problem, what happened, and the end of a day.
import { el, button } from '../dom.js';
import { say, fill } from '../i18n.js';
import { POINTS } from './rules.js';

const change = (n) => el('p', { class: `delta ${n < 0 ? 'down' : 'up'}` }, `${n > 0 ? '+' : ''}${n} ⭐`);

// Hold the button while breathing in: learning to pause by doing it.
function breathButton(lang, onDone) {
  const fillBar = el('span', { class: 'breath-fill' });
  const node = button([fillBar, el('span', {}, `🌬️ ${say('holdBreath', lang)} (+${POINTS.breath})`)], null, 'secondary breathe-hold');
  let timer = null;
  const stop = () => { clearTimeout(timer); node.classList.remove('holding'); };
  const start = (event) => {
    event.preventDefault();
    node.classList.add('holding');
    timer = setTimeout(() => { node.disabled = true; onDone(); }, 3000);
  };
  node.addEventListener('pointerdown', start);
  node.addEventListener('keydown', (event) => { if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) start(event); });
  for (const type of ['pointerup', 'pointerleave', 'pointercancel', 'keyup']) node.addEventListener(type, stop);
  node.addEventListener('contextmenu', (event) => event.preventDefault());
  return node;
}

export function problemCard({ lang, hurdle, order, breathed, onBreath, onPick, onListen }) {
  return [
    el('div', { class: 'card-top' }, el('p', { class: 'concept' }, `${hurdle.power} ${hurdle.concept[lang]}`),
      button('🔊', onListen, 'round', { 'aria-label': say('listen', lang) })),
    el('p', { class: 'problem' }, hurdle.problem[lang]),
    breathed ? el('p', { class: 'meta' }, `🌬️ ${say('calmNow', lang)}`) : breathButton(lang, onBreath),
    el('div', { class: 'options' }, order.map((id) => hurdle.options.find((o) => o.id === id)).map((option) => button(
      [el('span', { class: 'emoji', 'aria-hidden': 'true' }, option.emoji), el('span', {}, option.label[lang])],
      () => onPick(option), 'option'))),
  ];
}

export function resultCard({ lang, hurdle, option, delta, onNext }) {
  return [
    el('p', { class: 'big', 'aria-hidden': 'true' }, option.right ? '🎉' : '🤔'),
    el('h2', {}, say(option.right ? 'goodChoice' : 'notThat', lang)),
    el('p', { class: 'problem' }, option.result[lang]),
    change(delta),
    option.right ? el('div', { class: 'lesson' },
      el('p', { class: 'meta' }, `🪶 ${say('verseTitle', lang)} ${hurdle.ref}`),
      el('p', {}, hurdle.lesson[lang])) : null,
    button(say(option.right ? 'keepGoingCity' : 'tryAgain', lang), onNext),
  ];
}

export function dayCard({ lang, days, day, state, last, onReal, onNext, onRestart, onHome }) {
  const { hurdles, mission, title } = days[day];
  const stars = hurdles.reduce((sum, h) => sum + (state.solved[h.id] ?? 0), 0);
  const tricky = hurdles.filter((h) => state.tries[h.id]);
  return [
    el('p', { class: 'big', 'aria-hidden': 'true' }, '🏆'),
    el('h2', {}, fill('dayDone', lang, title[lang])),
    el('p', { class: 'problem' }, `${'⭐'.repeat(Math.round(stars / 3))} ${stars}/${hurdles.length * 3}`),
    el('p', {}, hurdles.map((h) => `${h.power} ${h.concept[lang]}`).join(' · ')),
    el('div', { class: 'lesson' },
      el('p', { class: 'meta' }, `🎯 ${say('missionTitle', lang)}`),
      el('p', {}, mission[lang]),
      state.real.includes(day)
        ? el('p', { class: 'meta' }, `✓ ${say('realDone', lang)}`)
        : button(`👨‍👩‍👦 ${say('grownupConfirm', lang)} (+${POINTS.real})`, onReal, 'secondary')),
    tricky.length ? el('details', {}, el('summary', {}, say('talkAbout', lang)),
      el('ul', {}, tricky.map((h) => el('li', {}, `${h.power} ${h.problem[lang]}`)))) : null,
    el('p', { class: 'meta' }, `👀 ${say('restEyes', lang)}`),
    last ? button(say('startAgain', lang), onRestart, 'secondary') : button(say('nextDay', lang), onNext, 'secondary'),
    button(`🏠 ${say('stopToday', lang)}`, onHome),
  ];
}
