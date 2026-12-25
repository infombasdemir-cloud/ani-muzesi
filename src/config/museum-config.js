/* Müze yapılandırması (JSON): varsayılanlar, doğrulama ve motorun beklediği biçime çeviri.
   Veritabanında YALNIZ bu nesne durur; duvar, tavan, halı gibi sabit mimari hiç saklanmaz.
   normalizeConfig dışarıdan gelen her veriyi (veritabanı dahil) süzer: tanınmayan alan atılır, metin kısaltılır,
   görsel ve bağlantı adresleri denetlenir. */
import { PAINTINGS, VINYLS, U_WALL, MELODIES } from './slots.js';

export const CONFIG_VERSION = 1;

export const LIMITS = {
  title: 40, subtitle: 80, intro: 120, welcomeTitle: 40, welcomeText: 184,
  tag: 40, paintingTitle: 60, note: 280, signTitle: 40, signLine: 40, signFooter: 48,
  tombText: 400, vinylTitle: 60, uTitle: 40, uText: 260, url: 500,
};

/* 'local:<özet>' henüz yayınlanmamış, tarayıcıda duran görsel; 'media:<klasör>/<özet>.webp' yayınlanmış görsel */
const IMG = /^(local:[a-f0-9]{32,64}|media:[a-z0-9-]{1,40}\/[a-f0-9]{32,64}\.(webp|jpg))$/;
const YT = /^[A-Za-z0-9_-]{11}$/;

const str = (v, max, d = '') => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').slice(0, max) : d);
const img = (v) => (typeof v === 'string' && IMG.test(v) ? v : null);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const arr = (v) => (Array.isArray(v) ? v : []);
const httpsUrl = (v) => {
  if (typeof v !== 'string' || v.length > LIMITS.url) return null;
  try { const u = new URL(v.trim()); return u.protocol === 'https:' && !u.username ? u.href : null; } catch { return null; }
};

const ORNEK = [
  'Her şeyin başladığı yer|İlk Karşılaşma|Kalabalığın içinde bir tek seni görmüştüm.',
  'İlk yolculuk|Kıyıdaki Gün|Rüzgâr saçlarımızı karıştırdı, biz hiç yorulmadık.',
  'Sıradan bir pazar|Çay Saati|En sıradan anlar, en çok özlenenler oldu.',
  'Gülüşler|Kahkaha Odası|Sebebini unuttuk, kahkahası kaldı.',
  'Şehir ışıkları|Gece Yürüyüşü|Sokaklar bizim için uzatıldı sanki.',
  'Mevsimler|Sonbahar Bahçesi|Yapraklar döküldü, biz kalmayı seçtik.',
  'Küçük sözler|Not Defteri|Bazı cümleler bir ömür taşınır.',
];

