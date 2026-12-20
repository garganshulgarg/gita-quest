// Scores for City Quest. Plain functions, so they can be tested without a page.
export const POINTS = { right: 10, retry: 5, penalty: 5, breath: 2, star: 1, real: 15 };
export const RANKS = [[0, 'rank_new'], [50, 'rank_friend'], [110, 'rank_hero'], [180, 'rank_champion']];
export const rankFor = (points) => RANKS.reduce((found, [from, key], i) => (points >= from ? i : found), 0);

const count = (value) => (Number.isInteger(value) && value > 0 ? value : 0);
const record = (value, keep) => Object.fromEntries(Object.entries(value && typeof value === 'object' ? value : {})
  .filter(([, v]) => keep(v)));
const list = (value) => (Array.isArray(value) ? value : []);

// Repairs whatever was saved.
export const cleanQuest = (value) => ({
  day: count(value?.day),
  points: count(value?.points),
  solved: record(value?.solved, (v) => v === 1 || v === 3),
  tries: record(value?.tries, (v) => count(v) > 0),
  breathed: list(value?.breathed),
  stars: list(value?.stars),
  real: list(value?.real),
});

export function answer(state, id, right) {
  if (state.solved[id]) return { state, change: 0 };
  const missed = state.tries[id] ?? 0;
  if (!right) {
    const points = Math.max(0, state.points - POINTS.penalty);
    return { state: { ...state, points, tries: { ...state.tries, [id]: missed + 1 } }, change: points - state.points };
  }
  const change = missed ? POINTS.retry : POINTS.right;
  return { state: { ...state, points: state.points + change, solved: { ...state.solved, [id]: missed ? 1 : 3 } }, change };
}

const once = (key, points) => (state, id) => (state[key].includes(id) ? state
  : { ...state, points: state.points + points, [key]: [...state[key], id] });
export const breathe = once('breathed', POINTS.breath);
export const collect = once('stars', POINTS.star);
export const confirmReal = once('real', POINTS.real);

// Where the player is: which day, and which problem is next (none once a day is done).
export function progress(state, days) {
  const day = Math.min(state.day, days.length - 1);
  const next = days[day].hurdles.find((h) => !state.solved[h.id]) ?? null;
  return { day, next, dayDone: !next, last: day === days.length - 1 };
}
