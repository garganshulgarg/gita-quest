import lastOver from './last-over.js';
import fiveMinutes from './five-minutes.js';
import newClassmate from './new-classmate.js';
import notYet from './not-yet.js';

// Listed in quest-map order. To add a story: create a file like these, add it
// here and to the file list in sw.js, and give the house enough blocks (game.js).
export const EPISODES = [lastOver, fiveMinutes, newClassmate, notYet];
