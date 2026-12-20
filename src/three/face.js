// Faces are painted on a canvas, so each mood, blink and spoken word is cheap.
const INK = '#2a1710';

export const EMOTES = { angry: '💢', sad: '💧', surprised: '❗', sleepy: '💤', laugh: '😂', happy: '✨', shy: '💗' };

export function drawFace(context, { mood, blink, open }) {
  context.clearRect(0, 0, 256, 256);
  context.lineCap = 'round';
  const line = (width, colour, draw) => {
    context.lineWidth = width;
    context.strokeStyle = colour;
    context.beginPath();
    draw();
    context.stroke();
  };
  const disc = (x, y, rx, ry, colour) => {
    context.fillStyle = colour;
    context.beginPath();
    context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    context.fill();
  };

  const shut = blink || ['calm', 'laugh', 'sleepy'].includes(mood);
  for (const x of [88, 168]) {
    if (shut) {
      line(8, INK, () => context.arc(x, mood === 'laugh' ? 124 : 104, 20, ...(mood === 'laugh' ? [1.15 * Math.PI, 1.85 * Math.PI] : [0.15 * Math.PI, 0.85 * Math.PI])));
    } else {
      const big = mood === 'surprised' ? 1.18 : 1;
      disc(x, 116, 24 * big, 28 * big, '#ffffff');
      disc(x, 120, 15, 18, '#4a2a18');
      disc(x, 120, 8, 10, '#0d0604');
      disc(x + 6, 112, 5, 6, '#ffffff');
    }
  }

  // Eyebrows carry most of the feeling.
  const tilt = { angry: 16, sad: -14, shy: -6, surprised: 0 }[mood] ?? 0;
  const height = mood === 'surprised' ? 66 : 78;
  line(10, INK, () => { context.moveTo(66, height - tilt / 2); context.lineTo(108, height + tilt / 2); });
  line(10, INK, () => { context.moveTo(190, height - tilt / 2); context.lineTo(148, height + tilt / 2); });

  if (open) disc(128, 188, 22, 18, '#5a1b1b');
  else if (mood === 'laugh') {
    context.fillStyle = '#5a1b1b';
    context.beginPath();
    context.arc(128, 172, 34, 0, Math.PI);
    context.fill();
    context.fillStyle = '#ffffff';
    context.fillRect(100, 172, 56, 9);
  } else if (mood === 'happy' || mood === 'calm') line(9, '#7a2e24', () => context.arc(128, 162, 32, 0.2 * Math.PI, 0.8 * Math.PI));
  else if (mood === 'sad' || mood === 'angry') line(9, '#7a2e24', () => context.arc(128, 214, 30, 1.22 * Math.PI, 1.78 * Math.PI));
  else if (mood === 'surprised') disc(128, 188, 14, 20, '#5a1b1b');
  else if (mood === 'sleepy') disc(128, 186, 11, 13, '#5a1b1b');
  else line(9, '#7a2e24', () => { context.moveTo(112, 184); context.lineTo(144, 184); });

  if (mood === 'shy' || mood === 'happy') for (const x of [58, 198]) disc(x, 158, 17, 10, '#ff5a6e55');
  if (mood === 'sad') disc(190, 164, 8, 13, '#62c4ffdd');
}
