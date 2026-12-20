-- ClayHeartHub — Supabase schema for the next phase. Run once in the Supabase SQL editor.
-- Inbound forms are written ONLY by the server with the service-role key (bypasses RLS). Never expose that key to the browser.

-- 1) Inbound submissions: membership applications, enquiries, newsletter, partner/sponsor/event interest.
create table if not exists public.form_submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('membership','contact','sponsor','facility','event','newsletter')),
  data jsonb not null,
  routed_to text,                                   -- membership@ or hello@ (see lib/company.ts)
  status text not null default 'new' check (status in ('new','in_review','approved','declined','archived')),
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists form_submissions_kind_status on public.form_submissions (kind, status, created_at desc);

-- 2) Admin access: only listed users may use the dashboard.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('admin','editor')),
  created_at timestamptz not null default now()
);
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.admin_users where user_id = auth.uid()) $$;

-- 3) Partner directory (managed by the internal team; no partner login).
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null check (category in ('Performing Arts','STEM & Innovation','Athletics & Wellness','Creative Services')),
  location text not null,
  facility_type text not null,
  summary text not null,
  facilities text[] not null default '{}',
  member_benefits text[] not null default '{}',   -- only confirmed discounts/benefits
  cover_url text, cover_alt text, enquiry_href text,
  published boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

-- 4) Events, workshops and masterclasses.
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('Workshop','Masterclass','Community event','Showcase')),
  starts_at timestamptz not null,
  location text not null,
  summary text not null,
  status text not null default 'Upcoming' check (status in ('Upcoming','Open for registration','Sold out','Past')),
  registration_href text,
  published boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

-- Row level security
alter table public.form_submissions enable row level security;
alter table public.admin_users enable row level security;
alter table public.partners enable row level security;
alter table public.events enable row level security;

create policy "admins read submissions"   on public.form_submissions for select using (public.is_admin());
create policy "admins update submissions" on public.form_submissions for update using (public.is_admin()) with check (public.is_admin());
create policy "admins read admin list"    on public.admin_users for select using (public.is_admin());
create policy "public reads published partners" on public.partners for select using (published);
create policy "admins manage partners"    on public.partners for all using (public.is_admin()) with check (public.is_admin());
create policy "public reads published events" on public.events for select using (published);
create policy "admins manage events"      on public.events for all using (public.is_admin()) with check (public.is_admin());
-- No insert policy on form_submissions: the browser can never write directly.
