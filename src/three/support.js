// Some browsers have 3D switched off. Check once, so the app can say so.
let answer = null;

export function canDraw3d() {
  if (answer === null) {
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      answer = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      answer = false;
    }
  }
  return answer;
}
