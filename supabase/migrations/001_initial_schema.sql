-- Admissions Tracker: Initial Supabase Schema & Row Level Security
-- Paste into the Supabase SQL Editor and run once.

create extension if not exists pgcrypto;

-- 1. Schools
create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  owner uuid references auth.users not null default auth.uid(),
  name text not null,
  country text not null,
  city text,
  website text,
  logo_url text
);

-- 2. Programs
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  owner uuid references auth.users not null default auth.uid(),
  school_id uuid references public.schools(id) on delete cascade not null,
  name text not null,
  degree_type text check (degree_type in ('MiM','MS Finance','MS Analytics','MS Marketing','MBA','Deferred MBA','PGDM','Other')),
  duration_months int,
  intake text,
  accepts_freshers boolean default true,
  max_work_exp_years numeric,
  tests_accepted text[] default '{}',
  test_waiver_possible boolean default false,
  tuition numeric,
  currency text,
  application_fee numeric,
  official_url text,
  notes text
);

-- 3. Deadlines
create table if not exists public.deadlines (
  id uuid primary key default gen_random_uuid(),
  owner uuid references auth.users not null default auth.uid(),
  program_id uuid references public.programs(id) on delete cascade not null,
  round_label text not null,
  deadline_at timestamptz,
  timezone text default 'Asia/Kolkata',
  is_rolling boolean default false,
  confidence text check (confidence in ('verified','tracker','unverified')) default 'unverified',
  source_url text,
  last_verified_at date
);

-- 4. Applications
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  owner uuid references auth.users not null default auth.uid(),
  program_id uuid references public.programs(id) on delete cascade not null,
  status text check (status in ('shortlisted','preparing','applied','interview','offer','waitlisted','rejected','declined','skipped')) default 'shortlisted',
  target_round_id uuid references public.deadlines(id) on delete set null,
  applied_on date,
  notes text,
  unique (owner, program_id)
);

-- 5. Tasks (requirements checklist per application)
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  owner uuid references auth.users not null default auth.uid(),
  application_id uuid references public.applications(id) on delete cascade not null,
  title text not null,
  due_on date,
  done boolean default false
);

-- 6. Settings (one row per user; includes ics_token for subscribable Google Calendar feed)
create table if not exists public.settings (
  owner uuid primary key references auth.users not null default auth.uid(),
  timezone text default 'Asia/Kolkata',
  reminder_days int[] default '{30,14,7,3,1}',
  email text,
  digest_enabled boolean default true,
  last_opened_at timestamptz,
  ics_token uuid default gen_random_uuid()
);

-- Enable Row Level Security on every table
alter table public.schools enable row level security;
alter table public.programs enable row level security;
alter table public.deadlines enable row level security;
alter table public.applications enable row level security;
alter table public.tasks enable row level security;
alter table public.settings enable row level security;

-- RLS Policies: owner = auth.uid() for select, insert, update, delete
do $$
declare
  tbl text;
begin
  foreach tbl in array array['schools','programs','deadlines','applications','tasks','settings']
  loop
    execute format('drop policy if exists "%s_select_own" on public.%I', tbl, tbl);
    execute format('drop policy if exists "%s_insert_own" on public.%I', tbl, tbl);
    execute format('drop policy if exists "%s_update_own" on public.%I', tbl, tbl);
    execute format('drop policy if exists "%s_delete_own" on public.%I', tbl, tbl);

    execute format('create policy "%s_select_own" on public.%I for select using (owner = auth.uid())', tbl, tbl);
    execute format('create policy "%s_insert_own" on public.%I for insert with check (owner = auth.uid())', tbl, tbl);
    execute format('create policy "%s_update_own" on public.%I for update using (owner = auth.uid()) with check (owner = auth.uid())', tbl, tbl);
    execute format('create policy "%s_delete_own" on public.%I for delete using (owner = auth.uid())', tbl, tbl);
  end loop;
end $$;

-- Helpful indexes
create index if not exists idx_programs_school_id on public.programs(school_id);
create index if not exists idx_deadlines_program_id on public.deadlines(program_id);
create index if not exists idx_deadlines_deadline_at on public.deadlines(deadline_at);
create index if not exists idx_applications_program_id on public.applications(program_id);
create index if not exists idx_tasks_application_id on public.tasks(application_id);
create unique index if not exists idx_settings_ics_token on public.settings(ics_token);
