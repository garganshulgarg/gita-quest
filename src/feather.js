// A peacock feather, described once and drawn both as SVG and on a canvas.
const oval = (cx, cy, rx, ry) =>
  `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0 Z`;

// Fine green-gold barbs sweeping up and out from the quill.
const BARBS = Array.from({ length: 17 }, (_, i) => {
  const y = 112 - i * 5.4;
  const reach = 20 + Math.sin((i / 16) * Math.PI) * 22;
  return [-1, 1].map((side) =>
    `M50 ${y} Q${50 + side * reach * 0.6} ${y - 6} ${50 + side * reach} ${y - 24 + i * 0.4}`).join(' ');
}).join(' ');

export const FEATHER = [
  { d: 'M50 158 Q47 120 50 62', stroke: '#c9b26a', width: 3 },
  { d: BARBS, stroke: '#1f9d6b', width: 2 },
  { d: oval(50, 48, 30, 40), fill: '#2fae74' },
  { d: oval(50, 50, 24, 31), fill: '#e8b53a' },
  { d: oval(50, 53, 19, 23), fill: '#a5642a' },
  { d: oval(50, 55, 15, 18), fill: '#16b7c9' },
  { d: 'M50 45 C62 40 68 58 58 68 C54 72 46 72 42 68 C32 58 38 40 50 45 Z', fill: '#1d2b8f' },
  { d: oval(46, 54, 4, 5), fill: '#6f8bff' },
];

export const featherSvg = () => `<svg viewBox="0 0 100 160" class="feather" aria-hidden="true" fill="none" stroke-linecap="round">${
  FEATHER.map(({ d, fill, stroke, width }) => (fill
    ? `<path d="${d}" fill="${fill}"/>`
    : `<path d="${d}" stroke="${stroke}" stroke-width="${width}"/>`)).join('')}</svg>`;

export function drawFeather(context, height) {
  context.save();
  context.scale(height / 160, height / 160);
  context.lineCap = 'round';
  for (const { d, fill, stroke, width } of FEATHER) {
    const path = new Path2D(d);
    if (fill) {
      context.fillStyle = fill;
      context.fill(path);
    } else {
      context.strokeStyle = stroke;
      context.lineWidth = width;
      context.stroke(path);
    }
  }
  context.restore();
}
