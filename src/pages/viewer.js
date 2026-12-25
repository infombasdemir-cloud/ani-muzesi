/* Gezme modu: düzenleme kodu ve arayüzü hiç yüklenmez, sunucuya tek okuma isteği gider */
import { createMuseum, createLoader } from '../museum/create-museum.js';
import { defaultConfig } from '../config/museum-config.js';
import { getBackend } from '../services/backend.js';
import message from './message.js';

export default async function viewer(root, id) {
  const loader = createLoader(), motor = import('../museum/engine/engine.js'); motor.catch(() => {});
  const backend = id === 'ornek' ? null : await getBackend();
  const config = backend ? await backend.getMuseum(id) : defaultConfig();
  if (!config) { loader.el.remove(); return message(root, 'Müze bulunamadı', 'Müze silinmiş ya da link hatalı olabilir.'); }
  document.title = config.museum.title;
  const m = await createMuseum({ config, mode: 'viewer', loader, resolveImage: (r) => backend.resolveImage(r) });
  if (import.meta.env.DEV || location.hash === '#test') window.__museum = m;
}
