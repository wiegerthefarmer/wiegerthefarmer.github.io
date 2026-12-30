// For devices that signed up for notifications at the old address. It shows them until
// the game is opened at its new address, which signs the device up again there. The copy
// of the old game goes away.
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys()){
   const cache=await caches.open(name)
   for(const kept of await cache.keys())if(kept.url.startsWith(self.registration.scope))await cache.delete(kept)
 }
 await self.clients.claim()
})()))
self.addEventListener('push',e=>{
 let m={}
 try{m=e.data.json()}catch{}
 e.waitUntil((async()=>{
   await self.registration.showNotification(m.title||'Intergalactic Splits',{body:m.body||'Something happened in your game.',icon:'/intergalactic-splits/icons/ball-192.png',data:{game:m.game}})
   if(m.waiting)await self.navigator.setAppBadge?.(m.waiting).catch(()=>{})
 })())
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 const {game}=e.notification.data??{}
 e.waitUntil(self.clients.openWindow('/intergalactic-splits/?'+(game?'game='+game:'friends')))
})
