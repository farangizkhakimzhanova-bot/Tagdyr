const CACHE = "tagdyr-v1";
const FILES = [
  "./",
  "./manifest.webmanifest",
  "./install.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/author.jpg",
  "./images/characters/aset.webp",
  "./images/characters/azhar.webp",
  "./images/characters/baiserke.webp",
  "./images/characters/bibi.webp",
  "./images/characters/boke.webp",
  "./images/characters/demezhan.webp",
  "./images/characters/dokhalday.webp",
  "./images/characters/kerimbay.webp",
  "./images/characters/li.webp",
  "./images/characters/maten.webp",
  "./images/characters/shi.webp",
  "./images/characters/yryskan.webp",
  "./images/characters/ysqaq.webp",
  "./images/cover.jpg",
  "./images/cover.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith("tagdyr-") && key !== CACHE)
      .map((key) => caches.delete(key))
  )));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match(new URL("./", self.registration.scope))));
    return;
  }

  event.respondWith(caches.match(request).then((cached) => cached || fetch(request)));
});
