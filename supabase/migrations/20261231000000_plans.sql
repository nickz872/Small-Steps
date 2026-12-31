-- Small Steps, Milestone 3: one plan per person.
-- Run this in the Supabase SQL editor once the Supabase project exists.

create table if not exists public.plans (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  goals       text[] not null default '{}',
  why         text not null default '',
  time_choice smallint not null default 1 check (time_choice between 0 and 2),
  updated_at  timestamptz not null default now(),
  constraint plans_goals_count check (cardinality(goals) between 1 and 3),
  constraint plans_why_length check (char_length(why) <= 500)
);

-- Row level security: each person can only see and change their own plan.
alter table public.plans enable row level security;

create policy "Read own plan" on public.plans
  for select using (auth.uid() = user_id);

create policy "Add own plan" on public.plans
  for insert with check (auth.uid() = user_id);

create policy "Change own plan" on public.plans
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
