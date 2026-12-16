const key='disciplina-home-planner-v5'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll(['./','./icon.png','./cat-180.png','./cat-192.png','./manifest.webmanifest'].map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all(['disciplina-home-v1','disciplina-home-planner-v2','disciplina-home-planner-v3','disciplina-home-planner-v4'].map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(key)
  const fallback=async()=>await cache.match(req)||(req.mode==='navigate'?await cache.match('./'):null)
  try{
   const r=await fetch(req,{cache:'no-cache'})
   if(!r.ok)return await fallback()||r
   return r
  }catch{return await fallback()||Response.error()}
 })())
})
