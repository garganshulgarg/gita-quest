// Plays a list of beats like a short video: show, narrate, pause, move on.
export function createPlayer({ beats, narrate, wait, onBeat, onDone, onPause = () => {}, startIndex = 0, gap = 800 }) {
  let index = Math.min(Math.max(startIndex, 0), beats.length - 1);
  let run = 0; // anything started by an older run is ignored
  let task = null;
  let paused = false;
  let finished = false;

  function halt() {
    run += 1;
    task?.cancel();
    task = null;
  }

  function setPaused(value) {
    paused = value;
    onPause(paused);
  }

  async function play() {
    halt();
    const mine = run;
    setPaused(false);
    onBeat(beats[index], index);
    task = narrate(beats[index]);
    await task.done;
    if (mine !== run) return;
    task = wait(gap);
    await task.done;
    if (mine === run) next();
  }

  function next() {
    if (finished) return;
    if (index < beats.length - 1) {
      index += 1;
      play();
    } else {
      finished = true;
      halt();
      onDone();
    }
  }

  function back() {
    if (finished) return;
    index = Math.max(0, index - 1);
    play();
  }

  function pause() {
    if (finished || paused) return;
    halt();
    setPaused(true);
  }

  function togglePause() {
    if (finished) return;
    if (paused) play();
    else pause();
  }

  function stop() {
    finished = true;
    halt();
  }

  return { start: play, next, back, pause, togglePause, stop, get index() { return index; } };
}
