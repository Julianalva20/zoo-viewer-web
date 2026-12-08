-- Name: Yassine Ouzzi (000987422)
-- Date: December 8, 2026
-- File: supabase-setup.sql
-- Description: This script creates the ZooViewer database.
-- Inputs: none, it is run once in the Supabase SQL Editor.
-- Processing: it creates the animals and favorites tables, then turns on
-- Row Level Security so the database itself checks who can do what.
-- Output: two protected tables and four starter animals.

-- Animals table (same fields as data/animals.ts, plus conservation status)
create table animals (
  id bigint generated always as identity primary key,
  name text not null unique,
  category text not null check (category in ('Mammals', 'Birds', 'Reptiles')),
  habitat text not null,
  diet text not null,
  conservation_status text not null default 'Not listed',
  image text not null,
  description text not null,
  created_at timestamptz not null default now()
);

-- Favorites table (one row per user per animal, so no duplicates)
create table favorites (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  animal_id bigint not null references animals(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, animal_id)
);

-- Turn on Row Level Security
alter table animals enable row level security;
alter table favorites enable row level security;

-- Table permissions (the policies below narrow these down)
grant select on animals to anon, authenticated;
grant insert, update, delete on animals to authenticated;
grant select, insert, delete on favorites to authenticated;

-- Everyone can view animals
create policy "Anyone can view animals" on animals
  for select to anon, authenticated using (true);

-- Only admins can add, edit and delete animals
create policy "Admins can add animals" on animals
  for insert to authenticated
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admins can edit animals" on animals
  for update to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admins can delete animals" on animals
  for delete to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Users only see and change their own favorites
create policy "Users can view own favorites" on favorites
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can add own favorites" on favorites
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can remove own favorites" on favorites
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Starter animals (copied from data/animals.ts)
insert into animals (name, category, habitat, diet, conservation_status, image, description) values
  ('Tiger', 'Mammals', 'Forests and grasslands', 'Carnivore', 'Endangered', '/images/Tiger.jpg',
   'Tigers are powerful big cats known for their distinctive orange and black stripes.'),
  ('Macaw', 'Birds', 'Tropical rainforests', 'Omnivore', default, '/images/Birds.jpg',
   'Macaws are colourful parrots known for their intelligence and social behaviour.'),
  ('Iguana', 'Reptiles', 'Tropical forests', 'Herbivore', default, '/images/Reptile.jpg',
   'Iguanas are reptiles commonly found in warm tropical environments.'),
  ('Antelope', 'Mammals', 'Grasslands and savannas', 'Herbivore', default, '/images/mammal.jpg',
   'Antelopes are agile mammals known for their speed and distinctive horns.');
