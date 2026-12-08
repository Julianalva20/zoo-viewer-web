-- Name: Yassine Ouzzi (000987422)
-- Date: December 8, 2026
-- File: supabase-admin.sql (run once, after supabase-setup.sql)
-- Description: This script adds the admins table from the course handout.
-- Inputs: none, it is run in the Supabase SQL Editor.
-- Processing: it creates the admins table, then replaces the three admin
-- policies on animals so they check that table.
-- Output: only people listed in admins can add, edit or delete animals.

-- Who is an admin. Each person may only check their own row.
-- There is no insert policy on purpose: nobody can make themselves an admin.
create table admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
grant select on admins to authenticated;
alter table admins enable row level security;
create policy "Users can check if they are an admin" on admins
  for select to authenticated using (auth.uid() = user_id);

-- Replace the first version of the admin policies
drop policy "Admins can add animals" on animals;
drop policy "Admins can edit animals" on animals;
drop policy "Admins can delete animals" on animals;

create policy "Admins can add animals" on animals
  for insert to authenticated
  with check (exists (select 1 from admins where admins.user_id = auth.uid()));
create policy "Admins can edit animals" on animals
  for update to authenticated
  using (exists (select 1 from admins where admins.user_id = auth.uid()));
create policy "Admins can delete animals" on animals
  for delete to authenticated
  using (exists (select 1 from admins where admins.user_id = auth.uid()));
