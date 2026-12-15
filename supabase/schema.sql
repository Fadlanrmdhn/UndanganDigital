-- Supabase SQL Schema for Digital Wedding Invitation (RSVP & Real-time Guestbook)
-- Run this inside your Supabase project's SQL Editor to enable cloud persistence.

create table if not exists public.rsvp_wishes (
  id uuid primary key default gen_random_uuid(),
  slug text not null default 'alya-hakim',
  guest_name text not null,
  attendance text not null check (attendance in ('hadir', 'tidak_hadir', 'ragu')),
  guest_count integer not null default 1 check (guest_count >= 1 and guest_count <= 10),
  message text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.rsvp_wishes enable row level security;

-- Force RLS even for the table owner, so no role bypasses the policies below.
alter table public.rsvp_wishes force row level security;

-- The anon key ships in the browser bundle, so it may only read. Insert is
-- revoked too: writes go through submit_wish(), which the anon key cannot call.
revoke insert, update, delete on public.rsvp_wishes from anon, authenticated;

-- Drop first so re-running this script replaces old, looser policies
-- instead of erroring on "policy already exists".
drop policy if exists "Public can read wishes" on public.rsvp_wishes;
drop policy if exists "Public can insert wishes" on public.rsvp_wishes;
drop policy if exists "No updates" on public.rsvp_wishes;
drop policy if exists "No deletes" on public.rsvp_wishes;

-- Public read access for displaying the guestbook
create policy "Public can read wishes"
  on public.rsvp_wishes
  for select
  using (true);

-- Restrictive, not permissive: permissive policies combine with OR, so a
-- permissive "using (false)" would NOT cancel another policy that allows the
-- command. A restrictive policy is AND-ed with all the others, so these hold
-- no matter what other policies exist on the table.
create policy "No updates"
  on public.rsvp_wishes
  as restrictive
  for update
  using (false);

create policy "No deletes"
  on public.rsvp_wishes
  as restrictive
  for delete
  using (false);

-- One counted attempt per IP per window, recorded even when the wish is
-- rejected, so a caller cannot retry forever on bad input for free.
-- Kept out of `public` so it is never exposed through the Data API.
create schema if not exists private;

create table if not exists private.wish_attempts (
  id bigint generated always as identity primary key,
  ip text not null,
  created_at timestamptz not null default now()
);

create index if not exists wish_attempts_ip_created_idx
  on private.wish_attempts (ip, created_at);

revoke all on private.wish_attempts from anon, authenticated;

-- Deny anon/authenticated even if the `private` schema is later exposed to the
-- Data API. Not forced: submit_wish() is security definer and runs as the
-- owner, and a forced policy with no allow rule would block its own inserts.
alter table private.wish_attempts enable row level security;

-- 5 accepted-or-rejected attempts per IP per 10 minutes.
create or replace function public.submit_wish(
  p_slug text,
  p_guest_name text,
  p_attendance text,
  p_guest_count integer,
  p_message text,
  p_ip text
) returns public.rsvp_wishes
language plpgsql
security definer
set search_path = public, private
as $$
declare
  v_window interval := interval '10 minutes';
  v_limit integer := 5;
  v_recent integer;
  v_row public.rsvp_wishes;
begin
  if p_ip is null or length(p_ip) = 0 or length(p_ip) > 64 then
    raise exception 'rejected' using errcode = '22023';
  end if;

  insert into private.wish_attempts (ip) values (p_ip);

  select count(*) into v_recent
  from private.wish_attempts
  where ip = p_ip
    and created_at > now() - v_window;

  if v_recent > v_limit then
    raise exception 'rate_limited' using errcode = '53400';
  end if;

  if p_slug <> 'alya-hakim'
     or char_length(trim(p_guest_name)) not between 2 and 80
     or char_length(trim(p_message)) not between 2 and 600
     or p_attendance not in ('hadir', 'tidak_hadir', 'ragu')
     or p_guest_count not between 1 and 10
  then
    raise exception 'rejected' using errcode = '22023';
  end if;

  insert into public.rsvp_wishes (slug, guest_name, attendance, guest_count, message)
  values (
    p_slug,
    trim(p_guest_name),
    p_attendance,
    p_guest_count,
    trim(p_message)
  )
  returning * into v_row;

  return v_row;
end $$;

-- The function runs as its owner and bypasses RLS, so it must not be callable
-- by the anon key. Revoke from public (the default grant target) and from the
-- roles Supabase explicitly grants to, which a plain revoke-from-public misses.
revoke execute on function public.submit_wish(text, text, text, integer, text, text)
  from public, anon, authenticated;

-- Enable Realtime broadcasts for instant guestbook updates.
-- Guarded: re-running "add table" on a table already in the publication errors.
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'rsvp_wishes'
  ) then
    alter publication supabase_realtime add table public.rsvp_wishes;
  end if;
end $$;
