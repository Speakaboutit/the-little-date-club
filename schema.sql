create extension if not exists pgcrypto;
create table if not exists public.date_requests (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 date_choice text not null,
 custom_date date,
 time text,
 plan text[] not null default '{}',
 custom_plan text,
 bring text[] not null default '{}',
 then_options text[] not null default '{}',
 custom_then text,
 note text,
 status text not null default 'pending',
 response text
);
alter table public.date_requests enable row level security;
-- Public visitors can submit requests only. They cannot read requests or change responses.
create policy "Anyone can submit a date request" on public.date_requests
 for insert to anon with check (status = 'pending' and response is null);
-- Only authenticated dashboard users can read and update requests.
create policy "Signed-in admin can read requests" on public.date_requests
 for select to authenticated using (true);
create policy "Signed-in admin can update requests" on public.date_requests
 for update to authenticated using (true) with check (true);
