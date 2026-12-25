import { createClient } from '@supabase/supabase-js';
import { imageRefs, mapImages, normalizeConfig } from '../config/museum-config.js';
import { getLocalImage, localImageUrl } from './blob-store.js';
import { captchaToken } from './captcha.js';

const BUCKET = 'museum-media';
const HATA = [
  [/muze_siniri/, 'En fazla 3 müze yayınlayabilirsiniz. Önce eski bir müzeyi silin.'],
  [/row-level security|not authorized|jwt/i, 'Bu müzeyi değiştirme izniniz yok. Müzeyi oluşturduğunuz tarayıcıyı ya da hesabı kullanın.'],
  [/rate limit|too many/i, 'Çok fazla deneme yapıldı. Bir süre sonra yeniden deneyin.'],
  [/anonymous sign-ins are disabled/i, 'Supabase panelinde "Anonymous sign-ins" açılmamış.'],
  [/fetch|network/i, 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.'],
];
const anlat = (e) => new Error((HATA.find(([r]) => r.test(e.message || '')) || [0, 'İşlem tamamlanamadı: ' + (e.message || e)])[1]);
const iste = async (p) => { const { data, error } = await p; if (error) throw anlat(error); return data; };

export function createSupabaseBackend(url, key) {
  const sb = createClient(url, key, { auth: { persistSession: true, detectSessionInUrl: true } });
  const medya = import.meta.env.VITE_MEDIA_BASE || `${url}/storage/v1/object/public/${BUCKET}`;
  const bilgi = (u) => (u ? { id: u.id, anonymous: !!u.is_anonymous, email: u.email || null } : null);

  const mevcut = async () => (await sb.auth.getSession()).data.session?.user || null;
  /* Hesap ancak ilk yayında açılır: yalnız gezen ya da deneyen kişi için kullanıcı kaydı oluşmaz */
  async function oturum() {
    const u = await mevcut(); if (u) return u;
    const t = await captchaToken();
    return (await iste(sb.auth.signInAnonymously(t ? { options: { captchaToken: t } } : undefined))).user;
  }
  /* yayınlanmış hiçbir müzede kullanılmayan dosyalar silinir: 1 GB'lık depo dolmasın */
  async function artikTemizle(uid) {
    const benim = await iste(sb.from('museums').select('config')), kalan = new Set(benim.flatMap((m) => imageRefs(normalizeConfig(m.config))).map((r) => r.slice(6)));
    const ds = await iste(sb.storage.from(BUCKET).list(uid, { limit: 1000 }));
    const sil = ds.map((f) => `${uid}/${f.name}`).filter((p) => !kalan.has(p));
    if (sil.length) await iste(sb.storage.from(BUCKET).remove(sil));
  }

  return {
    mode: 'supabase',
    user: async () => bilgi(await mevcut()),
    async getMuseum(id) { const c = await iste(sb.rpc('get_museum', { p_id: id })); return c ? normalizeConfig(c) : null; },
    async listMine() {
      if (!(await mevcut())) return [];
      return (await iste(sb.from('museums').select('id,title,updated_at').order('updated_at', { ascending: false }))).map((m) => ({ id: m.id, title: m.title, updatedAt: Date.parse(m.updated_at) }));
    },
    async publish(id, config, onProgress = () => {}) {
      const u = await oturum(), yeni = [...new Set(imageRefs(config).filter((r) => r.startsWith('local:')))], yol = {};
      let n = 0;
      for (const ref of yeni) {
        const b = await getLocalImage(ref.slice(6));
        if (!b) throw new Error('Bir görsel bu tarayıcıda bulunamadı. Yeniden yükleyip tekrar deneyin.');
        const p = `${u.id}/${ref.slice(6)}.${b.ext}`;
        const { error } = await sb.storage.from(BUCKET).upload(p, b.blob, { contentType: b.blob.type, cacheControl: '31536000', upsert: false });
        if (error && !/already exists|duplicate/i.test(error.message)) throw anlat(error);
        yol[ref] = 'media:' + p; onProgress(++n / (yeni.length + 1));
      }
      const c = mapImages(config, (r) => yol[r] || r);
      await iste(sb.from('museums').upsert({ id, title: c.museum.title, config: c }, { onConflict: 'id' }));
      onProgress(1);
      artikTemizle(u.id).catch((e) => console.warn('Eski görseller silinemedi:', e.message));
      return c;
    },
    async remove(id) { await iste(sb.from('museums').delete().eq('id', id)); const u = await mevcut(); if (u) await artikTemizle(u.id).catch(() => {}); },
    /* geçici hesabı e-postaya bağlar; onaylanınca başka cihazdan da düzenlenebilir */
    linkEmail: async (email) => { await oturum(); await iste(sb.auth.updateUser({ email }, { emailRedirectTo: location.origin })); },
    signIn: async (email) => { const t = await captchaToken(); await iste(sb.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: location.origin, ...(t ? { captchaToken: t } : {}) } })); },
    resolveImage: async (ref) => (ref.startsWith('local:') ? localImageUrl(ref.slice(6)) : { url: `${medya}/${ref.slice(6)}` }),
  };
}
