-- Run this SQL once in your Supabase project's SQL Editor
-- Creates the persistent single-row configuration table used by the Wedding Invitation app.

create table if not exists public.wedding_config (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.wedding_config enable row level security;

-- Note:
-- When using SUPABASE_SERVICE_ROLE_KEY on the Next.js server (recommended),
-- RLS is bypassed securely on the server only.
-- If you choose to use SUPABASE_ANON_KEY instead, uncomment the policy below:
--
-- create policy "Allow server API access"
--   on public.wedding_config
--   for all
--   using (true)
--   with check (true);
