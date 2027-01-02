-- ============================================================
-- Re-Pursoley — Phase 1 & 3 Schema Expansion
-- Tables: project_postmortems, salvage_assets, github_links
-- Security: Row Level Security (RLS) enabled on all tables
-- ============================================================

-- ------------------------------------------------------------
-- 1. PROJECT POSTMORTEMS (Structured Autopsy)
-- ------------------------------------------------------------
create table if not exists public.project_postmortems (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null unique references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reasons text[] not null default '{}',
  intended text not null default '',
  completed text not null default '',
  prevented text not null default '',
  worked text not null default '',
  change_today text not null default '',
  learned text not null default '',
  avoid_next text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_postmortems_user_id on public.project_postmortems(user_id);

alter table public.project_postmortems enable row level security;

create policy "Users can view their own postmortems"
  on public.project_postmortems for select
  using (auth.uid() = user_id);

create policy "Users can insert their own postmortems"
  on public.project_postmortems for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.user_id = auth.uid()
    )
  );

create policy "Users can update their own postmortems"
  on public.project_postmortems for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own postmortems"
  on public.project_postmortems for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- 2. SALVAGE INVENTORY (Reusable Assets)
-- ------------------------------------------------------------
create table if not exists public.salvage_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  name text not null,
  description text not null default '',
  asset_type text not null default 'Component',
  technology text not null default '',
  reference_url text not null default '',
  reusability_notes text not null default '',
  status text not null default 'reusable'
    check (status in ('reusable', 'reused', 'not_worth_salvaging')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_salvage_assets_user_id on public.salvage_assets(user_id);
create index if not exists idx_salvage_assets_project_id on public.salvage_assets(project_id);

alter table public.salvage_assets enable row level security;

create policy "Users can view their own salvage assets"
  on public.salvage_assets for select
  using (auth.uid() = user_id);

create policy "Users can insert their own salvage assets"
  on public.salvage_assets for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own salvage assets"
  on public.salvage_assets for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own salvage assets"
  on public.salvage_assets for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- 3. GITHUB REPOSITORY LINKS (Public repo metadata cache)
-- ------------------------------------------------------------
create table if not exists public.github_links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null unique references public.projects(id) on delete cascade,
  repo_owner text not null,
  repo_name text not null,
  repo_url text not null,
  description text not null default '',
  language text not null default '',
  topics text[] not null default '{}',
  default_branch text not null default 'main',
  stars integer not null default 0,
  open_issues integer not null default 0,
  repo_created_at timestamptz,
  repo_updated_at timestamptz,
  last_synced_at timestamptz not null default now()
);

create index if not exists idx_github_links_user_id on public.github_links(user_id);

alter table public.github_links enable row level security;

create policy "Users can view their own github links"
  on public.github_links for select
  using (auth.uid() = user_id);

create policy "Users can insert their own github links"
  on public.github_links for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own github links"
  on public.github_links for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own github links"
  on public.github_links for delete
  using (auth.uid() = user_id);
