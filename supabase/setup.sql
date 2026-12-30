-- Run once in Supabase: each row stores 48 binary grid digits plus one denary label.
create table if not exists public.patterns (
  id uuid primary key,
  pattern text not null,
  created_at timestamptz not null default now()
);

alter table public.patterns add column if not exists pattern text;
alter table public.patterns add column if not exists created_at timestamptz not null default now();

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'patterns'
      and column_name = 'id'
      and data_type <> 'uuid'
  ) then
    alter table public.patterns
      alter column id type uuid using gen_random_uuid();
  end if;
end
$$;

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'patterns'
      and column_name = 'grid'
  ) and exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'patterns'
      and column_name = 'digit'
  ) then
    execute 'update public.patterns
      set pattern = coalesce(array_to_string(grid, ''''), '''') || coalesce(digit::text, '''')
      where pattern is null';
  end if;
end
$$;

alter table public.patterns alter column pattern set not null;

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
