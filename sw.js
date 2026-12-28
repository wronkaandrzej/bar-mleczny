const C="bar-mleczny-49d2c53d82",F=["./","manifest.webmanifest","ikona-180.png","ikona-192.png","ikona-512.png","ikona-maska-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("bar-mleczny-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// najpierw nowa wersja z sieci, a bez internetu ta zapisana w telefonie
addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
const zapas=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("./"):Response.error()));
if(r.mode!=="navigate")return e.respondWith(caches.match(r).then(m=>m||fetch(r)));
e.respondWith(Promise.race([fetch(r).then(o=>{if(o.ok){const k=o.clone();caches.open(C).then(c=>c.put("./",k))}return o}),new Promise((_,x)=>setTimeout(x,4000))]).catch(zapas))});
