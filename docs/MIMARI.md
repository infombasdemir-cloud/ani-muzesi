# Mimari ve geçiş

## Klasörler

```
ani-muzesi/
├─ index.html, vite.config.js, package.json, vercel.json, .env.example
├─ public/                 _redirects, _headers (Cloudflare), manifest, simgeler
├─ supabase/
│  ├─ schema.sql           tablo, güvenlik kuralları, görsel deposu
│  └─ config.schema.json   müze JSON'unun şeması
├─ tools/extract-engine.mjs   tek dosyalık HTML → motor modülü
├─ tests/                  npm test
└─ src/
   ├─ main.js              açılış ve hata ekranı
   ├─ app/router.js        adresler
   ├─ pages/               home, new, editor, viewer, message
   ├─ config/
   │  ├─ slots.js          özelleştirilebilen yerlerin listesi ve görsel oranları
   │  └─ museum-config.js  varsayılanlar, süzgeç, motora çeviri
   ├─ editor/              panel, form alanları, yayın penceresi
   ├─ services/            backend (Supabase ya da yerel), taslaklar, robot denetimi
   ├─ lib/                 görsel sıkıştırma, IndexedDB, cihaz sınıfı
   ├─ styles/
   └─ museum/
      ├─ create-museum.js  motoru kurar, ayarı uygular, görselleri aşamalı getirir
      ├─ media/            görsel yükleyici, YouTube, plak sesi, perde videosu
      └─ engine/           sabit müze: mimari, ışık, kamera, yürüyüş (üretilmiş dosya)
```

## Kurallar

1. **Motor hiçbir servisi bilmez.** `startEngine(opts)` yalnız veri ve işlev alır; Supabase, YouTube ya da form kodu içermez.
2. **Her dış veri `normalizeConfig`'ten geçer**, veritabanından gelen bile. Yeni alan eklerken: `slots.js`/`museum-config.js` → `editor/panel.js` → motorda karşılık gelen `set...` işlevi → `config.schema.json`.
3. **Taslak tarayıcıda, yayın sunucuda.** Görseller "Müzeyi Yayınla" denene kadar yüklenmez; vazgeçilen görsel kota harcamaz. Yayından sonra hiçbir müzede kullanılmayan dosya silinir.
4. **Gezen kişi düzenleyiciyi indirmez.** Sayfalar ayrı parçalardır.
5. **Müzeye girip çıkarken tam sayfa geçişi yapılır.** `dispose()` her şeyi bırakır; tarayıcı da belleği kesin olarak geri alır.

## Tek dosyadan bu yapıya geçiş

**Yapıldı (bu pakette hazır):**

1. v252'nin betiği `tools/extract-engine.mjs` ile ES modülüne çevrildi; Three.js CDN yerine npm'den geliyor (sürüm aynı: 0.128.0, görüntü değişmesin diye).
2. Eski ÖZELLEŞTİR paneli motordan çıkarıldı, yerine `src/editor` geldi. Halı ve tavan yükleme kaldırıldı.
3. Görsel ve ses kaynakları dışarıdan verilir oldu (`opts.audio`, `opts.projection`, `setPainting`...).
4. Yazı tipleri Google yerine siteyle birlikte geliyor.

**Tek dosyada değişiklik yapmaya devam edersen:**

```bash
npm run engine -- Ani_Muzesi_v253.html
```

Araç beklediği bir satırı bulamazsa durur ve hangisi olduğunu yazar; yarım dosya üretmez.

**Bundan sonra motoru parçalara ayırmak istersen** (zorunlu değil), her adımda `npm run build` ve görsel kontrolle şu sırayı izle. İlk adımdan sonra `npm run engine` kullanılmaz, tek kaynak `src/` olur.

