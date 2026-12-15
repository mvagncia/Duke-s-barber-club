# Duke's Barber Club

Aplicación local para reservas, atención, ventas y administración de Duke's Barber Club en Bogotá. La interfaz utiliza la identidad gris/carbón, Charis SIL y el logo `assets/dukeslogoeditable.svg`, con `assets/LOGO GRIS.png` como respaldo.

## Uso y roles

Abre `index.html` en un navegador moderno. La vista pública inicia en Reservas e incluye perfiles de barberos, tienda con carrito y mapa de sedes. El flujo de reserva pública es servicio, barbero, fecha/hora y datos de contacto; no muestra controles de coworking ni alquiler de equipos.

La vista pública de Cuenta de Cliente permite únicamente iniciar sesión. Las cuentas nuevas se crean desde Administración > Clientes; el alta conserva cualquier saldo, membresía e historial existente y no otorga permisos para modificar estos datos.

«Acceso Equipo» abre Administración/Recepción (contraseña inicial `admin2026`) o el espacio individual de cada barbero (PIN inicial `1111` para Andrés Jiménez, `2222` para David Arias y `3333` para Johan Bello). Administración puede cambiar estas credenciales. Barberos solo ven sus citas, notas y fotos de clientes; el teléfono del cliente se reserva a Administración. Su espacio también muestra el puesto, cartera en COP y herramientas profesionales del perfil. Los adicionales requieren aprobación administrativa.

Las credenciales locales separan las vistas, pero no protegen los datos contra quien inspeccione el navegador. Las cuentas de cliente derivan un hash local de contraseña, pero los datos y saldos siguen en `localStorage`; para autenticación, permisos y pagos seguros se requiere un backend, por ejemplo Supabase con políticas de acceso y una pasarela de pago.

## Catálogos y reglas

El catálogo oficial es CORTE B2 ($24.000, 30 min), CORTE M3 ($35.000, 45 min), CORTE H4 ($42.000, 60 min) y FULL EXPERIENCE ($75.000, 90 min). Los servicios liquidan 50/50; los productos mantienen una comisión fija por unidad. Los gastos se cubren con el neto de la barbería y no recortan la comisión ganada por los barberos.

Las carteras y cuentas se guardan en COP enteros y muestran saldo disponible, saldo bloqueado e historial tipado. Los barberos inician con $100.000 COP, el mínimo operativo es $1.000, los alquileres cuestan $5.000 (Kit Corte) y $10.000 (Kit Spa Facial), y la penalización SLA por cancelación con menos de dos horas es $10.000. Las recargas PSE son simulaciones locales y no procesan dinero real.

VIP Estándar, Silver y Gold aplica descuentos de 0%, 5% y 10%. Cada servicio completado suma un punto; diez puntos permiten canjear hasta $24.000 de descuento. La Cuenta de Cliente permite iniciar sesión con credenciales habilitadas por Administración, guardar una foto de perfil, recargar saldo mediante simulación PSE y consultar movimientos e historial. El cliente no puede editar su saldo ni su nivel VIP. Los descuentos no consumen el saldo monetario.

La tienda permite agregar productos al carrito y pagar con saldo COP o reservarlos para recoger y pagar en sede. Recepción registra el pago de pedidos pendientes desde Caja. La acción «Anular / reversar venta» requiere un motivo, conserva el movimiento original y registra una reversa auditada; también devuelve saldo o stock cuando corresponde y revierte puntos de servicios anulados.

Los kits de equipos solo se ofrecen a los barberos cuando sus unidades están disponibles para el horario. Los adicionales en silla se seleccionan de catálogos oficiales; Recepción debe aprobarlos antes de agregarlos al cobro. La aprobación descuenta en COP el 50% correspondiente de la cartera del barbero y solo entonces descuenta existencias de productos.

Los perfiles públicos de Andrés Jiménez, David Arias y Johan Bello muestran su especialidad, biografía, foto y calificación por estrellas. Cada perfil permite editar una foto y tres espacios de fotos de trabajos cargadas desde el dispositivo; las imágenes se comprimen en el navegador y no se admiten videos ni enlaces externos. El mapa muestra sedes con coordenadas editables en Administración y permite ordenarlas por cercanía cuando se autoriza la geolocalización.

La tienda es interna, con carrito, saldo COP o recogida en sede; no ofrece botones para solicitar productos por WhatsApp. Caja permite anular/reversar ventas con motivo obligatorio, conservando el movimiento original y su rastro de auditoría.

Las liquidaciones registran el ciclo de 8 o 15 días, periodo, importe, método de pago y referencia opcional. El comprobante histórico se conserva junto con el movimiento de salida de Caja; una reversa posterior a un pago ya liquidado se registra como ajuste pendiente.

## Datos y persistencia

El esquema v7 guarda datos con `sedeId: "bogota-principal"` en el `localStorage` del navegador. La migración desde esquemas anteriores conserva los datos compatibles y normaliza saldos y movimientos en COP. La carga inicial contiene seis citas, cuatro servicios, tres barberos, 11 productos de vitrina, ventas de ejemplo, clientes, carteras, cuentas VIP, inventario de puestos y máquinas.

«Reset datos» aparece solo en Administración y pide confirmación. Al aceptarlo, reemplaza citas, pedidos, ventas, saldos, movimientos, perfiles, puntos, existencias, configuración y credenciales por los datos de prueba actuales. No uses el reset si quieres conservar información local.

La sede inicial está en Bogotá y sus dirección/coordenadas pueden corregirse desde Administración. La ubicación precargada es de referencia; confirma la dirección exacta del local antes de usarla como indicación pública.

La persistencia del estado v7 pasa por [`src/storageAdapter.js`](./src/storageAdapter.js) y conserva `localStorage` como respaldo local. El estado aún no se sincroniza entre dispositivos: antes de activar la migración remota hay que integrar Supabase Auth y mapear el estado a tablas normalizadas protegidas por RLS. Consulta la [guía de Supabase](./supabase/README.md) y el [esquema SQL](./supabase/schema.sql).

Consulta el [Changelog](./CHANGELOG.md) para el hito documentado y el [checklist de migración a servidor](./checklist-migracion.md) para los datos y procesos que aún dependen de almacenamiento local.
