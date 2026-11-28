-- TanuHealth (Tanu's 8-Week Reset) — Supabase Schema
-- Run this in Supabase SQL Editor or via Supabase CLI migrations.

create extension if not exists "pgcrypto";

-- 1. User Profile & Plan Metadata
create table if not exists public.tanu_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Tanu',
  partner_name text not null default 'Shyam',
  plan_start_date date not null default '2026-11-29',
  goal_weight_min numeric(4,1) default 55.0,
  goal_weight_max numeric(4,1) default 57.0,
  target_loss_kg numeric(3,1) default 5.0,
  theme_mode text not null default 'light' check (theme_mode in ('light', 'dark')),
  smog_mode boolean not null default false,
  notifications_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 2. Editable Daily Routine Items
create table if not exists public.tanu_routine_items (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  sort_order int not null default 0,
  time_label text not null,
  notify_time text, -- HH:MM 24h format for scheduled reminders
  emoji text not null default '✨',
  title text not null,
  subtitle text,
  highlighted boolean not null default false,
  reminder_enabled boolean not null default true,
  category text not null default 'routine',
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- 3. Daily Logs (routine ticks, water bottles, dairy servings, steps, fried-free)
create table if not exists public.tanu_daily_logs (
  user_id uuid not null references auth.users(id) on delete cascade,
  log_date date not null,
  completed_routine_ids jsonb not null default '[]'::jsonb,
  water_bottles int not null default 0 check (water_bottles between 0 and 5),
  dairy_servings int not null default 0 check (dairy_servings between 0 and 5),
  steps int not null default 0,
  no_fried_maida boolean not null default true,
  thyroid_taken_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, log_date)
);

-- 4. Weekly Tick Sheet & Sunday Check-ins (Weeks 0..8)
create table if not exists public.tanu_weekly_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  week_number int not null check (week_number between 0 and 8),
  sunday_date date not null,
  habit_ticks jsonb not null default '{}'::jsonb, -- { "habitId": { "Mon": true, ... } }
  daily_steps jsonb not null default '{}'::jsonb, -- { "Mon": 6500, ... }
  weight_kg numeric(5,2),
  waist_cm numeric(5,1),
  energy_score int check (energy_score between 1 and 10),
  went_well text,
  fix_next_week text,
  updated_at timestamptz not null default now(),
  primary key (user_id, week_number)
);

-- 5. Doctor Checklist, Q&A, Medicines & Re-test Calendar
create table if not exists public.tanu_medical_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  checklist_done jsonb not null default '{}'::jsonb,
  question_answers jsonb not null default '{}'::jsonb,
  medicines jsonb not null default '[]'::jsonb,
  retests jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.tanu_profiles enable row level security;
alter table public.tanu_routine_items enable row level security;
alter table public.tanu_daily_logs enable row level security;
alter table public.tanu_weekly_progress enable row level security;
alter table public.tanu_medical_state enable row level security;

-- RLS Policies: Each authenticated user accesses only their own rows
create policy "own_profile" on public.tanu_profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "own_routine_items" on public.tanu_routine_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own_daily_logs" on public.tanu_daily_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own_weekly_progress" on public.tanu_weekly_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own_medical_state" on public.tanu_medical_state
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
