-- ============================================================
-- The Graveyard (Re-Pursoley) — Initial Supabase Schema
-- Tables: profiles, projects, project_lifecycle_history, time_capsules
-- Security: Row Level Security (RLS) enabled on all tables
-- ============================================================

-- Enable UUID extension if not already enabled
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- 1. PROFILES
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Automatically create a profile row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1), 'Keeper')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- 2. PROJECTS
-- ------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_legacy_id text,
  name text not null,
  description text not null default '',
  category text not null default 'Other',
  original_idea text not null default '',
  completed text[] not null default '{}',
  unfinished text[] not null default '{}',
  pause_reason text not null default '',
  lifecycle_status text not null default 'Resting'
    check (lifecycle_status in ('Fresh Grave', 'Resting', 'Revived', 'Reborn', 'Archived', 'Salvaged', 'Laid to Rest')),
  revival_path text not null default 'Revive'
    check (revival_path in ('Revive', 'Reborn', 'Pivot', 'Salvage', 'Lay to Rest')),
  salvage_tags text[] not null default '{}',
  project_url text,
  repository_url text,
  notes text not null default '',
  next_smallest_step text not null default '',
  file_tree jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz
);

create index if not exists idx_projects_user_id on public.projects(user_id);
create index if not exists idx_projects_status on public.projects(lifecycle_status);
create unique index if not exists idx_projects_user_legacy_id
  on public.projects(user_id, client_legacy_id)
  where client_legacy_id is not null;

alter table public.projects enable row level security;

create policy "Users can view their own projects"
  on public.projects for select
  using (auth.uid() = user_id);

create policy "Users can create their own projects"
  on public.projects for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own projects"
  on public.projects for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own projects"
  on public.projects for delete
  using (auth.uid() = user_id);

-- Keep updated_at current
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- 3. PROJECT LIFECYCLE HISTORY
-- ------------------------------------------------------------
create table if not exists public.project_lifecycle_history (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  previous_status text,
  new_status text not null,
  event_type text not null default 'status',
  description text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_lifecycle_history_project_id
  on public.project_lifecycle_history(project_id);

alter table public.project_lifecycle_history enable row level security;

create policy "Users can view history of their own projects"
  on public.project_lifecycle_history for select
  using (auth.uid() = user_id);

create policy "Users can insert history for their own projects"
  on public.project_lifecycle_history for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.user_id = auth.uid()
    )
  );

create policy "Users can delete history of their own projects"
  on public.project_lifecycle_history for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- 4. TIME CAPSULES & REMINDERS
-- ------------------------------------------------------------
create table if not exists public.time_capsules (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reminder_date timestamptz not null,
  notes text not null default '',
  is_completed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_time_capsules_project_id
  on public.time_capsules(project_id);
create index if not exists idx_time_capsules_user_reminder
  on public.time_capsules(user_id, reminder_date);

alter table public.time_capsules enable row level security;

create policy "Users can view their own time capsules"
  on public.time_capsules for select
  using (auth.uid() = user_id);

create policy "Users can create time capsules for their own projects"
  on public.time_capsules for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.user_id = auth.uid()
    )
  );

create policy "Users can update their own time capsules"
  on public.time_capsules for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own time capsules"
  on public.time_capsules for delete
  using (auth.uid() = user_id);
