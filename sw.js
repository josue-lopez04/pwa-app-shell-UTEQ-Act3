const VERSION = 'v1.0.0';
const SHELL_CACHE = `appshell-${VERSION}`;
const RUNTIME_CACHE = `runtime-${VERSION}`;

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './img/icon-192.png',
  './img/icon-512.png',
  './data/tareas.json' // también precacheamos para mostrar algo offline
];

const APP_SHELL_SET = new Set(APP_SHELL.map(p => new URL(p, self.location).href));
const DATA_PREFIX = new URL('./data/', self.location).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => ![SHELL_CACHE, RUNTIME_CACHE].includes(k)).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 1) App Shell: cache-first
  if (APP_SHELL_SET.has(url.href)) {
    event.respondWith(
      caches.match(event.request).then(cached => cached || fetch(event.request))
    );
    return;
  }

  // 2) Datos dinámicos del mismo origen: network-first con fallback a caché
  if (url.origin === self.location.origin && url.pathname.startsWith(DATA_PREFIX)) {
    event.respondWith(
      fetch(event.request).then(res => {
        const copy = res.clone();
        caches.open(RUNTIME_CACHE).then(c => c.put(event.request, copy));
        return res;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  // 3) Otros: intenta red y, si falla, usa caché si existe
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
