-- Registros del enlace público /regalo (llamadas abiertas). Solo el servidor
-- (service_role) lee y escribe: RLS encendido y sin políticas.
create table if not exists event_registrations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  phone text,
  created_at timestamptz not null default now()
);
alter table event_registrations enable row level security;
