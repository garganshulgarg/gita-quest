// What each character looks like in Sunset City. The hero is the child's own.
import { cleanAvatar } from '../avatar.js';

const look = (skin, hair, hairColour, top, topColour, pants, shoes, more = {}) =>
  ({ skin, hair, hairColour, top, topColour, pants, shoes, extra: 'none', size: 1, ...more });

const CAST = {
  kabir: look('#b97a50', 'short', '#160f0a', 'jacket', '#2f9e63', '#3d3550', '#f4f4f8', { extra: 'cap' }),
  meera: look('#d29a6e', 'long', '#231209', 'hoodie', '#8e4fd1', '#47306e', '#ff7eb6'),
  maa: look('#c68b62', 'bun', '#1b0f0a', 'kurta', '#d9486e', '#7a2346', '#8a5a36', { size: 1.18, bindi: true }),
  dada: look('#bd845c', 'sides', '#e9e9ee', 'kurta', '#f1e6cc', '#8d8272', '#6d4326', { size: 1.16, extra: 'glasses', moustache: true, trim: '#c7a45a', flare: 0.32 }),
  pihu: look('#d6a074', 'pigtails', '#2a160c', 'tee', '#ff7eb6', '#c2558a', '#ffd23f', { size: 0.74 }),
};

export const styleFor = (who, avatar) => (who === 'aarav' ? { ...cleanAvatar(avatar), extraColour: '#2f6fed', size: 1 } : CAST[who]);
