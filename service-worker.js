const CACHE_NAME = "mahadev-travels-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./manifest.webmanifest",
  "./assets/mahadev-logo-transparent.png",
  "./assets/mahadev-logo-transparent-small.png",
  "./assets/vehicles/swift-dzire.webp",
  "./assets/vehicles/hyundai-creta.webp",
  "./assets/vehicles/mahindra-scorpio-n.webp",
  "./assets/vehicles/ertiga.webp",
  "./assets/vehicles/innova-crysta.webp",
  "./assets/vehicles/audi-a6.webp",
  "./assets/vehicles/mercedes-e-class.webp",
  "./assets/vehicles/bmw-5-series.webp",
  "./assets/vehicles/range-rover-vogue.webp",
  "./assets/vehicles/thar.webp",
  "./assets/vehicles/toyota-fortuner.webp",
  "./assets/vehicles/land-rover-defender.webp",
  "./assets/vehicles/tempo-traveller.webp",
  "./assets/gallery/amber-fort-arrival.webp",
  "./assets/gallery/udaipur-lake-route.webp",
  "./assets/gallery/temple-morning-pickup.webp",
  "./assets/gallery/wedding-convoy.webp",
  "./assets/gallery/desert-camp-transfer.webp",
  "./assets/gallery/corporate-fleet.webp",
  "./assets/gallery/mountain-road.webp",
  "./assets/gallery/vehicle-360-view.webp",
  "./assets/gallery/scenic-highway-drive.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match("./index.html"))
    )
  );
});
