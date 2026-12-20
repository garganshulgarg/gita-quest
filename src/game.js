// Rewards. Blocks are earned for exploring, finishing and trying things in real
// life — never for picking a "right" answer, and they are never taken away.
export const REWARDS = { path: 1, finish: 2, mission: 3 };

export const METERS = ['calm', 'friends', 'grow'];

// [column, level, material], listed in the order the blocks are placed.
const row = (start, ...kinds) => [...Array(start).fill(null), ...kinds];
const repeat = (count, kind) => Array(count).fill(kind);
const windows = row(1, 'wall', 'wall', 'glass', 'wall', 'wood', 'wood', 'wall', 'glass', 'wall', 'wall');
const levels = [
  repeat(12, 'stone'),
  windows,
  windows,
  row(1, ...repeat(10, 'wall')),
  repeat(12, 'roof'),
  row(2, ...repeat(8, 'roof')),
  row(3, ...repeat(6, 'roof')),
  row(5, 'gold', 'gold'),
  row(5, 'gold', 'gold'),
];
const house = levels.flatMap((kinds, level) =>
  kinds.map((kind, col) => (kind ? [col, level, kind] : null)).filter(Boolean));
// Two side towers, listed after the house so blocks already earned stay put.
const towers = ['stone', 'wall', 'glass', 'wall', 'wall', 'roof'].flatMap((kind, level) =>
  [-2, -1, 12, 13].map((col) => [col, level, kind]));
export const BLUEPRINT = [...house, ...towers];

export function earnedBlocks(data, episodes) {
  return episodes.reduce((total, { id, choices }) => {
    const known = new Set(choices.map((c) => c.id));
    const paths = (data.tried[id] ?? []).filter((choice) => known.has(choice)).length;
    return total + paths * REWARDS.path
      + (data.done.includes(id) ? REWARDS.finish : 0)
      + (data.missions.includes(id) ? REWARDS.mission : 0);
  }, 0);
}

export const possibleBlocks = (episodes) => episodes.reduce(
  (total, e) => total + e.choices.length * REWARDS.path + REWARDS.finish + REWARDS.mission, 0);

// A short catching game: every throw counts, and a miss costs nothing.
export function createRound(throws = 10) {
  let thrown = 0;
  let caught = 0;
  return {
    record(success) {
      if (thrown < throws) {
        thrown += 1;
        if (success) caught += 1;
      }
      return { thrown, caught, over: thrown >= throws };
    },
    throws,
  };
}
