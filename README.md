# Gita Quest · गीता क्वेस्ट

Interactive Bhagavad Gita stories for children, in English and Hindi. A child watches an everyday problem unfold, chooses what to do, sees where that choice leads, and then hears what the Gita says about it.

**▶ Play now: https://garganshulgarg.github.io/gita-quest/**

<p>
  <img src="docs/images/story.png" width="250" alt="A block-style story scene: friends beside a mango tree">
  <img src="docs/images/reflect.png" width="250" alt="After a path: a question to think about, and meters for calm, friendship and learning">
  <img src="docs/images/rewards.png" width="250" alt="A story reward: a real-life mission and a house built from blocks">
</p>

## Purpose

This project began with a parent's wish to share the Bhagavad Gita with an 8-year-old, through play and not only through reading.

Children meet hard moments every day: losing a match, quarrelling with a friend, being dared to do something wrong, losing patience with a younger sister, or disagreeing with a grandparent. Gita Quest turns those moments into stories where the child can pause, choose and think, in a safe place to make mistakes.

We want a child to:

- **Name feelings** before acting on them.
- **See consequences** by trying different paths and comparing them.
- **Connect a verse to real life** through a situation they recognise.
- **Try it for real** with one small mission after each story.
- **Talk about it** with a parent, grandparent or teacher.

### Principles

| Principle | In the app |
|---|---|
| Choices should be realistic | The less helpful paths are tempting, as they are in life |
| No wrong turns | Every path plays out, and the child can go back and try another |
| Reward effort, not "right" answers | Blocks come from exploring, finishing and trying missions, and are never taken away. This follows the spirit of Gita 2.47 |
| The child decides | In verse 18.63, Krishna asks Arjuna to reflect fully and then do as he wishes |
| Safe for children | No sign-in, ads or tracking |

### उद्देश्य

गीता क्वेस्ट बच्चों को श्रीमद्भगवद्गीता के विचार रोज़मर्रा की कहानियों से समझाता है। बच्चा अपनी भावना पहचानता है, रास्ता चुनता है, उसका परिणाम देखता है, श्लोक सुनता है और एक छोटा-सा असली मिशन आज़माता है। लक्ष्य उपदेश देना नहीं, बल्कि सोचने और बातचीत करने का मौका देना है।

## Stories

| Topic | Story | Situation | Idea | Verse |
|---|---|---|---|---|
| ⏰ After School | 😴 The Grumpy Wake-Up | Waking up cross after an afternoon nap | Uncomfortable feelings come and go | 2.14 |
| | 📚 Just Two Sums | Study time, and the work looks huge | What is hard at first can be sweet later | 18.37 |
| | 🗓️ My Afternoon, My Plan | Play first or study first? | Balance in play, work and sleep | 6.17 |
| 💭 My Feelings | 🏏 The Last Over | A dropped catch and a teammate's laugh | Effort is in our hands; results are not fully so | 2.47 |
| | 📱 Five More Minutes | Time to stop a tablet game | How wanting turns into anger | 2.62–63 |
| | 🧮 I Can't Do It! | A tricky maths sum | The mind can be a friend or an enemy | 6.5 |
| 🧑‍🤝‍🧑 Friends and Peer Pressure | 🎒 The New Classmate | A new girl sits alone | Friendliness and compassion | 12.13–14 |
| | 🥭 The Mango Dare | Friends dare him to take what isn't theirs | Knowing what to do and what not to do | 18.30 |
| 🤝 Fights and Disagreements | ⚖️ Out or Not Out? | An argument over a catch | Truthful and kind speech | 17.15 |
| | ✋ The Push | A shove over a cricket bat | Peace, and asking for help | 16.2 |
| 🏡 Elders and Younger Ones | 🪁 Dadaji's Way | A grandfather suggests another way | Humility and honest questions | 4.34 |
| | 🧸 The Fallen Tower | A little sister knocks down a tower | Others follow our example | 3.21 |

The stories also teach children that being respectful or peaceful never means staying silent about harm: they can say no, move away and tell a grown-up they trust.

## How a story plays

1. Watch a short animated story with narration.
2. Say what the character might be feeling.
3. Take two slow breaths.
4. Choose one of three paths and watch what happens.
5. Think about a question and compare the calm, friendship and learning meters.
6. Try another path, or hear Sakha, the peacock-feather guide.
7. Read and listen to the verse.
8. Take on a real-life mission.

Along the way there is a quest map, 12 powers to collect, a 96-block wisdom house to build and a catch practice game.

## Make it yours

