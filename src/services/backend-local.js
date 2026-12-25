import { idb } from '../lib/idb.js';
import { mapImages, normalizeConfig } from '../config/museum-config.js';
import { getLocalImage, localImageUrl } from './blob-store.js';

export function createLocalBackend() {
  return {
    mode: 'local',
    user: async () => ({ id: 'yerel', anonymous: true, email: null }),
    async getMuseum(id) { const m = await idb.get('local', id); return m ? normalizeConfig(m.config) : null; },
    async listMine() { const k = await idb.keys('local'); return Promise.all(k.map(async (id) => { const m = await idb.get('local', id); return { id, title: m.title, updatedAt: m.updatedAt }; })); },
    async publish(id, config, onProgress = () => {}) {
      const ext = {};
      for (const r of JSON.stringify(config).match(/local:[a-f0-9]+/g) || []) { const b = await getLocalImage(r.slice(6)); if (!b) throw new Error('Bir görsel bulunamadı, yeniden yükleyin.'); ext[r] = b.ext; }
      const c = mapImages(config, (r) => (r.startsWith('local:') ? `media:yerel/${r.slice(6)}.${ext[r]}` : r));
      onProgress(1); await idb.set('local', id, { title: c.museum.title, config: c, updatedAt: Date.now() });
      return c;
    },
    remove: (id) => idb.del('local', id),
    linkEmail: async () => { throw new Error('Yerel modda hesap yok.'); },
    signIn: async () => { throw new Error('Yerel modda hesap yok.'); },
    resolveImage: (ref) => localImageUrl(ref.startsWith('local:') ? ref.slice(6) : ref.split('/')[1].split('.')[0]),
  };
}
