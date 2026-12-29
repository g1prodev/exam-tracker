create table if not exists public.study_progress (
  id text primary key check (id ~ '^[a-f0-9]{64}$'),
  tasks jsonb not null default '[]'::jsonb,
  units jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.study_progress enable row level security;
revoke all on public.study_progress from anon, authenticated;
grant select, insert, update on public.study_progress to service_role;
