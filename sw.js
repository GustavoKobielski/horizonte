/* Horizonte: guarda no aparelho o que já baixou. Versão 27/12 · 2 */
const H={"a":"b6d6080d","a350":"328cc35e","an225":"fa242d8b","asa":"97a034f8","ask21":"f07af709","b737":"1fbcfa7f","b747":"f460fee8","c17":"687ae746","c172":"bc24d394","conc":"d4c8bab8","f18":"a9e2b9e9","hand":"658ad005","img":"603ef63d","l":"1ca705f7","libs":"a8f19042","lm":"1e578034","mao":"1f885636","pitts":"b1489e84","rio":"3710fc87","spit":"b9643989","sr22":"20e76516"},A='hz-app',P='hz-pack',M='hz-mapa',B=new URL('./',self.location.href).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();const c=await caches.open(P);for(const r of await c.keys()){const u=new URL(r.url),d=u.href.slice(B.length).split('/')[0];if(H[d]!==u.searchParams.get('h'))await c.delete(r)}})()));
const ver=t=>(t.match(/Versão (\d\d\/\d\d · \d+)/)||[])[1]||'';
async function page(){const c=await caches.open(A),k=B+'index.html',old=await c.match(k);const net=fetch(k,{cache:'no-cache'}).then(async r=>{if(r.ok){const q=r.clone();await c.put(k,q)}return r});
  if(!old)return net;const slow=new Promise(r=>setTimeout(r,6000,0));const r=await Promise.race([net.catch(()=>0),slow]);if(r&&r.ok)return r;
  net.then(async()=>{const n=ver(await(await c.match(k)).text());for(const w of await self.clients.matchAll())w.postMessage({t:'nova',v:n})}).catch(()=>{});return old}
async function pack(q,k){const c=await caches.open(P),h=await c.match(k);if(h)return h;const r=await fetch(q);if(r.status===200)c.put(k,r.clone()).catch(()=>{});return r}
let n=0;async function mapa(q){const c=await caches.open(M),h=await c.match(q.url);if(h)return h;const r=await fetch(q);if(r.status===200&&r.type!=='opaque'&&/image|protobuf|octet/.test(r.headers.get('content-type')||'')&&+(r.headers.get('content-length')||0)<700000){c.put(q.url,r.clone()).catch(()=>{});if(++n%250===0)c.keys().then(async K=>{if(K.length>5200)for(const k of K.slice(0,1200))await c.delete(k)}).catch(()=>{})}return r}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=q.url;
  if(u.startsWith(B)){const p=u.slice(B.length).split(/[?#]/)[0],d=p.split('/')[0];if(q.mode==='navigate'&&(p===''||p==='index.html'))return e.respondWith(page());
    if(H[d]&&p!==d&&!q.headers.has('range')){if(q.destination===''&&/\/(m\.hz|m\.bin|m\.json|a\.webp|i\.hz|s\.\w+)$/.test(p))return;e.respondWith(pack(q,B+p+'?h='+H[d]))}return}
  if(q.destination===''&&/eox\.at|mapterhorn|elevation-tiles-prod|openfreemap\.org\/.*\.pbf|\/\d+\/\d+\/\d+(\.\w+)?(\?|$)|bbox=/i.test(u)&&!/plateau|hel\.fi|3dtiles|tileset|\.b3dm|\.glb/i.test(u))e.respondWith(mapa(q))});
