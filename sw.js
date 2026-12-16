const key='disciplina-home-planner-v3'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll(['./','./icon.png','./manifest.webmanifest'].map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(key)
  try{
   const r=await fetch(e.request,{cache:'no-cache'})
   if(r.ok)return r
   return await cache.match(e.request)||r
  }catch{return await cache.match(e.request)||(e.request.mode==='navigate'?await cache.match('./'):Response.error())}
 })())
})
