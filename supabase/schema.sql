-- ============================================================================
-- Anı Müzesi: Supabase kurulumu. SQL Editor'a yapıştırıp bir kez çalıştırın.
-- Yeniden çalıştırmak güvenlidir; var olan müzeleri silmez.
-- Önce: Authentication > Sign In / Providers > "Allow anonymous sign-ins" AÇIK olmalı.
-- ============================================================================

-- 1) TABLO ---------------------------------------------------------------------
-- Müze başına tek satır. `config` yalnız özelleştirilebilir alanları tutar (bkz. config.schema.json).
create table if not exists public.museums (
  id          text primary key check (id ~ '^[2-9a-hjkmnp-z]{10}$'),
  owner       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null check (char_length(title) <= 40),
  config      jsonb not null check (jsonb_typeof(config) = 'object' and octet_length(config::text) <= 65536),
  hidden      boolean not null default false,          -- şikâyet gelirse yönetici panelden true yapar
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists museums_owner_idx on public.museums (owner);

-- 2) KURALLAR ------------------------------------------------------------------
create or replace function public.museums_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    perform pg_advisory_xact_lock(hashtext(new.owner::text));   -- aynı anda iki istekle sınır aşılmasın
    if (select count(*) from public.museums m where m.owner = new.owner and m.id <> new.id) >= 3 then
      raise exception 'muze_siniri';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists museums_guard on public.museums;
create trigger museums_guard before insert or update on public.museums
  for each row execute function public.museums_guard();
revoke all on function public.museums_guard() from public, anon, authenticated;

-- 3) ERİŞİM: herkes yalnız kendi satırını görür ve değiştirir ---------------------
alter table public.museums enable row level security;
revoke all on public.museums from anon, authenticated;
grant select, delete on public.museums to authenticated;
grant insert (id, title, config), update (id, title, config) on public.museums to authenticated;  -- owner ve hidden dışarıdan yazılamaz

drop policy if exists "sahibi okur"    on public.museums;
drop policy if exists "sahibi ekler"   on public.museums;
drop policy if exists "sahibi degistirir" on public.museums;
drop policy if exists "sahibi siler"   on public.museums;
create policy "sahibi okur"    on public.museums for select to authenticated using (owner = (select auth.uid()));
create policy "sahibi ekler"   on public.museums for insert to authenticated with check (owner = (select auth.uid()));
create policy "sahibi degistirir" on public.museums for update to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
create policy "sahibi siler"   on public.museums for delete to authenticated using (owner = (select auth.uid()));

-- Gezenler tabloyu OKUYAMAZ; yalnız linkini bildikleri tek müzenin içeriğini alırlar (müzeler listelenemez).
create or replace function public.get_museum(p_id text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select m.config from public.museums m where m.id = p_id and not m.hidden
$$;
revoke all on function public.get_museum(text) from public;
grant execute on function public.get_museum(text) to anon, authenticated;

-- 4) GÖRSEL DEPOSU: yalnız WebP/JPEG, dosya başına en çok 400 KB -------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('museum-media', 'museum-media', true, 409600, array['image/webp', 'image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Kişi başına en çok 150 dosya (3 müze × 44 görsel + pay)
create or replace function public.medya_yeri_var() returns boolean
language sql stable security definer set search_path = '' as $$
  select count(*) < 150 from storage.objects o
  where o.bucket_id = 'museum-media' and (storage.foldername(o.name))[1] = auth.uid()::text
$$;
revoke all on function public.medya_yeri_var() from public, anon;
grant execute on function public.medya_yeri_var() to authenticated;

drop policy if exists "medya kendi klasorune yukler" on storage.objects;
drop policy if exists "medya kendi klasorunu gorur"  on storage.objects;
drop policy if exists "medya kendi dosyasini siler"  on storage.objects;
create policy "medya kendi klasorune yukler" on storage.objects for insert to authenticated
  with check (bucket_id = 'museum-media'
    and name ~ ('^' || (select auth.uid())::text || '/[a-f0-9]{64}\.(webp|jpg)$')
    and (select public.medya_yeri_var()));
create policy "medya kendi klasorunu gorur" on storage.objects for select to authenticated
  using (bucket_id = 'museum-media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "medya kendi dosyasini siler" on storage.objects for delete to authenticated
  using (bucket_id = 'museum-media' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- 5) BAKIM (isteğe bağlı, ara sıra elle çalıştırın): 30 günden eski ve hiç müzesi olmayan geçici hesapları siler
-- delete from auth.users u where u.is_anonymous and u.created_at < now() - interval '30 days'
--   and not exists (select 1 from public.museums m where m.owner = u.id);
