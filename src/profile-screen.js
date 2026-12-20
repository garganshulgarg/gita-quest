import { el, button } from './dom.js';
import { picture, card } from './widgets.js';
import { say, fill } from './i18n.js';
import { SHIRTS, setHeroShirt } from './art.js';
import { ground, aarav } from './episodes/kit.js';
import { MAX_NAME, cleanName, nameFor } from './profile.js';

// Where a grown-up or child makes the app their own. `ctx.draft` holds unsaved
// typing so that switching language does not lose it.
export function profileScreen(ctx) {
  const { lang } = ctx.store.data;
  const { draft } = ctx;
  const preview = el('div', {});
  const message = el('p', { class: 'reply', 'aria-live': 'polite' });
  const drawHero = () => {
    setHeroShirt(draft.shirt);
    preview.replaceChildren(picture(ground([aarav(200, 'happy', 'cheer')])));
  };
  drawHero();

  const textRow = (key, label, extra = {}) => el('label', { class: 'text-row' },
    el('span', {}, say(label, lang)),
    el('input', {
      type: 'text', value: draft[key], maxlength: MAX_NAME, autocomplete: 'off', ...extra,
      oninput: (event) => { draft[key] = event.target.value; },
    }));

  const swatches = el('div', { class: 'swatches' }, SHIRTS.map((colour, i) => {
    const swatch = button('', () => {
      draft.shirt = colour;
      for (const other of swatches.children) other.setAttribute('aria-pressed', String(other === swatch));
      drawHero();
    }, 'swatch', {
      style: `background: ${colour}`,
      'aria-label': `${say('colour', lang)} ${i + 1}`,
      'aria-pressed': String((draft.shirt || SHIRTS[0]) === colour),
    });
    return swatch;
  }));

  // Returns the typed name, or shows a reminder when there is none.
  const typedName = () => {
    const name = nameFor(draft, lang);
    message.textContent = name ? '' : say('nameNeeded', lang);
    return name;
  };

  return [
    preview,
    card(
      textRow('name', 'nameLabel'),
      textRow('nameHi', 'nameHiLabel', { lang: 'hi' }),
      button(`🔊 ${say('hearName', lang)}`, () => {
        const name = typedName();
        if (name) ctx.speak(fill('greeting', lang, name), true);
      }, 'quiet'),
      // In Sunset City the clothes are chosen in the character maker instead.
      ...(ctx.store.data.look === 'city'
        ? [button(`🧢 ${say('avatarMake', lang)}`, ctx.openAvatar, 'secondary')]
        : [el('p', {}, say('shirtLabel', lang)), swatches]),
      el('label', { class: 'switch' },
        el('input', { type: 'checkbox', checked: draft.hero, onchange: (e) => { draft.hero = e.target.checked; } }),
        el('span', {}, say('heroLabel', lang))),
      el('p', { class: 'meta' }, say('heroNote', lang))),
    message,
    button(`✓ ${say('save', lang)}`, () => {
      if (!typedName()) return;
      ctx.store.set({
        name: cleanName(draft.name), nameHi: cleanName(draft.nameHi), hero: draft.hero, shirt: draft.shirt,
      });
      ctx.goHome();
    }),
    ctx.store.data.name ? button(say('removeName', lang), () => {
      ctx.store.set({ name: '', nameHi: '', hero: true, shirt: '' });
      ctx.goHome();
    }, 'secondary') : null,
    el('p', { class: 'meta' }, `🔒 ${say('profilePrivacy', lang)}`),
  ];
}
