/* İsteğe bağlı Cloudflare Turnstile: site anahtarı verilmişse hesap açmadan önce robot denetimi yapar. */
const ANAHTAR = import.meta.env.VITE_TURNSTILE_SITE_KEY;
let yukle;
export async function captchaToken() {
  if (!ANAHTAR) return null;
  await (yukle ||= new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.onload = ok; s.onerror = () => { yukle = null; no(new Error('Robot denetimi yüklenemedi.')); }; document.head.append(s);
  }));
  const k = document.createElement('div'); k.className = 'am-captcha'; document.body.append(k);
  try {
    return await new Promise((ok, no) => window.turnstile.render(k, { sitekey: ANAHTAR, appearance: 'interaction-only', callback: ok, 'error-callback': () => no(new Error('Robot denetimi tamamlanamadı. Yeniden deneyin.')) }));
  } finally { setTimeout(() => k.remove(), 300); }
}
