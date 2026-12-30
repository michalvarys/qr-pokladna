// Appka se celá uloží do telefonu a funguje bez internetu. Nová verze se použije při dalším otevření.
const VERZE = 'pokladna-59b2543857ac', SOUBORY = ["./","app.js","apple-touch-icon.png","geist-latin-ext.woff2","geist-latin.woff2","ikona-512.png","manifest.webmanifest","qrcode.js","styl.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERZE).then(c => c.addAll(SOUBORY.map(s => new Request(s, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('pokladna-') && n !== VERZE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERZE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r ?? fetch(e.request)));
});
