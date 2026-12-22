/* Santa Shortlist TV: keeps the TV page, the show, the game file and the fonts on the laptop so the game still plays if the wifi drops. */
const V = 'sl-tv-v3';
const CORE = ['tv.html', 'game-core.js', 'show/show.js', 'show/show.css', 'show/vo.js', 'show/howto.js', 'show/santa3d.js', 'show/files.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith('sl-tv-') && k !== V);
    await Promise.all(old.map(k => caches.delete(k))); await self.clients.claim();
    /* a laptop still showing the previous TV page is moved on to this one by itself. The part after # (the photo link) is kept */
    if (old.length) for (const c of await self.clients.matchAll({ type: 'window' })) {
      const u = new URL(c.url); if (!/tv\.html$/.test(u.pathname)) continue;
      u.searchParams.set('v', V.slice(-1)); c.navigate(u.href).catch(() => {}); /* not awaited: the new page waits for this step to finish */
    }
  })());
});
function swr(req) {
  return caches.open(V).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
}
/* newest copy if the internet answers promptly, otherwise the saved copy */
function netFirst(req, wait) {
  return caches.open(V).then(c => {
    const key = req.url.split('?')[0], net = fetch(key, { cache: 'no-cache' }).then(r => { if (r.status === 200) c.put(key, r.clone()); return r; });
    const saved = () => c.match(key).then(hit => hit || net);
    if (!wait) return net.catch(saved);
    return Promise.race([net, new Promise(r => setTimeout(r, wait))]).then(r => r || saved()).catch(saved);
  });
}
function cacheFirst(req) {
  return caches.open(V).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })));
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname.endsWith('gstatic.com') || u.hostname.endsWith('googleapis.com')) {
    if (u.hostname === 'firestore.googleapis.com') return;
    e.respondWith(swr(r)); return;
  }
  if (u.origin !== location.origin) return;
  if (/game-meta\.json$/.test(u.pathname)) { e.respondWith(netFirst(r)); return; }
  if (/\/game-[^/]+\.json$/.test(u.pathname)) { e.respondWith(cacheFirst(r)); return; }
  if (/\/show\/|tv\.html$|game-core\.js$/.test(u.pathname)) { if (r.headers.has('range')) return; e.respondWith(netFirst(r, 3000)); return; }
});
