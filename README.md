# Acıbadem Psikoloji Kulübü Web Sitesi

Acıbadem Psikoloji Kulübü için kulüp tanıtım sayfası, duyuru/etkinlik akışı
ve **3D çevirme efektli dijital dergi okuyucu** içeren statik web sitesi.
Dinamik veriler (beğeni, okunma, admin doğrulama) Supabase üzerinden
çalışır; site statik olarak GitHub Pages üzerinde yayımlanır.

## Stack

- **React + Vite** (tam statik SPA derlemesi)
- **Tailwind CSS** (PRD renk paleti: lacivert / mavi / sarı / turuncu / beyaz)
- **react-pageflip** (3D flipbook)
- **Supabase** (Auth + Postgres + RLS)
- Dağıtım: GitHub Pages (`https://acupskclub.github.io/acusite/`)

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:5173/acusite/
```

`.env.local` dosyasını (zorunlu) oluşturun — PRD'de verilen Supabase
anahtarları kullanılır. Örnek için `.env.example`.

## Yayınlama (deploy)

```bash
npm run deploy   # vite build + gh-pages -d dist
```

## Dergi ekleme

`src/magazines/<slug>/` altında:

```
pages/01.svg (jpg/png/webp de olur)
pages/02.svg
...
meta.json  -> { title, description, date, toc: [{title, page}] }
```

`src/data/magazines.js` otomatik olarak tanır. PRD.madde 4.4 gereği
uydurma demo dergi eklenmemelidir.

## Supabase kurulumu

`supabase/schema.sql` dosyasını Supabase Dashboard → SQL Editor'da çalıştırın.
Tablolar (`page_likes`, `magazine_reads`) + RLS politikaları + view'lar
hazır gelir. Admin olarak `acupskclub@gmail.com` kullanıcısı Supabase
Auth'ta oluşturulmalıdır.

## Mimari kararlar

Tüm mimari seçimler `ARCHITECTURE.md` içinde not edilir ve GLM-5.2 tarafından
güncel tutulur.

## Rotalar

- `/` Anasayfa
- `/dergi` Dergi arşivi
- `/dergi/:slug` 3D okuyucu + beğeni + 30sn okuma takibi
- `/admin` Supabase Auth korumalı metrikler
