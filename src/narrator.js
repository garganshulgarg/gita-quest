// Reads lines aloud with the device's own voices, giving each character a
// different pitch and pace. Falls back to a silent reading timer when sound is
// off or no suitable voice exists.
export const readingTime = (text) => 1500 + text.length * 60;

export const VOICES = {
  narrator: { pitch: 1.2, rate: 0.95 },
  aarav: { pitch: 1.55, rate: 1 },
  kabir: { pitch: 1.35, rate: 1.03 },
  meera: { pitch: 1.75, rate: 0.98 },
  maa: { pitch: 1.05, rate: 0.93 },
  dada: { pitch: 0.75, rate: 0.84 },
  pihu: { pitch: 1.95, rate: 1.02 },
  sakha: { pitch: 1.4, rate: 0.86 },
};

// Words inside “quotes” belong to the speaker; the rest to the storyteller.
export function voiceParts(text, speaker) {
  if (!speaker) return [{ role: 'narrator', text }];
  if (!text.includes('“') || speaker === 'sakha') return [{ role: speaker, text }];
  return text.split(/“([^”]*)”/)
    .map((part, i) => ({ role: i % 2 ? speaker : 'narrator', text: part.trim() }))
    .filter((part) => /[\p{L}\p{N}]/u.test(part.text));
}

export function wait(ms, timers = globalThis) {
  let id;
  const done = new Promise((resolve) => { id = timers.setTimeout(resolve, ms); });
  return { done, cancel: () => timers.clearTimeout(id) };
}

export function pickVoice(voices, lang) {
  const normal = (v) => v.lang.replace('_', '-').toLowerCase();
  const indian = voices.filter((v) => normal(v) === `${lang}-in`);
  // Voices stored on the device follow pitch settings more reliably.
  return indian.find((v) => v.localService)
    ?? indian[0]
    ?? voices.find((v) => normal(v).startsWith(lang))
    ?? null;
}

export function createNarrator(env = globalThis) {
  const synth = env.speechSynthesis;
  const Utterance = env.SpeechSynthesisUtterance;
  const available = Boolean(synth && Utterance);
  if (available) synth.getVoices(); // starts voice loading on Android

  // False only when the device lists voices and none speaks this language.
  function canSpeak(lang) {
    if (!available) return false;
    const voices = synth.getVoices();
    return voices.length === 0 || pickVoice(voices, lang) !== null;
  }

  // `input` is a string, or a list of { role, text } parts.
  function speak(input, lang, muted = false) {
    const parts = typeof input === 'string' ? voiceParts(input) : input;
    const whole = parts.map((part) => part.text).join(' ');
    if (muted || !canSpeak(lang)) return wait(readingTime(whole), env);

    let timer;
    let settled = false;
    let finish;
    const done = new Promise((resolve) => { finish = resolve; });
    const settle = (delay) => {
      if (settled) return;
      env.clearTimeout(timer);
      timer = env.setTimeout(() => { settled = true; finish(); }, delay);
    };
    const started = Date.now();
    const voice = pickVoice(synth.getVoices(), lang);
    synth.cancel();
    parts.forEach((part, i) => {
      const utterance = new Utterance(part.text);
      utterance.lang = `${lang}-IN`;
      if (voice) utterance.voice = voice;
      Object.assign(utterance, VOICES[part.role] ?? VOICES.narrator);
      if (i === parts.length - 1) {
        // An instant "end" means nothing was really spoken; leave time to read.
        utterance.onend = () => settle(Date.now() - started < 600 ? readingTime(whole) : 0);
      }
      utterance.onerror = () => settle(readingTime(whole));
      synth.speak(utterance);
    });
    // Some browsers never report the end, so always have a time limit.
    timer = env.setTimeout(() => { settled = true; finish(); }, readingTime(whole) * 2 + 4000);

    return {
      done,
      cancel: () => {
        settled = true;
        env.clearTimeout(timer);
        synth.cancel();
      },
    };
  }

  const stop = () => { if (available) synth.cancel(); };
  return { speak, stop, canSpeak };
}
