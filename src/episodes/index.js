import grumpyWake from './grumpy-wake.js';
import firstPage from './first-page.js';
import myPlan from './my-plan.js';
import lastOver from './last-over.js';
import fiveMinutes from './five-minutes.js';
import notYet from './not-yet.js';
import newClassmate from './new-classmate.js';
import mangoDare from './mango-dare.js';
import outOrNot from './out-or-not.js';
import thePush from './the-push.js';
import dadajiWay from './dadaji-way.js';
import fallenTower from './fallen-tower.js';

export const THEMES = ['routine', 'self', 'friends', 'conflict', 'family'];

// Listed in quest-map order, grouped by topic. To add a story: create a file
// like these, add it here and to the file list in sw.js, and give the house
// enough blocks (game.js).
export const EPISODES = [
  grumpyWake, firstPage, myPlan,
  lastOver, fiveMinutes, notYet,
  newClassmate, mangoDare,
  outOrNot, thePush,
  dadajiWay, fallenTower,
];
