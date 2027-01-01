// Fa funzionare l'app anche senza internet.
const CACHE = 'scadenze-v65';
// Il programma che legge le foto pesa: ha una memoria sua, che resta anche quando l'app si aggiorna. Se cambia, cambiare il numero.
const CACHE_LETTURA = 'scadenze-lettura-1';
const FILE = ['./', './index.html', './style.css', './app.js', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n !== CACHE && n !== CACHE_LETTURA).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// Prima prova internet (per avere sempre l'ultima versione), se manca usa la copia salvata.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.includes('.apk')) return; // l'APK si scarica sempre dal sito, senza tenerne una copia
  if (e.request.url.includes('/lettura/')) {
    e.respondWith(caches.open(CACHE_LETTURA).then(c => c.match(e.request.url).then(r => r ||
      fetch(e.request.url).then(n => { if (n.ok) c.put(e.request.url, n.clone()); return n; }))));
    return;
  }
  e.respondWith(
    // no-cache: chiede sempre al sito se il file è cambiato, senza fidarsi della copia del telefono
    fetch(e.request.url, { cache: 'no-cache' })
      .then(r => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); } return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
