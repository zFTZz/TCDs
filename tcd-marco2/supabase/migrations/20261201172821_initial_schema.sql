-- Marco 2 — esquema inicial (somente leitura, sem RLS).
-- Reflete o DER do Marco 1 para as entidades usadas pela interface: classrooms e students.

create extension if not exists pgcrypto with schema extensions;

create table public.classrooms (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 60),
  school_year integer not null check (school_year between 1 and 12),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.students (
  id           uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms (id) on delete restrict,
  name         text not null check (char_length(name) between 3 and 120),
  registration text not null unique check (registration ~ '^[0-9]{4}-[0-9]{4}$'),
  status       text not null default 'active' check (status in ('active', 'inactive', 'transferred')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index students_classroom_id_idx on public.students (classroom_id);
create index students_name_idx on public.students (name);

-- Sem RLS neste marco: leitura pública com a chave publishable (dados fictícios).
grant select on public.classrooms, public.students to anon, authenticated;
