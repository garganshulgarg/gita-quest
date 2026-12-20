// Tiny original sound effects, made on the spot. No audio files.
let audio = null;

const TUNES = {
  right: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]],
  wrong: [[262, 0], [196, 0.18]],
  star: [[1319, 0], [1760, 0.07]],
  arrive: [[440, 0], [660, 0.12]],
};

export function play(name, on) {
  const Context = window.AudioContext ?? window.webkitAudioContext;
  if (!on || !Context) return;
  audio ??= new Context();
  audio.resume();
  for (const [pitch, delay] of TUNES[name]) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const at = audio.currentTime + delay;
    tone.type = name === 'wrong' ? 'sine' : 'triangle';
    tone.frequency.value = pitch;
    volume.gain.setValueAtTime(0.12, at);
    volume.gain.exponentialRampToValueAtTime(0.001, at + 0.25);
    tone.connect(volume).connect(audio.destination);
    tone.start(at);
    tone.stop(at + 0.26);
  }
}
