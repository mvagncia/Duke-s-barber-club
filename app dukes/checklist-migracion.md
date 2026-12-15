# Checklist de migración a servidor

Los siguientes datos y procesos hoy dependen de `localStorage` del navegador. Antes de usar la aplicación con varias personas o dispositivos, migrarlos a servicios de servidor y definir control de acceso, integridad, respaldo y auditoría.

Ya existe un esquema inicial y un adaptador en `supabase/` y `src/storageAdapter.js`. Estas tareas siguen pendientes hasta ejecutar el esquema en un proyecto real, integrar Supabase Auth y migrar los datos; configurar URL y clave pública por sí solo no completa la sincronización.

## Identidad, sesión y permisos

- [ ] Sustituir contraseña administrativa, PINes y autenticación local de clientes por autenticación gestionada en servidor.
- [ ] Implementar sesiones seguras, recuperación de credenciales, cierre/revocación de sesión y control de intentos.
- [ ] Aplicar autorización por rol y por `sedeId`; no confiar en ocultar vistas o botones del navegador.
- [ ] Definir políticas RLS para clientes, barberos y Administración: cada cliente accede solo a su cuenta; cada barbero solo a sus citas, notas y puesto; el teléfono queda restringido a Administración.
- [ ] Mantener la creación de cuentas restringida a Administración en el servidor, con auditoría y entrega segura de credenciales; la vista pública solo debe permitir iniciar sesión.

## Datos de negocio y concurrencia

- [ ] Migrar clientes, perfiles, citas, estados, notas técnicas, servicios, precios, sedes y referencias `sedeId`.
- [ ] Asegurar la disponibilidad de horarios y equipos con transacciones o bloqueos en servidor para evitar reservas simultáneas incompatibles.
- [ ] Migrar puestos, consumibles, máquinas, movimientos de inventario, reposiciones y reversiones con trazabilidad.
- [ ] Migrar la tienda, carrito, pedidos, control de stock, recogidas, ventas y anulaciones auditadas.
- [ ] Mantener historial de cambios, autor, fecha, motivo y referencia; evitar borrado destructivo de ventas y movimientos.

## Saldos, Caja y liquidaciones

- [ ] Migrar saldos disponibles/bloqueados, movimientos en COP, comisiones, solicitudes de adicionales y sus decisiones.
- [ ] Implementar actualizaciones monetarias atómicas para evitar saldos negativos, dobles cobros o comisiones duplicadas.
- [ ] Migrar transacciones de Caja, gastos, recargas, anulaciones, compensaciones y reversiones, conservando el historial auditable.
- [ ] Implementar ciclos de liquidación de 8 o 15 días en servidor, con comprobantes, referencias de pago y ajustes por reversas posteriores.
- [ ] Migrar reglas SLA: ventana de cancelación, penalización al barbero y compensación al cliente; validar elegibilidad y registrar ambos movimientos de forma atómica.
- [ ] Proteger los puntos y beneficios VIP contra acumulación o canje duplicado, y revertirlos al anular la operación correspondiente.

## Fotos y archivos

- [ ] Sacar las imágenes codificadas en `localStorage` y almacenarlas en un servicio de objetos privado o con acceso controlado.
- [ ] Conservar compresión, límites de tamaño y validación de tipo para fotos de perfil y los tres espacios de trabajos por barbero.
- [ ] Aplicar autorización de lectura/escritura, límites de almacenamiento, eliminación controlada y política de retención.
- [ ] Mantener el requisito de fotos estáticas; no habilitar videos ni enlaces externos en las galerías.

## Pagos y servicios externos

- [ ] Reemplazar la simulación PSE por integración con una pasarela real y verificación de pagos en servidor mediante callbacks/webhooks firmados.
- [ ] No acreditar saldo hasta verificar la confirmación del proveedor; hacer idempotentes los callbacks y las referencias de pago.
- [ ] Definir conciliación entre pasarela, recargas, Caja, pedidos, reembolsos y liquidaciones.
- [ ] Gestionar secretos de integración únicamente en el servidor; nunca incluir credenciales privadas en JavaScript del navegador.

## Operación, continuidad y transición

- [ ] Crear respaldos y restauración probada para datos, movimientos financieros y fotos.
- [ ] Diseñar migraciones repetibles desde las versiones existentes de `localStorage`, con validación, reporte de errores y opción de reversión.
- [ ] Evitar que el botón local de reset pueda borrar datos operativos; reemplazarlo por herramientas de desarrollo o una operación administrativa protegida.
- [ ] Definir monitoreo, registros de auditoría, alertas, retención y respuesta ante fallos de almacenamiento o pagos.
- [ ] Probar permisos y consistencia con varios usuarios concurrentes antes de retirar el almacenamiento local.
