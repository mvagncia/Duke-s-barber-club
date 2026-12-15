# Preparar Supabase

Esta carpeta contiene el primer esquema relacional de Duke's Barber Club y las políticas RLS iniciales. La aplicación sigue funcionando con su estado v7 en `localStorage`; ejecutar el SQL no copia automáticamente esos datos al proyecto Supabase.

## 1. Crear el proyecto y ejecutar el esquema

1. Crea un proyecto en Supabase y conserva la URL del proyecto y la clave pública (`anon` o `publishable`).
2. Abre **SQL Editor → New query** en el Dashboard.
3. Copia el contenido completo de [`schema.sql`](./schema.sql), ejecútalo y revisa que termine sin errores.
4. Comprueba en **Table Editor** las tablas y políticas. El esquema incluye la sede `bogota-principal` y los cuatro servicios oficiales con sus duraciones y precios.
5. Crea los usuarios en **Authentication**. Después, una función de servidor con privilegios controlados debe crear su fila en `perfiles`; para clientes se puede llamar `dukes_crear_cliente_admin` desde una sesión de Administración. Nunca des permisos de escritura al navegador para roles, saldos, adicionales, caja o liquidaciones.

Las políticas separan el teléfono en `clientes_membresia`, visible solo al propio cliente autenticado y a Administración de su sede. `perfiles` no contiene teléfono; un barbero puede consultar el perfil básico de clientes con una cita asignada. Caja y liquidaciones son de solo lectura para los roles autorizados y se modifican mediante RPC auditadas. Los movimientos de caja y liquidaciones no permiten `UPDATE` ni `DELETE`: una corrección debe agregarse como otro movimiento.

## 2. Bucket de fotografías

`schema.sql` crea el bucket público `dukes-barberos` con límite de 8 MB y tipos JPEG, PNG y WebP. Si prefieres crearlo desde el Dashboard, abre **Storage → New bucket** y utiliza ese mismo nombre y configuración. El bucket es público solo para lectura porque contiene fotos de perfil público y trabajos de barberos; no subas aquí fotos privadas de clientes.

Las políticas de Storage restringen la carga y sustitución a Administración de la sede o al barbero dueño de la carpeta. La ruta requerida es:

```text
<sede_id>/<barbero_id>/perfil.jpg
<sede_id>/<barbero_id>/trabajo-1.jpg
<sede_id>/<barbero_id>/trabajo-2.jpg
<sede_id>/<barbero_id>/trabajo-3.jpg
```

`barbero_id` debe ser el identificador de `barberos_perfil`; en la migración se conserva el identificador local cuando sea posible. La aplicación comprime a JPEG antes de llamar `uploadBarberoFoto`.

## 3. Conectar el cliente y el adaptador

El adaptador se carga desde `index.html` antes de `app.js`. Para habilitar el SDK en esta versión estática, carga `@supabase/supabase-js` y define la configuración antes de `src/storageAdapter.js`:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script>
  window.DUKES_SUPABASE_CONFIG = {
    url: "https://TU-PROYECTO.supabase.co",
    anonKey: "TU-CLAVE-PUBLICA",
    barberPhotosBucket: "dukes-barberos"
  };
</script>
```

La clave pública se puede usar en el navegador porque RLS es la barrera de seguridad. **Nunca** incluyas `service_role`, contraseñas de proveedores ni secretos de PSE en HTML o JavaScript.

`src/storageAdapter.js` centraliza `loadState`, `saveState`, `uploadBarberoFoto`, `anularVenta` y `ejecutarLiquidacion`. Sin configuración o sin una sesión Supabase autenticada, conserva el comportamiento local de `localStorage`. Con SDK y sesión Supabase, las fotos usan Storage y las anulaciones/liquidaciones llaman a las RPC correspondientes. La autenticación actual de la app todavía es local: integra Supabase Auth y mapea el estado v7 a estas tablas antes de habilitar operaciones remotas para el equipo.

`loadState` y `saveState` siguen leyendo/escribiendo el respaldo local completo. No suben el objeto v7 como JSON: contiene credenciales locales y datos de varios roles y no debe exponerse como un documento compartido. La sincronización multiusuario requiere un mapeador que lea/escriba las tablas normalizadas con la identidad Auth real y RLS; la configuración URL/clave, por sí sola, no completa esa migración.

Al migrar movimientos, conserva los IDs locales como texto cuando sea posible y transforma sus categorías (`service` → `servicio`, `product` → `producto`) antes de habilitar `anular_venta`. Las RPC requieren filas existentes y un perfil Auth con rol y sede correctos; no las actives contra una base vacía.

## 4. Webhook de PSE y recargas COP

El webhook no va en `app.js` ni en el navegador. Crea una **Supabase Edge Function** (por ejemplo, `pse-webhook`) y registra su URL en el panel del proveedor PSE. Guarda allí, como variables secretas, las credenciales privadas del proveedor y la clave `service_role`.

La función debe verificar firma y estado directamente con el proveedor, validar monto/moneda/referencia y llamar `acreditar_recarga_pse` solo después de confirmar el pago. Esa RPC, reservada a `service_role`, actualiza `clientes_membresia.saldo_disponible_cop` e inserta el movimiento `recarga` en `movimientos_caja` de forma atómica e idempotente por evento. No acredites saldo con el retorno del navegador ni antes de confirmar el pago. El esquema deja esas tablas protegidas para que el cliente no pueda autoeditar saldo.

## Tablas y siguientes migraciones

El esquema cubre `sedes`, `perfiles`, `barberos_perfil`, `clientes_membresia`, `citas_y_coworking`, `adicionales_pendientes`, `movimientos_caja` y `liquidaciones`, además de `catalogo_servicios` y `barberos_liquidacion` como soporte.

Inventario de puestos, máquinas, productos y pedidos, asignación de equipos, solicitudes y decisiones de adicionales, y movimientos de saldo VIP aún requieren tablas/RPC y migración. No des por terminada la migración del negocio hasta transferir esos datos y probar permisos con usuarios Auth reales de cliente, barbero y Administración.
