// RunTracker v1 retirada: aquest service worker esborra la còpia desada de la v1 i es dona de baixa.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  const keys = await caches.keys();
  // "runtracker-v2" és la memòria cau de la v2 (mateix origen): no s'ha de tocar.
  await Promise.all(keys.filter(k => /^runtracker-v\d+$/.test(k) && k !== "runtracker-v2").map(k => caches.delete(k)));
  await self.registration.unregister();
  const clients = await self.clients.matchAll({ type: "window" });
  clients.forEach(c => c.navigate("/Runtracker-v2/"));
})()));
