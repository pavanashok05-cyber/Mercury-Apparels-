-- MERCURY APPARELS — Supabase schema
-- Run this in Supabase → SQL Editor on a fresh project.
-- It creates the products, enquiries and site_content tables, enables
-- row level security, and prepares the public image bucket.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Admin allow-list
-- After creating your admin user in Authentication → Users, add them here:
--   insert into public.admin_users (user_id)
--   select id from auth.users where email = 'you@example.com';
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- Products
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id text primary key,
  name text not null,
  slug text not null unique,
  category text not null check (category in ('men', 'women', 'unisex')),
  fits text[] not null default '{}',
  description text not null default '',
  details text[] not null default '{}',
  image text not null default '',
  gallery text[] not null default '{}',
  published boolean not null default false,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_published_idx
  on public.products (published, sort_order);

-- ---------------------------------------------------------------------------
-- Enquiries
-- ---------------------------------------------------------------------------
create table if not exists public.enquiries (
  id text primary key,
  name text not null,
  company text not null default '',
  email text not null,
  phone text not null default '',
  country text not null default '',
  product_type text not null default '',
  quantity text not null default '',
  timeline text not null default '',
  message text not null default '',
  status text not null default 'new'
    check (status in ('new', 'in-review', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

-- ---------------------------------------------------------------------------
-- Editable website content (single row, JSON)
-- ---------------------------------------------------------------------------
create table if not exists public.site_content (
  id integer primary key check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_content (id, content)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.products enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_content enable row level security;

-- Public visitors can read published products.
drop policy if exists "Public can read published products" on public.products;
create policy "Public can read published products"
  on public.products for select
  to anon, authenticated
  using (published = true);

-- Signed-in admins can fully manage products.
drop policy if exists "Admins can manage products" on public.products;
create policy "Admins can manage products"
  on public.products for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Public visitors can submit an enquiry.
drop policy if exists "Public can create enquiries" on public.enquiries;
create policy "Public can create enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

-- Signed-in admins can read, update and delete enquiries.
drop policy if exists "Admins can manage enquiries" on public.enquiries;
create policy "Admins can manage enquiries"
  on public.enquiries for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Public visitors can read website content.
drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content for select
  to anon, authenticated
  using (true);

-- Signed-in admins can edit website content.
drop policy if exists "Admins can manage site content" on public.site_content;
create policy "Admins can manage site content"
  on public.site_content for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage bucket for uploaded images
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Admins can upload site media" on storage.objects;
create policy "Admins can upload site media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admins can update site media" on storage.objects;
create policy "Admins can update site media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-media' and public.is_admin())
  with check (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admins can delete site media" on storage.objects;
create policy "Admins can delete site media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-media' and public.is_admin());
