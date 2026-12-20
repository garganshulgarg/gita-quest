import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startFlow, advance } from '../src/flow.js';
import { createStore } from '../src/store.js';
import { createPlayer } from '../src/player.js';
import { createNarrator, pickVoice, voiceParts, VOICES } from '../src/narrator.js';
import { earnedBlocks, createRound, BLUEPRINT } from '../src/game.js';
import { EPISODES } from '../src/episodes/index.js';
import { cleanName, personalise, MAX_NAME } from '../src/profile.js';
import { AVATAR, cleanAvatar, randomAvatar } from '../src/avatar.js';

const run = (flow, ...events) => events.reduce(advance, flow);

test('solo story runs from setup to mission, with a retry', () => {
  let flow = run(startFlow(), { type: 'done' }, { type: 'next' });
  assert.equal(flow.step, 'breathe');
  flow = advance(flow, { type: 'next' });
  assert.equal(flow.step, 'choose');
  flow = run(flow, { type: 'pick', id: 'shout' }, { type: 'done' }, { type: 'retry' });
  assert.equal(flow.step, 'choose');
  flow = run(flow, { type: 'pick', id: 'practise' }, { type: 'done' }, { type: 'next' },
    { type: 'done' }, { type: 'next' });
  assert.equal(flow.step, 'mission');
  assert.equal(flow.choice, 'practise');
});

test('together mode keeps both picks and plays the child’s path', () => {
  const flow = run(startFlow(true), { type: 'done' }, { type: 'next' }, { type: 'next' }, { type: 'pick', id: 'quit' },
    { type: 'next' }, { type: 'pick', id: 'practise' }, { type: 'next' });
  assert.deepEqual(flow.picks, { grownup: 'quit', child: 'practise' });
  assert.equal(flow.step, 'path');
  assert.equal(flow.choice, 'practise');
});

test('events that do not belong to a screen are ignored', () => {
  const flow = startFlow();
  assert.equal(advance(flow, { type: 'pick', id: 'shout' }), flow);
});

const memory = (initial) => {
  const map = new Map(initial ? [['gita-quest', initial]] : []);
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
};

test('the mini game returns to the same path', () => {
  const flow = run(startFlow(), { type: 'done' }, { type: 'next' }, { type: 'next' },
    { type: 'pick', id: 'practise' }, { type: 'done' }, { type: 'game' }, { type: 'next' });
  assert.equal(flow.step, 'reflect');
  assert.equal(flow.choice, 'practise');
});

test('blocks reward exploring, finishing and missions, each only once', () => {
  const storage = memory();
  const store = createStore(storage);
  const blocks = () => earnedBlocks(store.data, EPISODES);
  store.complete('last-over');
  assert.equal(blocks(), 0);
  store.markTried('last-over', 'shout');
  store.markTried('last-over', 'shout');
  store.markTried('last-over', 'removed-choice');
  assert.equal(blocks(), 1);
  store.finish('last-over');
  store.finish('last-over');
  assert.equal(blocks(), 3);
  for (let i = 0; i < 2; i += 1) {
    store.promise('last-over');
    store.complete('last-over');
  }
  assert.equal(blocks(), 6);
  assert.equal(earnedBlocks(createStore(storage).data, EPISODES), 6);
});

test('exploring and doing everything builds exactly the whole house', () => {
  const store = createStore(memory());
  for (const episode of EPISODES) {
    for (const choice of episode.choices) store.markTried(episode.id, choice.id);
    store.finish(episode.id);
    store.promise(episode.id);
    store.complete(episode.id);
  }
  assert.equal(earnedBlocks(store.data, EPISODES), BLUEPRINT.length);
});

test('the chosen world is remembered, and unknown ones fall back to blocks', () => {
  const storage = memory();
  createStore(storage).set({ look: 'city' });
  assert.equal(createStore(storage).data.look, 'city');
  assert.equal(createStore(memory('{"look":"space"}')).data.look, 'blocks');
});

test('a character keeps only choices that exist, and is remembered', () => {
  const made = cleanAvatar({ hair: 'spiky', top: 'armour', extra: null });
  assert.equal(made.hair, 'spiky');
  assert.equal(made.top, AVATAR.top[0]);
  assert.equal(made.extra, AVATAR.extra[0]);
  for (const value of [0, 0.999]) {
    const random = randomAvatar(() => value);
    assert.deepEqual(cleanAvatar(random), random);
  }
  const storage = memory();
  createStore(storage).set({ avatar: made });
  assert.deepEqual(createStore(storage).data.avatar, made);
});

test('a catching round counts ten throws and no more', () => {
  const round = createRound();
  let result;
  for (let i = 0; i < 12; i += 1) result = round.record(i % 2 === 0);
  assert.deepEqual(result, { thrown: 10, caught: 5, over: true });
});

test('damaged or unavailable storage falls back to defaults', () => {
  for (const bad of ['not json', 'null', '{"lang":"fr","tried":null,"pending":{},"catchBest":"9"}']) {
    const { data } = createStore(memory(bad));
    assert.equal(data.lang, 'en');
    assert.deepEqual(data.tried, {});
    assert.deepEqual(data.pending, []);
    assert.equal(data.catchBest, 0);
  }
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.doesNotThrow(() => createStore(blocked).markTried('a', 'b'));
});

