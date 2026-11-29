// Rewards. Blocks are earned for exploring, finishing and trying things in real
// life — never for picking a "right" answer, and they are never taken away.
export const REWARDS = { path: 1, finish: 2, mission: 3 };

export const METERS = ['calm', 'friends', 'grow'];

// [column, level, material], listed in the order the blocks are placed.
const levels = [
  ['stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone'],
  [null, 'wall', 'wall', 'wood', 'wood', 'wall', 'wall'],
  [null, 'wall', 'glass', 'wood', 'wood', 'glass', 'wall'],
  [null, 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  [null, null, 'roof', 'roof', 'roof', 'roof'],
  [null, null, null, 'gold', 'gold'],
];
export const BLUEPRINT = levels.flatMap((kinds, level) =>
  kinds.map((kind, col) => (kind ? [col, level, kind] : null)).filter(Boolean));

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
