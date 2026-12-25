import './styles/fonts.js';
import './styles/app.css';
import { route } from './app/router.js';
import message from './pages/message.js';

const root = document.getElementById('app');
route(root).then(() => { try { sessionStorage.removeItem('am-yenile'); } catch {} }).catch((e) => {
  console.error(e);
  document.querySelectorAll('.am-loader').forEach((x) => x.remove());
  message(root, 'Müze açılamadı', e.message || 'Beklenmeyen bir hata oldu.', true);
});
/* yeni sürüm yayınlanınca eski parçalar silinir; açık kalmış sekme kendini bir kez yeniler */
addEventListener('vite:preloadError', (e) => { if (!sessionStorage.getItem('am-yenile')) { e.preventDefault(); sessionStorage.setItem('am-yenile', '1'); location.reload(); } });
