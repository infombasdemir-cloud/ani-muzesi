/* Taslaklar ve henüz yayınlanmamış görseller tarayıcının IndexedDB'sinde durur: sunucu kotası harcanmaz.
   Tarayıcı IndexedDB'ye izin vermezse (gizli sekme, bazı uygulama içi önizlemeler) bellekte tutulur:
   uygulama çalışır, yalnız sayfa kapanınca taslak kaybolur. */
let db;
const bellek = { drafts: new Map(), blobs: new Map(), local: new Map() };
let bellekte = typeof indexedDB === 'undefined';
const open = () => (db ||= new Promise((ok, no) => {
  let r;
  try { r = indexedDB.open('ani-muzesi', 1); } catch (e) { db = null; return no(e); }
  r.onupgradeneeded = () => ['drafts', 'blobs', 'local'].forEach((s) => r.result.createObjectStore(s));
  r.onsuccess = () => ok(r.result); r.onerror = () => { db = null; no(r.error); };
  r.onblocked = () => { db = null; no(new Error('IndexedDB kilitli')); };
}));
const run = async (store, mode, f) => {
  const d = await open();
  return new Promise((ok, no) => { const t = d.transaction(store, mode), q = f(t.objectStore(store)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); });
};
const dene = async (yedek, gercek) => {
  if (!bellekte) { try { return await gercek(); } catch (e) { console.warn('IndexedDB kullanılamıyor, bellekte tutuluyor:', e && e.message); bellekte = true; } }
  return yedek();
};
export const idb = {
  get: (s, k) => dene(() => bellek[s].get(k), () => run(s, 'readonly', (o) => o.get(k))),
  set: (s, k, v) => dene(() => { bellek[s].set(k, v); }, () => run(s, 'readwrite', (o) => o.put(v, k))),
  del: (s, k) => dene(() => { bellek[s].delete(k); }, () => run(s, 'readwrite', (o) => o.delete(k))),
  keys: (s) => dene(() => [...bellek[s].keys()], () => run(s, 'readonly', (o) => o.getAllKeys())),
};
