-- Small Steps, Milestone 3: one plan per person.
-- Run this in the Supabase SQL editor once the Supabase project exists.

-- True when every goal is 1 to 60 characters (people could write to the table directly with the public key).
create or replace function public.plans_goals_ok(goals text[])
returns boolean language sql immutable as $$
  select coalesce(bool_and(char_length(btrim(g)) between 1 and 60), true) from unnest(goals) as g
$$;

create table if not exists public.plans (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  goals       text[] not null default '{}',
  why         text not null default '',
  time_choice smallint not null default 1 check (time_choice between 0 and 2),
  updated_at  timestamptz not null default now(),
  constraint plans_goals_count check (cardinality(goals) between 1 and 3),
  constraint plans_why_length check (char_length(why) <= 500),
  constraint plans_goals_length check (public.plans_goals_ok(goals))
);

-- Row level security: each person can only see and change their own plan.
alter table public.plans enable row level security;

create policy "Read own plan" on public.plans
  for select using (auth.uid() = user_id);

create policy "Add own plan" on public.plans
  for insert with check (auth.uid() = user_id);

create policy "Change own plan" on public.plans
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
