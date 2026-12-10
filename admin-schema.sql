-- Utvidelse for privat kunstadministrasjon
-- Kjør én gang i Supabase SQL Editor.

alter table public.artworks
  add column if not exists work_type text not null default 'maleri'
    check (work_type in ('maleri', 'papirarbeid')),
  add column if not exists image_file text,
  add column if not exists medium text,
  add column if not exists dimensions text,
  add column if not exists year_label text;

-- En pris kan være uavklart. NULL betyr at ingen pris er fastsatt.
alter table public.artwork_prices
  alter column amount drop not null,
  alter column currency set default 'EUR';

-- Pris må være positiv når den er satt.
alter table public.artwork_prices
  drop constraint if exists artwork_prices_amount_check;

alter table public.artwork_prices
  add constraint artwork_prices_amount_check
  check (amount is null or amount > 0);

-- Oppdatering av prislogg skal fortsatt registreres av eksisterende trigger.
