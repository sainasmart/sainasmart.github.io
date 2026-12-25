// Retire the old site shell, without touching authentication, localStorage or customer data.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  const prefix="sainas-mart-shell-"+encodeURIComponent(self.registration.scope)+"-";
  await Promise.all((await caches.keys()).filter(key=>key.startsWith(prefix)).map(key=>caches.delete(key)));
  await self.clients.claim();
  await self.registration.unregister();
})()));
