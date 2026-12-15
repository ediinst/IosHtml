const CACHE = "ioshtml-shell-v34";
const APP_SHELL = ["./", "./index.html", "./modules/project-engine.js", "./modules/advanced-workspace.js", "./modules/project-intelligence.js", "./modules/project-intelligence-core.js", "./modules/html-import.js", "./modules/preview-runtime.js", "./modules/cloud-repository.js", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("ioshtml-shell-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const scopeURL = new URL(self.registration.scope);
  if (url.pathname.startsWith(new URL("api/", scopeURL).pathname)) return;
  if (request.mode === "navigate") {
    const appIndexURL = new URL("index.html", scopeURL).href;
    const isAppShellNavigation = url.pathname === scopeURL.pathname || url.pathname === appIndexURL.replace(scopeURL.origin, "");
    if (!isAppShellNavigation) return;
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(appIndexURL, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match(appIndexURL)) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE);
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      return Response.error();
    }
  })());
});
