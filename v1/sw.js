/* Guarda os arquivos desta versao no aparelho para o app abrir sem internet.
   Com internet, sempre busca primeiro a copia mais nova (assim atualizacoes
   chegam a quem ja instalou); sem internet, usa a copia guardada.
   Nenhum dado da pessoa passa por aqui. */
const CACHE = "controle-gastos-v1-20261205065848";
const ARQUIVOS = ["./", "index.html", "manifest.webmanifest", "fontes/fontes.css",
  "fontes/inter-latin.woff2", "fontes/grotesk-latin.woff2",
  "icones/icone-192.png", "icones/icone-512.png", "icones/icone-mascara-512.png", "icones/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("controle-gastos-v1") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
