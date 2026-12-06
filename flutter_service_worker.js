// يحل محل flutter_service_worker.js القديم: يمسح الكاش، يلغي نفسه، ويعيد تحميل الصفحات المفتوحة
// عشان الزوار اللي عندهم نسخة قديمة مخزّنة يشوفون آخر نسخة.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
