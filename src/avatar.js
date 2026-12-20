// The child's own Sunset City character: what can be chosen, saved on the device.
export const AVATAR = {
  skin: ['#c98a5e', '#f0c19a', '#e0a878', '#a86b45', '#7a4a2e'],
  hair: ['swoop', 'short', 'spiky', 'curly', 'buzz', 'bun'],
  hairColour: ['#2b1d14', '#120c08', '#6b3f1d', '#d9a441', '#2f6fed', '#ff3d7f'],
  top: ['hoodie', 'jacket', 'tee'],
  topColour: ['#f5b301', '#ff3d7f', '#2de2e6', '#e5484d', '#2f9e63', '#7b2ff7', '#f4f4f8', '#20202c'],
  pants: ['#2d4a8a', '#20202c', '#6b7280', '#8a6a44', '#3f6b4a'],
  shoes: ['#ff3d3d', '#f4f4f8', '#2f6fed', '#20202c', '#ffd23f'],
  extra: ['cap', 'shades', 'headphones', 'none'],
};
export const AVATAR_KEYS = Object.keys(AVATAR);

export const cleanAvatar = (value) => Object.fromEntries(AVATAR_KEYS.map(
  (key) => [key, AVATAR[key].includes(value?.[key]) ? value[key] : AVATAR[key][0]]));

export const randomAvatar = (random = Math.random) => Object.fromEntries(AVATAR_KEYS.map(
  (key) => [key, AVATAR[key][Math.floor(random() * AVATAR[key].length)]]));
