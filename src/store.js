// Progress and the player’s name live only in this browser.
import { lookOf } from './look.js';

const KEY = 'gita-quest';

const defaults = () => ({
  lang: 'en', sound: true, together: false,
  tried: {}, done: [], pending: [], missions: [], catchBest: 0,
  name: '', nameHi: '', hero: true, shirt: '', look: 'blocks', avatar: {}, quest: {},
});

export function createStore(storage) {
  let data = defaults();
  try {
    const saved = JSON.parse(storage?.getItem(KEY) ?? 'null');
    if (saved && typeof saved === 'object') {
      for (const [key, fallback] of Object.entries(data)) {
        const value = saved[key];
        if (typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback) && value !== null) {
          data[key] = value;
        }
      }
    }
  } catch {
    data = defaults();
  }
  if (data.lang !== 'hi') data.lang = 'en';
  data.look = lookOf(data.look);

  function save() {
    try {
      storage?.setItem(KEY, JSON.stringify(data));
    } catch {
      // Private browsing may refuse storage; the app still works for this visit.
    }
  }

  const add = (key, id) => {
    if (!data[key].includes(id)) data[key] = [...data[key], id];
  };

  return {
    get data() { return data; },
    set(changes) { data = { ...data, ...changes }; save(); },
    markTried(episodeId, choiceId) {
      const seen = new Set(data.tried[episodeId] ?? []);
      seen.add(choiceId);
      data.tried = { ...data.tried, [episodeId]: [...seen] };
      save();
    },
    finish(episodeId) { add('done', episodeId); save(); },
    promise(episodeId) {
      if (!data.missions.includes(episodeId)) add('pending', episodeId);
      save();
    },
    // A mission counts only after it was promised and then actually tried.
    complete(episodeId) {
      if (!data.pending.includes(episodeId)) return;
      data.pending = data.pending.filter((id) => id !== episodeId);
      add('missions', episodeId);
      save();
    },
  };
}
