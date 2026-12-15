(() => {
  "use strict";

  let supabaseClient = null;

  function getSupabaseClient() {
    const config = window.DUKES_SUPABASE_CONFIG;
    if (!config || (!config.url && !config.anonKey)) return null;
    if (!config.url || !config.anonKey) {
      throw new Error("Configura la URL y la clave pública de Supabase para usar la conexión remota.");
    }
    if (!window.supabase?.createClient) {
      throw new Error("Carga @supabase/supabase-js antes de activar la conexión de Supabase.");
    }
    if (!supabaseClient) {
      supabaseClient = window.supabase.createClient(config.url, config.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    }
    return supabaseClient;
  }

  async function getAuthenticatedClient() {
    const client = getSupabaseClient();
    if (!client) return null;
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session ? client : null;
  }

  function loadState({ key, fallbackKeys = [], isValid, migrate, seed, onError }) {
    try {
      let raw = localStorage.getItem(key);
      if (!raw) {
        for (const fallbackKey of fallbackKeys) {
          raw = localStorage.getItem(fallbackKey);
          if (raw) break;
        }
      }
      if (!raw) return seed();
      const parsed = JSON.parse(raw);
      if (!isValid(parsed)) throw new Error("La estructura de datos guardada no es válida.");
      return migrate(parsed);
    } catch (error) {
      onError?.(error);
      return seed();
    }
  }

  function saveState(state, { key, onError }) {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch (error) {
      onError?.(error);
      return false;
    }
  }

  function removeLegacyState(keys, onError) {
    try {
      keys.forEach(key => localStorage.removeItem(key));
      return true;
    } catch (error) {
      onError?.(error);
      return false;
    }
  }

  async function uploadBarberoFoto({ sedeId, barberoId, slot, dataUrl }) {
    const client = await getAuthenticatedClient();
    if (!client) return dataUrl;
    const config = window.DUKES_SUPABASE_CONFIG;
    const bucket = client.storage.from(config.barberPhotosBucket || "dukes-barberos");
    const objectPath = `${sedeId}/${barberoId}/${slot}.jpg`;
    const response = await fetch(dataUrl);
    if (!response.ok) throw new Error("No se pudo preparar la foto para subirla.");
    const file = await response.blob();
    const { error } = await bucket.upload(objectPath, file, {
      contentType: "image/jpeg",
      upsert: true,
      cacheControl: "3600"
    });
    if (error) throw error;
    return bucket.getPublicUrl(objectPath).data.publicUrl;
  }

  async function runAuditedOperation(rpcName, args, localFallback) {
    if (typeof localFallback !== "function") {
      throw new Error("No se configuró la operación local de respaldo.");
    }
    const client = await getAuthenticatedClient();
    if (!client) return localFallback();
    const { data, error } = await client.rpc(rpcName, args);
    if (error) throw error;
    return localFallback(data);
  }

  function anularVenta({ transactionId, reason, localFallback }) {
    return runAuditedOperation("anular_venta", {
      p_movimiento_id: transactionId,
      p_motivo: reason
    }, localFallback);
  }

  function ejecutarLiquidacion({ barberId, paymentMethod, reference, idempotencyKey, localFallback }) {
    return runAuditedOperation("ejecutar_liquidacion", {
      p_barbero_id: barberId,
      p_metodo_pago: paymentMethod,
      p_referencia: reference || null,
      p_idempotencia: idempotencyKey
    }, localFallback);
  }

  window.DukesStorageAdapter = Object.freeze({
    loadState,
    saveState,
    removeLegacyState,
    uploadBarberoFoto,
    anularVenta,
    ejecutarLiquidacion
  });
})();