export function defaultConfig() {
  return {
    v: CONFIG_VERSION,
    museum: {
      title: 'ANI MÜZESİ',
      subtitle: 'Bazı hikâyeler kendi müzesini hak eder.',
      intro: 'En sevdiğimiz anılardan oluşan özel bir koleksiyon.',
    },
    welcome: { title: 'Hoş geldin', text: 'Bu salon, birlikte biriktirdiğimiz anılara ithaf edildi.' },
    paintings: PAINTINGS.map((p, i) => {
      const [tag, title, note] = (ORNEK[i] || `Yeni anı|Anı ${i + 1}|Buraya kendi anını yaz.`).split('|');
      return { id: p.id, tag, title, note, img: null };
    }),
    lounge: { img: null },
    projection: { type: 'none', ref: '' },
    signs: {
      door: { title: 'RESTORASYON ÇALIŞMASI', lines: ['Bu bölüm geçici olarak', 'ziyarete kapalıdır.'], footer: 'Anlayışınız için teşekkür ederiz' },
      tomb: {
        label: 'SERGİ ESERİ', title: 'LAHİT',
        text: 'Alınlıklı çatısı, kabartma motifleri ve yazıtlarıyla bir hatıranın taşa işlenmiş hâli. Camın ardında, loş ışıkta sonsuzluğa uzanan hikâyeyi anlatır.',
        img: null, accent: '#c9a24a',
      },
    },
    mosaic: { img: null },
    vinyls: VINYLS.map((v, i) => ({
      id: v.id,
      title: (v.sleeved ? 'Hatıra Plağı #' : 'Görsel Plak #') + (Math.floor(i / 2) + 1),
      img: null,
      music: { type: 'melody', ref: String((i / 2 | 0) % MELODIES.length) },
    })),
    uWall: {
      left: [{ title: 'Hikâyemiz', text: 'Her güzel şey gibi, bu da küçük bir tesadüfle başladı.' }, { title: 'Yol', text: 'Birlikte yürünen her yol, sonunda eve çıkar.' }],
      center: [{ title: 'Hatıra', text: 'Bir an, onu hatırlayan biri olduğu sürece yaşar.' }, { title: 'Zaman', text: 'Taş da, kâğıt da, kalp de aynı şeyi saklar: geçen zamanı.' }, { title: 'İz', text: 'Geriye kalan eşyalar değil, eşyaların anlattıklarıdır.' }],
      right: [{ title: 'Teşekkür', text: 'Bu duvarı okuyan herkese, bir hatıranın parçası olduğu için.' }, { title: 'Devamı', text: 'Bu hikâyenin son cümlesi henüz yazılmadı.' }],
    },
  };
}

/** YouTube adresinden ya da düz kimlikten 11 karakterlik video kimliğini çıkarır */
export function parseYouTubeId(s) {
  if (typeof s !== 'string') return null;
  s = s.trim();
  if (YT.test(s)) return s;
  try {
    const u = new URL(s), h = u.hostname.replace(/^(www|m|music)\./, '');
    let id = null;
    if (h === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/) || [])[1];
    return id && YT.test(id) ? id : null;
  } catch { return null; }
}

/** Kullanıcının yapıştırdığı bağlantıyı tanır: {type:'youtube'|'file', ref} ya da null */
export function parseMediaLink(s, kind) {
  const yt = parseYouTubeId(s);
  if (yt) return { type: 'youtube', ref: yt };
  const u = httpsUrl(s);
  const ext = kind === 'video' ? /\.(mp4|webm|m4v|mov)$/i : /\.(mp3|m4a|aac|ogg|oga|wav)$/i;
  return u && ext.test(new URL(u).pathname) ? { type: 'file', ref: u } : null;
}

function media(v, kind) {
  const m = obj(v);
  if (m.type === 'youtube' && YT.test(m.ref || '')) return { type: 'youtube', ref: m.ref };
  if (m.type === 'file') return parseMediaLink(m.ref, kind);
  return null;
}

