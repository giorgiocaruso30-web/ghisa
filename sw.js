const C='ghisa-v5';const CORE=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
// cache:'reload' skips the browser's HTTP cache, so a new version never installs an old page
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const fonts=/fonts\.(googleapis|gstatic)\.com/.test(u.host);
 if(u.origin!==location.origin&&!fonts)return;
 // the saved copy opens at once; new versions arrive when sw.js changes (bump C), so a slow network never blocks the app
 e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:!fonts}).then(m=>m||(r.mode==='navigate'?c.match('./index.html'):null)).then(m=>m||fetch(r).then(res=>{if(res.ok||(fonts&&res.type==='opaque')){const cp=res.clone();e.waitUntil(c.put(r,cp))}return res}))));
});
