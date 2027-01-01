// USpeak Daily — Lightweight Service Worker for Offline Caching & PWA Support

const CACHE_NAME = 'uspeak-daily-v80';
const ASSETS = [
  './',
  './index.html',
  './zh.html',
  './ru.html',
  './manifest.json',
  './manifest-zh.json',
  './styles/tokens.css',
  './styles/app.css?v=80',
  './styles/zh-theme.css',
  './src/data/numbers-mastery-pack.js',
  './src/engine/numbers-mastery-studio.js',
  './assets/icon.svg',
  './assets/icon-zh.svg',
  './assets/coach-emma.jpg',
  './assets/coach-desk-listening.jpg',
  './assets/coach-desk-speaking.jpg',
  './assets/coach-lin.jpg',
  './assets/coach-lin-listening.jpg',
  './assets/coach-lin-speaking.jpg',
  './src/app.js',
  './src/data/curriculum.js',
  './src/data/curriculum-expansion.js',
  './src/data/curriculum-expansion-2.js',
  './src/data/conversations.js',
  './src/data/game.js',
  './src/data/live-classes.js',
  './src/data/listening-drills.js',
  './src/data/listening-drills-drops.js',
  './src/data/listening-drills-30day.js',
  './src/data/daily-upgrades-state.js',
  './src/data/elsa-suite-data.js',
  './src/data/elsa-suite-expansion.js',
  './src/data/immersion-episodes.js',
  './src/data/immersion-episodes-expansion.js',
  './src/data/shadowing-topics-expansion.js',
  './src/data/addictive-stories-pack.js',
  './src/data/boss-arena-pack.js',
  './src/data/daily-content-drops.js',
  './src/data/live-call-topics.js',
  './src/data/live-call-topics-expansion.js',
  './src/data/natural-fluency-pack.js',
  './src/data/natural-fluency-expansion.js',
  './src/data/pro-curriculum-pack.js',
  './src/data/pro-curriculum-expansion.js',
  './src/engine/speech.js',
  './src/engine/scorer.js',
  './src/engine/storage.js',
  './src/engine/reminders.js',
  './src/engine/sfx.js',
  './src/engine/ai-teacher.js',
  './src/engine/ai-learning-coach.js',
  './src/engine/smart-ux-hub.js',
  './src/engine/addictive-flow-feed.js',
  './src/engine/speaking-boss-arena.js',
  './src/engine/ambience.js',
  './src/engine/audio-compare.js',
  './src/engine/meeting-prep.js',
  './src/engine/listening-scaffold.js',
  './src/engine/archive-store.js',
  './src/engine/daily-upgrades.js',
  './src/engine/daily-upgrades-30.js',
  './src/engine/daily-upgrades-30-ui.js',
  './src/engine/daily-rotation.js',
  './src/engine/daily-chat-evolution.js',
  './src/engine/mission-progress.js',
  './src/engine/shadowing-topics.js',
  './src/engine/immersion-studio.js',
  './src/engine/live-voice-call.js',
  './src/engine/fluency-432-studio.js',
  './src/engine/elsa-suite-ui.js',
  './src/zh/app-zh.js',
  './src/zh/data/curriculum-zh.js',
  './src/zh/data/conversations-zh.js',
  './src/zh/data/game-zh.js',
  './src/zh/data/live-classes-zh.js',
  './src/zh/data/listening-drills-zh.js',
  './src/zh/data/hsk1-2-pack.js',
  './src/zh/data/hsk3-pack.js',
  './src/zh/data/daily-native-zh.js',
  './src/zh/data/sentence-structure-zh.js',
  './src/zh/data/elsa-suite-zh-data.js',
  './src/zh/data/elsa-suite-zh-expansion.js',
  './src/zh/data/pro-curriculum-zh-pack.js',
  './src/zh/data/pro-curriculum-zh-expansion.js',
  './src/zh/engine/speech-zh.js',
  './src/zh/engine/scorer-zh.js',
  './src/zh/engine/storage-zh.js',
  './src/zh/engine/reminders-zh.js',
  './src/zh/engine/ai-teacher-zh.js',
  './src/zh/engine/natural-dialogue-zh.js',
  './src/zh/engine/elsa-suite-zh-ui.js',
  './src/ru/app-ru.js',
  './src/ru/data/curriculum-ru.js',
  './src/ru/data/zero-starter-ru.js',
  './src/ru/engine/speech-ru.js',
  './src/ru/engine/zero-starter-ui.js',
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
  const url = event.request.url || '';
  const isCode = /\.(html|js|css|json)(\?|$)/i.test(url) || event.request.mode === 'navigate';
  event.respondWith(
    fetch(event.request, isCode ? { cache: 'no-store' } : undefined)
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

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './index.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
