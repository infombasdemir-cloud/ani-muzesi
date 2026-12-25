/* Düzenleme paneli: masaüstünde sağda, telefonda alttan açılan sayfa. Yalnız özelleştirilebilir alanlar vardır. */
import { h } from '../lib/dom.js';
import { textField, imageField, linkField, musicField, colorField } from './fields.js';
import { LIMITS as L } from '../config/museum-config.js';
import { PAINTINGS, VINYLS, U_WALL } from '../config/slots.js';

export function createPanel({ get, set, resolve, look }) {
  const yaz = (f) => (v) => set((c) => f(c, v));
  const resim = (ad, spec, oku, f) => imageField(ad, oku(get()), spec, resolve, yaz(f));
  const govde = h('div', { class: 'ed-body' });

  /* ızgaradan bir öğe seçilir, altında formu açılır */
  function izgara(cls, ogeler, ad, dolu, form, git) {
    const alt = h('div', { class: 'ed-detail' }), grid = h('div', { class: 'ed-grid ' + cls });
    let secili = -1;
    const isaretle = () => [...grid.children].forEach((b, i) => { b.classList.toggle('dolu', dolu(i)); b.setAttribute('aria-pressed', String(i === secili)); });
    const sec = (i, kamera = true) => { secili = i; alt.replaceChildren(h('h3', {}, ad(i)), ...form(i, isaretle)); isaretle(); if (kamera) git(i); };
    grid.append(...ogeler.map((o, i) => h('button', { type: 'button', title: ad(i), 'aria-label': ad(i), class: o.cls || null, onclick: () => sec(i) }, o.metin)));
    isaretle();
    return { el: [grid, alt], sec };
  }

  const tablolar = () => izgara('tablo', PAINTINGS.map((_, i) => ({ metin: String(i + 1) })), (i) => `${i + 1}. tablo · ${PAINTINGS[i].name}`, (i) => !!get().paintings[i].img, (i, yenile) => {
    const p = get().paintings[i];
    return [
      resim('Görsel', 'painting', () => p.img, (c, v) => { c.paintings[i].img = v; setTimeout(yenile); }),
      textField('Üst etiket', p.tag, L.tag, yaz((c, v) => { c.paintings[i].tag = v; })),
      textField('Başlık', p.title, L.paintingTitle, yaz((c, v) => { c.paintings[i].title = v; })),
      textField('Hikâyesi', p.note, L.note, yaz((c, v) => { c.paintings[i].note = v; }), { rows: 4 }),
    ];
  }, (i) => look('painting:' + i));

  const plaklar = () => izgara('plak', VINYLS.map((v) => ({ metin: '', cls: v.sleeved ? 'zarf' : 'disk' })), (i) => (VINYLS[i].sleeved ? `Zarflı plak ${i / 2 + 1}` : `Görsel plak ${(i + 1) / 2}`), (i) => !!get().vinyls[i].img, (i, yenile) => {
    const v = get().vinyls[i], kapak = resim(VINYLS[i].sleeved ? 'Zarf görseli' : 'Göbek etiketi görseli', VINYLS[i].sleeved ? 'sleeve' : 'disc', () => v.img, (c, x) => { c.vinyls[i].img = x; setTimeout(yenile); });
    if (!VINYLS[i].sleeved) return [kapak];
    return [kapak, textField('Plak adı', v.title, L.vinylTitle, yaz((c, x) => { c.vinyls[i].title = x; })), musicField(v.music, yaz((c, x) => { c.vinyls[i].music = x; }))];
  }, () => look('vinyls'));

  const BOLUM = [
    ['paintings', 'Tablolar', 'painting:0', () => { const g = tablolar(); acik.painting = g; return [...g.el, h('h3', {}, 'Koltukların arkasındaki tablo'), resim('Görsel', 'lounge', (c) => c.lounge.img, (c, v) => { c.lounge.img = v; look('lounge'); })]; }],
    ['welcome', 'Hoş geldiniz duvarı', 'welcome', (c) => [textField('Başlık', c.welcome.title, L.welcomeTitle, yaz((d, v) => { d.welcome.title = v; })), textField('Metin', c.welcome.text, L.welcomeText, yaz((d, v) => { d.welcome.text = v; }), { rows: 4 })]],
    ['projection', 'Projeksiyon perdesi', 'projection', (c) => [linkField('Video linki', c.projection, 'video', yaz((d, v) => { d.projection = v || { type: 'none', ref: '' }; })), h('p', { class: 'ed-hint' }, 'Ziyaretçi koltuğa oturup perde açılınca oynar. Boş bırakılırsa perdede hoş geldiniz yazısı görünür.')]],
    ['signs', 'Bilgilendirme yerleri', 'corridor', (c) => [
      h('h3', {}, 'Giriş panosu'),
      textField('Müze adı', c.museum.title, L.title, yaz((d, v) => { d.museum.title = v; })), textField('Alt başlık', c.museum.subtitle, L.subtitle, yaz((d, v) => { d.museum.subtitle = v; })), textField('Açılış ekranı metni', c.museum.intro, L.intro, yaz((d, v) => { d.museum.intro = v; })),
      h('h3', {}, 'Kapı önündeki ayaklı panolar', h('button', { type: 'button', class: 'ed-git', onclick: () => look('door') }, 'Göster')),
      textField('Başlık', c.signs.door.title, L.signTitle, yaz((d, v) => { d.signs.door.title = v; })), textField('1. satır', c.signs.door.lines[0], L.signLine, yaz((d, v) => { d.signs.door.lines[0] = v; })), textField('2. satır', c.signs.door.lines[1], L.signLine, yaz((d, v) => { d.signs.door.lines[1] = v; })), textField('Alt not', c.signs.door.footer, L.signFooter, yaz((d, v) => { d.signs.door.footer = v; })),
      h('h3', {}, 'Lahit önündeki ayaklı levha', h('button', { type: 'button', class: 'ed-git', onclick: () => look('tomb') }, 'Göster')),
      textField('Üst etiket', c.signs.tomb.label, L.tag, yaz((d, v) => { d.signs.tomb.label = v; })), textField('Başlık', c.signs.tomb.title, L.signTitle, yaz((d, v) => { d.signs.tomb.title = v; })), textField('Açıklama', c.signs.tomb.text, L.tombText, yaz((d, v) => { d.signs.tomb.text = v; }), { rows: 5 }),
      resim('Görsel', 'tomb', (x) => x.signs.tomb.img, (d, v) => { d.signs.tomb.img = v; }), colorField('Vurgu rengi', c.signs.tomb.accent, yaz((d, v) => { d.signs.tomb.accent = v; })),
    ]],
    ['mosaic', 'Ana salon mozaiği', 'mosaic', () => [resim('Mozaik görseli', 'mosaic', (c) => c.mosaic.img, (c, v) => { c.mosaic.img = v; }), h('p', { class: 'ed-hint' }, 'Salonun ortasındaki kordonla çevrili zemin parçası. Dikey görseller en iyi oturur.')]],
    ['vinyls', 'Plaklar ve zarflar', 'vinyls', () => { const g = plaklar(); return [h('p', { class: 'ed-hint' }, 'Duvardaki 5×5 düzen. Kareler çalınabilen zarflı plaklar, yuvarlaklar dönen görsel plaklardır.'), ...g.el]; }],
    ['uWall', 'Lahit çevresi “U” yazı', 'uCenter', (c) => U_WALL.flatMap(({ id, name }) => [
      h('h3', {}, name, h('button', { type: 'button', class: 'ed-git', onclick: () => look({ left: 'uLeft', center: 'uCenter', right: 'uRight' }[id]) }, 'Göster')),
      ...c.uWall[id].flatMap((x, i) => [textField(`${i + 1}. başlık`, x.title, L.uTitle, yaz((d, v) => { d.uWall[id][i].title = v; })), textField(`${i + 1}. metin`, x.text, L.uText, yaz((d, v) => { d.uWall[id][i].text = v; }), { rows: 3 })]),
    ])],
  ];
  const acik = {}; let bolum = null;
  const listele = BOLUM.map(([id, ad, bakis, kur]) => {
    const ic = h('div', { class: 'ed-sec-body', id: 'sec-' + id, hidden: true }), bas = h('button', { type: 'button', class: 'ed-sec-head', 'aria-expanded': 'false', 'aria-controls': 'sec-' + id, onclick: () => ac(bolum === id ? null : id) }, h('span', {}, ad));
    return { id, bakis, kur, ic, bas, el: h('section', { class: 'ed-sec' }, h('h2', {}, bas), ic) };
  });
  /* form yalnız açılınca kurulur: 16 tablo + 25 plak alanı boşuna bekletilmez */
  function ac(id, kamera = true) {
    bolum = id;
    listele.forEach((s) => { const o = s.id === id; s.bas.setAttribute('aria-expanded', String(o)); s.ic.hidden = !o; s.ic.replaceChildren(...(o ? s.kur(get()) : [])); if (o) { if (kamera) look(s.bakis); s.el.scrollIntoView({ block: 'start' }); } });
  }
  govde.append(...listele.map((s) => s.el));
  return {
    el: govde, open: ac,
    openPainting(i) { ac('paintings', false); acik.painting.sec(i, false); acik.painting.el[1].scrollIntoView({ block: 'nearest' }); },
  };
}
