-- Migration 003: Add Ranking, Credibility, Region & Auto-Discovery fields to schools
alter table public.schools
  add column if not exists region text default 'Abroad',
  add column if not exists global_tier text default 'Tier 1',
  add column if not exists credibility_score integer default 80,
  add column if not exists ranking_summary text,
  add column if not exists accreditations text[] default '{}',
  add column if not exists is_new_discovery boolean default false;

update public.schools
set region = case when lower(country) = 'india' then 'India' else 'Abroad' end
where region is null;
