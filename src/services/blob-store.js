/* Yüklenmiş ama henüz yayınlanmamış (sıkıştırılmış) görseller. Adı içeriğinin özetidir: aynı görsel iki kez saklanmaz. */
import { idb } from '../lib/idb.js';

export async function saveLocalImage({ blob, hash, ext }) { await idb.set('blobs', hash, { blob, ext }); return 'local:' + hash; }
export const getLocalImage = (hash) => idb.get('blobs', hash);
export async function localImageUrl(hash) {
  const r = await getLocalImage(hash);
  if (!r) throw new Error('Görsel bu tarayıcıda bulunamadı');
  return { url: URL.createObjectURL(r.blob), temporary: true };
}
