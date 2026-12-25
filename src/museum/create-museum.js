/* Müzeyi kurar: motoru yükler, yapılandırmayı uygular, görselleri aşamalı getirir.
   Düzenleyici de gezen de aynı işlevi kullanır; aralarındaki tek fark mode ve onPick. */
import { shellHTML } from './engine/shell.js';
import './engine/engine.css';
import { createImageLoader } from './media/image-loader.js';
import { createMusicPlayer } from './media/music-player.js';
import { createProjection } from './media/projection.js';
import { deviceProfile } from '../lib/device.js';
import { PAINTINGS } from '../config/slots.js';
import { engineTexts, engineDoorSign, engineMusic } from '../config/museum-config.js';
import { h } from '../lib/dom.js';

const kare = () => new Promise((r) => requestAnimationFrame(r));
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

export function createLoader(text = 'MÜZE HAZIRLANIYOR') {
  const bar = h('i'), yazi = h('span', {}, text), el = h('div', { class: 'am-loader', role: 'status' }, yazi, h('div', { class: 'am-bar' }, bar));
  document.body.append(el);
  return {
    el, progress: (k) => { bar.style.transform = `scaleX(${k})`; }, text: (t) => { yazi.textContent = t; },
    async done() { this.progress(1); await kare(); await kare(); el.classList.add('off'); setTimeout(() => el.remove(), 800); },
  };
}

/** Özelleştirilebilen yerlere bakış: [x, z, yön, eğim] */
export const VIEWS = {
  corridor: [0, 21.5, Math.PI, 0.1], welcome: [0, -47.5, 0, 0.2], mosaic: [0, -18.6, 0, -0.42], lounge: [4.4, 3.1, 0.36, 0.08],
  projection: [4.2, 2.4, 3.05, 0.28], vinyls: [3.9, 2.7, 1.5, 0.3], door: [-44.6, -25.16, -Math.PI / 2, 0.02], tomb: [-1.2, 6.6, -1.2, -0.06],
  uLeft: [-2.6, 6.2, -2.35, 0.1], uCenter: [-1.2, 5, -Math.PI / 2, 0.08], uRight: [-2.6, 3.6, -0.82, 0.1],
};

