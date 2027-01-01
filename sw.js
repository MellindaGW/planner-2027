const C='planner-4',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-4')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;const own=u.origin===location.origin;if(!own&&!(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.href.startsWith('https://www.gstatic.com/firebasejs/')))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||Response.error())))});