const instant = () => ({ done: Promise.resolve(), cancel() {} });
const never = () => ({ done: new Promise(() => {}), cancel() {} });
const settle = () => new Promise((resolve) => setImmediate(resolve));

test('player shows every beat in order and finishes once', async () => {
  const shown = [];
  let finished = 0;
  const player = createPlayer({
    beats: ['a', 'b', 'c'], narrate: instant, wait: instant,
    onBeat: (b) => shown.push(b), onDone: () => { finished += 1; },
  });
  player.start();
  await settle();
  player.next();
  assert.deepEqual(shown, ['a', 'b', 'c']);
  assert.equal(finished, 1);
});

test('player can skip, go back, pause and stop', async () => {
  const shown = [];
  const player = createPlayer({
    beats: ['a', 'b'], narrate: never, wait: instant,
    onBeat: (b) => shown.push(b), onDone: () => assert.fail('should not finish'),
  });
  player.start();
  player.next();
  player.back();
  player.togglePause();
  player.togglePause();
  player.stop();
  player.next();
  await settle();
  assert.deepEqual(shown, ['a', 'b', 'a', 'a']);
});

test('a paused story stays paused', async () => {
  const shown = [];
  const player = createPlayer({
    beats: ['a', 'b'], narrate: instant, wait: instant,
    onBeat: (b) => shown.push(b), onDone: () => assert.fail('should not finish'),
  });
  player.start();
  player.pause();
  player.pause();
  await settle();
  assert.deepEqual(shown, ['a']);
});

test('narrator prefers an Indian voice and reports a missing language', () => {
  const voices = [{ lang: 'en-US' }, { lang: 'en_IN' }];
  assert.equal(pickVoice(voices, 'en'), voices[1]);
  assert.equal(pickVoice(voices, 'hi'), null);
  const narrator = createNarrator({ speechSynthesis: { getVoices: () => voices }, SpeechSynthesisUtterance: class {} });
  assert.equal(narrator.canSpeak('en'), true);
  assert.equal(narrator.canSpeak('hi'), false);
  assert.equal(createNarrator({}).canSpeak('en'), false);
});

test('quoted words use the character voice and the rest the storyteller', () => {
  assert.deepEqual(voiceParts('Kabir laughs, “Butterfingers!”', 'kabir'),
    [{ role: 'narrator', text: 'Kabir laughs,' }, { role: 'kabir', text: 'Butterfingers!' }]);
  assert.deepEqual(voiceParts('Say “yet” kindly.', 'sakha'), [{ role: 'sakha', text: 'Say “yet” kindly.' }]);
  assert.deepEqual(voiceParts('Plain line.'), [{ role: 'narrator', text: 'Plain line.' }]);
});

test('each part is spoken with its own pitch', () => {
  const spoken = [];
  const synth = { getVoices: () => [], cancel() {}, speak: (u) => spoken.push(u) };
  class Utterance { constructor(text) { this.text = text; } }
  const narrator = createNarrator({ speechSynthesis: synth, SpeechSynthesisUtterance: Utterance, setTimeout: () => 0, clearTimeout() {} });
  narrator.speak(voiceParts('Maa smiles. “Thank you.”', 'maa'), 'en');
  assert.deepEqual(spoken.map((u) => u.pitch), [VOICES.narrator.pitch, VOICES.maa.pitch]);
});

// The names below are made up; real children's names do not belong in this repository.
const player = { name: 'Dev', nameHi: 'देव', hero: true };
const allText = (value) => (typeof value === 'string' ? value : Object.values(value ?? {}).map(allText).join(' '));

test('the hero takes the player’s name everywhere, in both languages', () => {
  for (const episode of EPISODES) {
    const before = JSON.stringify(episode);
    const mine = personalise(episode, player);
    const text = allText(mine);
    assert.doesNotMatch(text, /\bAarav\b|आरव|\{name\}/, episode.id);
    assert.match(text, /Dev/);
    assert.match(text, /देव/);
    assert.equal(mine.wisdom.length, episode.wisdom.length + 1);
    assert.equal(JSON.stringify(episode), before, 'the original story must not change');
  }
});

test('without a name nothing changes, and the hero can be left as written', () => {
  const [episode] = EPISODES;
  assert.equal(personalise(episode, { name: '', nameHi: '', hero: true }), episode);
  const kept = personalise(episode, { ...player, hero: false });
  assert.deepEqual(kept.setup, episode.setup);
  assert.match(kept.wisdom.at(-1).line.en, /^Dev,/);
});

test('a missing Hindi name falls back to the typed name', () => {
  const mine = personalise(EPISODES[0], { name: 'Dev', nameHi: '', hero: true });
  assert.match(mine.setup[0].line.hi, /Dev/);
});

test('names are cleaned before use', () => {
  assert.equal(cleanName('  Mary-Jane   O’Neil '), 'Mary-Jane O’Neil');
  assert.equal(cleanName('<b>“Dev”$&</b>1'), 'bDevb');
  assert.equal(cleanName('देव'), 'देव');
  assert.equal(cleanName('x'.repeat(50)).length, MAX_NAME);
  assert.equal(cleanName(undefined), '');
});
