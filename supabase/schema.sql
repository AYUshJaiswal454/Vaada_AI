-- Vaada AI database schema
-- Run this once in Supabase -> SQL Editor -> New query -> Run

create extension if not exists "pgcrypto";

-- 1. Commitments: every promise the AI finds in pasted text
create table if not exists public.commitments (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title           text not null,
  description     text,
  recipient       text,
  recipient_email text,
  deadline        timestamptz,
  priority        text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  category        text not null default 'other',
  source_type     text not null default 'email' check (source_type in ('email', 'whatsapp', 'meeting', 'other')),
  source_excerpt  text,
  confidence      real,
  status          text not null default 'pending' check (status in ('pending', 'done', 'dismissed')),
  created_at      timestamptz not null default now()
);

-- 2. Actions: the work the agent prepares for a commitment (waits for approval)
create table if not exists public.actions (
  id            uuid primary key default gen_random_uuid(),
  commitment_id uuid not null references public.commitments(id) on delete cascade,
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  tool          text not null check (tool in ('draft_email', 'create_calendar_event', 'draft_document', 'set_reminder')),
  payload       jsonb not null,
  reasoning     text,
  status        text not null default 'awaiting_approval' check (status in ('awaiting_approval', 'approved', 'rejected')),
  created_at    timestamptz not null default now()
);

create index if not exists commitments_user_idx on public.commitments(user_id, deadline);
create index if not exists actions_user_idx on public.actions(user_id, status);

-- 3. Row Level Security: each user can only see and change their own rows
alter table public.commitments enable row level security;
alter table public.actions enable row level security;

drop policy if exists "own commitments" on public.commitments;
create policy "own commitments" on public.commitments
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own actions" on public.actions;
create policy "own actions" on public.actions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 4. Let logged-in users reach these tables through the Data API
--    (RLS above still limits them to their own rows)
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.commitments to authenticated;
grant select, insert, update, delete on public.actions to authenticated;
