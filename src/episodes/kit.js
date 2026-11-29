// Shorthand used by every story file.
export const t = (en, hi) => ({ en, hi });

const actor = (who) => (x, mood, pose = 'stand', flip = false) => ({ who, x, mood, pose, flip });
export const aarav = actor('aarav');
export const kabir = actor('kabir');
export const meera = actor('meera');
export const maa = actor('maa');
export const dada = actor('dada');
export const pihu = actor('pihu');
export const sakha = (x) => actor('sakha')(x, 'calm');

const stage = (place) => (actors, prop = null, time = 'day') => ({ place, time, actors, prop });
export const ground = stage('ground');
export const home = stage('home');
export const school = stage('school');
export const garden = stage('garden');
export const sky = (actors) => ({ place: 'sky', time: 'night', actors, prop: null });

// `speaker` says whose voice reads the words inside “quotes”.
export const beat = (en, hi, scene, speaker = null) => ({ line: t(en, hi), scene, speaker });
export const wise = (en, hi, actors) => beat(en, hi, sky(actors), 'sakha');

export const feeling = (id, emoji, label, reply) => ({ id, emoji, label, reply });
export const AFTER_FEELING = t('All these feelings are okay. What we do next is our choice.',
  'ये सारी भावनाएँ ठीक हैं। आगे क्या करना है, यह हम चुनते हैं।');
