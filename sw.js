const prefix = 'uso-ias-' + self.registration.scope + '-'
const version = prefix + 'v3'
const files = ['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png']
const urls = new Set(files.map(path => new URL(path,self.registration.scope).href))
self.addEventListener('install', event => event.waitUntil(
  caches.open(version).then(cache => cache.addAll(files)).then(() => self.skipWaiting())
))
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim())
))
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  url.search = ''
  if (request.method !== 'GET' || !urls.has(url.href)) return
  event.respondWith(caches.open(version).then(async cache =>
    (await cache.match(url.href)) || fetch(request)))
})