Tap **Add your name** on the home screen. The child then gets a greeting, becomes the hero of the stories if you like, picks a shirt colour, and hears Sakha speak to them by name. The hero stories are written for a boy.

The name stays on that device and is not part of this project, so enter it once on each phone or tablet.

## City Quest

A 3D city to explore on foot or by car. People with everyday problems wait at glowing markers. A good choice earns points; a poor one loses a few (never below zero) and can be tried again. Holding the breathing button before choosing earns a bonus. Each game day has five problems and ends with a real-life mission and a nudge to stop playing. Problems live in `src/quest/day*.js`. The story mode is unchanged: its blocks are never taken away.

## Two worlds

The child can switch between **Block World** and **Sunset City**, an original open-world-style city with neon skylines, palm trees and a car to steer. The stories are the same in both. In Sunset City they play as 3D scenes with original game-style characters, and the child can design their own hero with **Make your character**. The 3D scenes use [three.js](https://threejs.org) 0.182.0 (MIT licence), copied into `src/vendor/`; where 3D is not available, flat pictures are shown instead. Animation is reduced when the device asks for less motion.

## For parents and teachers

- **Play together:** turn on "Play together with a grown-up". Each of you chooses in secret, then you compare and talk.
- **Ask, don't tell:** "Why did you pick that?" usually starts a better conversation than naming the best answer.
- **Missions:** the child marks a mission as tried, so it is a good moment to hear how it went.

### Install on Android

1. Open the link above in Chrome.
2. Open the **⋮** menu and choose **Add to Home screen** or **Install app**.
3. Open it once while online. After that it is designed to work offline.

It also runs in a desktop browser.

### Voices

Narration uses the text-to-speech voices on your device, with a different pitch and pace for each character, so it sounds different from one device to another. If Hindi is silent, add a Hindi voice in your device's text-to-speech settings. Offline narration depends on the voice being stored on the device.

### Privacy

The app has no accounts, ads, analytics or cookies, and it sends your child's choices nowhere. Progress and any name you add are saved only in the browser on that device, so clearing site data erases them. Two things are outside the app's control: some devices use an online service to read text aloud, and GitHub Pages, which hosts the site, keeps its own server logs.

## About the content

The stories are original, and the verse meanings are **simplified retellings written for children**. The Sanskrit was compared with the [gita/gita](https://github.com/gita/gita) dataset; the meanings and Hindi text have not been reviewed by a Gita scholar. Traditions interpret the Gita in different ways, so please compare them with a translation you trust. Corrections to the Sanskrit, Hindi or English are very welcome in [issues](https://github.com/garganshulgarg/gita-quest/issues).

## Run it yourself

Plain HTML, CSS and JavaScript, with no build step and no packages to install. You need Python 3 for the local server and Node.js 22 or later for the tests.

```bash
git clone https://github.com/garganshulgarg/gita-quest.git
cd gita-quest
npm start    # open http://localhost:8080
npm test
```

### Project layout

| Path | What it holds |
|---|---|
| `src/episodes/` | One file per story, with all its text and scenes |
| `src/art.js`, `src/scenery.js` | Characters, places and objects, drawn as SVG in code |
| `src/screens.js`, `src/home.js`, `src/minigames.js` | What appears on screen |
| `src/flow.js`, `src/game.js`, `src/store.js` | Story order, rewards and saved progress |
| `src/profile.js`, `src/profile-screen.js` | The player’s name and look |
| `src/look.js`, `src/looks.css`, `src/scenery-city.js` | The two worlds |
| `src/three/`, `src/effects.js` | 3D scenes and celebrations |
| `src/narrator.js`, `src/player.js` | Speech and story playback |
| `src/i18n.js` | Interface text in both languages |
| `sw.js` | Offline support |
| `tests/` | Automated checks |

### Add a story

1. Copy a file in `src/episodes/`, give it a new `id`, and write every line in both English and Hindi.
2. Build scenes with the helpers in `src/episodes/kit.js`. Add a `speaker` to any line with words inside “curly quotes”.
3. Give it a `theme`, then import it into `src/episodes/index.js`.
4. Add the new file to the list in `sw.js`.
5. Grow the wisdom house: add one block to `BLUEPRINT` in `src/game.js` for each block the story can earn (8 for a story with three paths).
6. Run `npm test`. It checks translations, artwork names, speakers, the offline file list and the block count.

## Publishing

Every push to `main` runs the tests and, if they pass, publishes the app to GitHub Pages.

## License

No licence has been chosen yet, so permission to reuse the code or stories is not granted by default.
