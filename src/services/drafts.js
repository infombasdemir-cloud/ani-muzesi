/* Taslaklar yalnız bu tarayıcıda durur; "Müzeyi Yayınla" denince sunucuya tek istek gider. */
import { idb } from '../lib/idb.js';
import { normalizeConfig } from '../config/museum-config.js';

export const drafts = {
  async get(id) { const d = await idb.get('drafts', id); return d ? { ...d, config: normalizeConfig(d.config) } : null; },
  set: (id, config, publishedAt = null) => idb.set('drafts', id, { config, publishedAt, updatedAt: Date.now() }),
  remove: (id) => idb.del('drafts', id),
  async list() { const k = await idb.keys('drafts'); return Promise.all(k.map(async (id) => ({ id, ...(await idb.get('drafts', id)) }))); },
};
