const scope = new URL(self.registration.scope);
const cachePrefix = `westbridge-wallet:${scope.href}:`;
const cacheName = `${cachePrefix}v5`;
const shell = scope.href;
const shellIndex = new URL('./index.html', scope).href;
const appAssets = new Set([
  './app.js',
  './styles.css',
  './manifest.json',
  './assets/alex-morgan.jpg',
  './assets/lettermark.svg',
  './assets/student-services-qr.svg',
  './assets/montserrat-latin-wght-normal.woff2',
  './assets/montserrat-latin-wght-italic.woff2',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
].map((path) => new URL(path, scope).href));

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const paths = [shell, ...appAssets];
    await cache.addAll(paths.map((url) => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    const url = new URL(request.url);
    url.search = '';
    url.hash = '';
    if (url.href === shell || url.href === shellIndex) {
      // Serve the shell alongside the assets from the same release.
      event.respondWith(fromCacheOrNetwork(shell, request));
    }
  } else if (appAssets.has(request.url)) {
    event.respondWith(fromCacheOrNetwork(request, request));
  }
});

async function fromCacheOrNetwork(key, request) {
  const cache = await caches.open(cacheName);
  return (await cache.match(key)) ?? fetch(request);
}
