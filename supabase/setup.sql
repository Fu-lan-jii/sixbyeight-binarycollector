-- Run once in Supabase: each row stores 48 binary grid digits plus one denary label.
create table if not exists public.patterns (
  id uuid primary key,
  pattern text not null,
  created_at timestamptz not null default now()
);

alter table public.patterns drop constraint if exists patterns_pattern_check;
alter table public.patterns drop constraint if exists pattern_49_digits;
alter table public.patterns
  add constraint pattern_49_digits check (pattern ~ '^[01]{48}[0-9]$');

alter table public.patterns enable row level security;

grant insert on table public.patterns to anon;
revoke select, update, delete on table public.patterns from anon;

drop policy if exists "anyone can insert patterns" on public.patterns;
create policy "anyone can insert patterns"
  on public.patterns
  for insert
  to anon
  with check (true);
