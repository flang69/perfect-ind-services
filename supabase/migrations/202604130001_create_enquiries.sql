create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text check (char_length(name) between 2 and 100),
  email text check (char_length(email) <= 254),
  phone text check (char_length(phone) between 8 and 32),
  service text not null check (service in ('Tours & Travels', 'Wooden Boxes', 'No-Chemical Farming', 'General enquiry')),
  message text not null check (char_length(message) between 10 and 3000),
  source text not null default 'contact_form' check (source in ('contact_form', 'travel_calculator', 'wood_box_calculator')),
  channel text not null default 'online' check (channel in ('online', 'whatsapp')),
  requirement_tags text[] not null default '{}',
  requirement_analysis jsonb not null default '{}'::jsonb,
  quote_details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.enquiries add column if not exists source text not null default 'contact_form';
alter table public.enquiries add column if not exists channel text not null default 'online';
alter table public.enquiries add column if not exists requirement_tags text[] not null default '{}';
alter table public.enquiries add column if not exists requirement_analysis jsonb not null default '{}'::jsonb;
alter table public.enquiries add column if not exists quote_details jsonb not null default '{}'::jsonb;
alter table public.enquiries alter column name drop not null;
alter table public.enquiries alter column email drop not null;
alter table public.enquiries alter column phone drop not null;

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_service_idx on public.enquiries (service);
create index if not exists enquiries_requirement_tags_idx on public.enquiries using gin (requirement_tags);

alter table public.enquiries enable row level security;

revoke all on public.enquiries from anon, authenticated;
grant all on public.enquiries to service_role;

create or replace view public.enquiry_service_insights
with (security_invoker = true)
as
select
  e.service,
  count(distinct e.id) as enquiry_count,
  count(distinct e.id) filter (where e.requirement_analysis->>'urgency' = 'urgent') as urgent_count,
  max(e.created_at) as latest_enquiry_at,
  coalesce(array_agg(distinct tag) filter (where tag is not null), array[]::text[]) as requirement_tags
from public.enquiries e
left join lateral unnest(e.requirement_tags) as tags(tag) on true
group by e.service;

revoke all on public.enquiry_service_insights from anon, authenticated;
grant select on public.enquiry_service_insights to service_role;
