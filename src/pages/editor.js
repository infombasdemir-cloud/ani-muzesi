/* Düzenleme modu */
import '../styles/editor.css';
import { createMuseum, createLoader } from '../museum/create-museum.js';
import { normalizeConfig } from '../config/museum-config.js';
import { PAINTINGS, U_WALL } from '../config/slots.js';
import { getBackend } from '../services/backend.js';
import { drafts } from '../services/drafts.js';
import { createPanel } from '../editor/panel.js';
import { publishDialog } from '../editor/publish-dialog.js';
import { h, toast } from '../lib/dom.js';
import message from './message.js';

export default async function editor(root, id) {
  const loader = createLoader('DÜZENLEYİCİ HAZIRLANIYOR'), backend = await getBackend();
  let taslak = await drafts.get(id);
  if (!taslak) { /* başka cihazda oluşturulmuş olabilir: yalnız sahibi düzenleyebilir */
    const benim = (await backend.listMine()).some((m) => m.id === id), c = benim && (await backend.getMuseum(id));
    if (!c) { loader.el.remove(); return message(root, 'Bu müze burada düzenlenemiyor', 'Müzeyi oluşturduğunuz tarayıcıyı kullanın ya da ana sayfadan e-postanızla giriş yapın.'); }
    taslak = { config: c, publishedAt: Date.now() };
  }
  let config = taslak.config, yayin = taslak.publishedAt, museum = null, zaman = 0, sayac = 0;
  document.title = 'Düzenle · ' + config.museum.title;

  const durum = h('span', { class: 'ed-state', role: 'status' }), ad = h('strong');
  const yaz = () => { ad.textContent = config.museum.title || 'Adsız müze'; durum.textContent = yayin ? 'Yayınlanmamış değişiklik var' : 'Taslak, bu tarayıcıda saklanıyor'; };
  const kaydet = () => drafts.set(id, config, yayin).catch(() => toast('Taslak kaydedilemedi. Tarayıcının gizli modda olmadığından emin olun.'));
  function set(f) {
    config = structuredClone(config); f(config); config = normalizeConfig(config); sayac++;
    museum && museum.update(config); yaz(); clearTimeout(zaman); zaman = setTimeout(kaydet, 500);
  }
  addEventListener('pagehide', () => { clearTimeout(zaman); kaydet(); });

  museum = await createMuseum({
    config, mode: 'editor', loader, resolveImage: backend.resolveImage,
    onPick: (tur, hedef) => {
      const i = tur === 'painting' ? PAINTINGS.findIndex((p) => p.engine === hedef) : -1;
      ac(true); if (i >= 0) panel.openPainting(i); else if (U_WALL.some((u) => u.engine === hedef)) panel.open('uWall', false);
      return true;
    },
  });
  if (import.meta.env.DEV || location.hash === '#test') window.__museum = museum;

  const look = (v) => { if (!museum.look(v)) toast('Önce koltuktan ya da plak sahnesinden çıkın.'); };
  const panel = createPanel({ get: () => config, set, resolve: backend.resolveImage, look });
  const ac = (v) => { kap.classList.toggle('acik', v); tut.setAttribute('aria-expanded', String(v)); tut.setAttribute('aria-label', v ? 'Paneli küçült' : 'Paneli aç'); pay(); };
  /* sahnenin ortası, panelin kapatmadığı alana kaydırılır */
  const pay = () => { const on = document.body.classList.contains('ed-onizleme'), dar = innerWidth <= 760; museum.setInset(on || dar ? 0 : kap.offsetWidth, on || !dar ? 0 : kap.classList.contains('acik') ? kap.offsetHeight : 92); };
  addEventListener('resize', () => setTimeout(pay, 160));
  const tut = h('button', { type: 'button', class: 'ed-handle', onclick: () => ac(!kap.classList.contains('acik')) });
  const yayinla = h('button', { type: 'button', class: 'am-btn', onclick: async () => {
    if (!config.museum.title.trim()) { panel.open('signs'); return toast('Önce müzeye bir ad verin.'); }
    yayinla.disabled = true; const n = sayac;
    try {
      const c = await backend.publish(id, config, (k) => { yayinla.textContent = `Yayınlanıyor %${Math.round(k * 100)}`; });
      yayin = Date.now();
      /* yayınlarken yazmaya devam edildiyse o değişiklikler korunur */
      if (sayac === n) { config = c; museum.update(config); durum.textContent = 'Yayında'; } 
      await kaydet(); publishDialog({ id, title: config.museum.title, backend, user: await backend.user() });
    } catch (e) { console.error(e); toast(e.message, 7000); } finally { yayinla.disabled = false; yayinla.textContent = 'Müzeyi Yayınla'; }
  } }, 'Müzeyi Yayınla');
  const onizle = (v) => { document.body.classList.toggle('ed-onizleme', v); museum.setPreview(v); pay(); };
  const kap = h('aside', { class: 'ed-panel acik', 'aria-label': 'Müzeyi düzenle' }, tut,
    h('header', {}, h('a', { href: '/', class: 'ed-home', 'aria-label': 'Ana sayfa' }, '‹'), h('div', { class: 'ed-title' }, ad, durum)),
    panel.el,
    h('footer', {}, h('button', { type: 'button', class: 'am-btn ikincil', onclick: () => onizle(true) }, 'Önizle'), yayinla));
  document.body.append(kap, h('button', { type: 'button', class: 'am-btn ed-geri', onclick: () => onizle(false) }, 'Düzenlemeye dön'));
  /* panelde yazarken yürüme tuşları ve sahne dokunuşları çalışmasın */
  ['keydown', 'keyup', 'pointerdown', 'pointermove', 'pointerup', 'wheel'].forEach((t) => kap.addEventListener(t, (e) => e.stopPropagation()));
  yaz(); if (yayin) durum.textContent = 'Yayında'; ac(true);
}
