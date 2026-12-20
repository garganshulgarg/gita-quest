// Offline support: always try the network first so updates arrive,
// and use the saved copy when there is no connection.
const CACHE = 'gita-quest-v8';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './src/styles.css',
  './src/looks.css',
  './src/look.js',
  './src/effects.js',
  './src/quest/quest.css',
  './src/quest/hurdle.js',
  './src/quest/day1.js',
  './src/quest/day2.js',
  './src/quest/day3.js',
  './src/quest/days.js',
  './src/quest/rules.js',
  './src/quest/map.js',
  './src/quest/sound.js',
  './src/quest/town.js',
  './src/quest/world.js',
  './src/quest/controls.js',
  './src/quest/panel.js',
  './src/quest/screen.js',
  './src/feather.js',
  './src/feather-icon.js',
  './src/avatar.js',
  './src/avatar-screen.js',
  './src/scene3d.js',
  './src/three/support.js',
  './src/three/face.js',
  './src/three/person.js',
  './src/three/cast.js',
  './src/three/kit.js',
  './src/three/sets.js',
  './src/three/props.js',
  './src/three/story.js',
  './src/three/sakha.js',
  './src/three/snapshot.js',
  './src/scenery-city.js',
  './src/three/stage.js',
  './src/three/house.js',
  './src/three/city.js',
  './src/three/island.js',
  './src/vendor/three.module.min.js',
  './src/vendor/three.core.min.js',
  './src/vendor/three.LICENSE',
  './src/app.js',
  './src/art.js',
  './src/dom.js',
  './src/flow.js',
  './src/game.js',
  './src/home.js',
  './src/i18n.js',
  './src/minigames.js',
  './src/narrator.js',
  './src/player.js',
  './src/profile.js',
  './src/profile-screen.js',
  './src/scene.js',
  './src/scenery.js',
  './src/screens.js',
  './src/store.js',
  './src/widgets.js',
  './src/episodes/index.js',
  './src/episodes/kit.js',
  './src/episodes/grumpy-wake.js',
  './src/episodes/first-page.js',
  './src/episodes/my-plan.js',
  './src/episodes/last-over.js',
  './src/episodes/five-minutes.js',
  './src/episodes/new-classmate.js',
  './src/episodes/not-yet.js',
  './src/episodes/mango-dare.js',
  './src/episodes/out-or-not.js',
  './src/episodes/the-push.js',
  './src/episodes/dadaji-way.js',
  './src/episodes/fallen-tower.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  // Other apps share this origin on GitHub Pages, so only remove our own old caches.
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((key) => key.startsWith('gita-quest-') && key !== CACHE)
      .map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(request);
      if (fresh.ok) await cache.put(request, fresh.clone());
      return fresh;
    } catch {
      const saved = await cache.match(request, { ignoreSearch: true });
      return saved ?? Response.error();
    }
  })());
});
