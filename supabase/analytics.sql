-- Portfolio analytics: one row per thing a visitor does (opens a project, reads a section, clicks something in the
-- room, reaches a stop in the tour, opens an extra, plays a song, follows a link, leaves).
-- Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-15 (v134)
-- Change history:
--   2026-12-15 (v134): first version.
--
-- How to use: Supabase dashboard → SQL Editor → New query → paste this whole file → Run. Safe to run again.
-- Visitors can only add rows; only the owner (signed in on admin.html) can read them. Uses is_owner() from setup.sql.

create table if not exists public.events (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  vid text check (char_length(vid) <= 64),          -- random id kept in the visitor's browser
  kind text not null check (char_length(kind) <= 30),
  target text check (char_length(target) <= 160),
  extra text check (char_length(extra) <= 300)
);
create index if not exists events_at on public.events (at desc);

alter table public.events enable row level security;
drop policy if exists "add" on public.events;
drop policy if exists "owner all" on public.events;
create policy "add" on public.events for insert to anon, authenticated with check (true);
create policy "owner all" on public.events for all to authenticated using (public.is_owner()) with check (public.is_owner());
grant insert on public.events to anon, authenticated;
grant select, delete on public.events to authenticated;
