import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { EPISODES, THEMES } from '../src/episodes/index.js';
import { STRINGS } from '../src/i18n.js';
import { CHARACTERS, MOODS, POSES, characterArt } from '../src/art.js';
import { PLACES, PROPS, backgroundArt, propArt, worldArt, setSceneLook } from '../src/scenery.js';
import { METERS, BLUEPRINT, possibleBlocks } from '../src/game.js';
import { VOICES, voiceParts } from '../src/narrator.js';

const root = new URL('../', import.meta.url);

function* translations(value, path) {
  if (!value || typeof value !== 'object') return;
  if ('en' in value || 'hi' in value) yield [path, value];
  else for (const [key, child] of Object.entries(value)) yield* translations(child, `${path}.${key}`);
}

test('every piece of text exists in English and Hindi', () => {
  const found = [...translations(STRINGS, 'ui'), ...translations(EPISODES, 'episodes')];
  assert.ok(found.length > 40);
  for (const [path, { en, hi }] of found) {
    assert.ok(en?.trim(), `${path} is missing English`);
    assert.ok(hi?.trim(), `${path} is missing Hindi`);
    // The language switch button deliberately shows the other language.
    if (path !== 'ui.otherLanguage') assert.match(hi, /[ऀ-ॿ]/, `${path} Hindi is not in Devanagari`);
  }
});

test('every scene uses artwork that exists', () => {
  for (const episode of EPISODES) {
    const beats = [...episode.setup, ...episode.wisdom, ...episode.choices.flatMap((c) => c.beats)];
    for (const scene of [episode.cover, ...beats.map((b) => b.scene)]) {
      assert.ok(PLACES.includes(scene.place), `unknown place ${scene.place}`);
      assert.doesNotMatch(backgroundArt(scene.place, scene.time, 'x'), /undefined|NaN|UID/);
      if (scene.prop) {
        assert.ok(PROPS.includes(scene.prop), `unknown prop ${scene.prop}`);
        assert.doesNotMatch(propArt(scene.prop), /undefined|NaN/);
      }
      for (const actor of scene.actors) {
        assert.ok(CHARACTERS.includes(actor.who), `unknown character ${actor.who}`);
        assert.ok(MOODS.includes(actor.mood), `unknown mood ${actor.mood}`);
        assert.ok(POSES.includes(actor.pose), `unknown pose ${actor.pose}`);
        assert.doesNotMatch(characterArt(actor.who, actor.mood, actor.pose), /undefined|NaN/);
      }
    }
  }
});

test('every place can be drawn in Sunset City at every time of day', () => {
  setSceneLook('city');
  for (const place of PLACES) {
    for (const time of ['day', 'evening', 'night']) {
      assert.doesNotMatch(backgroundArt(place, time, 'x'), /undefined|NaN|UID/, `${place} ${time}`);
    }
  }
  setSceneLook('blocks');
});

test('choice and episode ids are unique', () => {
  const unique = (items) => assert.equal(new Set(items.map((i) => i.id)).size, items.length);
  unique(EPISODES);
  for (const episode of EPISODES) {
    unique(episode.choices);
    unique(episode.feel.options);
    assert.ok(episode.choices.length >= 2);
  }
});

test('quoted words are always given to a known character', () => {
  for (const episode of EPISODES) {
    const beats = [...episode.setup, ...episode.wisdom, ...episode.choices.flatMap((c) => c.beats)];
    for (const { line, speaker } of beats) {
      for (const lang of ['en', 'hi']) {
        if (line[lang].includes('“')) assert.ok(speaker, `no speaker for: ${line[lang]}`);
        for (const part of voiceParts(line[lang], speaker)) assert.ok(VOICES[part.role], `unknown voice ${part.role}`);
      }
    }
  }
});

test('each path has meters, and the stories can finish the house', () => {
  for (const episode of EPISODES) {
    assert.ok(episode.power.emoji);
    for (const { effects } of episode.choices) {
      assert.deepEqual(Object.keys(effects).sort(), [...METERS].sort());
      for (const value of Object.values(effects)) assert.ok([1, 2, 3].includes(value));
    }
  }
  assert.ok(possibleBlocks(EPISODES) >= BLUEPRINT.length);
  for (const count of [0, 5, BLUEPRINT.length]) assert.doesNotMatch(worldArt(count), /undefined|NaN/);
});

test('every story sits under a topic with names in both languages', () => {
  for (const episode of EPISODES) assert.ok(THEMES.includes(episode.theme), `${episode.id} has no topic`);
  for (const theme of THEMES) {
    assert.ok(EPISODES.some((e) => e.theme === theme), `${theme} has no stories`);
    assert.ok(STRINGS[`theme_${theme}`], `${theme} has no name`);
  }
});

test('offline file list matches the files in the project', () => {
  const worker = readFileSync(new URL('sw.js', root), 'utf8');
  const listed = [...worker.matchAll(/^\s+'(\.\/[^']*)',$/gm)].map((m) => m[1]);
  for (const file of listed) assert.ok(existsSync(new URL(file, root)), `${file} does not exist`);
  const sources = readdirSync(new URL('src/', root), { recursive: true })
    .filter((f) => /\.(js|css)$/.test(f)).map((f) => `./src/${f}`);
  for (const file of sources) assert.ok(listed.includes(file), `${file} is missing from sw.js`);
});