| Sıra | `engine.js` içinden | Hedef | Neden bu sıra |
|---|---|---|---|
| 1 | Renk, malzeme ve canvas dokuları (`cv`, `tx`, `starCanvas`, `M`) | `engine/materials.js` | Başka hiçbir şeye bağlı değil |
| 2 | Renderer, sahne, kamera (`R`, `S`, `C`) | `engine/context.js` | Herkes bunları kullanır |
| 3 | Yürüyüş, joystik, çarpışma (`keys`, `jv`, `W`, `hit`) | `engine/controls.js` | Sınırı net |
| 4 | Plak duvarı ve pikap (`VINYL_SLOTS`, `turntableState`) | `engine/rooms/vinyl.js` | Kendi içinde bütün |
| 5 | Koltuk, perde, projektör (`__sit`) | `engine/rooms/lounge.js` | 4'e bağlı (müziğe ara) |
| 6 | Lahit ve U vitrin | `engine/rooms/tomb.js` | |
| 7 | Ana salon, koridor, yan salonlar | `engine/rooms/*.js` | En büyük parça, en sona yakın |
| 8 | Birleştirme, uzaklık sadeliği, ışık bütçesi (`__hazirla`, `ele`) | `engine/performance.js` | Her odayı tanır, en son |

## Performans

- Yüklenen görseller: tablo ve mozaik en uzun kenar 1024, plak 512 piksel; WebP, hedef 160 KB / 60 KB.
- Piksel oranı sınırı: düşük donanımlı telefonda 1,25; diğerlerinde 2. `src/lib/device.js`.
- Görseller sınırlı sayıda iner (2 ya da 4), her karede en çok biri ekran kartına gönderilir.
- Ekran kartı bağlantısı koparsa motor sahneyi kendisi toparlar.

## Mobil uygulama (sonraki aşama)

```bash
npm i @capacitor/core && npm i -D @capacitor/cli
npx cap init "Anı Müzesi" com.ornek.animuzesi --web-dir dist
npm i @capacitor/android @capacitor/ios && npm run build && npx cap add android && npx cap add ios
```

- `VITE_PUBLIC_URL=https://siten.com` tanımla: uygulamadan paylaşılan link telefonun iç adresini değil siteyi göstersin.
- Paylaşılan linkin uygulamada açılması için Universal Links / App Links ve `@capacitor/app` gerekir.
- E-posta giriş linki de aynı yolla uygulamaya döner.
- YouTube oynatıcısını uygulama içinde erkenden dene; gömülü oynatıcı, uygulamanın kimliğini (Referer) bildirmesini ister.
- PWA için manifest hazır. Çevrimdışı destek istersen `vite-plugin-pwa` eklenir.


## v253: hız ve kararlılık temizliği

Açılışta takılma, "sayfa yanıt vermiyor" uyarısı ve başa dönme sorunları için motor elden geçirildi. Görüntü değişmedi (14 sabit açıdan önce/sonra karşılaştırıldı).

- Gölgelendiriciler doğru ışık sayısıyla bir kez ve parça parça derleniyor (163 program → 69).
- Isınma turu tek piksellik alana çiziliyor; ekran kartı boyamaya vakit harcamıyor.
- Sahne kurulumu parça parça yapılıyor (`startEngine` artık `async`); tarayıcı arada nefes alıyor, yükleme çubuğu ilerliyor.
- İlk kare sahne kurulumu bittikten sonra çiziliyor; yarım sahne boşuna derlenmiyor, birleştirilen parçaların asılları ekran kartına hiç gönderilmiyor (ekran kartındaki geometri 6851 → 1465).
- Kurulup sonra silinen ya da hiç görünmeyen artıklar çıkarıldı: eski avize/ışık/kolon yamaları, kullanılmayan dokular ve malzemeler, bağlanmamış yansıma hedefleri, eski plak rafı, perde arkasındaki koridor vb. (engine.js 686 KB → 640 KB).
- Görsel sırası bir hata yüzünden kilitlenmiyor (`create-museum.js`).

**Önemli:** `src/museum/engine/engine.js` artık elle bakılan kaynak. `npm run engine` ile eski tek dosyalık HTML'den yeniden üretirsen bu düzeltmelerin hepsi kaybolur.
