
const CACHE_NAME = "app-professores-v3";
const CACHE_PREFIX = "app-professores-";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",

  // Calculadora de notas
  "./calculadora/",
  "./calculadora/index.html",
  "./calculadora/simulador.html",
  "./calculadora/parciais.html"
];

// Instalação do Service Worker
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Ativação e limpeza dos caches antigos
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith(CACHE_PREFIX) &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Estratégia Network First
self.addEventListener("fetch", event => {

  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(async () => {

      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(event.request);

      return cachedResponse || Response.error();

    })
  );

});
