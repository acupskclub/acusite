# Supabase Kurulum Rehberi

Bu proje için Supabase'te yapılması gereken ayarlar:

## 1) Admin kullanıcısı — OTOMATIK OLUSTU

Asagidaki admin kullanıcisi `service_role` key ile Auth Admin API uzerinden
olusturuldu:

- **E-posta:** `acupskclub@gmail.com`
- **Sifre:** `AcuPsk-2026!`
- **E-posta dogrulandi:** evet

Bu kullanici `/admin` rotasindan giris yapabilir. (Sifreyi Supabase
Dashboard > Authentication > Users uzerinden degistirebilirsiniz.)

## 2) Tablolar + RLS + View'lar — ELLE CALISTIRILMALI

Supabase raw SQL'i REST API uzerinden calistirmamaktadir; bu yuzden
asagidaki SQL dosyasini Dashboard uzerinde calistirmalisiniz:

1. https://supabase.com/dashboard/project/nvkhfzxsqfnudotavhuh/sql/new
2. `supabase/schema.sql` dosyasinin icerigini yapistirin
3. **Run** tiklayin

Bu script sunlari olusturur:

- `public.page_likes(magazine_id, page_number, user_fingerprint)` unique constraint ile
- `public.magazine_reads(magazine_id, session_id, read_at)` unique constraint ile
- RLS: herkes `SELECT` ve `INSERT` (begeni toggle icin `DELETE`)
- View'lar: `v_magazine_read_counts`, `v_page_like_counts`

Script idempotent degildir; birden fazla calistirirsaniz once
`drop table public.page_likes, public.magazine_reads cascade;` ile
temizleyin.

## 3) .env.local

`.env.local` dosyasinda zaten:

```
VITE_SUPABASE_URL=https://nvkhfzxsqfnudotavhuh.supabase.co
VITE_SUPABASE_ANON_KEY=...
VITE_SUPABASE_SERVICE_ROLE_KEY=...
VITE_ADMIN_EMAIL=acupskclub@gmail.com
```

Not: `VITE_SUPABASE_SERVICE_ROLE_KEY` istemci bundle'ina gomulur; bu
guvenlik acisindan risklidir (RLS bypass edebilir). Uretimde bu keyi
kaldirip admin metriklerini bir edge function uzerinden hizmet etmek
onemli bir TODO'dur. FIRSAT BULUNDUGUNDA ARCHITECTURE.md uzerinden
not ediniz.
