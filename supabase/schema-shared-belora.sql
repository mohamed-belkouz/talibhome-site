-- TALIB HOME shared-project schema: run in existing BELORA Supabase project (free limit). Adds listings/favorites only.
-- TALIB HOME — schéma Supabase/PostgreSQL. À exécuter dans Supabase > SQL Editor.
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
  owner_id uuid references auth.users(id) on delete set null,
  status text not null default 'pending' check (status in ('published','pending')),
  featured boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists public.favorites (
  user_id uuid references auth.users(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete cascade,
  primary key (user_id, listing_id)
);

-- profiles/handle_new_user/is_admin already exist in shared BELORA project; do not replace.
create or replace function public.is_admin()
returns boolean language sql security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.listings enable row level security;
alter table public.favorites enable row level security;

-- GRANTs explicites (RLS ne suffit pas)
grant select, insert, update, delete on public.listings to anon, authenticated, service_role;
grant select, insert, update, delete on public.favorites to anon, authenticated, service_role;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- listings : lecture publique des publiées ; dépôt en attente ; admin tout
drop policy if exists listings_select_public on public.listings;
create policy listings_select_public on public.listings for select using (status = 'published' or public.is_admin() or owner_id = auth.uid());
drop policy if exists listings_insert_pending on public.listings;
create policy listings_insert_pending on public.listings for insert with check (status = 'pending' or public.is_admin());
drop policy if exists listings_update_admin on public.listings;
create policy listings_update_admin on public.listings for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists listings_delete_admin on public.listings;
create policy listings_delete_admin on public.listings for delete using (public.is_admin());

-- favorites : chacun les siens
drop policy if exists favorites_select_own on public.favorites;
create policy favorites_select_own on public.favorites for select using (auth.uid() = user_id);
drop policy if exists favorites_insert_own on public.favorites;
create policy favorites_insert_own on public.favorites for insert with check (auth.uid() = user_id);
drop policy if exists favorites_delete_own on public.favorites;
create policy favorites_delete_own on public.favorites for delete using (auth.uid() = user_id);

-- Bucket images des annonces (lecture publique, écriture admin)
insert into storage.buckets (id, name, public) values ('listing-images','listing-images',true)
on conflict (id) do nothing;
drop policy if exists listing_images_read on storage.objects;
create policy listing_images_read on storage.objects for select using (bucket_id = 'listing-images');
drop policy if exists listing_images_insert on storage.objects;
create policy listing_images_insert on storage.objects for insert with check (bucket_id = 'listing-images' and public.is_admin());
drop policy if exists listing_images_update on storage.objects;
create policy listing_images_update on storage.objects for update using (bucket_id = 'listing-images' and public.is_admin());
drop policy if exists listing_images_delete on storage.objects;
create policy listing_images_delete on storage.objects for delete using (bucket_id = 'listing-images' and public.is_admin());

-- Après ta première connexion Google sur le site, deviens admin :
-- update public.profiles set role='admin' where email='TON-EMAIL@gmail.com';

alter table public.listings add column if not exists latitude double precision;
alter table public.listings add column if not exists longitude double precision;
