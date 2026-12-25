# Anı Müzesi

Herkesin kendi üç boyutlu anı müzesini kurup linkle paylaşabildiği web uygulaması. Vite, Three.js (r128), Supabase.

```bash
npm install
npm run dev        # http://localhost:5173  (Supabase olmadan "yerel mod"da çalışır)
npm test           # veri süzgeci, görsel boyutları ve SQL güvenlik kuralları
npm run build      # dist/ klasörüne statik site
```

| Adres | Ne yapar |
|---|---|
| `/` | Müzelerim, yeni müze |
| `/duzenle/{id}` | Düzenleme modu |
| `/m/{id}` | Gezme modu (salt okunur) |
| `/m/ornek` | Hazır örnek müze, veritabanına gitmez |

- Yayına alma: [docs/KURULUM.md](docs/KURULUM.md)
- Mimari, tek dosyadan geçiş ve sonraki adımlar: [docs/MIMARI.md](docs/MIMARI.md)
