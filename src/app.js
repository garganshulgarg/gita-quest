import { EPISODES } from './episodes/index.js';
import { createStore } from './store.js';
import { createNarrator } from './narrator.js';
import { startFlow, advance } from './flow.js';
import { homeScreen } from './home.js';
import { watchScreen, SCREENS } from './screens.js';
import { say } from './i18n.js';
import { setHeroShirt } from './art.js';
import { personalise } from './profile.js';
import { profileScreen } from './profile-screen.js';
import { el, button } from './dom.js';
import { applyLook } from './look.js';
import { setSceneLook } from './scenery.js';
import { setCast } from './scene3d.js';
import { cleanAvatar } from './avatar.js';
import { avatarScreen } from './avatar-screen.js';
import { feather } from './feather-icon.js';
import { questScreen } from './quest/screen.js';

const root = document.getElementById('app');
const narrator = createNarrator();

let storage = null;
try { storage = window.localStorage; } catch { /* storage blocked */ }

let episode = null;
let editingProfile = false;
let editingAvatar = false;
let questing = false;
let leave = [];
let later = [];
let speaking = null;

const ctx = {
  store: createStore(storage),
  flow: startFlow(),
  beatIndex: 0,
  speak(text, evenIfMuted = false, voiceLang = ctx.store.data.lang) {
    const { sound } = ctx.store.data;
    speaking?.cancel();
    speaking = narrator.speak(text, voiceLang, !sound && !evenIfMuted);
    return speaking;
  },
  onLeave: (fn) => leave.push(fn),
  afterRender: (fn) => later.push(fn),
  open(chosen) {
    episode = chosen;
    ctx.flow = startFlow(ctx.store.data.together);
    ctx.beatIndex = 0;
    // Lets the Android back button return to the story list.
    history.pushState({ story: chosen.id }, '');
    render();
  },
  send(event) {
    const before = ctx.flow.step;
    ctx.flow = advance(ctx.flow, event);
    if (ctx.flow.step !== before) {
      ctx.beatIndex = 0;
      render();
    }
  },
  openProfile() {
    const { name, nameHi, hero, shirt } = ctx.store.data;
    ctx.draft = { name, nameHi, hero, shirt };
    editingProfile = true;
    history.pushState({ story: 'profile' }, '');
    render();
  },
  openAvatar() {
    ctx.avatarDraft = cleanAvatar(ctx.store.data.avatar);
    editingAvatar = true;
    history.pushState({ story: 'avatar' }, '');
    render();
  },
  openQuest() {
    ctx.quest = null;
    questing = true;
    history.pushState({ story: 'quest' }, '');
    render();
  },
  goHome() {
    if (history.state?.story) history.back();
    else showHome();
  },
  render,
};

function showHome() {
  episode = null;
  editingProfile = false;
  editingAvatar = false;
  questing = false;
  render();
}

function header() {
  const { lang, sound } = ctx.store.data;
  const otherLang = lang === 'en' ? 'hi' : 'en';
  return el('header', {},
    episode || editingProfile || editingAvatar || questing
      ? button('🏠', ctx.goHome, 'round', { 'aria-label': say('home', lang) })
      : feather('logo'),
    el('h1', {}, episode ? episode.title[lang] : say(questing ? 'questTitle' : editingAvatar ? 'avatarTitle' : editingProfile ? 'profileTitle' : 'appName', lang)),
    button(say('otherLanguage', lang), () => { ctx.store.set({ lang: otherLang }); render(); }, 'chip', { lang: otherLang }),
    button(sound ? '🔊' : '🔇', () => { ctx.store.set({ sound: !sound }); render(); }, 'round',
      { 'aria-label': say(sound ? 'soundOn' : 'soundOff', lang) }));
}

function body() {
  if (editingAvatar) return avatarScreen(ctx);
  if (questing) return questScreen(ctx);
  if (editingProfile) return profileScreen(ctx);
  if (!episode) return homeScreen(ctx, EPISODES.map((e) => personalise(e, ctx.store.data)));
  const { step, choice } = ctx.flow;
  if (step === 'setup') return watchScreen(ctx, episode.setup);
  if (step === 'wisdom') return watchScreen(ctx, episode.wisdom);
  if (step === 'path') return watchScreen(ctx, episode.choices.find((c) => c.id === choice).beats);
  return SCREENS[step](ctx, episode);
}

function render() {
  leave.forEach((fn) => fn());
  leave = [];
  later = [];
  speaking?.cancel();
  narrator.stop();

  const { lang, sound, shirt, look } = ctx.store.data;
  setHeroShirt(shirt);
  setSceneLook(look);
  setCast(look, ctx.store.data.avatar);
  applyLook(look, document);
  document.documentElement.lang = lang;
  document.title = say('appName', lang);
  const screen = questing ? 'questing' : editingAvatar ? 'avatar' : editingProfile ? 'profile' : episode ? ctx.flow.step : 'home';
  const notice = sound && !narrator.canSpeak(lang) ? el('p', { class: 'notice' }, say('noVoice', lang)) : null;
  const content = body().filter(Boolean);
  root.replaceChildren(header(), ...(notice ? [notice] : []), el('main', { class: `screen ${screen}` }, content));
  window.scrollTo(0, 0);
  later.forEach((fn) => fn());
}

window.addEventListener('popstate', showHome);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) narrator.stop();
});

history.replaceState(null, '');
render();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => { /* app works without offline mode */ });
}
