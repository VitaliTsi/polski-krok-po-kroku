/* Офлайн-режим: приложение открывается без интернета.
   Стратегия «сначала сеть»: при наличии интернета всегда берётся свежая версия (и кладётся в кэш),
   без интернета — копия из кэша. Внешние сайты, сервисы (перевод, LanguageTool) и большие файлы
   из materials*/ не кэшируются. */
const CACHE = 'polski-v3';
const CORE = [
  './', 'index.html', 'manifest.webmanifest', 'css/styles.css', 'js/app.js',
  'js/data/resources.js', 'js/data/rules.js', 'js/data/dictionary.js', 'js/data/articles.js', 'js/data/exams.js', 'js/data/exams_own.js',
  'js/data/wordlists.js', 'js/data/lessons.js', 'js/data/a1.js', 'js/data/a2.js', 'js/data/practice.js', 'js/data/topics.js',
  'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  // по одному файлу: отсутствие необязательного файла (например, exams.js на сайте) не ломает установку
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null)))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/materials(_a1|_b1)?\//.test(url.pathname)) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
  );
});
