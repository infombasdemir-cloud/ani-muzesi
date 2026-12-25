import { h, toast } from '../lib/dom.js';
import { getBackend } from '../services/backend.js';
import { drafts } from '../services/drafts.js';
import { copy } from '../editor/publish-dialog.js';
import { museumUrl } from '../app/router.js';
import kapak from '../assets/salon.webp';

export default async function home(root) {
  const liste = h('div', { class: 'hm-list' });
  root.replaceChildren(h('main', { class: 'hm' },
    h('header', { class: 'hm-hero', style: { backgroundImage: `url(${kapak})` } }, h('div', {}, h('h1', {}, 'Anı Müzesi'), h('p', {}, 'Fotoğraflarınızı, şarkılarınızı ve hikâyelerinizi üç boyutlu bir müzeye yerleştirin, linkini sevdiklerinize gönderin.'),
      h('div', { class: 'am-row' }, h('a', { class: 'am-btn', href: '/yeni' }, 'Müzeni oluştur'), h('a', { class: 'am-btn ikincil', href: '/m/ornek' }, 'Örnek müzeyi gez')))),
    liste));
  const backend = await getBackend();
  async function ciz() {
    const [yerel, uzak, user] = await Promise.all([drafts.list().catch(() => []), backend.listMine().catch((e) => { toast(e.message); return []; }), backend.user().catch(() => null)]);
    const hepsi = new Map(uzak.map((m) => [m.id, { ...m, yayinda: true }]));
    yerel.forEach((d) => { const m = hepsi.get(d.id); hepsi.set(d.id, { id: d.id, title: d.config.museum.title, updatedAt: Math.max(d.updatedAt, m ? m.updatedAt : 0), yayinda: !!m }); });
    const sira = [...hepsi.values()].sort((a, b) => b.updatedAt - a.updatedAt);
    const satir = (m) => h('li', {}, h('div', {}, h('strong', {}, m.title || 'Adsız müze'), h('span', {}, (m.yayinda ? 'Yayında' : 'Taslak') + ', ' + new Date(m.updatedAt).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric' }))),
      h('div', { class: 'am-row' }, h('a', { class: 'am-btn kucuk', href: '/duzenle/' + m.id }, 'Düzenle'), m.yayinda && h('button', { class: 'am-btn kucuk ikincil', onclick: () => copy(museumUrl(m.id)) }, 'Linki kopyala'),
        h('button', { class: 'am-btn kucuk metin', onclick: async () => { if (!confirm(`“${m.title}” kalıcı olarak silinsin mi? ${m.yayinda ? 'Paylaştığınız link de çalışmaz.' : ''}`)) return; try { if (m.yayinda) await backend.remove(m.id); await drafts.remove(m.id); ciz(); } catch (e) { toast(e.message); } } }, 'Sil')));
    const eposta = h('input', { type: 'email', required: true, placeholder: 'ornek@eposta.com', autocomplete: 'email', 'aria-label': 'E-posta adresi' });
    liste.replaceChildren(...[
      sira.length && h('section', {}, h('h2', {}, 'Müzelerim'), h('ul', {}, sira.map(satir))),
      backend.mode === 'supabase' && (!user || user.anonymous) && h('section', {}, h('h2', {}, 'Başka cihazda oluşturduğunuz müze'), h('p', {}, 'E-postanızı daha önce bağladıysanız giriş linki gönderelim.'),
        h('form', { class: 'am-row', onsubmit: async (e) => { e.preventDefault(); try { await backend.signIn(eposta.value.trim()); toast('Giriş linki e-postanıza gönderildi.'); } catch (x) { toast(x.message); } } }, eposta, h('button', { class: 'am-btn ikincil' }, 'Giriş linki gönder'))),
      user && user.email && h('p', { class: 'hm-user' }, 'Giriş yapılan hesap: ' + user.email),
    ].filter(Boolean));
  }
  await ciz();
}
