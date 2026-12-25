/* Adresler:
     /                 ana sayfa (müzelerim, yeni müze)
     /yeni             yeni kimlik üretir ve düzenleyiciye geçer
     /duzenle/:id      düzenleme modu
     /m/:id            gezme modu (salt okunur)
     /m/ornek          hazır örnek müze (sunucuya istek gitmez)
   Sayfalar ayrı parçalar hâlinde indirilir: gezen kişi düzenleyici kodunu hiç indirmez. */
const ROUTES = [
  [/^\/$/, () => import('../pages/home.js')],
  [/^\/yeni\/?$/, () => import('../pages/new.js')],
  [/^\/duzenle\/([2-9a-hjkmnp-z]{10})\/?$/, () => import('../pages/editor.js')],
  [/^\/m\/(ornek|[2-9a-hjkmnp-z]{10})\/?$/, () => import('../pages/viewer.js')],
];

export async function route(root) {
  for (const [re, load] of ROUTES) {
    const m = re.exec(location.pathname);
    if (m) return (await load()).default(root, m[1]);
  }
  return (await import('../pages/message.js')).default(root, 'Bu sayfa bulunamadı', 'Link eksik ya da hatalı olabilir.');
}

/* Müze ile öbür sayfalar arasında tam sayfa geçişi yapılır: 3B sahnenin bütün belleği kesin olarak geri verilir */
export const go = (path) => location.assign(path);
export const replace = (path) => location.replace(path);
export const museumUrl = (id) => `${import.meta.env.VITE_PUBLIC_URL || location.origin}/m/${id}`;
