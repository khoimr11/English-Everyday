-- Cacao English · Supabase schema (free tier). Run once in SQL Editor.
-- 1) Progress: one private JSON row per user.
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "read own progress" on public.progress;
drop policy if exists "insert own progress" on public.progress;
drop policy if exists "update own progress" on public.progress;
create policy "read own progress"   on public.progress for select using (auth.uid() = user_id);
create policy "insert own progress" on public.progress for insert with check (auth.uid() = user_id);
create policy "update own progress" on public.progress for update using (auth.uid() = user_id);

-- 2) Public profiles: unique @username, display name, stats for friends' leaderboard.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.]{3,20}$'),
  display_name text not null default '',
  level text default 'A1',
  xp int default 0,
  xp_week int default 0,
  week text default '',
  streak int default 0,
  stop text default 'hoian',
  updated_at timestamptz default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profiles readable" on public.profiles;
drop policy if exists "update own profile" on public.profiles;
create policy "profiles readable" on public.profiles for select using (auth.role() = 'authenticated');
create policy "update own profile" on public.profiles for update using (auth.uid() = id);

-- Create the profile automatically from sign-up metadata (name, username).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name)
  values (new.id, coalesce(lower(nullif(new.raw_user_meta_data->>'username','')), 'u'||substr(replace(new.id::text,'-',''),1,12)), coalesce(new.raw_user_meta_data->>'name',''));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Username availability check usable before sign-up (returns only true/false).
create or replace function public.username_available(u text) returns boolean
language sql security definer set search_path = public as $$
  select not exists (select 1 from public.profiles where username = lower(u));
$$;
grant execute on function public.username_available(text) to anon, authenticated;

-- 3) Data API access (new tables are not exposed automatically).
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.progress to authenticated;
grant select, update on public.profiles to authenticated;
