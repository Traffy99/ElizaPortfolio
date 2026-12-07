create table paintings (
  slug text primary key,
  title text not null,
  year integer not null,
  medium text not null,
  width_cm integer not null,
  height_cm integer not null,
  price_cents integer not null,
  story text not null,
  image text not null,
  sort_index integer not null,
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  reserved_until timestamptz,
  reservation_id text,
  checkout_session_id text
);

create index paintings_reservation_id_idx on paintings (reservation_id);

create table orders (
  id text primary key,
  painting_slug text not null references paintings (slug),
  stripe_session_id text unique,
  amount_cents integer not null,
  currency text not null default 'eur',
  status text not null,
  created_at timestamptz not null default now()
);
