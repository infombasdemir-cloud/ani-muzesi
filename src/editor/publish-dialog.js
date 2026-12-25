import { h, toast } from '../lib/dom.js';
import { museumUrl } from '../app/router.js';

export async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Link kopyalandı.'); }
  catch { const i = h('input', { value: text }); document.body.append(i); i.select(); const ok = document.execCommand('copy'); i.remove(); toast(ok ? 'Link kopyalandı.' : 'Link kopyalanamadı. Üstüne uzun basıp kopyalayın.'); }
}

export function publishDialog({ id, title, backend, user }) {
  const url = museumUrl(id), d = h('dialog', { class: 'am-dialog', onclose: () => d.remove() });
  const eposta = h('input', { type: 'email', placeholder: 'ornek@eposta.com', autocomplete: 'email', 'aria-label': 'E-posta adresi' });
  const koru = backend.mode === 'supabase' && user && user.anonymous && h('div', { class: 'am-note' },
    h('p', {}, 'Bu müzeyi şu an yalnız bu tarayıcıdan düzenleyebilirsiniz. E-postanızı bağlarsanız başka cihazdan da girebilirsiniz.'),
    h('form', { class: 'am-row', onsubmit: async (e) => { e.preventDefault(); if (!eposta.checkValidity() || !eposta.value) return eposta.reportValidity(); try { await backend.linkEmail(eposta.value.trim()); toast('Onay postası gönderildi. Gelen kutunuzdaki linke dokunun.'); } catch (x) { toast(x.message); } } }, eposta, h('button', { class: 'am-btn ikincil' }, 'E-postamı bağla')));
  d.append(
    h('h2', {}, 'Müzeniz yayında'), h('p', {}, 'Bu linke sahip olan herkes müzenizi gezebilir.'),
    h('p', { class: 'am-url' }, url),
    h('div', { class: 'am-row' },
      h('button', { class: 'am-btn', onclick: () => copy(url) }, 'Linki kopyala'),
      navigator.share && h('button', { class: 'am-btn ikincil', onclick: () => navigator.share({ title, url }).catch(() => {}) }, 'Paylaş'),
      h('a', { class: 'am-btn ikincil', href: '/m/' + id, target: '_blank', rel: 'noopener' }, 'Müzeyi gez')),
    ...[koru, backend.mode === 'local' && h('p', { class: 'am-note' }, 'Yerel mod: Supabase bağlanmadığı için bu link yalnız bu tarayıcıda açılır.')].filter(Boolean),
    h('button', { class: 'am-btn metin', onclick: () => d.close() }, 'Düzenlemeye dön'));
  document.body.append(d); d.showModal();
}