export async function createMuseum({ config, resolveImage, mode = 'viewer', onPick = null, loader = createLoader() }) {
  const cihaz = deviceProfile();
  const kabuk = document.createRange().createContextualFragment(shellHTML);
  document.body.append(kabuk); document.body.classList.add('am-museum', 'am-' + mode);
  loader.progress(0.05);

  const images = createImageLoader({ resolve: resolveImage, concurrency: cihaz.imageConcurrency });
  const music = createMusicPlayer(), projection = createProjection(config.projection);
  let cfg = config, engine, kapali = false;
  const bosta = (f) => { if (!kapali) f(); };

  /* plak başlıkları ve sesleri baştan verilir; kapaklar sonra gelir */
  const vinyls = Object.fromEntries(cfg.vinyls.map((v, i) => [i, { title: v.title, ...engineMusic(v) }]));
  const { startEngine } = await import('./engine/engine.js');
  loader.progress(0.15); await kare(); await bekle(30); /* sahne kurulurken ana iş parçacığı dolu: önce yükleme ekranı çizilsin */

  /* indirme, sahne kurulurken arka planda başlar; sıra ziyaretçinin yürüyüş sırasıdır */
  const isler = [
    ...cfg.vinyls.map((v, i) => [v.img, (e) => engine.setVinyl(i, { cover: e })]),
    [cfg.lounge.img, (e) => engine.setLounge(e)], [cfg.signs.tomb.img, (e) => engine.setTombImage(e.src)], [cfg.mosaic.img, (e) => engine.setMosaic(e)],
    ...[...PAINTINGS.keys()].sort((a, b) => (a < 6 ? 0 : 1) - (b < 6 ? 0 : 1)).map((i) => [cfg.paintings[i].img, (e) => engine.setPainting(PAINTINGS[i].engine, e)]),
  ].filter((x) => x[0]);
  isler.forEach(([ref]) => images.load(ref).catch(() => {}));

  const _t0 = performance.now();
  try {
    engine = await startEngine({
      data: engineTexts(cfg), vinyls, doorSign: engineDoorSign(cfg), maxPixelRatio: cihaz.maxPixelRatio,
      audio: music, projection, onProgress: (k) => loader.progress(k),
      onPick: mode === 'editor' && onPick ? (tur, ad) => bosMu() && onPick(tur, ad) : null,
    });
  } catch (e) {
    console.error(e);
    throw new Error(/webgl/i.test(e.message) ? 'Tarayıcı üç boyutlu görüntüyü (WebGL) başlatamadı. Başka bir tarayıcı ya da cihaz deneyin.' : 'Müze açılamadı. Sayfayı yenileyin.');
  }
  let onizleme = false;
  function bosMu() { return !onizleme; }
  window.__evre = { kurulum: Math.round(performance.now() - _t0) };
  if (mode === 'editor') engine.enter();
  await engine.ready();

  /* her karede en çok bir görsel ekran kartına gönderilir */
  let kuyruk = Promise.resolve();
  /* bir görsel uygulanamazsa sıra kilitlenmez: hata yazılır, sonraki görsellere geçilir */
  const uygula = (ref, f) => images.load(ref).then((e) => (kuyruk = kuyruk.then(kare).then(() => bosta(() => { try { f(e); } catch (err) { console.warn('Görsel uygulanamadı:', err); } }))), (e) => console.warn('Görsel açılamadı:', e.message));
  const hepsi = Promise.all(isler.map(([r, f]) => uygula(r, f)));
  await Promise.race([hepsi, bekle(2500)]); /* yakındakiler yetişsin; kalanlar gezerken tamamlanır */
  await loader.done();

  /** Düzenleyicide yapılan değişikliği sahneye uygular; yalnız değişen görsel yeniden yüklenir */
  let metinZaman = 0;
  function update(next) {
    const eski = cfg; cfg = next;
    clearTimeout(metinZaman);
    metinZaman = setTimeout(() => bosta(() => { engine.setTexts(engineTexts(cfg)); engine.setDoorSign(engineDoorSign(cfg)); if (cfg.signs.tomb.img) uygula(cfg.signs.tomb.img, (e) => engine.setTombImage(e.src)); }), 140);
    projection.set(cfg.projection);
    const gorsel = (a, b, koy, simdiki) => {
      if (a === b) return;
      if (!b) koy(null); else uygula(b, (e) => { if (simdiki() === b) koy(e); });
      if (a && !JSON.stringify(cfg).includes(a)) images.release(a);
    };
    gorsel(eski.mosaic.img, cfg.mosaic.img, engine.setMosaic, () => cfg.mosaic.img);
    gorsel(eski.lounge.img, cfg.lounge.img, engine.setLounge, () => cfg.lounge.img);
    PAINTINGS.forEach((p, i) => gorsel(eski.paintings[i].img, cfg.paintings[i].img, (e) => engine.setPainting(p.engine, e), () => cfg.paintings[i].img));
    cfg.vinyls.forEach((v, i) => {
      const o = eski.vinyls[i];
      if (o.title !== v.title || o.music.type !== v.music.type || o.music.ref !== v.music.ref) engine.setVinyl(i, { title: v.title, ...engineMusic(v) });
      gorsel(o.img, v.img, (e) => engine.setVinyl(i, { cover: e }), () => cfg.vinyls[i].img);
    });
  }

  const look = (ad) => {
    const m = /^painting:(\d+)$/.exec(ad); if (ad === 'vinyls' && innerWidth < innerHeight) return engine.look(-0.8, 2.6, 1.5, 0.2); /* dik ekranda biraz geriden */
    return m ? engine.lookPainting(PAINTINGS[+m[1]].engine) : VIEWS[ad] ? engine.look(...VIEWS[ad]) : false; };
  function dispose() {
    if (kapali) return; kapali = true; clearTimeout(metinZaman);
    images.dispose(); projection.dispose(); music.dispose(); engine.dispose();
  }
  /* sayfadan çıkınca ekran kartı belleği geri verilir; geri tuşuyla dönülebilecek sayfa korunur */
  addEventListener('pagehide', (e) => { if (!e.persisted) dispose(); });
  const muze = { update, look, dispose, engine, setInset: (r, b) => engine.setInset(r, b), setPreview: (v) => { onizleme = v; } };
  window.__aktifMuze = muze; /* tek dosya sürümünde sayfa değişirken kapatılabilsin diye */
  return muze;
}
