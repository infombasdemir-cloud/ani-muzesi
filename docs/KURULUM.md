# Kurulum ve yayınlama

Gerekenler: Node.js 20.19 ya da üstü, Git, ücretsiz GitHub, Supabase ve Cloudflare (ya da Vercel) hesapları.

## 1. Bilgisayarında dene

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Supabase anahtarı olmadığı için uygulama **yerel modda** çalışır: müze kurabilir, yayınlayabilir, gezebilirsin ama link yalnız o tarayıcıda açılır.

Telefonundan denemek için aynı Wi-Fi'da terminalde yazan `Network` adresini aç. Bu adres `http` olduğundan telefonda görsel yükleme çalışmayabilir (tarayıcı, şifreleme işlevlerini yalnız `https`'te açar). Görsel yüklemeyi telefonda 4. adımdan sonra dene.

## 2. Supabase

1. supabase.com > **New project**. Bölge olarak ziyaretçilerine yakın olanı seç (Türkiye için Frankfurt).
2. **Authentication > Sign In / Providers > Allow anonymous sign-ins**: aç. Kullanıcı üye olmadan müze yayınlayabilsin diye gerekli.
3. **SQL Editor > New query**: `supabase/schema.sql` dosyasının tamamını yapıştır, **Run**. "Success" yazmalı.
4. **Project Settings > API Keys**: *Publishable key*'i (eski projede *anon public*) ve *Project URL*'i kopyala.
5. Proje klasöründe `.env.example` dosyasını `.env.local` adıyla çoğalt ve iki değeri yaz:

```
VITE_SUPABASE_URL=https://PROJE-KODUN.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
```

`npm run dev`'i yeniden başlat, bir müze yayınla. **Table Editor > museums**'ta bir satır, **Storage > museum-media**'da görseller görünmeli.

> `secret` / `service_role` anahtarını hiçbir yere yazma. Publishable anahtarın sitede görünmesi normaldir; korumayı veritabanı kuralları yapar.

## 3. GitHub

```bash
git init
git add .
git commit -m "İlk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICI/ani-muzesi.git
git push -u origin main
```

`.env.local` `.gitignore`'da olduğu için GitHub'a gitmez.

## 4A. Cloudflare Pages (önerilen)

1. Cloudflare paneli > **Workers & Pages > Create > Pages > Connect to Git** > depoyu seç.
2. Framework preset: **Vite** (yoksa None). Build command: `npm run build`. Output directory: `dist`.
3. **Environment variables**: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` ve `NODE_VERSION` = `22`.
4. **Save and Deploy**. Adres `https://proje-adi.pages.dev` olur. Derin adresleri (`/m/...`) `public/_redirects` yönlendirir.

## 4B. Vercel

1. **Add New > Project** > depoyu seç. Vite kendiliğinden tanınır.
2. Aynı iki `VITE_...` değişkenini ekle, **Deploy**. Yönlendirmeler `vercel.json`'da.

Vercel'in ücretsiz planı yalnız kişisel ve ticari olmayan kullanım içindir. Reklam, satış ya da ücretli müze düşünüyorsan Cloudflare'i seç.

## 5. Yayından sonra

1. Supabase > **Authentication > URL Configuration**: *Site URL* olarak sitenin adresini yaz (e-posta linkleri buraya döner).
2. Siteyi telefonunda aç, müze yayınla, linki **başka bir telefonda** aç. Koltuğa otur, bir plak çal, bir görsel değiştirip yeniden yayınla.
3. Link geniş kitleye açılmadan önce robot korumasını aç: Cloudflare > **Turnstile** > site ekle; *site key*'i `VITE_TURNSTILE_SITE_KEY` olarak hosting'e, *secret key*'i Supabase > **Authentication > Attack Protection**'a yaz. Sırası önemli: önce site anahtarını yayına al, sonra Supabase'de aç.
4. E-postayla hesap bağlama özelliğini kullanacaksan Supabase > **Authentication > Emails > SMTP** bölümüne kendi posta servisini tanımla. Supabase'in deneme posta servisi saatte 2 postayla sınırlıdır.

Sonraki her `git push` siteyi kendiliğinden günceller.

## Ücretsiz kota

| Kaynak | Ücretsiz sınır | Bu uygulamada |
|---|---|---|
| Supabase veritabanı | 500 MB | Müze başına yaklaşık 5 KB (en çok 64 KB) |
| Supabase dosya deposu | 1 GB | Dolu bir müze tahminen 2-4 MB: yaklaşık 250-500 dolu müze |
| Supabase trafik | 5 GB + 5 GB önbellekli | Dolu bir müzenin ilk ziyareti 2-4 MB |
| Supabase kullanıcı | Ayda 50.000 | Yalnız yayınlayan kişi sayılır, gezen sayılmaz |

- **Supabase ücretsiz projeyi 1 hafta kullanılmazsa duraklatır.** Duraklayınca müzeler açılmaz; panelden **Restore** ile geri gelir. Düzenli ziyaret alan sitede sorun olmaz.
- İlk dolacak kota büyük olasılıkla trafiktir. O noktada görselleri Cloudflare R2'ye kopyalayıp `VITE_MEDIA_BASE`'i değiştirmek yeterli; kod değişmez.

## Uygunsuz müze bildirilirse

Supabase > Table Editor > `museums` > ilgili satırda `hidden` = `true`. Link anında "Müze bulunamadı" gösterir. Sahibi bunu geri alamaz.
