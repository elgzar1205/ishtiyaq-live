const CACHE = 'ishtiyaq-v187';
const SHELL = ['./index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './bg-mosque.webp', './throne.webp', './lantern.webp', './mic.webp', './frame2.webp', './giftfx2.webp', './logo.webp', './splash-bg.webp',
  './login-hero.webp', './banner.webp', './vjet.webp', './vlambo.webp', './vtiger.webp', './vsport.webp', './vkart.webp', './vjetski.webp', './pbg1.webp', './pbg2.webp', './pbg3.webp', './pbg4.webp', './hamo-gift.mp3', './hamo.webp'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    // network-first: installed app always picks up new deployments
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  if (e.request.url.includes('version.txt')) { e.respondWith(fetch(e.request, { cache: 'no-store' })); return; }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
