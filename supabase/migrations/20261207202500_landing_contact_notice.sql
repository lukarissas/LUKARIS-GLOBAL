alter table public.landing_leads
  add column contact_notice text check (char_length(contact_notice) between 1 and 1000);
