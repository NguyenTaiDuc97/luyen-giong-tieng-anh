// USpeak Daily — Lightweight Service Worker for Offline Caching & PWA Support

const CACHE_NAME = 'uspeak-daily-v7';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles/tokens.css',
  './styles/app.css',
  './assets/icon.svg',
  './assets/coach-emma.jpg',
  './assets/coach-desk-listening.jpg',
  './assets/coach-desk-speaking.jpg',
  './src/app.js',
  './src/data/curriculum.js',
  './src/data/conversations.js',
  './src/data/game.js',
  './src/data/live-classes.js',
  './src/data/listening-drills.js',
  './src/engine/speech.js',
  './src/engine/scorer.js',
  './src/engine/storage.js',
  './src/engine/reminders.js',
  './src/engine/sfx.js',
  './src/engine/ai-teacher.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
