'use strict';

const scope=new URL(self.registration.scope);
const cachePrefix='arsatlas-shell:'+scope.pathname+':';
const release=8;
const cacheName=cachePrefix+'v'+release;
const shell=new URL('index.html',scope).href;
const assets=new Set([
 'styles.css','data.js','works.js','timeline.js','gallery.js','app.js','manifest.json',
 'icon-192.png','icon-512.png','icon-maskable.png',
 'works/achilles-krater.jpg','works/gotische-madonna.jpg',
 'works/botticelli-verkuendigung.jpg','works/el-greco-toledo.jpg',
 'works/vermeer-wasserkrug.jpg','works/degas-tanzklasse.jpg',
 'works/seurat-zirkus.jpg','works/van-gogh-zypressen.jpg','works/mondrian-komposition.jpg'
].map(path=>new URL(path,scope).href));

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  const files=[shell,...assets].map(url=>new Request(url,{cache:'reload'}));
  await cache.addAll(files);
  // Older pages have no update control. Activate this migration after all files are cached.
  if(release===5)await self.skipWaiting();
 })());
});

self.addEventListener('message',event=>{
 if(event.data==='activate-update')event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys
   .filter(key=>key.startsWith(cachePrefix)&&key!==cacheName)
   .map(key=>caches.delete(key)));
 })());
});

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;

 const url=new URL(request.url);
 if(url.origin!==scope.origin)return;
 url.search='';
 url.hash='';
 const isShell=request.mode==='navigate'&&(url.href===scope.href||url.href===shell);
 if(!isShell&&!assets.has(url.href))return;

 // Serve HTML and assets from the same release while a newer worker is waiting.
 event.respondWith((async()=>{
  try{
   const cache=await caches.open(cacheName);
   const response=await cache.match(isShell?shell:url.href);
   if(response)return response;
  }catch{
   // The app can still load online if the browser blocks cache access.
  }
  return fetch(request);
 })());
});
