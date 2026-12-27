-- =====================================================================
--  El ajuar de Teresa · Esquema de base de datos para Supabase
--  Pégalo entero en Supabase > SQL Editor > New query y pulsa "Run".
-- =====================================================================

-- Lugares donde se guardan las cosas (casa, mueble, balda, caja...)
create table if not exists ubicaciones (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null,
  created_at  timestamptz not null default now()
);

-- Cada pieza o juego de la colección
create table if not exists piezas (
  id            uuid primary key default gen_random_uuid(),
  nombre        text not null,
  tipo          text,
  marca         text,
  cantidad      integer not null default 1,
  colores       text[] not null default '{}',
  ubicacion_id  uuid references ubicaciones(id) on delete set null,
  notas         text,
  fotos         text[] not null default '{}',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Tamaño o clase dentro del tipo («Grandes», «Vino tinto»…; la lista está en SUBTIPOS de app.js) y medida escrita a mano
alter table piezas add column if not exists subtipo text;
alter table piezas add column if not exists medida text;

-- Último sitio donde estuvo la pieza, para devolverla tras un cambio de temporada («Cambio de armario»)
alter table piezas add column if not exists ubicacion_anterior_id uuid references ubicaciones(id) on delete set null;

-- Vajillas: agrupan piezas que van a juego (cada pieza es como mucho de una; al borrar la vajilla, las piezas quedan sueltas)
create table if not exists vajillas (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null,
  created_at  timestamptz not null default now()
);
alter table vajillas enable row level security;
revoke all on vajillas from anon;
grant select, insert, update, delete on vajillas to authenticated;
create policy "usuarios con cuenta" on vajillas for all to authenticated using (true) with check (true);
alter table piezas add column if not exists vajilla_id uuid references vajillas(id) on delete set null;

-- Cada mesa montada: cuándo, para qué, con quién y qué piezas se usaron
create table if not exists mesas (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  fecha       date,
  invitados   text,
  notas       text,
  fotos       text[] not null default '{}',
  pieza_ids   uuid[] not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Publicación en Instagram de cada mesa
alter table mesas add column if not exists publicada_at date;
alter table mesas add column if not exists instagram_url text;

-- Importación de publicaciones antiguas de Instagram
-- revision: null = mesa normal · 'pendiente' = importada, por revisar · 'descartada' = no era una mesa (a los 2 días se vacía sola;
-- queda la fila con su origen_id para que no vuelva a importarse)
alter table mesas add column if not exists revision text check (revision in ('pendiente', 'descartada'));
alter table mesas add column if not exists relevancia integer not null default 0;
alter table mesas add column if not exists origen_id text unique;

-- Planificación: cuántos comensales tiene cada mesa
alter table mesas add column if not exists comensales integer;

-- Lo que falta y lista de deseos
create table if not exists deseos (
  id           uuid primary key default gen_random_uuid(),
  descripcion  text not null,
  pieza_id     uuid references piezas(id) on delete set null,
  notas        text,
  fotos        text[] not null default '{}',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
alter table deseos enable row level security;
grant select, insert, update, delete on deseos to authenticated;
create policy "usuarios con cuenta" on deseos for all to authenticated using (true) with check (true);

-- Tablero de inspiración (fotos de mesas que le gustan)
create table if not exists inspiraciones (
  id          uuid primary key default gen_random_uuid(),
  nota        text,
  enlace      text,
  fotos       text[] not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
alter table inspiraciones enable row level security;
grant select, insert, update, delete on inspiraciones to authenticated;
create policy "usuarios con cuenta" on inspiraciones for all to authenticated using (true) with check (true);

-- Seguridad: solo las personas con cuenta (tu madre y tú) pueden leer y escribir.
alter table ubicaciones enable row level security;
alter table piezas      enable row level security;
alter table mesas       enable row level security;

-- Permisos de la Data API: solo para usuarios con sesión iniciada (nada para anónimos).
grant usage on schema public to authenticated;
grant select, insert, update, delete on ubicaciones, piezas, mesas to authenticated;

-- La copia de seguridad diaria (clave secreta → rol service_role) solo necesita leer
grant usage on schema public to service_role;
grant select on ubicaciones, vajillas, piezas, mesas, inspiraciones, deseos to service_role;

create policy "usuarios con cuenta" on ubicaciones for all to authenticated using (true) with check (true);
create policy "usuarios con cuenta" on piezas      for all to authenticated using (true) with check (true);
create policy "usuarios con cuenta" on mesas       for all to authenticated using (true) with check (true);

-- Almacén privado de fotos
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', false)
on conflict (id) do nothing;

create policy "fotos: usuarios con cuenta"
  on storage.objects for all to authenticated
  using (bucket_id = 'fotos') with check (bucket_id = 'fotos');
