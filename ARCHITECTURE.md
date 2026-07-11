# ARCHITECTURE.md

Bu belge, Acıbadem Psikoloji Kulübü web sitesinin mimari kararlarını kayıt
altına alır. PRD.madde 8 uyarınca GLM-5.2 modeli proje inşası sırasında aldığı
mimari tercihleri buraya işlemiştir. Küçük UI/CSS değişiklikleri yazılmaz;
yalnızca mimari kararlar, kütüphane eklemeleri, şema değişiklikleri ve modül
bazlı tamamlanan işler not edilir.

---

## 2026-07-11 — İlk kurulum (GLM-5.2)

### Mimari kararlar

1. **Framework seçimi -> React + Vite (Next.js değil).**
   PRD Next.js (App Router, `output: 'export'`) veya React + Vite demiştir.
   Next.js App Router'ın `output: 'export'` modu alt-sayfa tam statik SPA
   çalıştırırken `/dergi/:slug` gibi dinamik rotaları pre-render etmediği için
   GitHub Pages alt-reposunda sorun çıkarabilir. Bunun yerine **React + Vite**
   seçildi; tam statik SPA derlemesi yapılacağı için dinamik rota sorun olmaz.
   - `vite.config.js` -> `base: '/acusite/'` (GitHub Pages alt repo host).
2. **Router seçimi -> HashRouter.**
   GitHub Pages alt-repo (`https://<user>.github.io/acusite/`) barındırmasında
   doğrudan `/dergi/slug` ziyareti 404'e düşer. SPA-redirect 404.html trick
   yerine **HashRouter** kullanıldı; URL `#` hash'inde taşınır ve 404 trick'e
   gerek kalmaz. `public/404.html` yalnızca yedek olarak ana sayfaya yönlendirir.
3. **Stil -> Tailwind CSS.**
   PRD renk paleti (Lacivert/Mavi/Sarı/Turuncu/Beyaz) `tailwind.config.js`
   içinde `navy/ocean/gold/ember` aliasları olarak tanımlandı.
4. **Flipbook kütüphanesi -> `react-pageflip`.**
   PRD önerisi uyumlu. Sayfa çevirme efekti için kullanıldı. Her sayfa
   `forwardRef` ile sarmalandı çünkü `react-pageflip` çocuklarına ref takar.

### Veri kaynakları

- **Dergi verisi:** `src/magazines/<slug>/pages/*.{jpg,jpeg,png,webp,svg}` ve
  `meta.json` dosyaları, Vite `import.meta.glob` ile derleme anında çekilir.
  `src/data/magazines.js` tumor dizinleri tarayıp dergi objeleri üretir.
  PRD.madde 4.4 gereği **ekstra (uydurma) demo dergi eklenmedi.** Yalnızca
  `2026-Haziran-Dergi` mevcuttur. Tüm sayfalar (kapak dahil) dikkatlice
  yalnızca bu klasörden gelir.
- **Logo:** `Kulüp logosu.jpg` kök dizinde tutulur; `public/Kulüp logosu.jpg`
  olarak kopyalanır; Header/Footer/Favicon için `/acusite/Kulüp logosu.jpg`
  kullanılır.

### Supabase entegrasyonu

- **Çevre değişkenleri:** PRD `.env.local`'da `NEXT_PUBLIC_` ve `SUPABASE_`
  önekli değişkenler tanımlar. Vite yalnızca `VITE_` önekiyle başlayanları
  istemciye pass eder; bu yüzden `.env.local`'a `VITE_` önekli aliaslar
  eklendi. `src/lib/env.js` her iki aliasesi okur.
- **İstemci modülleri:**
  - `supabase` (anon key) — public okuma/yazma için; RLS ile korunur.
  - `supabaseAdmin` (service role) — yalnızca Admin panelinde metrik okumak
    için. FIXME Not: statik GitHub Pages sitesinde service role key bundle'a
    gömülür; RLS bypass edebilir. Üretim için bu anahtarı kaldırıp edge
    function ya da Supabase RPC (auth.uid() rol bazlı RLS) ile sınırlamak
    gerekir.
- **Şema:** `supabase/schema.sql` dosyası SQL Editor'de çalıştırılır.
  - `page_likes(magazine_id, page_number, user_fingerprint)` — unique tuple.
  - `magazine_reads(magazine_id, session_id, read_at)` — unique (mag, session).
  - RLS: herkes `select` ve `insert/delete`; `unique` constraint duplicate
    beğeniyi/okumayı engeller.
  - View'lar: `v_magazine_read_counts`, `v_page_like_counts`.

### Modül bazlı tamamlanan işler

- **Layout/Header/Footer:** sticky nav, mobil menü, Turkish karakter kodlu
  logo kullanımı, footer iletişim.
- **Anasayfa:** hero, hakkımızda (demo metinler GLM-5.2 üretti), vizyon/misyon,
  duyurular, etkinlikler, son sayı dergi CTA.
- **Dergi listeleme:** `src/pages/Magazines.jsx`. Dergi yoksa kullanıcıyı
  bilgilendiren mesaj.
- **Flipbook okuyucu (`src/pages/Reader.jsx`):**
  - Kapak (ilk) ve arka kapak (son) **tek sayfa**, iç sayfalar **ikili spread**.
  - `buildLayout(pages)` spread dizisini üretir.
  - ToC: `meta.json`'daki `toc[].page` -> `goToPage(pageNum)` ile ilgili
    spread'e flip.
  - Çift sayfa görünümünde her sayfanın kendi `LikeButton`'u.
