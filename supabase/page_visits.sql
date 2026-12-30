-- Run this once in your Supabase SQL Editor to enable visitor analytics.
create table if not exists public.page_visits (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamptz not null default now(),
  path text not null,
  referrer text,
  visitor_hash text not null,
  country text,
  region text,
  city text,
  timezone text,
  latitude double precision,
  longitude double precision,
  browser text,
  browser_version text,
  os text,
  os_version text,
  device_type text,
  device_vendor text,
  user_agent text,
  is_bot boolean not null default false,
  screen_width integer
);

create index if not exists idx_page_visits_visited_at on public.page_visits (visited_at desc);
create index if not exists idx_page_visits_visitor_hash on public.page_visits (visitor_hash);
create index if not exists idx_page_visits_country on public.page_visits (country);
create index if not exists idx_page_visits_path on public.page_visits (path);

-- Lock down direct public access; only server-side service role (supabaseAdmin) reads/writes.
alter table public.page_visits enable row level security;
