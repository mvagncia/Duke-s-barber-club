-- Duke's Barber Club: esquema inicial Supabase.
-- Los importes se guardan como enteros COP. Las escrituras financieras se
-- realizan mediante RPC o funciones de servidor; el cliente no recibe permisos
-- directos de insercion, actualizacion o borrado sobre caja/liquidaciones.

create table if not exists public.sedes (
  id text primary key,
  nombre text not null,
  ciudad text not null,
  direccion text,
  latitud double precision,
  longitud double precision,
  activa boolean not null default true,
  created_at timestamptz not null default now(),
  constraint sedes_latitud_valida check (latitud is null or latitud between -90 and 90),
  constraint sedes_longitud_valida check (longitud is null or longitud between -180 and 180)
);

insert into public.sedes (id, nombre, ciudad, direccion)
values ('bogota-principal', 'Duke''s Barber Club', 'Bogotá', 'Dirección por confirmar')
on conflict (id) do nothing;

create table if not exists public.perfiles (
  id uuid primary key references auth.users (id) on delete restrict,
  sede_id text not null references public.sedes (id) on delete restrict,
  rol text not null default 'cliente' check (rol in ('admin', 'barbero', 'cliente')),
  nombre text not null check (length(btrim(nombre)) between 2 and 100),
  foto_perfil_url text,
  creado_por uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.catalogo_servicios (
  id text not null,
  sede_id text not null references public.sedes (id) on delete restrict,
  nombre text not null,
  duracion_minutos integer not null check (duracion_minutos > 0),
  precio_cop bigint not null check (precio_cop >= 0),
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (id, sede_id)
);

insert into public.catalogo_servicios (id, sede_id, nombre, duracion_minutos, precio_cop)
values
  ('b2', 'bogota-principal', 'CORTE B2', 30, 24000),
  ('m3', 'bogota-principal', 'CORTE M3', 45, 35000),
  ('h4', 'bogota-principal', 'CORTE H4', 60, 42000),
  ('full', 'bogota-principal', 'FULL EXPERIENCE', 90, 75000)
on conflict (id, sede_id) do nothing;

create table if not exists public.barberos_perfil (
  id text primary key,
  auth_user_id uuid unique references public.perfiles (id) on delete restrict,
  sede_id text not null references public.sedes (id) on delete restrict,
  nombre text not null check (length(btrim(nombre)) between 2 and 100),
  especialidad text not null default '',
  bio_corta text not null default '' check (char_length(bio_corta) <= 180),
  calificacion numeric(2, 1) not null default 0 check (calificacion between 0 and 5),
  foto_perfil_url text,
  fotos_trabajos text[] not null default array[null, null, null]::text[]
    check (cardinality(fotos_trabajos) = 3),
  activo boolean not null default true,
  comision_servicio numeric(4, 3) not null default 0.500
    check (comision_servicio between 0 and 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.barberos_liquidacion (
  barbero_id text primary key references public.barberos_perfil (id) on delete restrict,
  sede_id text not null references public.sedes (id) on delete restrict,
  ciclo_liquidacion text not null default 'semanal_8d'
    check (ciclo_liquidacion in ('semanal_8d', 'quincenal_15d')),
  saldo_operativo_cop bigint not null default 0 check (saldo_operativo_cop >= 0),
  por_liquidar_cop bigint not null default 0,
  ajuste_pendiente_cop bigint not null default 0,
  inicio_ciclo timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clientes_membresia (
  perfil_id uuid primary key references public.perfiles (id) on delete restrict,
  sede_id text not null references public.sedes (id) on delete restrict,
  telefono text not null check (length(regexp_replace(telefono, '[^0-9]', '', 'g')) between 7 and 15),
  saldo_disponible_cop bigint not null default 0 check (saldo_disponible_cop >= 0),
  saldo_bloqueado_cop bigint not null default 0 check (saldo_bloqueado_cop >= 0),
  nivel_vip text not null default 'estandar' check (nivel_vip in ('estandar', 'silver', 'gold')),
  puntos_fidelidad integer not null default 0 check (puntos_fidelidad >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clientes_membresia_telefono_unico unique (sede_id, telefono)
);

create table if not exists public.citas_y_coworking (
  id text primary key,
  sede_id text not null references public.sedes (id) on delete restrict,
  cliente_id uuid not null references public.perfiles (id) on delete restrict,
  barbero_id text references public.barberos_perfil (id) on delete restrict,
  servicio_id text,
  servicio_nombre text,
  tipo_espacio text not null default 'servicio_barberia'
    check (tipo_espacio in ('servicio_barberia', 'creacion_contenido', 'asesoria')),
  inicio timestamptz not null,
  fin timestamptz not null,
  precio_cop bigint not null default 0 check (precio_cop >= 0),
  estado text not null default 'pendiente'
    check (estado in ('pendiente', 'en_silla', 'listo_para_cobro', 'completada', 'cancelada', 'no_asistio')),
  notas_tecnicas text not null default '',
  equipos jsonb not null default '[]'::jsonb check (jsonb_typeof(equipos) = 'array'),
  cliente_nombre_snapshot text not null,
  creada_por uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint citas_horario_valido check (fin > inicio),
  constraint citas_servicio_sede_fk foreign key (servicio_id, sede_id)
    references public.catalogo_servicios (id, sede_id) on delete restrict
);

create table if not exists public.adicionales_pendientes (
  id text primary key,
  sede_id text not null references public.sedes (id) on delete restrict,
  cita_id text not null references public.citas_y_coworking (id) on delete restrict,
  barbero_id text not null references public.barberos_perfil (id) on delete restrict,
  solicitado_por uuid not null references auth.users (id) on delete restrict,
  tipo text not null check (tipo in ('servicio', 'producto')),
  catalogo_id text not null,
  descripcion text not null,
  precio_cop bigint not null check (precio_cop >= 0),
  comision_barbero_cop bigint not null default 0 check (comision_barbero_cop >= 0),
  estado text not null default 'pendiente_aprobacion'
    check (estado in ('pendiente_aprobacion', 'aprobado', 'rechazado')),
  motivo_rechazo text,
  decidido_por uuid references auth.users (id) on delete restrict,
  decidido_at timestamptz,
  created_at timestamptz not null default now(),
  constraint adicionales_rechazo_con_motivo
    check (estado <> 'rechazado' or length(btrim(coalesce(motivo_rechazo, ''))) > 0)
);

create table if not exists public.liquidaciones (
  id text primary key,
  sede_id text not null references public.sedes (id) on delete restrict,
  barbero_id text not null references public.barberos_perfil (id) on delete restrict,
  idempotencia text not null unique,
  ciclo_dias integer not null check (ciclo_dias in (8, 15)),
  periodo_inicio timestamptz not null,
  periodo_fin timestamptz not null,
  comision_cop bigint not null check (comision_cop >= 0),
  ajuste_cop bigint not null,
  monto_cop bigint not null check (monto_cop >= 0),
  metodo_pago text not null check (metodo_pago in ('Efectivo', 'Nequi', 'Daviplata', 'Tarjeta')),
  referencia_pago text,
  cerrada_por uuid not null references auth.users (id) on delete restrict,
  closed_at timestamptz not null default now(),
  constraint liquidacion_periodo_valido check (periodo_fin >= periodo_inicio),
  constraint liquidacion_total_consistente check (monto_cop = comision_cop + ajuste_cop)
);

create table if not exists public.movimientos_caja (
  id text primary key,
  sede_id text not null references public.sedes (id) on delete restrict,
  tipo text not null check (tipo in ('ingreso', 'gasto', 'reversa', 'recarga', 'liquidacion', 'ajuste')),
  direccion text not null check (direccion in ('entrada', 'salida')),
  categoria text not null,
  monto_cop bigint not null check (monto_cop >= 0),
  fecha timestamptz not null default now(),
  medio_pago text,
  barbero_id text references public.barberos_perfil (id) on delete restrict,
  cliente_id uuid references public.perfiles (id) on delete restrict,
  cita_id text references public.citas_y_coworking (id) on delete restrict,
  liquidacion_id text references public.liquidaciones (id) on delete restrict,
  referencia_id text references public.movimientos_caja (id) on delete restrict,
  proveedor_evento_id text,
  etiqueta text not null,
  motivo text,
  actor_tipo text not null default 'usuario' check (actor_tipo in ('usuario', 'sistema')),
  actor_id uuid references auth.users (id) on delete restrict,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default now(),
  constraint caja_actor_auditado check (
    (actor_tipo = 'usuario' and actor_id is not null)
    or (actor_tipo = 'sistema' and actor_id is null)
  ),
  constraint reversa_debe_referenciar_original
    check (tipo <> 'reversa' or (referencia_id is not null and length(btrim(coalesce(motivo, ''))) > 0))
);

create index if not exists sedes_activa_idx on public.sedes (activa);
create index if not exists perfiles_sede_idx on public.perfiles (sede_id);
create index if not exists catalogo_servicios_sede_idx on public.catalogo_servicios (sede_id, activo);
create index if not exists barberos_perfil_sede_idx on public.barberos_perfil (sede_id, activo);
create index if not exists barberos_liquidacion_sede_idx on public.barberos_liquidacion (sede_id);
create index if not exists clientes_membresia_sede_idx on public.clientes_membresia (sede_id);
create index if not exists citas_sede_inicio_idx on public.citas_y_coworking (sede_id, inicio);
create index if not exists citas_cliente_sede_idx on public.citas_y_coworking (cliente_id, sede_id, inicio desc);
create index if not exists citas_barbero_sede_idx on public.citas_y_coworking (barbero_id, sede_id, inicio);
create index if not exists adicionales_sede_estado_idx on public.adicionales_pendientes (sede_id, estado, created_at);
create index if not exists adicionales_cita_idx on public.adicionales_pendientes (cita_id);
create index if not exists liquidaciones_sede_cierre_idx on public.liquidaciones (sede_id, closed_at desc);
create index if not exists liquidaciones_barbero_idx on public.liquidaciones (barbero_id, closed_at desc);
create index if not exists caja_sede_fecha_idx on public.movimientos_caja (sede_id, fecha desc);
create index if not exists caja_barbero_sede_fecha_idx on public.movimientos_caja (barbero_id, sede_id, fecha desc);
create index if not exists caja_cliente_sede_fecha_idx on public.movimientos_caja (cliente_id, sede_id, fecha desc);
create unique index if not exists caja_una_reversa_por_movimiento_idx
  on public.movimientos_caja (referencia_id) where tipo = 'reversa';
create unique index if not exists caja_evento_proveedor_unico_idx
  on public.movimientos_caja (proveedor_evento_id) where proveedor_evento_id is not null;

create or replace function public.dukes_rol_actual()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.rol
  from public.perfiles p
  where p.id = (select auth.uid())
$$;

create or replace function public.dukes_sede_actual()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.sede_id
  from public.perfiles p
  where p.id = (select auth.uid())
$$;

create or replace function public.dukes_admin_sede(p_sede_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.dukes_rol_actual() = 'admin'
    and public.dukes_sede_actual() = p_sede_id
$$;

create or replace function public.dukes_es_propietario_barbero(p_barbero_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.dukes_rol_actual() = 'barbero'
    and exists (
      select 1
      from public.barberos_perfil b
      where b.id = p_barbero_id
        and b.auth_user_id = (select auth.uid())
    )
$$;

create or replace function public.dukes_barbero_puede_ver_cliente(p_cliente_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.dukes_rol_actual() = 'barbero'
    and exists (
      select 1
      from public.citas_y_coworking c
      join public.barberos_perfil b on b.id = c.barbero_id
      where c.cliente_id = p_cliente_id
        and b.auth_user_id = (select auth.uid())
    )
$$;

create or replace function public.dukes_puede_subir_foto_barbero(p_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    p_name ~ '^[^/]+/[^/]+/(perfil|trabajo-[1-3])\.jpg$'
    and (
      public.dukes_admin_sede(split_part(p_name, '/', 1))
      or (
        public.dukes_rol_actual() = 'barbero'
        and exists (
          select 1
          from public.barberos_perfil b
          where b.id = split_part(p_name, '/', 2)
            and b.sede_id = split_part(p_name, '/', 1)
            and b.auth_user_id = (select auth.uid())
            and b.activo
        )
      )
    )
$$;

create or replace function public.dukes_rechazar_mutacion_auditoria()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Los registros auditados son inmutables; agrega un movimiento compensatorio.';
end
$$;

drop trigger if exists movimientos_caja_inmutables on public.movimientos_caja;
create trigger movimientos_caja_inmutables
before update or delete on public.movimientos_caja
for each row execute function public.dukes_rechazar_mutacion_auditoria();

drop trigger if exists liquidaciones_inmutables on public.liquidaciones;
create trigger liquidaciones_inmutables
before update or delete on public.liquidaciones
for each row execute function public.dukes_rechazar_mutacion_auditoria();

create or replace function public.dukes_crear_cliente_admin(
  p_user_id uuid,
  p_nombre text,
  p_telefono text,
  p_sede_id text default 'bogota-principal'
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.dukes_admin_sede(p_sede_id) then
    raise exception 'Solo Administración de la sede puede crear cuentas de cliente.';
  end if;
  if p_user_id is null or length(btrim(coalesce(p_nombre, ''))) < 2
     or length(regexp_replace(coalesce(p_telefono, ''), '[^0-9]', '', 'g')) not between 7 and 15 then
    raise exception 'Los datos de la cuenta del cliente no son válidos.';
  end if;

  insert into public.perfiles (id, sede_id, rol, nombre, creado_por)
  values (p_user_id, p_sede_id, 'cliente', btrim(p_nombre), (select auth.uid()));

  insert into public.clientes_membresia (perfil_id, sede_id, telefono)
  values (p_user_id, p_sede_id, regexp_replace(p_telefono, '[^0-9]', '', 'g'));

  return p_user_id;
end
$$;

create or replace function public.anular_venta(p_movimiento_id text, p_motivo text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_original public.movimientos_caja%rowtype;
  v_reversa_id text := pg_catalog.gen_random_uuid()::text;
begin
  if length(btrim(coalesce(p_motivo, ''))) < 3 then
    raise exception 'El motivo de anulación es obligatorio.';
  end if;

  select * into v_original
  from public.movimientos_caja
  where id = p_movimiento_id
  for update;

  if not found or v_original.tipo <> 'ingreso'
     or v_original.categoria not in ('servicio', 'producto')
     or not public.dukes_admin_sede(v_original.sede_id) then
    raise exception 'El movimiento no está disponible para anulación.';
  end if;

  if exists (
    select 1 from public.movimientos_caja
    where tipo = 'reversa' and referencia_id = v_original.id
  ) then
    raise exception 'El movimiento ya fue reversado.';
  end if;

  insert into public.movimientos_caja (
    id, sede_id, tipo, direccion, categoria, monto_cop, fecha, medio_pago,
    barbero_id, cliente_id, cita_id, referencia_id, etiqueta, motivo, actor_id, metadata
  ) values (
    v_reversa_id, v_original.sede_id, 'reversa',
    case when v_original.direccion = 'entrada' then 'salida' else 'entrada' end,
    v_original.categoria, v_original.monto_cop, now(), v_original.medio_pago,
    v_original.barbero_id, v_original.cliente_id, v_original.cita_id,
    v_original.id, 'Reversa · ' || v_original.etiqueta, btrim(p_motivo),
    (select auth.uid()), jsonb_build_object('movimiento_original', v_original.id)
  );

  return v_reversa_id;
end
$$;

create or replace function public.ejecutar_liquidacion(
  p_barbero_id text,
  p_metodo_pago text,
  p_referencia text default null,
  p_idempotencia text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_barbero public.barberos_perfil%rowtype;
  v_saldo public.barberos_liquidacion%rowtype;
  v_existente public.liquidaciones%rowtype;
  v_liquidacion_id text := pg_catalog.gen_random_uuid()::text;
  v_inicio timestamptz;
  v_ciclo integer;
  v_monto bigint;
  v_ahora timestamptz := now();
begin
  if not public.dukes_admin_sede(public.dukes_sede_actual()) then
    raise exception 'Solo Administración puede registrar liquidaciones.';
  end if;
  if length(btrim(coalesce(p_idempotencia, ''))) < 8 then
    raise exception 'Falta la clave de idempotencia de la liquidación.';
  end if;
  if p_metodo_pago not in ('Efectivo', 'Nequi', 'Daviplata', 'Tarjeta') then
    raise exception 'El método de pago no es válido.';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_barbero_id));
  select * into v_existente
  from public.liquidaciones
  where idempotencia = p_idempotencia;
  if found then
    return jsonb_build_object(
      'id', v_existente.id,
      'barbero_id', v_existente.barbero_id,
      'ciclo_dias', v_existente.ciclo_dias,
      'monto_cop', v_existente.monto_cop,
      'metodo_pago', v_existente.metodo_pago,
      'referencia_pago', v_existente.referencia_pago,
      'closed_at', v_existente.closed_at
    );
  end if;

  select * into v_barbero
  from public.barberos_perfil
  where id = p_barbero_id
    and sede_id = public.dukes_sede_actual()
  for update;
  if not found then
    raise exception 'No se encontró el barbero de esta sede.';
  end if;

  select * into v_saldo
  from public.barberos_liquidacion
  where barbero_id = p_barbero_id
    and sede_id = v_barbero.sede_id
  for update;
  if not found then
    raise exception 'No existe el saldo de liquidación del barbero.';
  end if;

  v_ciclo := case v_saldo.ciclo_liquidacion when 'semanal_8d' then 8 else 15 end;
  v_inicio := v_saldo.inicio_ciclo;
  v_monto := v_saldo.por_liquidar_cop + v_saldo.ajuste_pendiente_cop;
  if v_monto < 0 then
    raise exception 'El ajuste pendiente no permite cerrar un pago negativo.';
  end if;

  insert into public.liquidaciones (
    id, sede_id, barbero_id, idempotencia, ciclo_dias, periodo_inicio, periodo_fin,
    comision_cop, ajuste_cop, monto_cop, metodo_pago, referencia_pago, cerrada_por, closed_at
  ) values (
    v_liquidacion_id, v_barbero.sede_id, p_barbero_id, p_idempotencia, v_ciclo, v_inicio, v_ahora,
    v_saldo.por_liquidar_cop, v_saldo.ajuste_pendiente_cop, v_monto,
    p_metodo_pago, nullif(btrim(coalesce(p_referencia, '')), ''),
    (select auth.uid()), v_ahora
  );

  if v_monto > 0 then
    insert into public.movimientos_caja (
      id, sede_id, tipo, direccion, categoria, monto_cop, fecha, medio_pago,
      barbero_id, liquidacion_id, etiqueta, actor_id
    ) values (
      pg_catalog.gen_random_uuid()::text, v_barbero.sede_id, 'liquidacion', 'salida',
      'pago_barbero', v_monto, v_ahora, p_metodo_pago,
      p_barbero_id, v_liquidacion_id, 'Liquidación · ' || v_barbero.nombre,
      (select auth.uid())
    );
  end if;

  update public.barberos_liquidacion
  set por_liquidar_cop = 0,
      ajuste_pendiente_cop = 0,
      inicio_ciclo = v_ahora,
      updated_at = v_ahora
  where barbero_id = p_barbero_id;

  return jsonb_build_object(
    'id', v_liquidacion_id,
    'barbero_id', p_barbero_id,
    'ciclo_dias', v_ciclo,
    'monto_cop', v_monto,
    'metodo_pago', p_metodo_pago,
    'referencia_pago', nullif(btrim(coalesce(p_referencia, '')), ''),
    'closed_at', v_ahora
  );
end
$$;

create or replace function public.acreditar_recarga_pse(
  p_cliente_id uuid,
  p_monto_cop bigint,
  p_proveedor text,
  p_evento_id text,
  p_referencia text default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cliente public.clientes_membresia%rowtype;
  v_movimiento_id text := pg_catalog.gen_random_uuid()::text;
  v_evento_existente text;
begin
  if coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then
    raise exception 'La acreditación PSE solo puede invocarse desde el servidor.';
  end if;
  if p_cliente_id is null or p_monto_cop is null or p_monto_cop <= 0
     or length(btrim(coalesce(p_proveedor, ''))) = 0
     or length(btrim(coalesce(p_evento_id, ''))) = 0 then
    raise exception 'Los datos de la recarga confirmada no son válidos.';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_proveedor || ':' || p_evento_id));
  select id into v_evento_existente
  from public.movimientos_caja
  where proveedor_evento_id = p_proveedor || ':' || p_evento_id;
  if found then
    return v_evento_existente;
  end if;

  select * into v_cliente
  from public.clientes_membresia
  where perfil_id = p_cliente_id
  for update;
  if not found then
    raise exception 'No se encontró la membresía de este cliente.';
  end if;

  update public.clientes_membresia
  set saldo_disponible_cop = saldo_disponible_cop + p_monto_cop,
      updated_at = now()
  where perfil_id = p_cliente_id;

  insert into public.movimientos_caja (
    id, sede_id, tipo, direccion, categoria, monto_cop, fecha, medio_pago,
    cliente_id, proveedor_evento_id, etiqueta, referencia_id, motivo,
    actor_tipo, actor_id, metadata
  ) values (
    v_movimiento_id, v_cliente.sede_id, 'recarga', 'entrada', 'recarga_pse',
    p_monto_cop, now(), p_proveedor, p_cliente_id,
    p_proveedor || ':' || p_evento_id, 'Recarga PSE confirmada',
    null, null, 'sistema', null,
    jsonb_build_object('referencia_pago', nullif(btrim(coalesce(p_referencia, '')), ''))
  );

  return v_movimiento_id;
end
$$;

alter table public.sedes enable row level security;
alter table public.perfiles enable row level security;
alter table public.catalogo_servicios enable row level security;
alter table public.barberos_perfil enable row level security;
alter table public.barberos_liquidacion enable row level security;
alter table public.clientes_membresia enable row level security;
alter table public.citas_y_coworking enable row level security;
alter table public.adicionales_pendientes enable row level security;
alter table public.movimientos_caja enable row level security;
alter table public.liquidaciones enable row level security;

create or replace function public.dukes_barbero_puede_ver_cita(p_cita_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.dukes_rol_actual() = 'barbero'
    and exists (
      select 1 from public.citas_y_coworking c
      join public.barberos_perfil b on b.id = c.barbero_id
      where c.id = p_cita_id and b.auth_user_id = (select auth.uid())
    )
$$;

drop policy if exists sedes_lectura_publica on public.sedes;
create policy sedes_lectura_publica on public.sedes
for select to anon, authenticated
using (activa or public.dukes_admin_sede(id));

drop policy if exists sedes_admin_gestion on public.sedes;
create policy sedes_admin_gestion on public.sedes
for all to authenticated
using (public.dukes_admin_sede(id))
with check (public.dukes_admin_sede(id));

drop policy if exists perfiles_lectura_limitada on public.perfiles;
create policy perfiles_lectura_limitada on public.perfiles
for select to authenticated
using (
  id = (select auth.uid())
  or public.dukes_admin_sede(sede_id)
  or (rol = 'cliente' and public.dukes_barbero_puede_ver_cliente(id))
);

drop policy if exists perfiles_edicion_basica on public.perfiles;
create policy perfiles_edicion_basica on public.perfiles
for update to authenticated
using (id = (select auth.uid()) or public.dukes_admin_sede(sede_id))
with check (id = (select auth.uid()) or public.dukes_admin_sede(sede_id));

drop policy if exists servicios_lectura_publica on public.catalogo_servicios;
create policy servicios_lectura_publica on public.catalogo_servicios
for select to anon, authenticated
using (activo or public.dukes_admin_sede(sede_id));

drop policy if exists servicios_admin_gestion on public.catalogo_servicios;
create policy servicios_admin_gestion on public.catalogo_servicios
for all to authenticated
using (public.dukes_admin_sede(sede_id))
with check (public.dukes_admin_sede(sede_id));

drop policy if exists barberos_lectura_publica on public.barberos_perfil;
create policy barberos_lectura_publica on public.barberos_perfil
for select to anon, authenticated
using (
  activo
  or public.dukes_admin_sede(sede_id)
  or public.dukes_es_propietario_barbero(id)
);

drop policy if exists barberos_edicion_propietario_admin on public.barberos_perfil;
create policy barberos_edicion_propietario_admin on public.barberos_perfil
for update to authenticated
using (public.dukes_admin_sede(sede_id) or public.dukes_es_propietario_barbero(id))
with check (public.dukes_admin_sede(sede_id) or public.dukes_es_propietario_barbero(id));

drop policy if exists barberos_liquidacion_lectura_privada on public.barberos_liquidacion;
create policy barberos_liquidacion_lectura_privada on public.barberos_liquidacion
for select to authenticated
using (public.dukes_admin_sede(sede_id) or public.dukes_es_propietario_barbero(barbero_id));

drop policy if exists membresia_lectura_cliente_admin on public.clientes_membresia;
create policy membresia_lectura_cliente_admin on public.clientes_membresia
for select to authenticated
using (
  perfil_id = (select auth.uid())
  or public.dukes_admin_sede(sede_id)
);

drop policy if exists citas_lectura_asignada on public.citas_y_coworking;
create policy citas_lectura_asignada on public.citas_y_coworking
for select to authenticated
using (
  public.dukes_admin_sede(sede_id)
  or cliente_id = (select auth.uid())
  or public.dukes_es_propietario_barbero(barbero_id)
);

drop policy if exists adicionales_lectura_asignada on public.adicionales_pendientes;
create policy adicionales_lectura_asignada on public.adicionales_pendientes
for select to authenticated
using (
  public.dukes_admin_sede(sede_id)
  or public.dukes_barbero_puede_ver_cita(cita_id)
  or exists (
    select 1 from public.citas_y_coworking c
    where c.id = cita_id and c.cliente_id = (select auth.uid())
  )
);

drop policy if exists caja_lectura_por_rol on public.movimientos_caja;
create policy caja_lectura_por_rol on public.movimientos_caja
for select to authenticated
using (
  public.dukes_admin_sede(sede_id)
  or cliente_id = (select auth.uid())
  or public.dukes_es_propietario_barbero(barbero_id)
);

drop policy if exists liquidaciones_lectura_por_rol on public.liquidaciones;
create policy liquidaciones_lectura_por_rol on public.liquidaciones
for select to authenticated
using (
  public.dukes_admin_sede(sede_id)
  or public.dukes_es_propietario_barbero(barbero_id)
);

revoke all on public.sedes, public.perfiles, public.catalogo_servicios,
  public.barberos_perfil, public.barberos_liquidacion, public.clientes_membresia,
  public.citas_y_coworking, public.adicionales_pendientes,
  public.movimientos_caja, public.liquidaciones
from anon, authenticated;

grant usage on schema public to anon, authenticated, service_role;
grant select on public.sedes, public.catalogo_servicios to anon, authenticated;
grant select on public.perfiles to authenticated;
grant update (nombre, foto_perfil_url) on public.perfiles to authenticated;
grant update (nombre, duracion_minutos, precio_cop, activo)
  on public.catalogo_servicios to authenticated;
grant select (id, sede_id, nombre, especialidad, bio_corta, calificacion,
  foto_perfil_url, fotos_trabajos, activo)
  on public.barberos_perfil to anon, authenticated;
grant update (especialidad, bio_corta, foto_perfil_url, fotos_trabajos)
  on public.barberos_perfil to authenticated;
grant select on public.barberos_liquidacion, public.clientes_membresia,
  public.citas_y_coworking, public.adicionales_pendientes,
  public.movimientos_caja, public.liquidaciones to authenticated;

revoke all on function public.dukes_rol_actual() from public, anon;
revoke all on function public.dukes_sede_actual() from public, anon;
revoke all on function public.dukes_admin_sede(text) from public, anon;
revoke all on function public.dukes_es_propietario_barbero(text) from public, anon;
revoke all on function public.dukes_barbero_puede_ver_cliente(uuid) from public, anon;
revoke all on function public.dukes_barbero_puede_ver_cita(text) from public, anon;
revoke all on function public.dukes_puede_subir_foto_barbero(text) from public, anon;
grant execute on function public.dukes_rol_actual(), public.dukes_sede_actual(),
  public.dukes_admin_sede(text), public.dukes_es_propietario_barbero(text),
  public.dukes_barbero_puede_ver_cliente(uuid), public.dukes_barbero_puede_ver_cita(text),
  public.dukes_puede_subir_foto_barbero(text) to authenticated;
grant execute on function public.dukes_admin_sede(text),
  public.dukes_es_propietario_barbero(text) to anon;

revoke all on function public.dukes_crear_cliente_admin(uuid, text, text, text) from public, anon;
grant execute on function public.dukes_crear_cliente_admin(uuid, text, text, text) to authenticated;
revoke all on function public.anular_venta(text, text) from public, anon;
grant execute on function public.anular_venta(text, text) to authenticated;
revoke all on function public.ejecutar_liquidacion(text, text, text, text) from public, anon;
grant execute on function public.ejecutar_liquidacion(text, text, text, text) to authenticated;
revoke all on function public.acreditar_recarga_pse(uuid, bigint, text, text, text) from public, anon, authenticated;
grant execute on function public.acreditar_recarga_pse(uuid, bigint, text, text, text) to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'dukes-barberos',
  'dukes-barberos',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists dukes_fotos_lectura_publica on storage.objects;
create policy dukes_fotos_lectura_publica on storage.objects
for select to anon, authenticated
using (bucket_id = 'dukes-barberos');

drop policy if exists dukes_fotos_subida_autorizada on storage.objects;
create policy dukes_fotos_subida_autorizada on storage.objects
for insert to authenticated
with check (
  bucket_id = 'dukes-barberos'
  and public.dukes_puede_subir_foto_barbero(name)
);

drop policy if exists dukes_fotos_actualizacion_autorizada on storage.objects;
create policy dukes_fotos_actualizacion_autorizada on storage.objects
for update to authenticated
using (
  bucket_id = 'dukes-barberos'
  and public.dukes_puede_subir_foto_barbero(name)
)
with check (
  bucket_id = 'dukes-barberos'
  and public.dukes_puede_subir_foto_barbero(name)
);