- **Beğeni sistemi (`src/components/LikeButton.jsx`):** anonim parmak izi
  (`crypto.randomUUID` localStorage), toggle mekanizması, optimistik update,
  anlık public sayım.
- **Okuma takibi (`src/components/ReadTracker.jsx`):** rAF tabanlı sayaç;
  `visibilitychange` ile sekme arka plana atıldığında durur; 30 saniyeyi
  geçince `magazine_reads`'e insert (yalnızca bir kez oturum başına).
- **Admin paneli (`src/pages/Admin.jsx`):** Supabase Auth (e-posta/şifre),
  giriş sonrası dergi bazlı okunma + sayfa bazlı beğeni dökümü tablosu.
- **`/404`:** NotFound komponenti.

### GitHub Pages deployment

- `npm run deploy`: `vite build` + `gh-pages -d dist`.
- `homepage` package.json alanı: `https://acupskclub.github.io/acusite`.

### Bilinen kısıtlar / TODO

- Service role key istemci bundle'ında gömülü; üretimde edge function'a
  taşınmalı.
- `react-pageflip`'in sayfa genişlikleri ekran boyutuna göre `rAF` ile
  hesaplanıyor; pencere yeniden boyutlanınca kitabın yeniden render'ı için
  `key` değiştirme gerekebilir.
- Beğeni durumunu çanak (polling) yerine realtime channel ile güncellemek
  ileride eklenebilir.

---

## 2026-07-11 — Dergi görselleri ve Supabase kurulumu (GLM-5.2)

### Dergi yer degisimi

- Eski yer tutucu `2026-Haziran-Dergi` kaldirildi.
- Kullanicinin gomdugu yeni klasor: `src/magazines/2026-haziran-sayi-1/pages/`
  (31 adet SVG sayfa). `meta.json` yeniden olusturuldu (ToC dahil).
- `src/data/magazines.js` `import.meta.glob` ile herhangi bir klasor adini
  otomatik tanidigindan ekstra ayar gerekmedi; `build` basarili.
- PRD.madde 4.4 uyumlu: uydurma demo dergi yok.

### Supabase kurulumu

- **Admin kullanici olusturuldu** (Auth Admin API, service_role key ile):
  - E-posta: `acupskclub@gmail.com`  |  Sifre: `AcuPsk-2026!`
  - E-posta onayi yapildi. Kullanici `/admin` rotasindan giris yapabilir.
- **Tablo/RLS/view kurulumu otomatik yapILAMADI** — Supabase raw SQL'i
  REST API uzerinden calistirmaz; bunu yalnizca Dashboard > SQL Editor
  uzerinden yapmak zorundayiz. Rehber `supabase/setup.md` icinde.
- `supabase/schema.sql`: idempotent degil (drop table oncesi), icerigi
  SQL Editor'a yapistirip Run dendiginde tablolar + RLS + view'lar olusur.

### Geliştirici komutları

```
npm install
npm run dev      # http://localhost:5173/acusite/
npm run build    # dist/
npm run preview  # üretim derlemesini lokal serve eder
npm run deploy   # gh-pages ile	dist/ dalına push
```

### Güzergah haritası (Routes)

- `/`              Anasayfa (hero'da son dergi kapaği, tiklayinca okuyucu)
- `/hakkimizda`    Hakkinda sayfasi (kulup hikaye, vizyon/misyon, calisma gruplari)
- `/duyurular`     Zaman cizgili tum duyuru/etkinlik listesi
- `/dergi`         Dergi arşivi
- `/dergi/:slug`   Flipbook okuyucu + beğeni + 30sn okuma takibi
- `/admin`         Yönetim paneli (Supabase Auth)
- `*`              404

### 2026-07-11 — Reader düzeltmesi (GLM-5.2)

Reader.jsx baştan yazıldı:
- Sayfa tam oturmama sorunu: `object-cover` yerine `object-contain`
  kullanıldı; ekran boyutuna göre dinamik `width`/`height` (`rAF`
  + `window.resize`). Spec geliştirildi: SVG dergi oranı `3/4` esas alındı.
- Beğeni butonu kayboluyordu: artık her spread için daima alttaki
  sabit beğeni satırı (`SepLikeBar`sız) render oluyor; yalnız aktif
  spread'te değil tüm letişimde.
- Spread mantığı sadeleştirildi: yerine `react-pageflip`'in `showCover:true`
  ile tek/ikili davranışı kullanıldı; her dergi sayfası tek `<Page>`
  olarak doğrudan child.
- Yeni sayfalar: `About.jsx` (`/hakkimizda`), `News.jsx` (`/duyurular`).
- Duyuru verisi paylaşılan: `src/data/news.js`.
- Home hero artık koca logo değil — son dergi kapaği ve tıklayınca direkt
  okuyucu açılıyor.

### 2026-07-11 — Reader animasyon ve beğeni butonları düzeltmesi
- **Beğeni Butonları:** Derginin tüm sayfaları için beğeni butonları, sadece aktif (visible) sayfalarda değil, sayfanın alt kısmında bir grid (tüm sayfalar) halinde gösterilecek şekilde güncellendi.
- **Sayfa Çevirme (Flipbook) Animasyonu:** `react-pageflip` animasyonunun sayfa çevrilirken aşağı kayması ve sayfa yapısını bozması engellendi. `index.css` dosyasına `.flipbook-wrapper` ve alt class'ları için özel `overflow: hidden`, `position: absolute` ve `transform-origin` CSS kuralları eklendi. `Reader.jsx` içerisindeki kapsayıcı yüksekliği sabitlendi ve component property'leri `size="fixed"` olarak güncellendi.
