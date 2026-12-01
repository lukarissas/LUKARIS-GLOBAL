begin;

create table public.landing_leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  company text not null check (char_length(company) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  product text not null check (product in ('lk-one', 'lk-pos', 'lk-order', 'lk-loyalty', 'lk-commerce')),
  contact_authorized boolean not null check (contact_authorized)
);

alter table public.landing_leads enable row level security;
revoke all on table public.landing_leads from public, anon, authenticated;
grant insert, select (id) on table public.landing_leads to service_role;

commit;
