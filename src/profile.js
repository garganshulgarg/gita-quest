// A child's name, entered on the device and saved only there.
// This project is public: never write a real child's name into the code.
import { fill } from './i18n.js';
import { aarav, sakha, wise } from './episodes/kit.js';

export const MAX_NAME = 20;
const HERO = { en: /\bAarav\b/g, hi: /आरव/g };

// Letters from any script, spaces, apostrophes and hyphens only.
export const cleanName = (value) => String(value ?? '')
  .normalize('NFC')
  .replace(/[^\p{L}\p{M} '’-]/gu, '')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, MAX_NAME)
  .trim();

export function nameFor(profile, lang) {
  const name = cleanName(profile.name);
  if (!name) return '';
  return lang === 'hi' ? cleanName(profile.nameHi) || name : name;
}

const isText = (value) => typeof value?.en === 'string' && typeof value?.hi === 'string';

// Returns a copy of a story for this child. The original is never changed.
export function personalise(episode, profile) {
  if (!nameFor(profile, 'en')) return episode;
  const rename = (text) => Object.fromEntries(['en', 'hi'].map(
    (lang) => [lang, text[lang].replace(HERO[lang], () => nameFor(profile, lang))]));
  const walk = (value) => {
    if (Array.isArray(value)) return value.map(walk);
    if (!value || typeof value !== 'object') return value;
    if (isText(value)) return profile.hero ? rename(value) : value;
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, walk(child)]));
  };
  const copy = walk(episode);
  const [en, hi] = ['en', 'hi'].map((lang) => fill('sakhaToYou', lang, nameFor(profile, lang)));
  // Sakha ends every story by speaking to the child.
  const closing = wise(en, hi, [sakha(130), aarav(280, 'happy', 'stand', true)]);
  return { ...copy, wisdom: [...copy.wisdom, closing] };
}
