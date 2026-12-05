self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.includes('minha-meta'))await caches.delete(k);await self.clients.claim()})()));
// version 2.1
