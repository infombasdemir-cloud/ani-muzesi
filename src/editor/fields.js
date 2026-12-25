/* Düzenleyici form parçaları. Hepsi aynı kalıpta: { el } döner, değişikliği onChange ile bildirir. */
import { h, toast } from '../lib/dom.js';
import { compressImage } from '../lib/compress-image.js';
import { saveLocalImage } from '../services/blob-store.js';
import { parseMediaLink } from '../config/museum-config.js';
import { IMAGE_SPECS, MELODIES } from '../config/slots.js';

let no = 0;
const kimlik = () => 'f' + ++no;

export function textField(label, value, max, onChange, { rows = 1, hint } = {}) {
  const id = kimlik(), say = h('span', { class: 'ed-count' }, `${value.length}/${max}`);
  const el = h(rows > 1 ? 'textarea' : 'input', { id, value, maxLength: max, rows: rows > 1 ? rows : null, autocomplete: 'off', oninput: () => { say.textContent = `${el.value.length}/${max}`; onChange(el.value); } });
  return h('div', { class: 'ed-field' }, h('label', { htmlFor: id }, label, say), el, hint && h('p', { class: 'ed-hint' }, hint));
}

export function colorField(label, value, onChange) {
  const id = kimlik();
  return h('div', { class: 'ed-field' }, h('label', { htmlFor: id }, label), h('input', { id, type: 'color', value, oninput: (e) => onChange(e.target.value) }));
}

/** Görsel seçilir seçilmez tarayıcıda kırpılır, küçültülür, WebP yapılır; sunucuya ancak yayınlarken gider */
export function imageField(label, ref, spec, resolve, onChange) {
  const s = IMAGE_SPECS[spec], id = kimlik();
  const resim = h('img', { alt: '', hidden: true }), bos = h('span', {}, 'Görsel seç'), durum = h('p', { class: 'ed-hint', role: 'status' });
  const sil = h('button', { type: 'button', class: 'am-btn kucuk ikincil', hidden: !ref, onclick: () => { goster(null); durum.textContent = ''; onChange(null); } }, 'Görseli kaldır');
  let url;
  async function goster(r) {
    sil.hidden = !r; resim.hidden = !r; bos.hidden = !!r;
    if (url) { URL.revokeObjectURL(url); url = null; }
    if (r) try { const q = await resolve(r); if (q.temporary) url = q.url; resim.src = q.url; } catch { durum.textContent = 'Önizleme açılamadı.'; }
  }
  const sec = h('input', { id, type: 'file', accept: 'image/*', class: 'ed-file', onchange: async () => {
    const f = sec.files[0]; sec.value = ''; if (!f) return;
    kutu.classList.add('mesgul'); durum.textContent = 'Görsel hazırlanıyor…';
    try {
      const r = await compressImage(f, s), yeni = await saveLocalImage(r);
      durum.textContent = `${r.width}×${r.height}, ${Math.max(1, Math.round(r.blob.size / 1024))} KB (${r.ext === 'webp' ? 'WebP' : 'JPEG'})`;
      await goster(yeni); onChange(yeni);
    } catch (e) { durum.textContent = ''; toast(e.message); } finally { kutu.classList.remove('mesgul'); }
  } });
  const kutu = h('label', { class: 'ed-image', htmlFor: id, style: { aspectRatio: String(s.aspect || 4 / 3), maxWidth: Math.round(250 * (s.aspect || 4 / 3)) + 'px' } }, resim, bos);
  goster(ref);
  return h('div', { class: 'ed-field' }, h('span', { class: 'ed-label' }, label), sec, kutu, durum, sil);
}

/** Video ya da müzik bağlantısı. Dosya yüklenmez: YouTube linki ya da doğrudan https dosya adresi */
export function linkField(label, value, kind, onChange) {
  const id = kimlik(), yaz = value.type === 'youtube' ? 'https://youtu.be/' + value.ref : value.type === 'file' ? value.ref : '';
  const durum = h('p', { class: 'ed-hint', role: 'status' }, kind === 'video' ? 'YouTube linki ya da .mp4 ile biten https adresi.' : 'YouTube linki ya da .mp3 ile biten https adresi.');
  const el = h('input', { id, type: 'url', inputMode: 'url', value: yaz, placeholder: 'https://youtu.be/…', autocomplete: 'off', oninput: () => {
    const v = el.value.trim(), m = parseMediaLink(v, kind);
    el.setAttribute('aria-invalid', String(!!v && !m));
    durum.textContent = !v ? 'Bağlantı yok.' : m ? (m.type === 'youtube' ? 'YouTube videosu tanındı.' : 'Dosya adresi tanındı.') : 'Bu bağlantı tanınmadı. YouTube linkini adres çubuğundan kopyalayın.';
    if (!v || m) onChange(m);
  } });
  return h('div', { class: 'ed-field' }, h('label', { htmlFor: id }, label), el, durum);
}

export function musicField(value, onChange) {
  const alan = h('div'), sec = h('select', { id: kimlik(), onchange: () => { if (sec.value === 'link') link(); else { onChange({ type: 'melody', ref: sec.value }); alan.replaceChildren(); } } },
    MELODIES.map((m, i) => h('option', { value: String(i) }, 'Hazır ezgi: ' + m)), h('option', { value: 'link' }, 'YouTube ya da dosya linki'));
  const link = () => alan.replaceChildren(linkField('Müzik linki', value.type === 'melody' ? { type: 'none' } : value, 'audio', (m) => onChange(m || { type: 'melody', ref: '0' })));
  sec.value = value.type === 'melody' ? value.ref : 'link'; if (value.type !== 'melody') link();
  return h('div', { class: 'ed-field' }, h('label', { htmlFor: sec.id }, 'Müzik'), sec, alan);
}
