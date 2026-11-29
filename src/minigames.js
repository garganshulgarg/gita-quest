import { el, button } from './dom.js';
import { card } from './widgets.js';
import { say } from './i18n.js';
import { createRound } from './game.js';

const HALF_BREATH = 4000;

// Two slow breaths before choosing: the pause is part of the lesson.
export function breatheScreen(ctx) {
  const { lang } = ctx.store.data;
  const prompt = el('p', { class: 'caption', 'aria-live': 'polite' });
  const block = el('div', { class: 'breath', 'aria-hidden': 'true' });
  const onward = button(`${say('ready', lang)} ➜`, () => ctx.send({ type: 'next' }), 'secondary');
  const steps = ['breatheIn', 'breatheOut', 'breatheIn', 'breatheOut', 'breatheDone'];
  let timer;
  const show = (i) => {
    prompt.textContent = say(steps[i], lang);
    ctx.speak(prompt.textContent);
    if (i < steps.length - 1) {
      timer = setTimeout(show, HALF_BREATH, i + 1);
    } else {
      block.classList.add('rested');
      onward.className = 'button primary';
    }
  };
  ctx.onLeave(() => clearTimeout(timer));
  ctx.afterRender(() => show(0));
  return [el('h2', {}, `🌬️ ${say('breatheTitle', lang)}`), el('div', { class: 'breath-box' }, block), prompt, onward];
}

// Catch practice: it shows that skill grows with repeated tries.
export function catchScreen(ctx) {
  const { lang, catchBest } = ctx.store.data;
  const field = el('div', { class: 'field' });
  const score = el('p', { class: 'caption', 'aria-live': 'polite' }, say('catchHow', lang));
  const start = button(`🏏 ${say('startThrows', lang)}`, () => begin());
  const leave = button(say('doneGame', lang), () => ctx.send({ type: 'next' }), 'secondary');
  let timer;
  ctx.onLeave(() => clearTimeout(timer));

  function begin() {
    const round = createRound();
    start.hidden = true;
    const toss = (number) => {
      let settled = false;
      const ball = el('button', { type: 'button', class: 'target', 'aria-label': say('caught', lang) });
      const settle = (success) => {
        if (settled) return;
        settled = true;
        const result = round.record(success);
        ball.classList.add(success ? 'held' : 'missed');
        ball.style.animationPlayState = 'paused';
        score.textContent = `${say('caught', lang)}: ${result.caught}/${result.thrown}`;
        timer = setTimeout(() => {
          ball.remove();
          if (result.over) finish(result.caught);
          else toss(number + 1);
        }, 450);
      };
      ball.style.left = `${8 + Math.random() * 68}%`;
      ball.style.animationDuration = `${2.6 - number * 0.08}s`;
      ball.addEventListener('pointerdown', () => settle(true));
      ball.addEventListener('click', () => settle(true));
      ball.addEventListener('animationend', () => settle(false));
      field.replaceChildren(ball);
    };
    toss(0);
  }

  function finish(caught) {
    const previous = ctx.store.data.catchBest;
    if (caught > previous) ctx.store.set({ catchBest: caught });
    score.textContent = `${say('caught', lang)}: ${caught}/10. ${say(caught > previous ? 'better' : 'keepGoing', lang)}`;
    ctx.speak(score.textContent);
    start.hidden = false;
  }

  return [card(el('h2', {}, say('playCatch', lang)),
    catchBest ? el('p', { class: 'meta' }, `${say('best', lang)}: ${catchBest}/10`) : null,
    field, score, start, leave)];
}
