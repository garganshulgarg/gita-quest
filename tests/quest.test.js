import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAYS } from '../src/quest/days.js';
import { cleanQuest, answer, breathe, collect, progress, rankFor, POINTS } from '../src/quest/rules.js';
import { SPOTS, START, STARS, BODY, blocked, move, findPath, route, heading } from '../src/quest/map.js';
import { createStore } from '../src/store.js';

const hurdles = DAYS.flatMap((day) => day.hurdles);

test('every problem has both languages, one good choice and two others', () => {
  assert.equal(new Set(hurdles.map((h) => h.id)).size, hurdles.length);
  for (const day of DAYS) assert.equal(day.hurdles.length, 5);
  for (const h of hurdles) {
    assert.ok(SPOTS[h.spot], `${h.id} has no place`);
    assert.equal(h.options.filter((o) => o.right).length, 1, h.id);
    assert.equal(h.options.length, 3, h.id);
    for (const text of [h.concept, h.problem, h.lesson, ...h.options.flatMap((o) => [o.label, o.result])]) {
      assert.ok(text.en.trim(), h.id);
      assert.match(text.hi, /[\u0900-\u097F]/, `${h.id}: ${text.en}`);
    }
  }
});

test('a good choice earns points and a poor one loses some, never below zero', () => {
  let state = cleanQuest({});
  ({ state } = answer(state, 'wake', false));
  assert.equal(state.points, 0);
  ({ state } = answer(state, 'wake', true));
  assert.deepEqual([state.points, state.solved.wake], [POINTS.retry, 1]);
  ({ state } = answer(state, 'screen', true));
  assert.deepEqual([state.points, state.solved.screen], [POINTS.retry + POINTS.right, 3]);
  const poor = answer(state, 'tower', false);
  assert.equal(poor.change, -POINTS.penalty);
  assert.equal(answer(state, 'screen', true).change, 0, 'a solved problem cannot be scored twice');
});

test('breathing and stars count once, and a day ends after five problems', () => {
  let state = cleanQuest({});
  state = breathe(breathe(state, 'wake'), 'wake');
  state = collect(collect(state, '0:1'), '0:1');
  assert.equal(state.points, POINTS.breath + POINTS.star);
  assert.equal(progress(state, DAYS).next.id, 'wake');
  for (const h of DAYS[0].hurdles) ({ state } = answer(state, h.id, true));
  assert.equal(progress(state, DAYS).dayDone, true);
  assert.equal(progress({ ...state, day: 1 }, DAYS).next.id, DAYS[1].hurdles[0].id);
  assert.deepEqual([rankFor(0), rankFor(60), rankFor(500)], [0, 1, 3]);
});

test('a damaged save is repaired and a good one is remembered', () => {
  const broken = cleanQuest({ points: -4, day: 'two', solved: { a: 9 }, stars: 'x' });
  assert.deepEqual(broken, cleanQuest({}));
  const map = new Map();
  const storage = { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
  createStore(storage).set({ quest: answer(cleanQuest({}), 'wake', true).state });
  assert.equal(cleanQuest(createStore(storage).data.quest).points, POINTS.right);
});

test('every place and star can be walked to, and walls stop the player', () => {
  for (const [name, spot] of Object.entries(SPOTS)) {
    assert.equal(blocked(spot.x, spot.z, 0.5), false, `${name} is inside a wall`);
    assert.ok(findPath(START, spot).length > 0, `no way to ${name}`);
  }
  for (const star of STARS) assert.equal(blocked(star.x, star.z, 0.5), false, `star ${star.id}`);
  assert.deepEqual(move({ x: -18, z: 0 }, 0, -1, 0.5), { x: -18, z: 0 });
});

// Follows the route the way "Take me there" does, walls and all.
function travel(from, to, body) {
  let pos = { ...from };
  let path = [];
  for (let step = 0; step < 900; step += 1) {
    if (Math.hypot(to.x - pos.x, to.z - pos.z) < body.reach) return pos;
    if (step % 8 === 0) path = route(pos, to, body);
    const way = heading(pos, path);
    pos = move(pos, way.x * 0.5, way.z * 0.5, body.radius);
  }
  return null;
}

test('"Take me there" arrives on foot and by car, through every problem in order', () => {
  for (const [name, body] of Object.entries(BODY)) {
    let pos = { ...START };
    for (const h of hurdles) {
      const arrived = travel(pos, SPOTS[h.spot], body);
      assert.ok(arrived, `${name}: stuck on the way to ${h.id} from ${JSON.stringify(pos)}`);
      pos = arrived;
    }
    // And between any two places, so replaying or wandering never traps him.
    for (const [a, from] of Object.entries(SPOTS)) {
      for (const [b, to] of Object.entries(SPOTS)) {
        assert.ok(travel(from, to, body), `${name}: stuck from ${a} to ${b}`);
      }
    }
  }
});
