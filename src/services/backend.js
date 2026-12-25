/* Veri kaynağı seçimi. Supabase anahtarları yoksa uygulama "yerel mod"da çalışır: her şey bu tarayıcıda kalır,
   kurulum yapmadan denenebilir. İki arka uç da aynı işlevleri sunar; başka bir servise geçmek için bu arayüzü yazmak yeter:
   getMuseum, listMine, publish, remove, user, linkEmail, signIn, resolveImage */
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY;
let kurulu;
export function getBackend() {
  return (kurulu ||= url && key
    ? import('./backend-supabase.js').then((m) => m.createSupabaseBackend(url, key))
    : import('./backend-local.js').then((m) => m.createLocalBackend()));
}
