-- UPDATE: profile pictures.
-- Run it in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.
-- It is SAFE TO RUN AGAIN. If Supabase offers to "enable RLS" for you, run it AS WRITTEN:
-- this file already turns on Row Level Security for the new table.

-- Profiles are private (you can only read your OWN row), but everyone needs to see each
-- other's pictures: in calls, voice rooms, friends lists and Discover. So pictures get
-- their own small table: every logged-in user can READ it, and only you can change yours.
-- The browser shrinks each picture to a small square first, so it's only a few KB of
-- text ("data:image/jpeg;base64,..."), like deck pictures.
create table if not exists avatars (
  user_id    uuid primary key default auth.uid() references auth.users on delete cascade,
  image      text not null check (char_length(image) <= 60000),
  updated_at timestamptz not null default now()
);
alter table avatars enable row level security;

drop policy if exists "Logged-in users see pictures" on avatars;
create policy "Logged-in users see pictures" on avatars
  for select to authenticated using (true);

drop policy if exists "Add my own picture" on avatars;
create policy "Add my own picture" on avatars
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "Change my own picture" on avatars;
create policy "Change my own picture" on avatars
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Remove my own picture" on avatars;
create policy "Remove my own picture" on avatars
  for delete to authenticated using (auth.uid() = user_id);
