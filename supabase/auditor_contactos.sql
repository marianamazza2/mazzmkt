-- Contactos del auditor web (mazzmkt.com/auditor). Ejecutar una vez en el editor SQL de Supabase.
-- Guarda solo lo que promete /privacidad: correo, web analizada, si acepta comunicaciones
-- comerciales y la fecha. Conservación: como máximo 2 años, o hasta la baja si aceptó ofertas.
-- Solo el servidor de la web escribe aquí, con la clave de servicio; nadie más puede leer ni escribir.

create table if not exists public.auditor_contactos (
  id uuid primary key default gen_random_uuid(),
  creado_en timestamptz not null default now(),
  email text not null check (char_length(email) <= 254),
  web text not null check (char_length(web) <= 300),
  privacidad_aceptada_en timestamptz not null,
  comercial boolean not null default false,
  comercial_fecha timestamptz,
  resultado jsonb,
  -- Para el seguimiento a mano de Mariana
  contactado boolean not null default false,
  notas text
);

create index if not exists auditor_contactos_creado_en_idx on public.auditor_contactos (creado_en desc);
create index if not exists auditor_contactos_email_idx on public.auditor_contactos (email);

-- Seguridad: activada y sin políticas, así que la clave pública no puede leer ni escribir.
-- La clave de servicio (solo en Vercel) se salta estas reglas.
alter table public.auditor_contactos enable row level security;
