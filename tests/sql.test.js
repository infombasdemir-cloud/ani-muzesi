/* schema.sql'i gerçek bir PostgreSQL (PGlite) üzerinde, Supabase'in auth/storage iskeletiyle dener */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

const A = '11111111-1111-1111-1111-111111111111', B = '22222222-2222-2222-2222-222222222222';
const iskelet = `
create role anon; create role authenticated; create schema auth; create schema storage;
create table auth.users (id uuid primary key, is_anonymous boolean default true, created_at timestamptz default now());
insert into auth.users (id) values ('${A}'), ('${B}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid default gen_random_uuid(), bucket_id text, name text, unique (bucket_id, name));
alter table storage.objects enable row level security;
create function storage.foldername(n text) returns text[] language sql immutable as $$ select (string_to_array(n, '/'))[1:array_length(string_to_array(n, '/'), 1) - 1] $$;
grant usage on schema public, auth, storage to anon, authenticated; grant all on storage.objects to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;`;

test('Supabase şeması', async (t) => {
  const db = new PGlite(), sema = readFileSync(new URL('../supabase/schema.sql', import.meta.url), 'utf8');
  await db.exec(iskelet); await db.exec(sema); await db.exec(sema); /* ikinci kez çalıştırmak da güvenli */
  const as = (rol, uid, sql, p) => db.transaction(async (q) => { await q.query(`select set_config('app.uid', $1, true)`, [uid || '']); await q.exec(`set local role ${rol}`); return (await q.query(sql, p)).rows; });
  const ekle = (uid, id, cfg = '{"v":1}') => as('authenticated', uid, 'insert into public.museums (id,title,config) values ($1,$2,$3) on conflict (id) do update set id=excluded.id,title=excluded.title,config=excluded.config', [id, 'Müze', cfg]);

  await t.test('sahibi ekler ve günceller, gezen linkle okur', async () => {
    await ekle(A, 'abcdefghjk'); await ekle(A, 'abcdefghjk', '{"v":1,"x":2}');
    assert.deepEqual((await as('anon', null, "select public.get_museum('abcdefghjk') c"))[0].c, { v: 1, x: 2 });
  });
  await t.test('gezen tabloyu listeleyemez', () => assert.rejects(as('anon', null, 'select * from public.museums'), /permission denied/));
  await t.test('başkasının müzesi görülemez, değiştirilemez, silinemez', async () => {
    assert.equal((await as('authenticated', B, 'select * from public.museums')).length, 0);
    await assert.rejects(ekle(B, 'abcdefghjk', '{"hack":1}'), /row-level security/);
    await as('authenticated', B, "update public.museums set title='x'"); await as('authenticated', B, 'delete from public.museums');
    assert.equal((await as('authenticated', A, 'select title from public.museums'))[0].title, 'Müze');
  });
  await t.test('sahiplik ve gizleme alanı dışarıdan yazılamaz', async () => {
    await assert.rejects(as('authenticated', A, `update public.museums set owner='${B}'`), /permission denied/);
    await assert.rejects(as('authenticated', A, 'update public.museums set hidden=false'), /permission denied/);
  });
  await t.test('en çok 3 müze; dolu hesap eskisini güncelleyebilir', async () => {
    await ekle(A, 'abcdefghjm'); await ekle(A, 'abcdefghjn'); await assert.rejects(ekle(A, 'abcdefghjp'), /muze_siniri/); await ekle(A, 'abcdefghjn');
  });
  await t.test('geçersiz kimlik ve aşırı büyük içerik reddedilir', async () => {
    await assert.rejects(ekle(B, 'kısa'), /check constraint/); await assert.rejects(ekle(B, 'bbbbbbbbbb', JSON.stringify({ a: 'x'.repeat(70000) })), /check constraint/);
  });
  await t.test('gizlenen müze gezilemez', async () => { await db.exec("update public.museums set hidden=true where id='abcdefghjm'"); assert.equal((await as('anon', null, "select public.get_museum('abcdefghjm') c"))[0].c, null); });
  await t.test('depo: yalnız kendi klasörü, doğru ad, 150 dosya', async () => {
    const yuk = (uid, ad) => as('authenticated', uid, "insert into storage.objects (bucket_id,name) values ('museum-media',$1)", [ad]), h = (i) => i.toString(16).padStart(64, '0');
    await yuk(A, `${A}/${h(1)}.webp`);
    await assert.rejects(yuk(B, `${A}/${h(2)}.webp`), /row-level security/); await assert.rejects(yuk(A, `${A}/kotu.html`), /row-level security/);
    assert.equal((await as('authenticated', B, 'select * from storage.objects')).length, 0);
    for (let i = 2; i <= 150; i++) await yuk(A, `${A}/${h(i)}.webp`);
    await assert.rejects(yuk(A, `${A}/${h(999)}.webp`), /row-level security/);
  });
  await db.close();
});
