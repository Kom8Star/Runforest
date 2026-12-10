const CACHE='runforest-v5';
const FILES=["bark.jpg", "boss.mp3", "credits.mp3", "flowers.png", "grass.png", "hero.json", "icon-192.png", "icon-512.png", "index.html", "intro.mp3", "leaves.png", "levels2.mp3", "manifest.webmanifest", "pine.png", "plants.png", "rocks.jpg", "tired.mp3", "title.mp3", "trees.json", "twistbark.jpg", "twistleaves.png"];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all([...FILES.map(f=>'./'+f),'./',...CDN].map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('./index.html'))))});
