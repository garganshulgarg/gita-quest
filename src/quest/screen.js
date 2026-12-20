// City Quest: ties the city, the controls, the score and the cards together.
import { el, button } from '../dom.js';
import { say } from '../i18n.js';
import { nameFor } from '../profile.js';
import { voiceParts } from '../narrator.js';
import { celebrate } from '../effects.js';
import { mount } from '../three/stage.js';
import { canDraw3d } from '../three/support.js';
import { DAYS } from './days.js';
import { cleanQuest, progress, answer, breathe, collect, confirmReal, rankFor, RANKS } from './rules.js';
import { START, BUILDINGS, ROADS, BOUNDS, SPOTS } from './map.js';
import { joystick } from './controls.js';
import { problemCard, resultCard, dayCard } from './panel.js';
import { play } from './sound.js';

const shuffle = (ids) => ids.map((id) => [Math.random(), id]).sort(([a], [b]) => a - b).map(([, id]) => id);

export function questScreen(ctx) {
  const { lang, sound } = ctx.store.data;
  const three = canDraw3d();
  // Kept on ctx so that changing language does not move the player.
  const session = ctx.quest ??= { pos: { ...START }, input: { x: 0, z: 0 }, inCar: false, car: { x: -13.5, z: 9 }, open: null, auto: false, order: {} };
  let state = cleanQuest(ctx.store.data.quest);
  let view = null;

  const score = el('span', { class: 'pill' });
  const rank = el('span', { class: 'pill' });
  const goal = el('p', { class: 'quest-goal', 'aria-live': 'polite' });
  const radar = el('canvas', { class: 'radar', width: 120, height: 120, 'aria-hidden': 'true' });
  const card = el('section', { class: 'card quest-card', hidden: true });
  const carButton = button('', () => toggleCar(), 'secondary');
  const goButton = button(`🧭 ${say('takeMe', lang)}`, () => { session.auto = true; });
  const actions = el('div', { class: 'quest-actions' }, goButton, carButton);

  const save = (next) => { state = next; ctx.store.set({ quest: next }); refresh(); };

  function refresh() {
    const { day, next } = progress(state, DAYS);
    const level = rankFor(state.points);
    const done = DAYS[day].hurdles.filter((h) => state.solved[h.id]).length;
    score.textContent = `⭐ ${state.points}`;
    rank.textContent = say(RANKS[level][1], lang);
    goal.textContent = next
      ? `${DAYS[day].title[lang]} ${done + 1}/5 · ${say('findMark', lang)} ${next.power}`
      : `${DAYS[day].title[lang]} ✓`;
    carButton.textContent = session.inCar ? `🚶 ${say('walk', lang)}` : `🚗 ${say('drive', lang)}`;
    const solved = DAYS[day].hurdles.filter((h) => state.solved[h.id]);
    view?.update({
      next, shown: next ? [...solved.filter((h) => h.spot !== next.spot), next] : solved,
      sky: Math.min(done, 4), rank: level, collected: state.stars.filter((s) => s.startsWith(`${day}:`)).map((s) => Number(s.split(':')[1])),
    });
    view?.refresh?.();
  }

  function toggleCar() {
    const near = session.car && Math.hypot(session.car.x - session.pos.x, session.car.z - session.pos.z) < 7;
    if (session.inCar) {
      session.inCar = false;
      session.car = { ...session.pos };
    } else {
      // A far-away car is called over, so he is never stuck.
      if (near) Object.assign(session.pos, session.car);
      session.car = { ...session.pos };
      session.inCar = true;
    }
    refresh();
  }

  const show = (...children) => {
    card.replaceChildren(...children.flat().filter(Boolean));
    card.hidden = false;
    card.scrollTop = 0;
    actions.hidden = true;
    card.parentElement?.classList.add('talking');
  };
  const close = () => {
    card.hidden = true;
    actions.hidden = false;
    card.parentElement.classList.remove('talking');
    session.open = null;
    refresh();
  };
  const read = (hurdle) => ctx.speak(voiceParts([hurdle.problem[lang],
    ...session.order[hurdle.id].map((id, i) => `${i + 1}. ${hurdle.options.find((o) => o.id === id).label[lang]}.`)].join(' ')));

  function ask(hurdle) {
    session.open = 'ask';
    session.order[hurdle.id] ??= shuffle(hurdle.options.map((o) => o.id));
    show(problemCard({
      lang, hurdle, order: session.order[hurdle.id], breathed: state.breathed.includes(hurdle.id),
      onListen: () => read(hurdle),
      onBreath: () => { save(breathe(state, hurdle.id)); play('star', sound); ask(hurdle); },
      onPick: (option) => pick(hurdle, option),
    }));
    read(hurdle);
  }

  function pick(hurdle, option) {
    const outcome = answer(state, hurdle.id, option.right);
    session.open = option.right ? 'happy' : 'sad';
    play(option.right ? 'right' : 'wrong', sound);
    if (option.right) celebrate();
    save(outcome.state);
    show(resultCard({
      lang, hurdle, option, delta: outcome.change,
      onNext: () => {
        if (!option.right) { session.order[hurdle.id] = null; ask(hurdle); return; }
        close();
        if (progress(state, DAYS).dayDone) finishDay();
      },
    }));
    ctx.speak(`${option.result[lang]} ${option.right ? hurdle.lesson[lang] : ''}`);
  }

  function finishDay() {
    const { day, last } = progress(state, DAYS);
    session.open = 'happy';
    show(dayCard({
      lang, days: DAYS, day, state, last,
      onReal: () => { save(confirmReal(state, day)); celebrate(); finishDay(); },
      onNext: () => { session.order = {}; save({ ...state, day: day + 1 }); close(); },
      onRestart: () => { session.order = {}; save(cleanQuest({})); close(); },
      onHome: ctx.goHome,
    }));
  }

  function arrive() {
    const { next } = progress(state, DAYS);
    if (next) { play('arrive', sound); ask(next); }
  }

  let frames = 0;
  function drawRadar() {
    if (frames++ % 6) return;
    const pen = radar.getContext('2d');
    const at = (v) => ((v + BOUNDS + 2) / (BOUNDS * 2 + 4)) * 120;
    pen.fillStyle = '#3f8f58';
    pen.fillRect(0, 0, 120, 120);
    pen.fillStyle = '#3b3654';
    for (const road of ROADS) { pen.fillRect(at(road) - 5, 0, 10, 120); pen.fillRect(0, at(road) - 5, 120, 10); }
    pen.fillStyle = '#d8c9ae';
    for (const b of BUILDINGS) pen.fillRect(at(b.x) - 8, at(b.z) - 5, 16, 10);
    const dot = (p, colour, size) => { pen.fillStyle = colour; pen.beginPath(); pen.arc(at(p.x), at(p.z), size, 0, 7); pen.fill(); };
    const { next } = progress(state, DAYS);
    if (next) dot(SPOTS[next.spot], '#ffd23f', frames % 36 < 18 ? 7 : 5);
    dot(session.pos, '#ff3d7f', 5);
  }

  const stage = el('div', { class: 'quest-view' });
  const hud = el('div', { class: 'quest-hud' }, el('div', {}, score, rank), radar);
  const pad = joystick(ctx, session.input, say('moveHint', lang));

  ctx.afterRender(() => {
    let stop = () => {};
    let left = false;
    ctx.onLeave(() => { left = true; stop(); session.auto = false; });
    refresh();
    // Come back to the right card after a reload or a language change.
    const { dayDone } = progress(state, DAYS);
    if (dayDone) finishDay();
    else if (session.open) arrive();
    if (!three) return;
    import('./world.js').then(({ cityWorld }) => {
      if (left) return;
      stop = mount(stage, 'quest', (THREE) => {
        view = cityWorld(THREE, {
          avatar: ctx.store.data.avatar, session, onArrive: arrive, onTick: drawRadar,
          onStar: (id) => { play('star', sound); save(collect(state, `${progress(state, DAYS).day}:${id}`)); },
        });
        refresh();
        return view;
      }, { animate: true });
    }).catch((error) => console.warn('The city could not be loaded.', error));
  });

  const name = nameFor(ctx.store.data, lang);
  if (!three) {
    // Without 3D the same problems are still playable, one card after another.
    goButton.textContent = `▶ ${say('nextChallenge', lang)}`;
    goButton.onclick = arrive;
    carButton.hidden = true;
  }
  return [
    el('div', { class: `quest${three ? '' : ' flat'}` },
      stage, three ? pad : null, hud, goal,
      three ? null : el('p', { class: 'hint' }, say('threeOff', lang)),
      card, actions),
    three ? el('p', { class: 'hint' }, `${name ? `${name}, ` : ''}${say('moveHint', lang)}`) : null,
  ];
}
