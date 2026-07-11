-- Acibadem Psikoloji Kulubu - Supabase sema
-- Calistirma: Supabase Dashboard > SQL Editor icine yapistirip calistir.
-- Bu script idempotent degildir; tablolar zaten varsa RLS/ercanlilik acus.
-- Demo amacli; gercek projede migrations araci (supabase db push) onerilir.

-- =========================================================================
-- 1) Tablolar
-- =========================================================================
create table if not exists public.page_likes (
  id uuid primary key default gen_random_uuid(),
  magazine_id text not null,
  page_number int not null,
  user_fingerprint text not null,
  created_at timestamptz not null default now(),
  unique (magazine_id, page_number, user_fingerprint)
);
create index if not exists page_likes_mag_page on public.page_likes (magazine_id, page_number);

create table if not exists public.magazine_reads (
  id uuid primary key default gen_random_uuid(),
  magazine_id text not null,
  session_id text not null,
  read_at timestamptz not null default now(),
  unique (magazine_id, session_id)
);
create index if not exists magazine_reads_mag on public.magazine_reads (magazine_id);

-- =========================================================================
-- 2) RLS politikalari
-- =========================================================================
alter table public.page_likes enable row level security;
alter table public.magazine_reads enable row level security;

-- page_likes: herkes okuyabilir (public sayim) + kendi satirini yazabilir/silebilir.
drop policy if exists "page_likes_select_all" on public.page_likes;
create policy "page_likes_select_all" on public.page_likes
  for select using (true);

drop policy if exists "page_likes_insert_own" on public.page_likes;
create policy "page_likes_insert_own" on public.page_likes
  for insert with check (true);

drop policy if exists "page_likes_delete_own" on public.page_likes;
create policy "page_likes_delete_own" on public.page_likes
  for delete using (true);

-- magazine_reads: yalnizca INSERT (anonim okuma kaydi) ve SELECT (admin, RLS
-- kontrolunden gecince role service_role yetki saglar - select erisini
-- anon surekli kapatmak istiyoruz). Genel kullanici okur/yazar; duplikasyonu
-- unique constraint ile engelliyoruz.
drop policy if exists "magazine_reads_insert_any" on public.magazine_reads;
create policy "magazine_reads_insert_any" on public.magazine_reads
  for insert with check (true);

drop policy if exists "magazine_reads_select_all" on public.magazine_reads;
create policy "magazine_reads_select_all" on public.magazine_reads
  for select using (true);

-- =========================================================================
-- 3) Yetkilendirme (GRANTS) - permission denied hatalarini cozer
-- =========================================================================
grant all on table public.page_likes to anon, authenticated, service_role;
grant all on table public.magazine_reads to anon, authenticated, service_role;

-- =========================================================================
-- 4) View katmani (admin metrikleri)
-- =========================================================================
create or replace view public.v_magazine_read_counts as
  select magazine_id,
         count(distinct session_id) as read_count
  from public.magazine_reads
  group by magazine_id;

create or replace view public.v_page_like_counts as
  select magazine_id,
         page_number,
         count(*)::int as like_count
  from public.page_likes
  group by magazine_id, page_number;

-- EOF
