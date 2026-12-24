/* Sainas Mart V3: only the static shell is available offline.
   Firebase, authentication, WhatsApp, Cloudinary and order data are never cached here. */
const BASE = self.registration.scope;
const PREFIX = "sainas-mart-shell-" + encodeURIComponent(BASE) + "-";
const CACHE = PREFIX + "v3.7-20261224-payment-sizes-scroll";
const STATIC = ["index.html","sainas-emblem.webp","manifest.json","icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png"].map(p=>new URL(p,BASE).href);
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(STATIC)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=="GET"||url.origin!==self.location.origin||!url.href.startsWith(BASE))return;
  // Only serve the app's own root/index navigation. Never intercept other site paths.
  if(event.request.mode==="navigate"&&(url.pathname===new URL(BASE).pathname||url.pathname===new URL("index.html",BASE).pathname)){
    event.respondWith(fetch(event.request,{cache:"no-cache"}).catch(()=>caches.open(CACHE).then(cache=>cache.match(new URL("index.html",BASE).href))));
    return;
  }
  if(STATIC.includes(url.href))event.respondWith(caches.match(event.request,{cacheName:CACHE}).then(cached=>cached||fetch(event.request)));
});