export function normalizeConfig(raw) {
  const d = defaultConfig(), r = obj(raw), L = LIMITS;
  const byId = (a) => new Map(arr(a).filter((x) => x && typeof x.id === 'string').map((x) => [x.id, x]));
  const m = obj(r.museum), w = obj(r.welcome), sg = obj(r.signs), door = obj(sg.door), tomb = obj(sg.tomb);
  const ps = byId(r.paintings), vs = byId(r.vinyls), uw = obj(r.uWall);
  return {
    v: CONFIG_VERSION,
    museum: { title: str(m.title, L.title, d.museum.title), subtitle: str(m.subtitle, L.subtitle, d.museum.subtitle), intro: str(m.intro, L.intro, d.museum.intro) },
    welcome: { title: str(w.title, L.welcomeTitle, d.welcome.title), text: str(w.text, L.welcomeText, d.welcome.text) },
    paintings: d.paintings.map((p) => { const q = ps.get(p.id) || {}; return { id: p.id, tag: str(q.tag, L.tag, p.tag), title: str(q.title, L.paintingTitle, p.title), note: str(q.note, L.note, p.note), img: img(q.img) }; }),
    lounge: { img: img(obj(r.lounge).img) },
    projection: media(r.projection, 'video') || { type: 'none', ref: '' },
    signs: {
      door: { title: str(door.title, L.signTitle, d.signs.door.title), lines: [0, 1].map((i) => str(arr(door.lines)[i], L.signLine, d.signs.door.lines[i])), footer: str(door.footer, L.signFooter, d.signs.door.footer) },
      tomb: { label: str(tomb.label, L.tag, d.signs.tomb.label), title: str(tomb.title, L.signTitle, d.signs.tomb.title), text: str(tomb.text, L.tombText, d.signs.tomb.text), img: img(tomb.img), accent: /^#[0-9a-f]{6}$/i.test(tomb.accent) ? tomb.accent : d.signs.tomb.accent },
    },
    mosaic: { img: img(obj(r.mosaic).img) },
    vinyls: d.vinyls.map((v) => {
      const q = vs.get(v.id) || {}, mu = obj(q.music), mel = mu.type === 'melody' && /^[0-3]$/.test(mu.ref) ? { type: 'melody', ref: mu.ref } : null;
      return { id: v.id, title: str(q.title, L.vinylTitle, v.title), img: img(q.img), music: mel || media(q.music, 'audio') || v.music };
    }),
    uWall: Object.fromEntries(U_WALL.map(({ id }) => [id, d.uWall[id].map((x, i) => { const q = obj(arr(uw[id])[i]); return { title: str(q.title, L.uTitle, x.title), text: str(q.text, L.uText, x.text) }; })])),
  };
}

/** Yapılandırmada geçen bütün görseller */
export function imageRefs(c) {
  return [c.mosaic.img, c.lounge.img, c.signs.tomb.img, ...c.paintings.map((p) => p.img), ...c.vinyls.map((v) => v.img)].filter(Boolean);
}

/** Görsel adreslerini değiştirir (yayınlarken local: → media:) */
export function mapImages(c, fn) {
  const n = structuredClone(c), f = (o) => { if (o.img) o.img = fn(o.img); };
  [n.mosaic, n.lounge, n.signs.tomb, ...n.paintings, ...n.vinyls].forEach(f);
  return n;
}

/** Müze adını giriş kapısındaki iki satırlık tabelaya böler */
export function splitTitle(t) {
  const k = t.trim().split(/\s+/);
  if (k.length < 2) return [t.trim() || 'ANI', ' '];
  let best = 1, fark = 1e9;
  for (let i = 1; i < k.length; i++) { const q = Math.abs(k.slice(0, i).join(' ').length - k.slice(i).join(' ').length); if (q < fark) { fark = q; best = i; } }
  return [k.slice(0, best).join(' '), k.slice(best).join(' ')];
}

/* ---- motora çeviri ---- */
export function engineTexts(c) {
  const arts = Array.from({ length: 28 }, (_, i) => ({ tag: '', t: '', n: '', img: null, i }));
  PAINTINGS.forEach((p, i) => { const q = c.paintings[i]; arts[p.engine] = { tag: q.tag, t: q.title, n: q.note, img: null, bekle: !!q.img }; });
  const t = c.signs.tomb;
  return {
    title: c.museum.title || ' ', sub: c.museum.subtitle, note: c.museum.intro, wt: c.welcome.title || ' ', wx: c.welcome.text,
    ps: splitTitle(c.museum.title), arts, rpicBekle: !!c.lounge.img,
    lp: { t: t.title, g: t.label, n: t.text, img: '', s: 'perde', c: t.accent },
    nt: Object.fromEntries(U_WALL.map(({ id, engine }) => [engine, c.uWall[id].map((x) => ({ t: x.title, m: x.text }))])),
  };
}
export const engineDoorSign = (c) => ({ baslik: c.signs.door.title, satirlar: c.signs.door.lines, alt: c.signs.door.footer });

/** Plağın çalacağı kaynak: motor `audioUrl` boşsa `melody` ezgisini çalar */
export function engineMusic(v) {
  const m = v.music;
  return m.type === 'youtube' ? { audioUrl: 'yt:' + m.ref, melody: null } : m.type === 'file' ? { audioUrl: m.ref, melody: null } : { audioUrl: '', melody: +m.ref };
}
