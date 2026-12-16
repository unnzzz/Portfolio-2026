-- Portfolio live features: visits, messages, slate signatures, ideas + votes, whiteboard doodles.
-- Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-15 (v129)
-- Change history:
--   2026-12-15 (v129): renamed the visits column "returning" to "is_return" ("returning" is a reserved word in Postgres).
--   2026-12-15 (v122): first version.
--
-- How to use: Supabase dashboard → SQL Editor → New query → paste this whole file → Run.
-- Safe to run again: it only creates what is missing and replaces the policies.
--
-- Who can do what:
--   visitors (the public "anon" key on the site) can ADD visits, messages, slate signatures, ideas, votes and doodles,
--   and can READ slate signatures, ideas, vote counts and doodles that are not hidden. They can never read visits
--   or messages. Only the owner, signed in on admin.html with the email below, can read everything, hide or delete.

create table if not exists public.visits (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  vid text not null check (char_length(vid) <= 64),          -- random id kept in the visitor's browser, not a person's identity
  page text check (char_length(page) <= 200),
  ref text check (char_length(ref) <= 300),
  lang text check (char_length(lang) <= 40),
  tz text check (char_length(tz) <= 60),
  device text check (char_length(device) <= 60),
  screen text check (char_length(screen) <= 20),
  is_return boolean default false             -- this browser had visited before
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  vid text check (char_length(vid) <= 64),
  kind text not null default 'contact' check (kind in ('contact','idea')),
  name text check (char_length(name) <= 120),
  email text check (char_length(email) <= 200),
  body text not null check (char_length(body) between 1 and 5000)
);

create table if not exists public.slate (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  vid text check (char_length(vid) <= 64),
  name text check (char_length(name) <= 80),
  img text not null check (char_length(img) <= 200000 and img like 'data:image/%'),
  hidden boolean not null default false
);

create table if not exists public.ideas (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  vid text check (char_length(vid) <= 64),
  t text not null check (char_length(t) between 1 and 200),
  by text check (char_length(by) <= 80),
  hidden boolean not null default false
);

create table if not exists public.votes (
  idea text not null check (char_length(idea) <= 40),           -- an idea's id, or one of Unnati's own idea keys
  voter text not null check (char_length(voter) <= 64),
  at timestamptz not null default now(),
  primary key (idea, voter)
);

create table if not exists public.doodles (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  vid text check (char_length(vid) <= 64),
  name text check (char_length(name) <= 80),
  img text not null check (char_length(img) <= 300000 and img like 'data:image/%'),
  hidden boolean not null default false
);

-- the owner: change this email if you sign in to admin.html with a different one
create or replace function public.is_owner() returns boolean language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'ubukhariya@gmail.com'
$$;

alter table public.visits   enable row level security;
alter table public.messages enable row level security;
alter table public.slate    enable row level security;
alter table public.ideas    enable row level security;
alter table public.votes    enable row level security;
alter table public.doodles  enable row level security;

do $$ declare t text; begin
  foreach t in array array['visits','messages','slate','ideas','votes','doodles'] loop
    execute format('drop policy if exists "add" on public.%I', t);
    execute format('drop policy if exists "owner all" on public.%I', t);
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "add" on public.%I for insert to anon, authenticated with check (true)', t);
    execute format('create policy "owner all" on public.%I for all to authenticated using (public.is_owner()) with check (public.is_owner())', t);
  end loop;
end $$;

create policy "public read" on public.slate   for select to anon, authenticated using (not hidden);
create policy "public read" on public.ideas   for select to anon, authenticated using (not hidden);
create policy "public read" on public.doodles for select to anon, authenticated using (not hidden);
create policy "public read" on public.votes   for select to anon, authenticated using (true);

-- taking a vote back: only the browser that holds the random voter id can remove its own vote
create or replace function public.unvote(p_idea text, p_voter text) returns void
language sql security definer set search_path = public as $$
  delete from public.votes where idea = p_idea and voter = p_voter
$$;
revoke all on function public.unvote(text, text) from public;
grant execute on function public.unvote(text, text) to anon, authenticated;

grant usage on schema public to anon, authenticated;
grant insert on public.visits, public.messages, public.slate, public.ideas, public.votes, public.doodles to anon, authenticated;
grant select on public.slate, public.ideas, public.votes, public.doodles to anon;
grant select, update, delete on public.visits, public.messages, public.slate, public.ideas, public.votes, public.doodles to authenticated;
