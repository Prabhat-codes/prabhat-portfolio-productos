-- Prabhat portfolio: one set of tables per portfolio version.
-- Paste this whole file into Supabase → SQL Editor → Run. Safe to run more than once.
--
-- Tables created for each site key:
--   <site>_content  (one row, id = 'main', JSON content edited from /admin)
--   <site>_posts    (blog posts)
--
-- Only the email(s) in portfolio_admins can write. Everyone can read published data.

create table if not exists public.portfolio_admins (email text primary key);
insert into public.portfolio_admins (email) values ('prabhat.namdharani@gmail.com')
  on conflict do nothing;
alter table public.portfolio_admins enable row level security;

create or replace function public.is_portfolio_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.portfolio_admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

do $$
declare
  s text;
begin
  foreach s in array array['v1_editorial', 'v2_productos', 'v3_journey', 'v4_bento'] loop
    -- content
    execute format('create table if not exists public.%I (
        id text primary key default ''main'',
        data jsonb not null default ''{}''::jsonb,
        updated_at timestamptz not null default now()
      )', s || '_content');
    execute format('alter table public.%I enable row level security', s || '_content');
    execute format('drop policy if exists "public read" on public.%I', s || '_content');
    execute format('create policy "public read" on public.%I for select using (true)', s || '_content');
    execute format('drop policy if exists "admin write" on public.%I', s || '_content');
    execute format('create policy "admin write" on public.%I for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin())', s || '_content');
    execute format('insert into public.%I (id, data) values (''main'', ''{}''::jsonb) on conflict do nothing', s || '_content');

    -- posts
    execute format('create table if not exists public.%I (
        id uuid primary key default gen_random_uuid(),
        slug text unique not null,
        title text not null,
        excerpt text not null default '''',
        content text not null default '''',
        cover text,
        tags text[] not null default ''{}'',
        published boolean not null default false,
        published_at timestamptz,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )', s || '_posts');
    execute format('alter table public.%I enable row level security', s || '_posts');
    execute format('drop policy if exists "public read published" on public.%I', s || '_posts');
    execute format('create policy "public read published" on public.%I for select using (published or public.is_portfolio_admin())', s || '_posts');
    execute format('drop policy if exists "admin write" on public.%I', s || '_posts');
    execute format('create policy "admin write" on public.%I for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin())', s || '_posts');
  end loop;
end $$;
