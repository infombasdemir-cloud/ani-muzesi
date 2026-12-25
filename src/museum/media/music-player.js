/* Pikabın ses kaynağı. Motor bunu bir <audio> öğesi gibi kullanır (src, play, pause, volume, currentTime, loop);
   böylece "müziğe ara ver", sekme gizlenince durdurma ve ses kısma davranışları değişmeden çalışır.
   src 'yt:KİMLİK' ise köşede görünür küçük bir YouTube oynatıcısı açılır (YouTube kuralları gizli oynatıcıya izin vermez). */
import { createYouTubePlayer } from './youtube.js';
import { h } from '../../lib/dom.js';

export function createMusicPlayer() {
  const audio = new Audio(); audio.loop = true; audio.preload = 'none';
  const kutu = h('div', { class: 'am-music', 'aria-label': 'Çalan plak' });
  document.body.append(kutu);
  let src = '', want = false, vol = 1, yt = null, ytId = '', kur = null, bekleyen = null;

  const isYt = () => src.startsWith('yt:');
  const goster = () => kutu.classList.toggle('on', want && isYt());
  function kaldir() { if (yt) { try { yt.destroy(); } catch { /* zaten kapanmış */ } } yt = null; ytId = ''; kur = null; kutu.textContent = ''; }
  function hazirla() {
    const id = src.slice(3);
    if (id === ytId && kur) return kur;
    kaldir(); ytId = id;
    return (kur = createYouTubePlayer(kutu, id, {
      loop: true, width: '100%', height: '100%',
      onState: (s) => { if (s === 1 && bekleyen) { bekleyen.ok(); bekleyen = null; } },
      onError: (e) => { if (bekleyen) { bekleyen.no(e); bekleyen = null; } want = false; goster(); },
    }).then((p) => { if (ytId !== id) { try { p.destroy(); } catch { /* */ } throw new Error('değişti'); } yt = p; return p; }));
  }
  return {
    get src() { return src; },
    set src(v) { if (v === src) return; src = v || ''; want = false; goster(); if (isYt()) { audio.pause(); } else { kaldir(); if (src) audio.src = src; } },
    get paused() { return isYt() ? !want : audio.paused; },
    get volume() { return vol; },
    set volume(v) { vol = Math.max(0, Math.min(1, v)); if (isYt()) { if (yt) yt.setVolume(Math.round(vol * 100)); } else { try { audio.volume = vol; } catch { /* iOS */ } } },
    get currentTime() { return isYt() ? (yt && yt.getCurrentTime ? yt.getCurrentTime() : 0) : audio.currentTime; },
    set currentTime(t) { if (isYt()) { if (yt && yt.seekTo && yt.getCurrentTime() > 0.5) yt.seekTo(t, true); } else { try { audio.currentTime = t; } catch { /* */ } } },
    get loop() { return true; }, set loop(_) { /* her zaman döngü */ },
    play() {
      if (!isYt()) return audio.play();
      want = true; goster();
      return new Promise((ok, no) => {
        bekleyen = { ok, no };
        hazirla().then((p) => {
          if (!want) return ok();
          p.setVolume(Math.round(vol * 100)); p.playVideo();
          /* tarayıcı kendiliğinden başlatmaya izin vermezse oynatıcı görünür kalır, ziyaretçi üstüne dokunur */
          setTimeout(() => { if (bekleyen) { bekleyen.ok(); bekleyen = null; } }, 4000);
        }, (e) => { want = false; goster(); no(e); });
      });
    },
    pause() { want = false; goster(); if (isYt()) { if (yt && yt.pauseVideo) yt.pauseVideo(); } else audio.pause(); },
    dispose() { want = false; kaldir(); audio.pause(); audio.removeAttribute('src'); audio.load(); kutu.remove(); },
  };
}
