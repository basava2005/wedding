-- Run this in your Supabase SQL Editor to enable multi-user invitation hosting & media uploads

create table if not exists public.invitations (
  slug text primary key,
  title text not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.invitations enable row level security;

-- Public read access so any wedding guest can open /i/<slug>
create policy "Public can read invitations"
  on public.invitations
  for select
  using (true);

-- Demo/creator insert & update (tighten with auth.uid() when adding user login)
create policy "Anyone can publish invitations"
  on public.invitations
  for insert
  with check (true);

create policy "Anyone can update invitations"
  on public.invitations
  for update
  using (true);

-- Create public storage bucket for MP4 songs & Sweet Memories photos
insert into storage.buckets (id, name, public)
values ('wedding-media', 'wedding-media', true)
on conflict (id) do nothing;

create policy "Public can view wedding media"
  on storage.objects
  for select
  using (bucket_id = 'wedding-media');

create policy "Anyone can upload wedding media"
  on storage.objects
  for insert
  with check (bucket_id = 'wedding-media');
