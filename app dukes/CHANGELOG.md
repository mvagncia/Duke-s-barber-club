# Changelog

## 2026-12-15 — Hito estable documentado

- Flujo público de reservas simplificado a servicio, barbero, fecha/hora y datos de contacto; no expone alquiler de puestos o maquinaria.
- Saldos, recargas, adicionales, penalizaciones SLA y liquidaciones periódicas de 8 o 15 días se expresan en pesos colombianos (COP).
- El teléfono de los clientes se reserva a Administración; la vista de barbero muestra nombre, foto y notas pertinentes.
- Perfiles de Andrés Jiménez, David Arias y Johan Bello con foto, biografía, calificación por estrellas y tres espacios para fotos de trabajos. No se admiten videos ni enlaces externos.
- Tienda interna con carrito y opción de pago con saldo o recogida en sede; sin botones de solicitud por WhatsApp.
- Mapa de sedes con coordenadas editables, geolocalización opcional y alternativa cuando el permiso no está disponible.
- Caja conserva ventas anuladas y registra la reversa con motivo para mantener auditoría.
- Datos operativos continúan en `localStorage`; las credenciales locales y las recargas PSE simuladas no equivalen a autorización ni procesamiento de pagos en servidor.
- Alta de clientes movida a Administración > Clientes. La vista pública ofrece únicamente el inicio de sesión para cuentas ya habilitadas; el alta interna conserva saldos y beneficios existentes.

## 2026-12-15 — Preparación de migración a Supabase

- Se agregó `supabase/schema.sql` con sede, perfiles, membresías, citas, adicionales, caja y liquidaciones; incluye catálogo oficial, índices por sede, RLS y operaciones auditadas.
- Se centralizó el acceso de la app a `localStorage` y las operaciones de fotos, reversas y liquidaciones en `src/storageAdapter.js`, con soporte local de respaldo.
- Se documentaron la configuración del cliente Supabase, el bucket de fotografías y el futuro webhook PSE. La sincronización del estado v7 todavía requiere integrar Supabase Auth y mapear los datos a las tablas normalizadas.
