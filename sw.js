'use strict';

const CACHE_NAME = 'gtavi-panel-v2';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './styles/tailwind-compiled.css',
  './styles/panel.css',
  './data/core-100.js',
  './data/activities.js',
  './data/collectibles.js',
  './data/guides-achievements.js',
  './metaforge-pins.js',
  './metaforge-media.js',
  './src/state.js',
  './src/metrics.js',
  './src/ui-shared.js',
  './src/map-hd.js',
  './src/renderers.js',
  './src/database.js',
  './src/modals.js',
  './src/app.js',
  './src/consent.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(req, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(req).then((cached) => {
        if (cached) return cached;
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return undefined;
      }))
  );
});
