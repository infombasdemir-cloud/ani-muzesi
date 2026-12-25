/* Projeksiyon perdesindeki video. Başka siteden gelen iframe WebGL dokusu olamaz; bu yüzden oynatıcı,
   perdenin ekrandaki dört köşesine her karede perspektifle oturtulan bir HTML katmanıdır.
   Motor koltuk gösterisi sırasında tick(açık, köşeler) çağırır. */
import { createYouTubePlayer } from './youtube.js';
import { h } from '../../lib/dom.js';

const W = 640, H = 360;

/** (0,0)-(W,H) dikdörtgenini verilen dört köşeye (sol üst, sağ üst, sağ alt, sol alt) götüren CSS matrix3d */
export function quadMatrix(q, w = W, h_ = H) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const d = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / d, k = (dx1 * dy3 - dx3 * dy1) / d;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, e = y1 - y0 + g * y1, f = y3 - y0 + k * y3;
  return [a / w, e / w, 0, g / w, b / h_, f / h_, 0, k / h_, 0, 0, 1, 0, x0, y0, 0, 1];
}

export function createProjection(initial) {
  const kutu = h('div', { class: 'am-screen', style: { width: W + 'px', height: H + 'px' } });
  document.body.append(kutu);
  let kaynak = initial, acik = false, oyn = null, temizle = 0, sira = 0;

  function kapat() { sira++; if (oyn) { try { oyn.kapat(); } catch { /* */ } oyn = null; } kutu.textContent = ''; }
  async function ac() {
    clearTimeout(temizle); kapat(); const no = ++sira;
    if (kaynak.type === 'file') {
      const v = h('video', { src: kaynak.ref, playsInline: true, controls: true, width: W, height: H });
      kutu.append(v); v.play().catch(() => { /* ziyaretçi oynat düğmesine basar */ });
      oyn = { dur: () => v.pause(), kapat: () => { v.pause(); v.removeAttribute('src'); v.load(); } };
    } else if (kaynak.type === 'youtube') {
      try {
        const p = await createYouTubePlayer(kutu, kaynak.ref, { width: W, height: H, onError: () => kutu.classList.remove('on') });
        if (no !== sira) return p.destroy();
        oyn = { dur: () => p.pauseVideo(), kapat: () => p.destroy() };
        if (acik) p.playVideo();
      } catch (e) { console.warn('Projeksiyon videosu:', e.message); kutu.classList.remove('on'); }
    }
  }
  return {
    get active() { return kaynak.type !== 'none'; },
    set(src) { if (src.type === kaynak.type && src.ref === kaynak.ref) return; kaynak = src; if (acik) { acik = false; kutu.classList.remove('on'); kapat(); } },
    tick(goster, kose) {
      if (!this.active) goster = false;
      if (goster) kutu.style.transform = `matrix3d(${quadMatrix(kose).map((v) => +v.toFixed(7)).join(',')})`;
      if (goster === acik) return;
      acik = goster;
      if (acik) { kutu.classList.add('on'); ac(); } else { oyn && oyn.dur(); kutu.classList.remove('on'); temizle = setTimeout(kapat, 700); }
    },
    dispose() { clearTimeout(temizle); kapat(); kutu.remove(); },
  };
}
