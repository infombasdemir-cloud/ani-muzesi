/* YouTube IFrame Player API: yalnız gerektiğinde, bir kez yüklenir. Çerezsiz alan adı kullanılır. */
let api;
function loadApi() {
  return (api ||= new Promise((ok, no) => {
    if (window.YT && window.YT.Player) return ok(window.YT);
    const eski = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { eski && eski(); ok(window.YT); };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { api = null; s.remove(); no(new Error('YouTube yüklenemedi')); };
    document.head.append(s);
  }));
}

/** host içine bir oynatıcı kurar; hazır olunca YT.Player döner */
export async function createYouTubePlayer(host, videoId, { onState, onError, loop = false, width = 640, height = 360 } = {}) {
  const YT = await loadApi();
  const yer = document.createElement('div'); host.append(yer);
  return new Promise((ok, no) => {
    const hata = (e) => { no(e); onError && onError(e); };
    const p = new YT.Player(yer, {
      host: 'https://www.youtube-nocookie.com', width, height, videoId,
      playerVars: { playsinline: 1, rel: 0, origin: location.origin, ...(loop ? { loop: 1, playlist: videoId } : {}) },
      events: {
        onReady: () => ok(p),
        onStateChange: (e) => onState && onState(e.data), /* 1 çalıyor, 2 durdu, 0 bitti */
        /* 101/150: sahibi gömmeyi kapatmış, 100: silinmiş/gizli */
        onError: (e) => hata(new Error([100, 101, 150].includes(e.data) ? 'Bu video başka sitelerde oynatılamıyor.' : 'Video açılamadı.')),
      },
    });
  });
}
