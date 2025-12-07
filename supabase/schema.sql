-- Create tables
create table public.columns (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  position int not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  column_id uuid not null references public.columns(id) on delete cascade,
  position int not null default 0,
  priority text check (priority in ('LOW', 'MEDIUM', 'HIGH')) default 'MEDIUM',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.columns enable row level security;
alter table public.tasks enable row level security;

-- Create policies (Allow all for demo purposes, in real app restrict by user_id)
create policy "Allow all access to columns" on public.columns for all using (true) with check (true);
create policy "Allow all access to tasks" on public.tasks for all using (true) with check (true);

-- Indexes for performance
create index columns_position_idx on public.columns(position);
create index tasks_column_id_idx on public.tasks(column_id);
create index tasks_position_idx on public.tasks(position);
