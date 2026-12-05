/* Guarda os arquivos desta versao no aparelho para o app abrir sem internet.
   Cada versao tem sua pasta e seu cache, entao uma nunca mexe na outra.
   Nenhum dado da pessoa passa por aqui. */
const CACHE = "controle-gastos-v1";
const ARQUIVOS = ["./", "index.html", "manifest.webmanifest", "fontes/fontes.css",
  "fontes/inter-latin.woff2", "fontes/grotesk-latin.woff2",
  "icones/icone-192.png", "icones/icone-512.png", "icones/icone-mascara-512.png", "icones/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
