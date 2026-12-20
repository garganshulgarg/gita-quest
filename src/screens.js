import { el, button } from './dom.js';
import { storyScene } from './scene3d.js';
import { createPlayer } from './player.js';
import { wait, voiceParts } from './narrator.js';
import { say } from './i18n.js';
import { picture, card, meters } from './widgets.js';
import { worldCard, titled } from './home.js';
import { breatheScreen, catchScreen } from './minigames.js';
import { EPISODES } from './episodes/index.js';
import { celebrate } from './effects.js';
import { feather } from './feather-icon.js';

// A video-like screen for the setup, a chosen path, or Sakha's words.
export function watchScreen(ctx, beats) {
  const { lang } = ctx.store.data;
  const scene = storyScene(ctx);
  let line = 0;
  const caption = el('p', { class: 'caption', 'aria-live': 'polite' });
  const progress = el('div', { class: 'dots' }, beats.map(() => el('span')));
  const pauseButton = button('⏸', () => player.togglePause(), 'round', { 'aria-label': say('pause', lang) });
  const player = createPlayer({
    beats,
    startIndex: ctx.beatIndex,
    wait,
    narrate: (b) => {
      const task = ctx.speak(voiceParts(b.line[lang], b.speaker));
      // Mouths move while the line is being read.
      line += 1;
      const mine = line;
      scene.talk(b.speaker);
      task.done.then(() => { if (mine === line) scene.talk(null); });
      return task;
    },
    onBeat: (b, i) => {
      ctx.beatIndex = i;
      scene.show(b.scene);
      caption.textContent = b.line[lang];
      // Restart the little entrance animation for each new line.
      for (const node of [scene.element, caption]) {
        node.classList.remove('in');
        node.getBoundingClientRect();
        node.classList.add('in');
      }
      [...progress.children].forEach((dot, n) => dot.classList.toggle('on', n <= i));
    },
    onPause: (paused) => {
      pauseButton.textContent = paused ? '▶' : '⏸';
      pauseButton.setAttribute('aria-label', say(paused ? 'resume' : 'pause', lang));
    },
    onDone: () => ctx.send({ type: 'done' }),
  });
  // A story should wait while the child is looking at something else.
  const pauseWhenHidden = () => { if (document.hidden) player.pause(); };
  document.addEventListener('visibilitychange', pauseWhenHidden);
  ctx.onLeave(() => {
    document.removeEventListener('visibilitychange', pauseWhenHidden);
    player.stop();
  });
  ctx.afterRender(player.start);

  return [
    el('div', { class: 'stage' }, scene.element),
    progress,
    caption,
    el('div', { class: 'controls' },
      button('⏮', player.back, 'round', { 'aria-label': say('back', lang) }),
      pauseButton,
      button('⏭', player.next, 'round', { 'aria-label': say('next', lang) })),
  ];
}

function options(ctx, episode, onPick, showTried) {
  const { lang, tried } = ctx.store.data;
  const seen = showTried ? tried[episode.id] ?? [] : [];
  return el('div', { class: 'options' }, episode.choices.map((choice) => button(
    [
      el('span', { class: 'emoji', 'aria-hidden': 'true' }, choice.emoji),
      el('span', {}, choice.label[lang]),
      seen.includes(choice.id) ? el('span', { class: 'badge' }, `✓ ${say('tried', lang)}`) : null,
    ].filter(Boolean),
    () => onPick(choice.id), 'option')));
}

const listenButton = (ctx, text, voiceLang) =>
  button(`🔊 ${say('listen', ctx.store.data.lang)}`, () => ctx.speak(text, true, voiceLang), 'quiet');

