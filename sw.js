// Rede primeiro, cache como reserva: atualizações chegam na hora e o jogo abre sem internet.
const CACHE = 'meio-termo-v1';
const ARQUIVOS = [
  './', 'index.html', 'css/estilo.css', 'js/app.js', 'js/temas.js', 'js/sorteio.js', 'js/jogo.js',
  'js/mostrador.js', 'manifest.webmanifest', 'icone.svg', 'icone-180.png', 'icone-192.png', 'icone-512.png',
  'fontes/barlow-latin-400-normal.woff2', 'fontes/barlow-latin-600-normal.woff2',
  'fontes/barlow-condensed-latin-600-normal.woff2', 'fontes/barlow-condensed-latin-700-normal.woff2',
];
self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (ev) => {
  // O domínio é compartilhado com outros projetos do GitHub Pages: só mexe nos caches daqui.
  ev.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => /^(meio-termo|sintonia)-/.test(k) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== location.origin) return;
  ev.respondWith(fetch(ev.request)
    .then((r) => {
      if (r.ok) { const copia = r.clone(); ev.waitUntil(caches.open(CACHE).then((c) => c.put(ev.request, copia))); }
      return r;
    })
    .catch(async () => (await caches.match(ev.request, { ignoreSearch: true })) || Response.error()));
});
