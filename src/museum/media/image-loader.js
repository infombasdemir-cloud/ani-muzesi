/* Görselleri sırayla ve sınırlı sayıda indirir, çözer ve önbellekte tutar.
   Aynı görsel iki yerde kullanılsa da bir kez iner. release() eski görseli bırakır. */
export function createImageLoader({ resolve, concurrency = 4 }) {
  const cache = new Map(), queue = [], blobUrls = new Map(); let active = 0, closed = false;
  const birak = (ref) => { if (blobUrls.has(ref)) { URL.revokeObjectURL(blobUrls.get(ref)); blobUrls.delete(ref); } };

  async function fetchImage(ref) {
    for (let n = 0; ; n++) {
      try {
        const { url, temporary } = await resolve(ref);
        if (temporary) { birak(ref); blobUrls.set(ref, url); }
        const im = new Image();
        if (!/^(blob|data):/.test(url)) im.crossOrigin = 'anonymous'; /* WebGL dokusu olabilmesi için gerekli */
        im.decoding = 'async'; im.src = url; await im.decode();
        return im;
      } catch (e) { if (n >= 1) throw e; await new Promise((r) => setTimeout(r, 1200)); }
    }
  }
  function next() {
    while (!closed && active < concurrency && queue.length) {
      const q = queue.shift(); active++;
      fetchImage(q.ref).then(q.ok, (e) => { cache.delete(q.ref); q.no(e); }).finally(() => { active--; next(); });
    }
  }
  return {
    load(ref) {
      if (!cache.has(ref)) cache.set(ref, new Promise((ok, no) => { queue.push({ ref, ok, no }); next(); }));
      return cache.get(ref);
    },
    release(ref) { cache.delete(ref); birak(ref); },
    dispose() { closed = true; queue.length = 0; cache.clear(); [...blobUrls.keys()].forEach(birak); },
  };
}
