-- ============================================================
-- Al Hadi Online Quran Academy — Admission form setup (Supabase)
-- Run this ONCE in: Supabase Dashboard → SQL Editor → New query
-- → paste this whole file → Run.
-- ============================================================

-- 1. Admissions register table
create table if not exists public.admissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  student_name text not null,
  parent_name text not null,
  age int not null check (age >= 3 and age <= 100),
  country text not null,
  whatsapp text not null,
  email text not null,
  course text not null check (course in (
    'Noorani Qaida',
    'Quran Reading with Tajweed (Nazra)',
    'Translation and Tafseer',
    'Hifz-ul-Quran',
    'Basic Islamic Studies'
  )),
  classes_per_week text not null check (classes_per_week in ('3 Days a Week', '5 Days a Week')),
  joining_date date,
  preferred_timing text not null,
  time_zone text not null,
  trial_feedback text check (trial_feedback in ('Excellent', 'Good', 'Average', 'Not taken yet')),
  heard_from text check (heard_from in ('Facebook', 'YouTube', 'Google', 'Friend or Family', 'Other')),
  monthly_fee text not null default '$60 USD per month',
  payment_method text check (payment_method in ('Bank Transfer', 'PayPal')),
  payment_status text not null check (payment_status in ('Paid', 'Not Paid Yet')),
  receipt_path text
);

-- 2. Security: visitors may only INSERT (submit). Nobody can read,
--    edit or delete admissions from the website. You view them in
--    Supabase Dashboard → Table Editor → admissions (your login only).
alter table public.admissions enable row level security;

drop policy if exists "Public can submit admission" on public.admissions;
create policy "Public can submit admission"
  on public.admissions
  for insert
  to anon, authenticated
  with check (true);

-- 3. Private storage bucket for payment receipts (JPG/PNG, max 5 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'admission-receipts',
  'admission-receipts',
  false,
  5242880,
  array['image/jpeg', 'image/png']
)
on conflict (id) do update
  set public = false,
      file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg', 'image/png'];

-- Visitors may only UPLOAD a receipt; they cannot view/list receipts.
drop policy if exists "Public can upload admission receipt" on storage.objects;
create policy "Public can upload admission receipt"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'admission-receipts');
