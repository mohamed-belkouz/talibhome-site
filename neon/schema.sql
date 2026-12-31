-- TALIB HOME — base Neon PostgreSQL propre à TALIB HOME (gratuite).
-- À exécuter dans Neon Console > SQL Editor, puis neon/seed.sql.
-- Supabase ne sert qu'à l'authentification (Google/e-mail, profiles.role).
create extension if not exists pgcrypto;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  city text not null,
  district text not null default '',
  university text not null default '',
  type text not null default 'appartement',
  price_mad integer not null check (price_mad > 0),
  surface integer not null default 0,
  rooms integer not null default 1,
  bedrooms integer not null default 1,
  bathrooms integer not null default 1,
  floor integer,
  furnished boolean not null default false,
  wifi boolean not null default false,
  colocation boolean not null default false,
  distance_km numeric not null default 0,
  deposit_mad integer not null default 0,
  duration text not null default 'Année universitaire',
  description text not null default '',
  features text[] not null default '{}',
  images text[] not null default '{}',
  contact_phone text,
  latitude double precision,
  longitude double precision,
  owner_id text,
  status text not null default 'pending' check (status in ('published','pending')),
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists listings_status_created_idx
  on public.listings (status, created_at desc);
create index if not exists listings_city_idx
  on public.listings (city);
create index if not exists listings_slug_idx
  on public.listings (slug);
