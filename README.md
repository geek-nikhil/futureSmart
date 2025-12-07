# Kanban Board

A Trello-style Kanban Task Management Board built with Next.js 15+, Supabase, TypeScript, and Tailwind CSS.

## Features

- **Dynamic Columns**: Create, Rename, Delete columns.
- **Task Management**: Create, Edit, Delete tasks.
- **Drag and Drop**: Smooth drag and drop using `dnd-kit` for tasks and columns.
- **Data Persistence**: Powered by Supabase Database and Edge Functions.
- **Bonus**: Task Priority levels (High/Medium/Low).

## Database Schema

Run the following SQL in your Supabase SQL Editor to create the necessary tables:

```sql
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
```

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Supabase Setup

1. Go to your Supabase Project SQL Editor and run the SQL query above.
2. Deploy Edge Functions:
   - Ensure Deno is installed or use Supabase CLI.
   - `supabase functions deploy create-task`
   - `supabase functions deploy update-task`
   - `supabase functions deploy delete-task`
   - `supabase functions deploy reorder-task`
   - `supabase functions deploy create-column`
   - `supabase functions deploy update-column`
   - `supabase functions deploy delete-column`
   - `supabase functions deploy reorder-column`

### 3. Run Locally

```bash
npm install
npm run dev
```

## Structure

- `src/components/board`: Main Kanban logic (Board, Column, TaskCard).
- `src/lib`: API helpers and types.
- `supabase/functions`: Deno Edge Functions for backend logic.

## Known Issues

- Optimistic updates might flicker if API is slow or fails (simple error handling implemented).
- Touch support is basic (using PointerSensor).
