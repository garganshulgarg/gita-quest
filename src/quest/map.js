// The city's layout, movement and route finding. No drawing here.
export const BOUNDS = 26;
export const ROADS = [-9, 9];
export const ROAD_WIDTH = 5;

// Each block has a building at the back and open space in front of it.
export const BUILDINGS = [
  { x: -18, z: -21, sign: '🏫', colour: '#d9825b' },
  { x: 0, z: -21, sign: '📚', colour: '#6c8ed4' },
  { x: -18, z: -3, sign: '🏠', colour: '#e8b96a' },
  { x: 18, z: -3, sign: '🍦', colour: '#ff7eb6' },
  { x: -18, z: 15, sign: '👴', colour: '#c9a27a' },
  { x: 0, z: 15, sign: '🧸', colour: '#8e6fd8' },
].map((b) => ({ ...b, w: 8, d: 4.5 }));

export const FOUNTAIN = { x: 0, z: -2, w: 3, d: 3 };
export const TREE = { x: 18, z: 15, w: 1.4, d: 1.4 };
export const BLOCKERS = [...BUILDINGS, FOUNTAIN, TREE];

export const SPOTS = {
  porch: { x: -20, z: 2.5 }, lounge: { x: -15, z: 3 },
  playroom: { x: -3, z: 20 }, desk: { x: 3.5, z: 21 }, dada: { x: -18, z: 21 },
  gate: { x: -20, z: -16 }, classroom: { x: -15, z: -15 }, library: { x: 0, z: -15.5 },
  field: { x: 15, z: -18 }, track: { x: 22, z: -15 },
  bench: { x: 3, z: 3 }, shop: { x: 18, z: 3 },
  mango: { x: 18, z: 19 }, pitch: { x: 22, z: 23 },
};

export const START = { x: -18, z: 7 };
export const CAR_START = { x: -13.5, z: 9 };
export const STARS = [[-9, 0], [9, 0], [0, -9], [0, 9], [-9, -18], [9, -18], [-9, 18], [9, 18], [-20, -9], [20, 9]]
  .map(([x, z], i) => ({ id: i, x, z }));

export const blocked = (x, z, radius) => Math.abs(x) > BOUNDS || Math.abs(z) > BOUNDS || BLOCKERS.some(
  (b) => Math.abs(x - b.x) < b.w / 2 + radius && Math.abs(z - b.z) < b.d / 2 + radius);

// Moves one axis at a time, so the player slides along walls instead of sticking.
export function move(from, dx, dz, radius) {
  const x = blocked(from.x + dx, from.z, radius) ? from.x : from.x + dx;
  const z = blocked(x, from.z + dz, radius) ? from.z : from.z + dz;
  return { x, z };
}

// Shortest walking route on a one-step grid (breadth-first search from the goal).
export function findPath(from, to, radius = 0.9) {
  const size = BOUNDS * 2 + 1;
  const cell = (p) => [Math.round(p.x) + BOUNDS, Math.round(p.z) + BOUNDS];
  const key = ([a, b]) => b * size + a;
  const start = key(cell(from));
  const goal = cell(to);
  const toward = new Map([[key(goal), null]]);
  const queue = [goal];
  const steps = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (let i = 0; i < queue.length && !toward.has(start); i += 1) {
    const [a, b] = queue[i];
    for (const [da, db] of steps) {
      const next = [a + da, b + db];
      if (next.some((n) => n < 0 || n >= size) || toward.has(key(next))) continue;
      const free = (p) => key(p) === start || !blocked(p[0] - BOUNDS, p[1] - BOUNDS, radius);
      if (!free(next) || (da && db && (!free([a + da, b]) || !free([a, b + db])))) continue;
      toward.set(key(next), [a, b]);
      queue.push(next);
    }
  }
  if (!toward.has(start)) return [];
  const path = [];
  for (let step = toward.get(start); step; step = toward.get(key(step))) path.push({ x: step[0] - BOUNDS, z: step[1] - BOUNDS });
  return path;
}

// How big the player is, how much room a route leaves, and how close counts as there.
export const BODY = {
  walk: { radius: 0.5, clear: 0.9, reach: 2.3 },
  car: { radius: 1.1, clear: 1.6, reach: 3.2 },
};

export function route(from, to, body) {
  const roomy = findPath(from, to, body.clear);
  return roomy.length ? roomy : findPath(from, to, body.radius);
}

// The direction to head in next, dropping waypoints already passed.
export function heading(pos, path) {
  while (path.length > 1 && Math.hypot(path[0].x - pos.x, path[0].z - pos.z) < 1) path.shift();
  if (!path.length) return { x: 0, z: 0 };
  const x = path[0].x - pos.x;
  const z = path[0].z - pos.z;
  const gap = Math.hypot(x, z) || 1;
  return { x: x / gap, z: z / gap };
}
