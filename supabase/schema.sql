-- ============================================================
-- Fisika by Komang Citra — Supabase PostgreSQL schema
-- Jalankan seluruh file ini di Supabase SQL Editor.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. Profil guru/siswa (mirror auth.users)
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'student' check (role in ('teacher', 'student')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.email)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- 2. Materi
-- ------------------------------------------------------------
create table if not exists public.materials (
  id text primary key,
  title text not null,
  slug text not null unique,
  category text not null default 'Mekanika',
  simulation_type text,
  excerpt text not null default '',
  content_markdown text not null default '',
  read_minutes integer not null default 5,
  display_order integer not null default 99,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists materials_display_order_idx
  on public.materials (display_order);

-- ------------------------------------------------------------
-- 3. Kuis
-- ------------------------------------------------------------
create table if not exists public.quizzes (
  id text primary key,
  material_id text references public.materials (id) on delete set null,
  title text not null,
  description text not null default '',
  questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists quizzes_material_id_idx
  on public.quizzes (material_id);

-- ------------------------------------------------------------
-- 4. Respons siswa
-- ------------------------------------------------------------
create table if not exists public.responses (
  id text primary key,
  quiz_id text references public.quizzes (id) on delete cascade,
  quiz_title text not null default '',
  material_id text,
  student_name text not null,
  answers jsonb not null default '{}'::jsonb,
  correct integer not null default 0,
  total integer not null default 0,
  percent integer not null default 0,
  submitted_at timestamptz not null default now()
);

create index if not exists responses_quiz_id_idx
  on public.responses (quiz_id);
create index if not exists responses_submitted_at_idx
  on public.responses (submitted_at desc);

-- ------------------------------------------------------------
-- 5. Trigger updated_at
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists materials_set_updated_at on public.materials;
create trigger materials_set_updated_at
before update on public.materials
for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- 6. Helper: apakah user aktif adalah guru?
-- ------------------------------------------------------------
create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'teacher'
  );
$$;

-- ------------------------------------------------------------
-- 7. Row Level Security
-- ------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.materials enable row level security;
alter table public.quizzes enable row level security;
alter table public.responses enable row level security;

-- Profil: user hanya bisa membaca profilnya sendiri; guru bisa membaca semua.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
on public.profiles for select
to authenticated
using (id = auth.uid() or public.is_teacher());

-- Materi: publik boleh membaca, hanya guru yang boleh menulis.
drop policy if exists "materials_read_public" on public.materials;
create policy "materials_read_public"
on public.materials for select
to anon, authenticated
using (true);

drop policy if exists "materials_insert_teacher" on public.materials;
create policy "materials_insert_teacher"
on public.materials for insert
to authenticated
with check (public.is_teacher());

drop policy if exists "materials_update_teacher" on public.materials;
create policy "materials_update_teacher"
on public.materials for update
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "materials_delete_teacher" on public.materials;
create policy "materials_delete_teacher"
on public.materials for delete
to authenticated
using (public.is_teacher());

-- Kuis: publik boleh membaca, hanya guru yang boleh menulis.
drop policy if exists "quizzes_read_public" on public.quizzes;
create policy "quizzes_read_public"
on public.quizzes for select
to anon, authenticated
using (true);

drop policy if exists "quizzes_insert_teacher" on public.quizzes;
create policy "quizzes_insert_teacher"
on public.quizzes for insert
to authenticated
with check (public.is_teacher());

drop policy if exists "quizzes_update_teacher" on public.quizzes;
create policy "quizzes_update_teacher"
on public.quizzes for update
to authenticated
using (public.is_teacher())
with check (public.is_teacher());

drop policy if exists "quizzes_delete_teacher" on public.quizzes;
create policy "quizzes_delete_teacher"
on public.quizzes for delete
to authenticated
using (public.is_teacher());

-- Respons: siswa boleh mengirim, hanya guru yang boleh membaca/menghapus.
drop policy if exists "responses_insert_public" on public.responses;
create policy "responses_insert_public"
on public.responses for insert
to anon, authenticated
with check (true);

drop policy if exists "responses_select_teacher" on public.responses;
create policy "responses_select_teacher"
on public.responses for select
to authenticated
using (public.is_teacher());

drop policy if exists "responses_delete_teacher" on public.responses;
create policy "responses_delete_teacher"
on public.responses for delete
to authenticated
using (public.is_teacher());

-- ------------------------------------------------------------
-- 8. Hak akses tabel (RLS tetap menjadi penentu akhir)
-- ------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select on public.materials, public.quizzes to anon, authenticated;
grant insert, update, delete on public.materials, public.quizzes to authenticated;

grant insert on public.responses to anon, authenticated;
grant select, delete on public.responses to authenticated;

grant select on public.profiles to authenticated;

grant execute on function public.is_teacher() to anon, authenticated;