export const SCREENS = {
  breathe: breatheScreen,
  game: catchScreen,

  feel(ctx, episode) {
    const { lang } = ctx.store.data;
    const reply = el('p', { class: 'reply', 'aria-live': 'polite' });
    const onward = button(`${say('next', lang)} ➜`, () => ctx.send({ type: 'next' }));
    onward.hidden = true;
    const feelings = el('div', { class: 'feelings' }, episode.feel.options.map((option) => {
      const node = button(
        [el('span', { class: 'emoji', 'aria-hidden': 'true' }, option.emoji), el('span', {}, option.label[lang])],
        () => {
          for (const other of feelings.children) other.classList.toggle('picked', other === node);
          const text = `${option.reply[lang]} ${episode.feel.after[lang]}`;
          reply.textContent = text;
          onward.hidden = false;
          ctx.speak(text);
        }, 'feeling');
      return node;
    }));
    ctx.afterRender(() => ctx.speak(episode.feel.question[lang]));
    return [picture(episode.setup.at(-1).scene), el('h2', {}, episode.feel.question[lang]), feelings, reply, onward];
  },

  choose(ctx, episode) {
    const { lang } = ctx.store.data;
    ctx.afterRender(() => ctx.speak(episode.question[lang]));
    return [el('h2', {}, episode.question[lang]),
      options(ctx, episode, (id) => ctx.send({ type: 'pick', id }), true)];
  },

  pickGrownup(ctx, episode) {
    const { lang } = ctx.store.data;
    return [el('p', { class: 'banner' }, say('grownupTurn', lang)), el('h2', {}, episode.question[lang]),
      options(ctx, episode, (id) => ctx.send({ type: 'pick', id }), false)];
  },

  handover(ctx) {
    const { lang } = ctx.store.data;
    return [card(el('p', { class: 'big', 'aria-hidden': 'true' }, '🤲'), el('h2', {}, say('handover', lang)),
      button(say('ready', lang), () => ctx.send({ type: 'next' })))];
  },

  pickChild(ctx, episode) {
    const { lang } = ctx.store.data;
    ctx.afterRender(() => ctx.speak(episode.question[lang]));
    return [el('p', { class: 'banner' }, say('childTurn', lang)), el('h2', {}, episode.question[lang]),
      options(ctx, episode, (id) => ctx.send({ type: 'pick', id }), false)];
  },

  reveal(ctx, episode) {
    const { lang } = ctx.store.data;
    const { picks } = ctx.flow;
    const shown = (title, id) => {
      const choice = episode.choices.find((c) => c.id === id);
      return card(el('p', { class: 'meta' }, say(title, lang)), el('h3', {}, `${choice.emoji} ${choice.label[lang]}`));
    };
    return [shown('grownupChose', picks.grownup), shown('childChose', picks.child),
      el('h2', {}, say(picks.grownup === picks.child ? 'same' : 'different', lang)),
      button(`${say('seeWhatHappens', lang)} ➜`, () => ctx.send({ type: 'next' }))];
  },

  reflect(ctx, episode) {
    const { lang } = ctx.store.data;
    const choice = episode.choices.find((c) => c.id === ctx.flow.choice);
    ctx.store.markTried(episode.id, choice.id);
    ctx.afterRender(() => ctx.speak(choice.reflect[lang]));
    return [picture(choice.beats.at(-1).scene),
      card(el('p', { class: 'meta' }, `💭 ${say('think', lang)}`), el('h2', {}, choice.reflect[lang])),
      card(el('p', { class: 'meta' }, say('afterPath', lang)), meters(choice.effects, lang)),
      choice.game ? button(`🏏 ${say('playCatch', lang)}`, () => ctx.send({ type: 'game' }), 'secondary') : null,
      button(`↺ ${say('another', lang)}`, () => ctx.send({ type: 'retry' }), 'secondary'),
      button([feather(), say('hearSakha', lang)], () => ctx.send({ type: 'next' }), 'primary with-feather')];
  },

  verse(ctx, episode) {
    const { lang, together } = ctx.store.data;
    const { ref, sanskrit, meaning } = episode.verse;
    return [card(
      el('p', { class: 'meta' }, `${say('verseTitle', lang)} ${ref}`),
      el('p', { class: 'shloka', lang: 'sa' }, sanskrit),
      listenButton(ctx, sanskrit, 'hi'),
      el('p', { class: 'meaning' }, meaning[lang]),
      listenButton(ctx, meaning[lang])),
    together ? card(el('h3', {}, `💬 ${say('talkTitle', lang)}`), el('p', {}, episode.talk[lang])) : null,
    button(`${say('next', lang)} ➜`, () => ctx.send({ type: 'next' }))];
  },

  mission(ctx, episode) {
    const { lang, missions } = ctx.store.data;
    ctx.store.finish(episode.id);
    ctx.afterRender(() => { ctx.speak(episode.mission[lang]); celebrate(); });
    const alreadyTried = missions.includes(episode.id);
    return [
      el('p', { class: 'banner reward' }, `${episode.power.emoji} ${say('newPower', lang)}: ${episode.power.name[lang]}`),
      card(el('h2', {}, `🎯 ${titled(ctx, 'missionTitle', 'missionTitleNamed')}`),
        el('p', { class: 'meaning' }, episode.mission[lang]),
        button(say(alreadyTried ? 'toMap' : 'willTry', lang),
          () => { ctx.store.promise(episode.id); ctx.goHome(); })),
      worldCard(ctx, EPISODES),
    ];
  },
};
