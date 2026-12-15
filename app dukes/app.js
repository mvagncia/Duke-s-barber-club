(() => {
  "use strict";

  const STORAGE_KEY = "dukes-barber-club-v7";
  const PREVIOUS_STORAGE_KEY = "dukes-barber-club-v6";
  const V5_STORAGE_KEY = "dukes-barber-club-v5";
  const OLDER_STORAGE_KEY = "dukes-barber-club-v4";
  const V3_STORAGE_KEY = "dukes-barber-club-v3";
  const LEGACY_STORAGE_KEY = "dukes-barber-club-v2";
  const OLDEST_STORAGE_KEY = "dukes-barber-club-v1";
  const BRANCH_ID = "bogota-principal";
  const LEGACY_TOKEN_VALUE_COP = 1000;
  const MIN_BARBER_BALANCE_COP = 1000;
  const LATE_CANCELLATION_WINDOW_MINUTES = 120;
  const LATE_CANCELLATION_FEE_COP = 10000;
  const STORE_PICKUP_LOCATION = "Bogotá, Colombia (dirección por confirmar)";
  const workspaceUses = [
    { id: "barber-service", label: "Servicio Barbería" },
    { id: "content-creation", label: "Creación de Contenido" },
    { id: "consulting", label: "Asesoría" }
  ];
  const equipmentRentalKits = [
    {
      id: "cutting-kit",
      name: "Kit Corte",
      costCop: 5000,
      requirements: { clipper: 1, trimmer: 1, "hair-dryer": 1 }
    },
    {
      id: "facial-spa-kit",
      name: "Kit Spa Facial",
      costCop: 10000,
      requirements: { "ozone-steamer": 1, "led-mask": 1, "ultrasonic-spatula": 1 }
    }
  ];
  const membershipTiers = [
    { id: "standard", label: "Estándar", discount: 0 },
    { id: "silver", label: "VIP Silver", discount: 0.05 },
    { id: "gold", label: "VIP Gold", discount: 0.1 }
  ];
  const BUSINESS_OPEN = 9 * 60;
  const BUSINESS_CLOSE = 20 * 60;
  const COMMISSION_RATE = 0.5;
  const services = [
    { id: "b2", name: "CORTE B2", duration: 30, price: 24000, detail: "Corte, Parche para ojeras." },
    { id: "m3", name: "CORTE M3", duration: 45, price: 35000, detail: "Corte, Perfilación de cejas y/o barba con vapor ozono, Mascarilla puntos negros." },
    { id: "h4", name: "CORTE H4", duration: 60, price: 42000, detail: "Corte, Perfilación, Vapor, Exfoliante, Masaje ocular." },
    { id: "full", name: "FULL EXPERIENCE", duration: 90, price: 75000, detail: "Corte, Perfilación, Vapor, Masaje corporal, Limpieza facial profunda, Espátula ultrasónica, Puntos negros, Parche ojeras, Masaje ocular, Máscara de luz rejuvenecedora, Crema humectante." }
  ];
  const defaultBarbers = [
    { id: "barber-1", name: "Andrés Jiménez", specialty: "CORTE & ESTILO", bioCorta: "Cortes precisos, fades limpios y asesoría de estilo personalizada.", commission: 0.5, rating: 0 },
    { id: "barber-2", name: "David Arias", specialty: "BARBA & PRECISIÓN", bioCorta: "Especialista en perfilación de barba y acabados con detalle.", commission: 0.5, rating: 0 },
    { id: "barber-3", name: "Johan Bello", specialty: "CLÁSICO & MODERNO", bioCorta: "Técnica clásica y tendencias actuales para un estilo propio.", commission: 0.5, rating: 0 }
  ];
  const emptyPortfolio = () => [null, null, null];
  const defaultSettlementCycle = "semanal_8d";
  const inventoryItems = [
    { id: "wax", name: "Cera", kind: "consumible", initial: 2 },
    { id: "gel", name: "Gel", kind: "consumible", initial: 1 },
    { id: "perfume", name: "Perfume", kind: "consumible", initial: 1 },
    { id: "guardian", name: "Guardian", kind: "consumible", initial: 1 },
    { id: "disinfectant", name: "Desinfectante", kind: "consumible", initial: 1 },
    { id: "spray", name: "Spray", kind: "consumible", initial: 1 },
    { id: "texturizing-talc", name: "Talco texturizador", kind: "consumible", initial: 1 },
    { id: "face-soap", name: "Jabón facial", kind: "consumible", initial: 1 },
    { id: "scissor-holder", name: "Porta tijeras", kind: "herramienta", initial: 1 },
    { id: "neck-strip-holder", name: "Porta cuellos", kind: "herramienta", initial: 1 },
    { id: "spatula", name: "Espátula", kind: "herramienta", initial: 1 }
  ];
  const productDefaults = [
    { id: "wax-green", name: "Cera Verde", price: 30000, commission: 5000, stock: null },
    { id: "wax-red", name: "Cera Roja", price: 30000, commission: 5000, stock: null },
    { id: "wax-general", name: "Ceras (general)", price: 35000, commission: 5000, stock: 11 },
    { id: "shampoo", name: "Shampoo", price: 38000, commission: 5000, stock: 9 },
    { id: "shampoo-minoxidil", name: "Shampoo Minoxidil", price: 45000, commission: 5000, stock: 3 },
    { id: "minoxidil", name: "Minoxidil", price: 45000, commission: 5000, stock: 3 },
    { id: "beard-oil", name: "Aceite de barba", price: 26000, commission: 3000, stock: 2 },
    { id: "beard-pomade", name: "Pomada de barba", price: 35000, commission: 5000, stock: 3 },
    { id: "dermaroller", name: "Dermaroller", price: 23000, commission: 3000, stock: 3 },
    { id: "face-cream", name: "Crema facial", price: 40000, commission: 5000, stock: 2 },
    { id: "exfoliant", name: "Exfoliante", price: 40000, commission: 5000, stock: 1 }
  ];
  const equipmentDefaults = [
    { id: "clipper", name: "Máquina de corte", quantity: 3 },
    { id: "trimmer", name: "Patillera", quantity: 3 },
    { id: "manual-massager", name: "Masajeador manual", quantity: 3 },
    { id: "massage-glasses", name: "Gafas de masaje", quantity: 3 },
    { id: "neck-massager", name: "Masajeador de cuello", quantity: 2 },
    { id: "led-mask", name: "Máscara LED", quantity: 1 },
    { id: "head-massager", name: "Masajeador de cabeza", quantity: 2 },
    { id: "facial-brush", name: "Cepillo facial", quantity: 2 },
    { id: "ultrasonic-spatula", name: "Espátula ultrasónica", quantity: 2 },
    { id: "ozone-steamer", name: "Vapor ozono", quantity: 1 },
    { id: "blower", name: "Sopladora", quantity: 3 },
    { id: "hair-dryer", name: "Secador", quantity: 2 }
  ];
  const serviceConsumptionKeys = ["b2", "m3", "h4", "full", "additional"];
  const paymentMethods = [
    { value: "Efectivo", label: "Efectivo" },
    { value: "Nequi", label: "Nequi" },
    { value: "Daviplata", label: "Daviplata" },
    { value: "Tarjeta", label: "Tarjeta" },
    { value: "Saldo COP", label: "Saldo COP" }
  ];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const state = loadState();
  const session = { role: "client", barberId: null };
  let agendaDate = todayKey();
  let selectedClientKey = null;
  let selectedStationBarberId = "barber-1";
  let toastTimer = 0;
  let storageWarningShown = false;
  const booking = {
    serviceId: null,
    barberChoice: null,
    barberId: null,
    date: todayKey(),
    time: null
  };
  let authenticatedClientPhone = null;
  let vipLookupPhone = "";
  let branchOrigin = null;
  let branchLocationStatus = "";

  function todayKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function atLocalTime(date, time) {
    return new Date(`${date}T${time}:00`);
  }

  function localTimestamp(date, time) {
    return atLocalTime(date, time).toISOString();
  }

  function normalizePhone(phone) {
    return String(phone || "").replace(/\D/g, "");
  }

  function clientKey(phone, fallbackId) {
    return normalizePhone(phone) || `sin-telefono-${fallbackId}`;
  }

  function membershipKey(phone) {
    const normalized = normalizePhone(phone);
    return normalized.length === 12 && normalized.startsWith("57") ? normalized.slice(2) : normalized;
  }

  function formatMoney(value) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(Number(value) || 0);
  }

  function formatShortDate(date) {
    const [year, month, day] = date.split("-").map(Number);
    return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", year: "numeric" })
      .format(new Date(year, month - 1, day));
  }

  function formatLongDate(date) {
    const [year, month, day] = date.split("-").map(Number);
    const formatted = new Intl.DateTimeFormat("es-CO", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    }).format(new Date(year, month - 1, day));
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }

  function formatTime(time) {
    const [hours, minutes] = time.split(":").map(Number);
    const suffix = hours >= 12 ? "PM" : "AM";
    return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
  }

  function minutesFromTime(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  }

  function timeFromMinutes(minutes) {
    return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  }

  function durationLabel(duration) {
    return `${duration} min`;
  }

  function formatStars(rating) {
    const stars = Math.min(5, Math.max(0, Number(rating) || 0));
    return `${"★".repeat(stars)}${"☆".repeat(5 - stars)}`;
  }

  function getService(id) {
    const service = services.find(item => item.id === id);
    return service ? { ...service, price: state.servicePrices?.[id] || service.price } : undefined;
  }

  function getServices() {
    return services.map(service => getService(service.id));
  }

  function getBarber(id) {
    return state.barbers.find(barber => barber.id === id);
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function safeImageData(value) {
    return typeof value === "string" && /^data:image\/(?:jpeg|png|webp);base64,/i.test(value) ? value : null;
  }

  function normalizeBarber(base, existing = {}) {
    const cycle = ["semanal_8d", "quincenal_15d"].includes(existing.cicloLiquidacion)
      ? existing.cicloLiquidacion
      : defaultSettlementCycle;
    const photos = Array.isArray(existing.fotosTrabajos) ? existing.fotosTrabajos : [];
    return {
      ...base,
      specialty: String(existing.specialty || base.specialty).slice(0, 80),
      bioCorta: String(existing.bioCorta || base.bioCorta).slice(0, 180),
      fotoPerfil: safeImageData(existing.fotoPerfil),
      fotosTrabajos: Array.from({ length: 3 }, (_, index) => safeImageData(photos[index])),
      cicloLiquidacion: cycle,
      saldoOperativoCop: Number.isSafeInteger(existing.saldoOperativoCop) && existing.saldoOperativoCop >= 0
        ? existing.saldoOperativoCop
        : 100000,
      porLiquidarCop: Number.isSafeInteger(existing.porLiquidarCop) && existing.porLiquidarCop >= 0
        ? existing.porLiquidarCop
        : 0,
      ajustePendienteCop: Number.isSafeInteger(existing.ajustePendienteCop) ? existing.ajustePendienteCop : 0,
      inicioCicloLiquidacion: typeof existing.inicioCicloLiquidacion === "string"
        ? existing.inicioCicloLiquidacion
        : new Date().toISOString(),
      liquidaciones: Array.isArray(existing.liquidaciones) ? existing.liquidaciones : [],
      sedeId: existing.sedeId || BRANCH_ID
    };
  }

  function transactionCommission(transaction) {
    if (Number.isSafeInteger(transaction.commissionAmount)) return transaction.commissionAmount;
    if (transaction.category === "product") {
      return Number.isSafeInteger(transaction.unitCommission)
        ? transaction.unitCommission * Math.max(1, Number(transaction.quantity) || 1)
        : 0;
    }
    return Math.round((Number(transaction.amount) || 0) * COMMISSION_RATE);
  }

  function accrueBarberCommission(barberId, amountCop) {
    const barber = getBarber(barberId);
    if (!barber || !Number.isSafeInteger(amountCop) || amountCop < 0 ||
        !Number.isSafeInteger((barber.porLiquidarCop || 0) + amountCop)) return false;
    barber.porLiquidarCop = (barber.porLiquidarCop || 0) + amountCop;
    return true;
  }

  function settlementCycleDays(cycle) {
    return cycle === "quincenal_15d" ? 15 : 8;
  }

  function toLegacyCop(value) {
    return Math.round((Number(value) || 0) * LEGACY_TOKEN_VALUE_COP);
  }

  function createBarberWallets() {
    return Object.fromEntries(defaultBarbers.map(barber => [barber.id, {
      saldoDisponibleCop: 100000,
      saldoBloqueadoCop: 0,
      sedeId: BRANCH_ID,
      movements: [{ id: `seed-balance-${barber.id}`, type: "recarga_admin", amountCop: 100000, direction: "credit", label: "Saldo inicial de prueba", date: new Date().toISOString(), sedeId: BRANCH_ID }]
    }]));
  }

  function getBarberWallet(barberId) {
    return state.barberWallets[barberId];
  }

  function getClientAccount(phone, create = false) {
    const key = membershipKey(phone);
    if (!key) return null;
    if (!state.clientAccounts[key] && create) {
      state.clientAccounts[key] = {
        phone: key,
        name: "",
        tier: "standard",
        saldoDisponibleCop: 0,
        saldoBloqueadoCop: 0,
        loyaltyPoints: 0,
        photoDataUrl: "",
        passwordSalt: "",
        passwordHash: "",
        movements: [],
        sedeId: BRANCH_ID
      };
    }
    return state.clientAccounts[key] || null;
  }

  function recordMoneyMovement(account, type, amountCop, label, referenceId = null, direction = "") {
    const amount = Number(amountCop);
    const incoming = ["recarga_admin", "recarga_pse_sim", "compensacion_sla"].includes(type) ||
      (type === "anulacion" && direction === "credit");
    const outgoing = ["consumo_servicio", "consumo_producto", "comision_adicional_50", "penalizacion_sla"].includes(type) ||
      (type === "anulacion" && direction === "debit");
    if (!account || !Number.isSafeInteger(amount) || amount <= 0 ||
        !["recarga_admin", "recarga_pse_sim", "consumo_servicio", "consumo_producto", "descuento_vip",
          "comision_adicional_50", "penalizacion_sla", "compensacion_sla", "anulacion"].includes(type)) return false;
    const balance = Number(account.saldoDisponibleCop);
    if (!Number.isSafeInteger(balance) || balance < 0 ||
        (outgoing && balance < amount) ||
        (incoming && !Number.isSafeInteger(balance + amount))) return false;
    if (incoming) account.saldoDisponibleCop += amount;
    if (outgoing) account.saldoDisponibleCop -= amount;
    const barberEntry = Object.entries(state.barberWallets || {}).find(([, wallet]) => wallet === account);
    if (barberEntry) {
      const barber = getBarber(barberEntry[0]);
      if (barber) barber.saldoOperativoCop = account.saldoDisponibleCop;
    }
    account.movements = Array.isArray(account.movements) ? account.movements : [];
    account.movements.unshift({
      id: uid("balance"),
      type,
      amountCop: amount,
      direction: direction || (incoming ? "credit" : outgoing ? "debit" : "info"),
      label,
      referenceId,
      date: new Date().toISOString(),
      sedeId: BRANCH_ID
    });
    return true;
  }

  function createMembershipSeed(appointments) {
    const silverPhone = membershipKey(appointments[0].phone);
    const goldPhone = membershipKey(appointments[1].phone);
    return {
      [silverPhone]: {
        phone: silverPhone,
        tier: "silver",
        saldoDisponibleCop: 30000,
        saldoBloqueadoCop: 0,
        loyaltyPoints: 0,
        photoDataUrl: "",
        passwordSalt: "",
        passwordHash: "",
        movements: [{ id: "seed-vip-silver", type: "recarga_admin", amountCop: 30000, direction: "credit", label: "Saldo VIP Silver de prueba", date: new Date().toISOString(), sedeId: BRANCH_ID }],
        sedeId: BRANCH_ID
      },
      [goldPhone]: {
        phone: goldPhone,
        tier: "gold",
        saldoDisponibleCop: 50000,
        saldoBloqueadoCop: 0,
        loyaltyPoints: 0,
        photoDataUrl: "",
        passwordSalt: "",
        passwordHash: "",
        movements: [{ id: "seed-vip-gold", type: "recarga_admin", amountCop: 50000, direction: "credit", label: "Saldo VIP Gold de prueba", date: new Date().toISOString(), sedeId: BRANCH_ID }],
        sedeId: BRANCH_ID
      }
    };
  }

  function createInventoryState() {
    const stations = {};
    defaultBarbers.forEach(barber => {
      stations[barber.id] = Object.fromEntries(inventoryItems.map(item => [item.id, item.initial]));
    });
    const consumption = {};
    serviceConsumptionKeys.forEach(serviceId => {
      consumption[serviceId] = Object.fromEntries(
        inventoryItems.filter(item => item.kind === "consumible").map(item => [item.id, 0])
      );
    });
    const equipment = equipmentDefaults.flatMap(definition =>
      Array.from({ length: definition.quantity }, (_, index) => ({
        id: `${definition.id}-${index + 1}`,
        name: definition.name,
        equipmentType: definition.id,
        status: "operational",
        barberId: null,
        notes: "",
        sedeId: BRANCH_ID
      }))
    );
    return {
      sedeId: BRANCH_ID,
      products: productDefaults.map(product => ({ ...product, sedeId: BRANCH_ID })),
      stations,
      consumption,
      equipment,
      movements: []
    };
  }

  function defaultAccessSettings() {
    return {
      adminPassword: "admin2026",
      barberPins: {
        "barber-1": "1111",
        "barber-2": "2222",
        "barber-3": "3333"
      }
    };
  }

  function createSeedProductSales(date) {
    const sales = [
      { date, time: "18:00", productId: "wax-green", barberId: null },
      { date: "2026-12-01", time: "11:00", productId: "wax-green", barberId: null },
      { date: "2026-12-02", time: "12:00", productId: "wax-red", barberId: null },
      { date: "2026-12-03", time: "13:00", productId: "wax-red", barberId: "barber-3" },
      { date: "2026-12-10", time: "15:00", productId: "beard-oil", barberId: "barber-1" }
    ];
    return sales.map((sale, index) => {
      const product = productDefaults.find(item => item.id === sale.productId);
      return {
        id: `seed-product-sale-${index + 1}`,
        type: "income",
        category: "product",
        sedeId: BRANCH_ID,
        date: localTimestamp(sale.date, sale.time),
        label: product.name,
        amount: product.price,
        paymentMethod: "Sin especificar",
        barberId: sale.barberId,
        appointmentId: null,
        productId: product.id,
        quantity: 1,
        unitCommission: product.commission,
        commissionAmount: product.commission
      };
    });
  }

  function createSeedState() {
    const date = todayKey();
    const appointments = [
      { id: "seed-1", date, time: "09:00", serviceId: "b2", barberId: "barber-1", clientName: "Andrés Restrepo", phone: "300 481 2290", status: "completed", source: "Reserva", notes: "" },
      { id: "seed-2", date, time: "10:00", serviceId: "m3", barberId: "barber-2", clientName: "Mateo Giraldo", phone: "310 622 7841", status: "pending", source: "Reserva", notes: "" },
      { id: "seed-3", date, time: "11:30", serviceId: "h4", barberId: "barber-3", clientName: "Santiago Vélez", phone: "315 209 6438", status: "chair", source: "Llegó sin reserva", notes: "" },
      { id: "seed-4", date, time: "13:00", serviceId: "b2", barberId: "barber-3", clientName: "Juan Pablo Mora", phone: "301 447 5062", status: "pending", source: "Reserva", notes: "" },
      { id: "seed-5", date, time: "15:00", serviceId: "full", barberId: "barber-1", clientName: "Nicolás Arango", phone: "304 590 1837", status: "completed", source: "Reserva", notes: "" },
      { id: "seed-6", date, time: "17:00", serviceId: "m3", barberId: "barber-2", clientName: "Felipe Castaño", phone: "320 744 9165", status: "pending", source: "Reserva", notes: "" }
    ].map(appointment => ({ ...appointment, sedeId: BRANCH_ID, workspaceUse: "barber-service", additions: [], additionRequests: [], equipmentIds: [] }));
    const clients = {};
    const clientAccounts = {};
    appointments.forEach(appointment => {
      clients[clientKey(appointment.phone, appointment.id)] = {
        name: appointment.clientName,
        phone: appointment.phone,
        notes: "",
        sedeId: BRANCH_ID
      };
      const key = membershipKey(appointment.phone);
      clientAccounts[key] = clientAccounts[key] || {
        phone: key,
        name: appointment.clientName,
        tier: "standard",
        saldoDisponibleCop: 0,
        saldoBloqueadoCop: 0,
        loyaltyPoints: 0,
        photoDataUrl: "",
        passwordSalt: "",
        passwordHash: "",
        movements: [],
        sedeId: BRANCH_ID
      };
      if (appointment.status === "completed") {
        appointment.loyaltyPointAwarded = true;
        clientAccounts[key].loyaltyPoints += 1;
      }
    });
    Object.entries(createMembershipSeed(appointments)).forEach(([key, account]) => {
      clientAccounts[key] = { ...clientAccounts[key], ...account, loyaltyPoints: clientAccounts[key]?.loyaltyPoints || 0 };
    });
    clients[clientKey(appointments[0].phone, appointments[0].id)].notes = "Fade medio con 0.5. Mantener textura arriba.";
    clients[clientKey(appointments[4].phone, appointments[4].id)].notes = "Barba cuadrada, degradado suave en patillas.";
    const transactions = [
      { id: "seed-move-1", type: "income", category: "service", date: localTimestamp(date, "09:30"), label: "CORTE B2", amount: 24000, paymentMethod: "Efectivo", barberId: "barber-1", appointmentId: "seed-1", sedeId: BRANCH_ID },
      { id: "seed-move-2", type: "expense", category: "expense", date: localTimestamp(date, "10:15"), label: "Insumos de barbería", amount: 12000, paymentMethod: "Efectivo", barberId: null, appointmentId: null, sedeId: BRANCH_ID },
      { id: "seed-move-3", type: "income", category: "service", date: localTimestamp(date, "16:30"), label: "FULL EXPERIENCE", amount: 75000, paymentMethod: "Nequi", barberId: "barber-1", appointmentId: "seed-5", sedeId: BRANCH_ID }
    ];
    transactions.push(...createSeedProductSales(date));
    transactions.forEach(transaction => {
      if (transaction.type === "income") transaction.commissionAmount = transactionCommission(transaction);
    });
    const barbers = defaultBarbers.map(barber => normalizeBarber(barber));
    barbers.forEach(barber => {
      barber.porLiquidarCop = transactions
        .filter(transaction => transaction.type === "income" && transaction.barberId === barber.id)
        .reduce((sum, transaction) => sum + transactionCommission(transaction), 0);
    });
    return {
      version: 7,
      sedeId: BRANCH_ID,
      barbers,
      appointments,
      workspaceReservations: [],
      storeOrders: [],
      branches: [{ id: BRANCH_ID, name: "Duke's Barber Club · Bogotá", address: STORE_PICKUP_LOCATION, latitude: 4.6194325, longitude: -74.1555294, sedeId: BRANCH_ID }],
      clients,
      barberWallets: createBarberWallets(),
      clientAccounts,
      transactions,
      inventory: createInventoryState(),
      storeCart: [],
      servicePrices: Object.fromEntries(services.map(service => [service.id, service.price])),
      access: defaultAccessSettings()
    };
  }

  function stripLegacyBalanceFields(value) {
    if (Array.isArray(value)) return value.map(stripLegacyBalanceFields);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value)
      .filter(([key]) => !["tokens", "tokenCost", "tokensRefunded"].includes(key))
      .map(([key, item]) => [key, stripLegacyBalanceFields(item)]));
  }

  function migrateState(parsed) {
    const migrated = { ...parsed, version: 7, sedeId: BRANCH_ID };
    migrated.barbers = defaultBarbers.map(barber => {
      const existing = parsed.barbers.find(item => item.id === barber.id) || {};
      return {
        ...normalizeBarber(barber, existing),
        rating: Number.isInteger(existing.rating) ? Math.min(5, Math.max(0, existing.rating)) : 0,
        sedeId: existing.sedeId || BRANCH_ID
      };
    });
    migrated.appointments = parsed.appointments.map(appointment => ({
      ...appointment,
      sedeId: appointment.sedeId || BRANCH_ID,
      workspaceUse: workspaceUses.some(item => item.id === appointment.workspaceUse) ? appointment.workspaceUse : "barber-service",
      equipmentKitId: typeof appointment.equipmentKitId === "string" ? appointment.equipmentKitId : "",
      equipmentIds: Array.isArray(appointment.equipmentIds) ? appointment.equipmentIds : [],
      additionRequests: Array.isArray(appointment.additionRequests)
        ? appointment.additionRequests.map(request => {
          const migratedRequest = {
            ...request,
            commissionCop: Number.isSafeInteger(request.commissionCop)
              ? request.commissionCop
              : toLegacyCop(request.tokenCost || 0),
            sedeId: request.sedeId || BRANCH_ID
          };
          delete migratedRequest.tokenCost;
          return migratedRequest;
        })
        : [],
      additions: Array.isArray(appointment.additions)
        ? appointment.additions.map(addition => {
          const migratedAddition = {
            ...addition,
            commissionCop: Number.isSafeInteger(addition.commissionCop)
              ? addition.commissionCop
              : toLegacyCop(addition.tokenCost || 0),
            sedeId: addition.sedeId || BRANCH_ID
          };
          delete migratedAddition.tokenCost;
          delete migratedAddition.tokensRefunded;
          return migratedAddition;
        })
        : [],
      inventoryApplied: Array.isArray(appointment.inventoryApplied)
        ? appointment.inventoryApplied.map(item => ({ ...item, sedeId: item.sedeId || BRANCH_ID }))
        : [],
      inventoryReverted: Boolean(appointment.inventoryReverted)
    }));
    migrated.transactions = parsed.transactions.map(transaction => {
      const migratedTransaction = {
        ...transaction,
        sedeId: transaction.sedeId || BRANCH_ID,
        category: transaction.category || (transaction.type === "expense" ? "expense" : "service")
      };
      if (migratedTransaction.type === "income") {
        migratedTransaction.commissionAmount = transactionCommission(migratedTransaction);
        if (migratedTransaction.reversedAt || migratedTransaction.status === "anulada") {
          migratedTransaction.status = "anulada";
        }
      }
      return migratedTransaction;
    });
    migrated.workspaceReservations = Array.isArray(parsed.workspaceReservations)
      ? parsed.workspaceReservations.map(reservation => {
        const migratedReservation = {
          ...reservation,
          amountCop: Number.isSafeInteger(reservation.amountCop) ? reservation.amountCop : toLegacyCop(reservation.tokenCost || 0),
          sedeId: reservation.sedeId || BRANCH_ID
        };
        delete migratedReservation.tokenCost;
        return migratedReservation;
      })
      : [];
    const validMovementTypes = ["recarga_admin", "recarga_pse_sim", "consumo_servicio", "consumo_producto",
      "descuento_vip", "comision_adicional_50", "penalizacion_sla", "compensacion_sla", "anulacion"];
    const migrateMovement = movement => {
      const oldLabel = String(movement?.label || "");
      let type = validMovementTypes.includes(movement?.type) ? movement.type : "";
      if (!type) {
        if (/pse/i.test(oldLabel)) type = "recarga_pse_sim";
        else if (/penalizaci[oó]n/i.test(oldLabel)) type = "penalizacion_sla";
        else if (/compensaci[oó]n/i.test(oldLabel)) type = "compensacion_sla";
        else if (/comisi[oó]n/i.test(oldLabel)) type = "comision_adicional_50";
        else if (/descuento vip/i.test(oldLabel)) type = "descuento_vip";
        else if (movement?.type === "debit") type = "consumo_servicio";
        else type = "recarga_admin";
      }
      const legacyAmount = Number(movement?.tokens ?? movement?.amount ?? 0);
      const amountCop = Number.isSafeInteger(Number(movement?.amountCop))
        ? Number(movement.amountCop)
        : toLegacyCop(legacyAmount);
      const result = { ...movement, type, amountCop, sedeId: movement?.sedeId || BRANCH_ID };
      delete result.tokens;
      delete result.amount;
      result.direction = movement?.direction || (["credit", "debit"].includes(movement?.type)
        ? movement.type
        : ["recarga_admin", "recarga_pse_sim", "compensacion_sla"].includes(type) ? "credit" : "debit");
      return result;
    };
    migrated.barberWallets = Object.fromEntries(defaultBarbers.map(barber => {
      const savedWallet = parsed.barberWallets?.[barber.id] || {};
      const rawBalance = savedWallet.saldoDisponibleCop != null
        ? Number(savedWallet.saldoDisponibleCop)
        : toLegacyCop(savedWallet.balance ?? savedWallet.tokens ?? 100);
      const balance = Number.isSafeInteger(rawBalance) && rawBalance >= 0 ? rawBalance : 100000;
      const movements = Array.isArray(savedWallet.movements) ? savedWallet.movements.map(migrateMovement) : [];
      return [barber.id, {
        saldoDisponibleCop: balance,
        saldoBloqueadoCop: Math.max(0, Number(savedWallet.saldoBloqueadoCop) || 0),
        sedeId: savedWallet.sedeId || BRANCH_ID,
        movements: movements.length ? movements : [{
          id: `migrated-balance-${barber.id}`,
          type: "recarga_admin",
          amountCop: balance,
          direction: "credit",
          label: "Saldo inicial de prueba",
          date: new Date().toISOString(),
          sedeId: BRANCH_ID
        }]
      }];
    }));
    const savedAccounts = parsed.clientAccounts && typeof parsed.clientAccounts === "object"
      ? Object.entries(parsed.clientAccounts)
      : Object.entries(parsed.clientMemberships && typeof parsed.clientMemberships === "object" ? parsed.clientMemberships : {});
    migrated.clientAccounts = {};
    Object.values(migrated.clients || {}).forEach(client => {
      const phone = membershipKey(client.phone);
      if (!phone) return;
      migrated.clientAccounts[phone] = {
        phone,
        name: client.name || "",
        tier: "standard",
        saldoDisponibleCop: 0,
        saldoBloqueadoCop: 0,
        loyaltyPoints: 0,
        photoDataUrl: "",
        passwordSalt: "",
        passwordHash: "",
        movements: [],
        sedeId: client.sedeId || BRANCH_ID
      };
    });
    savedAccounts.forEach(([key, account]) => {
      const phone = membershipKey(account?.phone || key);
      if (!phone) return;
      const previous = migrated.clientAccounts[phone] || {};
      const rawBalance = account?.saldoDisponibleCop != null
        ? Number(account.saldoDisponibleCop)
        : toLegacyCop(account?.balance ?? account?.tokens ?? 0);
      migrated.clientAccounts[phone] = {
        ...previous,
        phone,
        name: account?.name || previous.name || "",
        tier: membershipTiers.some(item => item.id === account?.tier) ? account.tier : "standard",
        saldoDisponibleCop: Number.isSafeInteger(rawBalance) && rawBalance >= 0 ? rawBalance : 0,
        saldoBloqueadoCop: Math.max(0, Number(account?.saldoBloqueadoCop) || 0),
        loyaltyPoints: Math.max(0, Number(account?.loyaltyPoints ?? account?.points) || 0),
        photoDataUrl: safeImageData(account?.photoDataUrl) || "",
        passwordSalt: typeof account?.passwordSalt === "string" ? account.passwordSalt : "",
        passwordHash: typeof account?.passwordHash === "string" ? account.passwordHash : "",
        movements: Array.isArray(account?.movements) ? account.movements.map(migrateMovement) : [],
        sedeId: account?.sedeId || BRANCH_ID
      };
    });
    migrated.appointments.forEach(appointment => {
      const phone = membershipKey(appointment.phone);
      const account = phone ? migrated.clientAccounts[phone] : null;
      const reversed = migrated.transactions.some(transaction =>
        transaction.type === "reversal" && transaction.appointmentId === appointment.id
      );
      if (appointment.status === "completed" && !appointment.loyaltyPointAwarded && !reversed && account) {
        account.loyaltyPoints += 1;
        appointment.loyaltyPointAwarded = true;
      }
    });
    delete migrated.clientMemberships;
    migrated.storeOrders = Array.isArray(parsed.storeOrders) ? parsed.storeOrders : [];
    migrated.storeCart = Array.isArray(parsed.storeCart)
      ? parsed.storeCart.filter(item => item && typeof item.productId === "string" && Number.isSafeInteger(item.quantity) && item.quantity > 0)
      : [];
    migrated.branches = Array.isArray(parsed.branches) && parsed.branches.length
      ? parsed.branches.map(branch => ({
        ...branch,
        address: branch.address === "Transversal 78D #10A-18, Castilla, Bogotá, Colombia"
          ? STORE_PICKUP_LOCATION
          : branch.address,
        latitude: Number.isFinite(Number(branch.latitude)) ? Number(branch.latitude) : 4.6194325,
        longitude: Number.isFinite(Number(branch.longitude)) ? Number(branch.longitude) : -74.1555294,
        sedeId: branch.sedeId || BRANCH_ID
      }))
      : [{ id: BRANCH_ID, name: "Duke's Barber Club · Bogotá", address: STORE_PICKUP_LOCATION, latitude: 4.6194325, longitude: -74.1555294, sedeId: BRANCH_ID }];
    const savedPrices = parsed.servicePrices && typeof parsed.servicePrices === "object" ? parsed.servicePrices : {};
    migrated.servicePrices = Object.fromEntries(services.map(service => {
      const price = Number(savedPrices[service.id]);
      return [service.id, Number.isSafeInteger(price) && price > 0 ? price : service.price];
    }));
    if (!migrated.inventory || typeof migrated.inventory !== "object") {
      migrated.inventory = createInventoryState();
      if (!migrated.transactions.some(transaction => transaction.category === "product")) {
        migrated.transactions.push(...createSeedProductSales(todayKey()));
      }
    }
    migrated.inventory.sedeId = migrated.inventory.sedeId || BRANCH_ID;
    migrated.inventory.movements = Array.isArray(migrated.inventory.movements)
      ? migrated.inventory.movements.map(movement => ({ ...movement, sedeId: movement.sedeId || BRANCH_ID }))
      : [];
    migrated.inventory.products = (Array.isArray(migrated.inventory.products) ? migrated.inventory.products : productDefaults)
      .map(product => ({ ...product, sedeId: product.sedeId || BRANCH_ID }));
    migrated.clients = Object.fromEntries(Object.entries(parsed.clients || {}).map(([key, client]) => [
      key,
      { ...client, sedeId: client.sedeId || BRANCH_ID }
    ]));
    const existingEquipment = Array.isArray(migrated.inventory.equipment) ? migrated.inventory.equipment : [];
    migrated.inventory.equipment = existingEquipment.map(item => {
      const definition = equipmentDefaults.find(candidate => item.id.startsWith(`${candidate.id}-`));
      return { ...item, equipmentType: item.equipmentType || definition?.id || "", sedeId: item.sedeId || BRANCH_ID };
    });
    const presentEquipmentTypes = new Set(migrated.inventory.equipment.map(item => item.equipmentType));
    equipmentDefaults.filter(definition => !presentEquipmentTypes.has(definition.id)).forEach(definition => {
      Array.from({ length: definition.quantity }, (_, index) => {
        migrated.inventory.equipment.push({
          id: `${definition.id}-${index + 1}`,
          name: definition.name,
          equipmentType: definition.id,
          status: "operational",
          barberId: null,
          notes: "",
          sedeId: BRANCH_ID
        });
      });
    });
    const defaults = defaultAccessSettings();
    const savedAccess = parsed.access && typeof parsed.access === "object" ? parsed.access : {};
    const savedPins = savedAccess.barberPins && typeof savedAccess.barberPins === "object" ? savedAccess.barberPins : {};
    migrated.access = {
      adminPassword: typeof savedAccess.adminPassword === "string" && savedAccess.adminPassword.length >= 6
        ? savedAccess.adminPassword
        : defaults.adminPassword,
      barberPins: Object.fromEntries(defaultBarbers.map(barber => [
        barber.id,
        typeof savedPins[barber.id] === "string" && /^\d{4}$/.test(savedPins[barber.id])
          ? savedPins[barber.id]
          : defaults.barberPins[barber.id]
      ]))
    };
    migrated.barbers.forEach(barber => {
      const wallet = migrated.barberWallets[barber.id];
      barber.saldoOperativoCop = wallet?.saldoDisponibleCop || 0;
      if (!Number.isSafeInteger(parsed.barbers.find(item => item.id === barber.id)?.porLiquidarCop)) {
        const reversedIds = new Set(migrated.transactions
          .filter(transaction => transaction.type === "reversal")
          .map(transaction => transaction.originalTransactionId));
        barber.porLiquidarCop = migrated.transactions
          .filter(transaction => transaction.type === "income" && transaction.barberId === barber.id &&
            !transaction.liquidationId && !reversedIds.has(transaction.id))
          .reduce((sum, transaction) => sum + transactionCommission(transaction), 0);
      }
    });
    return stripLegacyBalanceFields(migrated);
  }

  function loadState() {
    return window.DukesStorageAdapter.loadState({
      key: STORAGE_KEY,
      fallbackKeys: [
        PREVIOUS_STORAGE_KEY,
        V5_STORAGE_KEY,
        OLDER_STORAGE_KEY,
        V3_STORAGE_KEY,
        LEGACY_STORAGE_KEY,
        OLDEST_STORAGE_KEY
      ],
      isValid: parsed => parsed && [1, 2, 3, 4, 5, 6, 7].includes(parsed.version) &&
        Array.isArray(parsed.appointments) && Array.isArray(parsed.barbers) &&
        Array.isArray(parsed.transactions) && parsed.clients && typeof parsed.clients === "object",
      migrate: migrateState,
      seed: createSeedState,
      onError: error => console.error("No se pudieron cargar los datos guardados de Duke's Barber Club.", error)
    });
  }

  function saveState() {
    const saved = window.DukesStorageAdapter.saveState(state, {
      key: STORAGE_KEY,
      onError: error => {
        console.error("No se pudieron guardar los cambios en el navegador.", error);
        if (!storageWarningShown) {
          notify("No se pudieron guardar los cambios en este navegador.", true);
          storageWarningShown = true;
        }
      }
    });
    if (saved) {
      storageWarningShown = false;
    }
    return saved;
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function attachLogoFallback(image) {
    if (!image) return;
    image.addEventListener("error", () => {
      if (image.dataset.fallbackAttempted) return;
      image.dataset.fallbackAttempted = "true";
      image.src = image.dataset.logoFallback;
    });
  }

  function notify(message, error = false) {
    const region = $("#toast-region");
    const toast = document.createElement("div");
    toast.className = `toast${error ? " error" : ""}`;
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3700);
  }

  function getEquipmentType(item) {
    if (item.equipmentType) return item.equipmentType;
    return equipmentDefaults.find(definition => item.id.startsWith(`${definition.id}-`))?.id || "";
  }

  function overlaps(time, duration, otherTime, otherDuration) {
    const start = minutesFromTime(time);
    const otherStart = minutesFromTime(otherTime);
    return start < otherStart + otherDuration && otherStart < start + duration;
  }

  function isEquipmentAvailable(equipmentId, date, time, duration) {
    const equipment = state.inventory.equipment.find(item => item.id === equipmentId);
    if (!equipment || equipment.status !== "operational" || equipment.barberId) return false;
    const appointmentConflict = state.appointments.some(appointment =>
      appointment.date === date &&
      appointment.status !== "cancelled" &&
      (appointment.equipmentIds || []).includes(equipmentId) &&
      overlaps(time, duration, appointment.time, getService(appointment.serviceId)?.duration || 0)
    );
    if (appointmentConflict) return false;
    return !state.workspaceReservations.some(reservation =>
      reservation.date === date &&
      reservation.status !== "cancelled" &&
      (reservation.equipmentIds || []).includes(equipmentId) &&
      overlaps(time, duration, reservation.time, reservation.duration)
    );
  }

  function getEquipmentKitIds(kitId, date, time, duration) {
    const kit = equipmentRentalKits.find(item => item.id === kitId);
    if (!kit) return [];
    const selected = [];
    for (const [type, quantity] of Object.entries(kit.requirements)) {
      const available = state.inventory.equipment
        .filter(item => getEquipmentType(item) === type && isEquipmentAvailable(item.id, date, time, duration))
        .slice(0, quantity);
      if (available.length < quantity) return [];
      selected.push(...available.map(item => item.id));
    }
    return selected;
  }

  function isAvailable(barberId, date, time, duration, exceptId = null) {
    const start = minutesFromTime(time);
    const end = start + duration;
    if (start < BUSINESS_OPEN || end > BUSINESS_CLOSE) return false;
    const appointmentConflict = state.appointments.some(appointment => {
      if (appointment.id === exceptId || appointment.date !== date || appointment.barberId !== barberId ||
          appointment.status === "cancelled") return false;
      const service = getService(appointment.serviceId);
      if (!service) return false;
      const otherStart = minutesFromTime(appointment.time);
      const otherEnd = otherStart + service.duration;
      return start < otherEnd && otherStart < end;
    });
    if (appointmentConflict) return false;
    return !state.workspaceReservations.some(reservation =>
      reservation.date === date && reservation.barberId === barberId && reservation.status !== "cancelled" &&
      overlaps(time, duration, reservation.time, reservation.duration)
    );
  }

  function availableBarberIds(choice, date, time, duration, equipmentKitId = "") {
    const candidates = choice === "any" ? state.barbers : state.barbers.filter(barber => barber.id === choice);
    return candidates.filter(barber => isAvailable(barber.id, date, time, duration) &&
      (!equipmentKitId || getEquipmentKitIds(equipmentKitId, date, time, duration).length > 0)
    ).map(barber => barber.id);
  }

  function getBookableTimes(serviceId, barberChoice, date, equipmentKitId = "") {
    const service = getService(serviceId);
    if (!service || !barberChoice) return [];
    const now = new Date();
    const earliest = date === todayKey() ? now.getHours() * 60 + now.getMinutes() : BUSINESS_OPEN;
    const times = [];
    for (let minute = BUSINESS_OPEN; minute + service.duration <= BUSINESS_CLOSE; minute += 15) {
      const time = timeFromMinutes(minute);
      if (minute < earliest || !availableBarberIds(barberChoice, date, time, service.duration, equipmentKitId).length) continue;
      times.push(time);
    }
    return times;
  }

  function renderBookingOptions() {
    $("#service-grid").innerHTML = getServices().map(service => `
      <button type="button" class="service-option${booking.serviceId === service.id ? " selected" : ""}" data-service-id="${service.id}" aria-pressed="${booking.serviceId === service.id}">
        <span class="service-option-info"><span class="service-option-name">${escapeHtml(service.name)}</span><span class="service-option-meta">${durationLabel(service.duration)} · ${escapeHtml(service.detail)}</span></span>
        <span class="service-option-price">${formatMoney(service.price)}</span>
      </button>`).join("");
    const barberButtons = [
      `<button type="button" class="barber-option${booking.barberChoice === "any" ? " selected" : ""}" data-barber-id="any" aria-pressed="${booking.barberChoice === "any"}"><span class="barber-option-icon">✳</span> Cualquier disponible</button>`,
      ...state.barbers.map((barber, index) => `<button type="button" class="barber-option${booking.barberChoice === barber.id ? " selected" : ""}" data-barber-id="${escapeHtml(barber.id)}" aria-pressed="${booking.barberChoice === barber.id}"><span class="barber-option-icon">0${index + 1}</span><span class="barber-option-details"><span>${escapeHtml(barber.name)}</span><span class="barber-option-rating" aria-label="${barber.rating || 0} de 5 estrellas">${formatStars(barber.rating)}</span></span></button>`)
    ];
    $("#booking-barbers").innerHTML = barberButtons.join("");
    renderBarberProfiles();
    renderTimeSlots();
    renderBookingVipStatus();
  }

  function renderBarberProfiles() {
    $("#barber-profiles").innerHTML = state.barbers.map(barber => `
      <article class="barber-profile-card">
        ${barber.fotoPerfil
          ? `<img class="barber-profile-photo" src="${escapeHtml(barber.fotoPerfil)}" alt="Foto de ${escapeHtml(barber.name)}">`
          : `<div class="barber-profile-monogram" aria-hidden="true">${escapeHtml(barber.name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase())}</div>`}
        <h3>${escapeHtml(barber.name)}</h3>
        <p>${escapeHtml(barber.specialty)}</p>
        <p class="barber-profile-bio">${escapeHtml(barber.bioCorta || "")}</p>
        <div class="barber-profile-rating" aria-label="${barber.rating ? `${barber.rating} de 5 estrellas` : "Sin calificar"}">${formatStars(barber.rating)}</div>
        <span>${barber.rating ? `${barber.rating}/5` : "Sin calificar"}</span>
        ${barber.fotosTrabajos?.some(Boolean) ? `<div class="barber-work-gallery">${barber.fotosTrabajos.map((photo, index) => photo
          ? `<img src="${escapeHtml(photo)}" alt="Trabajo ${index + 1} de ${escapeHtml(barber.name)}">`
          : "").join("")}</div>` : ""}
      </article>
    `).join("");
  }

  function renderBarberProfileEditor(barber, target) {
    if (!barber || !target) return;
    const photos = Array.isArray(barber.fotosTrabajos) ? barber.fotosTrabajos : emptyPortfolio();
    target.innerHTML = `<form class="barber-profile-edit-form" data-barber-profile-form="${escapeHtml(barber.id)}">
      <div class="profile-edit-header">${barber.fotoPerfil
        ? `<img class="barber-profile-photo" src="${escapeHtml(barber.fotoPerfil)}" alt="Foto de ${escapeHtml(barber.name)}">`
        : `<span class="barber-profile-monogram">${escapeHtml(barber.name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase())}</span>`}
        <label>FOTO DE PERFIL<input type="file" accept="image/*" data-barber-photo="${escapeHtml(barber.id)}"></label></div>
      <label>ESPECIALIDAD<input name="specialty" value="${escapeHtml(barber.specialty)}" maxlength="80" required></label>
      <label>BIOGRAFÍA CORTA<textarea name="bioCorta" maxlength="180" rows="3" required>${escapeHtml(barber.bioCorta || "")}</textarea></label>
      <div class="work-photo-fields"><span>FOTOS DE TRABAJOS · 3 ESPACIOS</span>${photos.map((photo, index) => `
        <label class="work-photo-slot">${photo ? `<img src="${escapeHtml(photo)}" alt="Foto de trabajo ${index + 1}">` : `<span>Foto ${index + 1}</span>`}
          <input type="file" accept="image/*" data-barber-work-photo="${escapeHtml(barber.id)}" data-photo-index="${index}" aria-label="Subir foto de trabajo ${index + 1}"></label>`).join("")}</div>
      ${session.role === "admin" ? `<label>CICLO DE LIQUIDACIÓN<select name="cicloLiquidacion"><option value="semanal_8d"${barber.cicloLiquidacion === "semanal_8d" ? " selected" : ""}>Cada 8 días</option><option value="quincenal_15d"${barber.cicloLiquidacion === "quincenal_15d" ? " selected" : ""}>Cada 15 días</option></select></label>` : ""}
      <button type="submit" class="button button-primary">Guardar perfil</button>
    </form>`;
  }

  function renderAdminBarberProfiles() {
    $("#admin-barber-profiles").innerHTML = state.barbers.map(barber =>
      `<div class="admin-barber-profile" data-admin-profile="${escapeHtml(barber.id)}"></div>`
    ).join("");
    state.barbers.forEach(barber => renderBarberProfileEditor(barber, $(`[data-admin-profile="${CSS.escape(barber.id)}"]`)));
  }

  function saveBarberProfile(form) {
    const barberId = form.dataset.barberProfileForm;
    const barber = getBarber(barberId);
    if (!barber || (session.role !== "admin" && (session.role !== "barber" || session.barberId !== barberId))) {
      notify("No tienes permiso para editar este perfil.", true);
      return;
    }
    const specialty = String(form.elements.specialty.value || "").trim();
    const bioCorta = String(form.elements.bioCorta.value || "").trim();
    if (!specialty || bioCorta.length > 180) {
      notify("Completa la especialidad y una biografía de hasta 180 caracteres.", true);
      return;
    }
    barber.specialty = specialty.slice(0, 80);
    barber.bioCorta = bioCorta;
    if (session.role === "admin" && ["semanal_8d", "quincenal_15d"].includes(form.elements.cicloLiquidacion?.value)) {
      barber.cicloLiquidacion = form.elements.cicloLiquidacion.value;
    }
    if (!saveState()) return;
    renderBarberProfiles();
    renderAdminBarberProfiles();
    if (session.role === "barber") renderBarberWorkspace();
    notify(`Perfil de ${barber.name} actualizado.`);
  }

  function renderTimeSlots() {
    const container = $("#time-slots");
    const feedback = $("#slot-feedback");
    if (!booking.serviceId || !booking.barberChoice) {
      container.innerHTML = '<span class="empty-slots">Elige un servicio y un barbero para ver los horarios.</span>';
      feedback.textContent = "";
      return;
    }
    const times = getBookableTimes(booking.serviceId, booking.barberChoice, booking.date);
    if (!times.includes(booking.time)) {
      booking.time = null;
      booking.barberId = null;
    }
    if (!times.length) {
      container.innerHTML = '<span class="empty-slots">No hay horarios disponibles para esta fecha. Prueba otro día.</span>';
      feedback.textContent = "";
      return;
    }
    container.innerHTML = times.map(time => `
      <button type="button" class="time-slot${booking.time === time ? " selected" : ""}" data-time="${time}" aria-pressed="${booking.time === time}">${formatTime(time)}</button>`).join("");
    feedback.textContent = booking.time && booking.barberId
      ? `Tu barbero para este horario: ${getBarber(booking.barberId)?.name || "Disponible"}.`
      : "";
  }

  function renderPublicStore() {
    const products = state.inventory.products.filter(product => product.stock === null || product.stock > 0);
    $("#public-products").innerHTML = products.map(product => {
      const quote = getVipQuote(authenticatedClientPhone, product.price, true);
      const displayedPrice = product.price - quote.discountCop;
      const priceMarkup = quote.discountCop
        ? `<span class="vip-original-price">${formatMoney(product.price)}</span><strong class="public-product-price">${formatMoney(displayedPrice)} · VIP</strong>`
        : `<strong class="public-product-price">${formatMoney(product.price)}</strong>`;
      return `<article class="public-product-card">
        <div class="public-product-copy"><h3>${escapeHtml(product.name)}</h3><span>DUKE'S BARBER CLUB · BOGOTÁ</span></div>
        ${priceMarkup}
        <button class="button button-primary public-buy-link" type="button" data-store-cart-add="${escapeHtml(product.id)}">Agregar al carrito <span aria-hidden="true">＋</span></button>
      </article>`;
    }).join("") || '<p class="empty-state">Pronto habrá productos disponibles en tienda.</p>';
    renderStoreCart();
  }

  function renderStoreCart() {
    const cart = Array.isArray(state.storeCart) ? state.storeCart : [];
    const rows = cart.map(item => {
      const product = getProduct(item.productId);
      if (!product) return "";
      return `<div class="cart-item"><span>${escapeHtml(product.name)} × ${item.quantity}</span><strong>${formatMoney(product.price * item.quantity)}</strong><button type="button" class="mini-action negative" data-cart-remove="${escapeHtml(product.id)}" aria-label="Quitar ${escapeHtml(product.name)} del carrito">Quitar</button></div>`;
    }).join("");
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (getProduct(item.productId)?.price || 0) * item.quantity, 0);
    $("#public-cart-items").innerHTML = rows || '<p class="empty-state">Aún no agregas productos.</p>';
    $("#cart-count").textContent = `${count} ${count === 1 ? "producto" : "productos"}`;
    $("#cart-total").textContent = `Subtotal ${formatMoney(total)}`;
    $("#checkout-cart").disabled = count === 0;
  }

  function addStoreProductToCart(productId) {
    const product = getProduct(productId);
    if (!product || (product.stock !== null && product.stock < 1)) {
      notify("Este producto no está disponible en este momento.", true);
      return;
    }
    state.storeCart = Array.isArray(state.storeCart) ? state.storeCart : [];
    const current = state.storeCart.find(item => item.productId === productId);
    const quantity = (current?.quantity || 0) + 1;
    if (product.stock !== null && quantity > product.stock) {
      notify(`No hay más unidades disponibles de ${product.name}.`, true);
      return;
    }
    if (current) current.quantity = quantity;
    else state.storeCart.push({ productId, quantity: 1 });
    saveState();
    renderStoreCart();
    notify(`${product.name} agregado al carrito.`);
  }

  function openStoreCartCheckoutModal() {
    const account = authenticatedClientPhone ? getClientAccount(authenticatedClientPhone) : null;
    if (!account) {
      notify("Inicia sesión o crea una Cuenta de Cliente para confirmar tu compra.", true);
      $("#public-vip-title").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const cart = state.storeCart.filter(item => getProduct(item.productId) && item.quantity > 0);
    if (!cart.length) {
      notify("Agrega al menos un producto al carrito.", true);
      return;
    }
    const grossTotal = cart.reduce((sum, item) => sum + getProduct(item.productId).price * item.quantity, 0);
    const quote = getVipQuote(account.phone, grossTotal, true);
    const details = cart.map(item => {
      const product = getProduct(item.productId);
      return `<div class="payment-addition"><span>${escapeHtml(product.name)} × ${item.quantity}</span><strong>${formatMoney(product.price * item.quantity)}</strong></div>`;
    }).join("");
    openModal({
      eyebrow: "TIENDA · CARRITO",
      title: "Confirmar compra",
      html: `<p class="modal-description">Cuenta: ${escapeHtml(account.name || account.phone)}. Descuento VIP aplicado desde tu membresía.</p>
        <div class="payment-summary">${details}<div class="payment-addition"><span>Subtotal</span><strong>${formatMoney(grossTotal)}</strong></div>${quote.discountCop ? `<div class="payment-addition vip-discount-line"><span>Descuento VIP${quote.pointsToRedeem ? " y puntos" : ""}</span><strong>−${formatMoney(quote.discountCop)}</strong></div>` : ""}<div class="payment-total"><span>TOTAL</span><strong>${formatMoney(grossTotal - quote.discountCop)}</strong></div></div>
        <form id="store-cart-checkout-form" class="modal-form">
          <label class="full-width">FORMA DE COMPRA<select name="paymentChoice" required>
            <option value="Saldo COP">Pagar ahora con saldo COP</option>
            <option value="pickup">Recoger en sede · pagar al recoger</option>
          </select></label>
          <button type="submit" class="button button-primary full-width">Confirmar carrito <span>→</span></button>
        </form>`,
      onSubmit: formData => {
        const paymentChoice = String(formData.get("paymentChoice"));
        const currentAccount = getClientAccount(authenticatedClientPhone);
        const currentCart = state.storeCart.filter(item => getProduct(item.productId) && item.quantity > 0);
        if (!currentAccount || !["Saldo COP", "pickup"].includes(paymentChoice) || !currentCart.length) {
          return "Inicia sesión y verifica los productos del carrito.";
        }
        const currentGross = currentCart.reduce((sum, item) => sum + getProduct(item.productId).price * item.quantity, 0);
        const currentQuote = getVipQuote(currentAccount.phone, currentGross, true);
        const netTotal = currentGross - currentQuote.discountCop;
        if (paymentChoice === "Saldo COP" && currentAccount.saldoDisponibleCop < netTotal) {
          return `Saldo insuficiente. Disponible: ${formatMoney(currentAccount.saldoDisponibleCop)}.`;
        }
        const unavailable = currentCart.find(item => {
          const currentProduct = getProduct(item.productId);
          return !currentProduct || (currentProduct.stock !== null && currentProduct.stock < item.quantity);
        });
        if (unavailable) return `Stock insuficiente de ${getProduct(unavailable.productId)?.name || "un producto"}.`;
        if (paymentChoice === "Saldo COP" && netTotal > 0 &&
            !recordMoneyMovement(currentAccount, "consumo_producto", netTotal, "Compra en tienda Duke's")) {
          return "No se pudo descontar el saldo de la cuenta.";
        }
        if (currentQuote.discountCop) {
          recordMoneyMovement(currentAccount, "descuento_vip", currentQuote.discountCop, "Descuento aplicado en tienda");
          if (currentQuote.pointsToRedeem) currentAccount.loyaltyPoints -= currentQuote.pointsToRedeem;
        }
        let remainingDiscount = currentQuote.discountCop;
        currentCart.forEach((item, index) => {
          const currentProduct = getProduct(item.productId);
          const itemGross = currentProduct.price * item.quantity;
          const discount = index === currentCart.length - 1
            ? remainingDiscount
            : Math.min(remainingDiscount, Math.floor((currentQuote.discountCop * itemGross / Math.max(currentGross, 1)) / 10) * 10);
          remainingDiscount -= discount;
          const amount = itemGross - discount;
          if (currentProduct.stock !== null) currentProduct.stock -= item.quantity;
          const order = {
            id: uid("store-order"),
            productId: currentProduct.id,
            productName: currentProduct.name,
            quantity: item.quantity,
            unitPrice: currentProduct.price,
            grossAmount: itemGross,
            discountCop: discount,
            pointsRedeemed: index === 0 ? currentQuote.pointsToRedeem : 0,
            amount,
            clientName: currentAccount.name,
            clientPhone: currentAccount.phone,
            paymentMethod: paymentChoice === "pickup" ? "Pago al recoger" : "Saldo COP",
            status: paymentChoice === "pickup" ? "pending_payment" : "paid_waiting_pickup",
            createdAt: new Date().toISOString(),
            sedeId: BRANCH_ID
          };
          state.storeOrders.unshift(order);
          if (paymentChoice === "Saldo COP") {
          const transaction = {
            id: uid("product-sale"),
            type: "income",
            category: "product",
            date: order.createdAt,
            label: currentProduct.name,
            amount,
            grossAmount: itemGross,
            discountCop: discount,
            paymentMethod: "Saldo COP",
            barberId: null,
            appointmentId: null,
            productId: currentProduct.id,
            quantity: item.quantity,
            unitCommission: currentProduct.commission,
            commissionAmount: 0,
            clientPhone: currentAccount.phone,
            pointsRedeemed: order.pointsRedeemed,
            storeOrderId: order.id,
            sedeId: BRANCH_ID
          };
          state.transactions.push(transaction);
          }
        });
        state.storeCart = [];
        saveState();
        renderAll();
        notify(paymentChoice === "pickup" ? "Carrito reservado para pago y recogida en sede." : "Carrito pagado con tu saldo COP.");
        return null;
      }
    });
  }

  function getVipQuote(phone, amount, requireAuthenticated = false) {
    if (requireAuthenticated && (!authenticatedClientPhone || membershipKey(phone) !== authenticatedClientPhone)) {
      return { tier: membershipTiers[0], discountCop: 0, vipDiscountCop: 0, loyaltyDiscountCop: 0, pointsToRedeem: 0 };
    }
    const membership = getClientAccount(phone);
    const tier = membershipTiers.find(item => item.id === membership?.tier);
    const vipDiscountCop = tier ? Math.round((amount * tier.discount) / 10) * 10 : 0;
    const pointsToRedeem = Number(membership?.loyaltyPoints) >= 10 ? 10 : 0;
    const loyaltyDiscountCop = pointsToRedeem ? Math.min(amount, 24000) : 0;
    const discountCop = Math.min(amount, vipDiscountCop + loyaltyDiscountCop);
    return {
      tier,
      discountCop,
      vipDiscountCop: Math.min(amount, vipDiscountCop),
      loyaltyDiscountCop,
      pointsToRedeem
    };
  }

  function renderBookingVipStatus() {
    const phone = $("#booking-form").elements.phone.value;
    const status = $("#booking-vip-status");
    const membership = authenticatedClientPhone && membershipKey(phone) === authenticatedClientPhone
      ? getClientAccount(authenticatedClientPhone)
      : null;
    const service = getService(booking.serviceId);
    if (!membership) {
      status.textContent = phone
        ? "Inicia sesión en tu Cuenta de Cliente para aplicar descuentos VIP."
        : "La reserva es directa. Inicia sesión para consultar tus beneficios VIP.";
      return;
    }
    const quote = getVipQuote(phone, service?.price || 0, true);
    status.textContent = `${quote.tier?.label || "Estándar"} · Descuento estimado ${formatMoney(quote.discountCop)}${quote.pointsToRedeem ? " · Incluye recompensa de 10 puntos" : ""}.`;
  }

  async function passwordDigest(password, saltHex) {
    if (!window.crypto?.subtle || !window.crypto?.getRandomValues) {
      throw new Error("Este navegador no permite proteger contraseñas en almacenamiento local.");
    }
    const salt = saltHex
      ? Uint8Array.from(saltHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)))
      : window.crypto.getRandomValues(new Uint8Array(16));
    const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const digest = await window.crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
    return {
      salt: Array.from(salt, byte => byte.toString(16).padStart(2, "0")).join(""),
      hash: Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("")
    };
  }

  async function handleClientAuth(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const phone = String(form.elements.phone.value || "").trim();
    const password = String(form.elements.password.value || "");
    const normalizedPhone = membershipKey(phone);
    if (normalizedPhone.length < 7 || password.length < 8) {
      notify("Ingresa un WhatsApp válido y una contraseña de al menos 8 caracteres.", true);
      return;
    }
    try {
      const membership = getClientAccount(normalizedPhone);
      if (!membership?.passwordHash || !membership.passwordSalt) {
        notify("No hay una cuenta habilitada con ese WhatsApp. Solicítala en Recepción.", true);
        return;
      }
      const passwordRecord = await passwordDigest(password, membership.passwordSalt);
      if (passwordRecord.hash !== membership.passwordHash) {
        notify("Credenciales incorrectas. Verifica e inténtalo de nuevo.", true);
        return;
      }
      authenticatedClientPhone = normalizedPhone;
      vipLookupPhone = normalizedPhone;
      form.elements.password.value = "";
      $("#client-auth-status").textContent = `Sesión iniciada para ${membership.name}.`;
      renderClientAccount();
      renderBookingVipStatus();
      renderPublicStore();
      if (normalizePhone($("#booking-form").elements.phone.value) !== normalizePhone(phone)) {
        $("#booking-form").elements.phone.value = phone;
      }
    } catch (error) {
      console.error("No se pudo proteger o validar la contraseña de la cuenta local.", error);
      notify(error.message || "No se pudo iniciar sesión.", true);
    }
  }

  async function handleAdminClientCreate(event) {
    event.preventDefault();
    if (session.role !== "admin") {
      notify("Solo Administración puede crear cuentas de cliente.", true);
      return;
    }
    const form = event.currentTarget;
    const name = String(form.elements.name.value || "").trim();
    const phone = String(form.elements.phone.value || "").trim();
    const password = String(form.elements.password.value || "");
    const normalizedPhone = membershipKey(phone);
    if (name.length < 2 || normalizedPhone.length < 7 || password.length < 8) {
      notify("Verifica el nombre, WhatsApp y contraseña (mínimo 8 caracteres).", true);
      return;
    }
    try {
      const existing = getClientAccount(normalizedPhone);
      if (existing?.passwordHash) {
        notify("Ya existe una cuenta habilitada con ese WhatsApp.", true);
        return;
      }
      const passwordRecord = await passwordDigest(password);
      const membership = existing || getClientAccount(normalizedPhone, true);
      const previousValues = {
        name: membership.name,
        passwordSalt: membership.passwordSalt,
        passwordHash: membership.passwordHash,
        sedeId: membership.sedeId
      };
      membership.name = name;
      membership.passwordSalt = passwordRecord.salt;
      membership.passwordHash = passwordRecord.hash;
      membership.sedeId = membership.sedeId || BRANCH_ID;
      if (!saveState()) {
        Object.assign(membership, previousValues);
        if (!existing) delete state.clientAccounts[normalizedPhone];
        return;
      }
      form.reset();
      renderClients();
      notify(`Cuenta creada para ${name}. El cliente ya puede iniciar sesión.`);
    } catch (error) {
      console.error("No se pudo crear la cuenta local del cliente.", error);
      notify(error.message || "No se pudo crear la cuenta.", true);
    }
  }

  function renderClientAccount() {
    const result = $("#client-account-content");
    const membership = authenticatedClientPhone ? getClientAccount(authenticatedClientPhone) : null;
    if (!membership) {
      result.hidden = true;
      result.replaceChildren();
      return;
    }
    const tier = membershipTiers.find(item => item.id === membership.tier);
    const history = state.appointments.filter(appointment =>
      membershipKey(appointment.phone) === membership.phone && appointment.status === "completed"
    ).sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time)).slice(0, 8);
    const movements = (membership.movements || []).slice(0, 5);
    const photo = membership.photoDataUrl
      ? `<img class="vip-profile-photo" src="${escapeHtml(membership.photoDataUrl)}" alt="Foto de perfil de ${escapeHtml(membership.name || "cliente")}">`
      : `<span class="vip-profile-photo vip-profile-initials">${escapeHtml((membership.name || "C").split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase())}</span>`;
    result.innerHTML = `<div class="vip-account-card">
      <div class="vip-account-header">${photo}<div><strong>${escapeHtml(membership.name || "Cuenta Duke's")}</strong><span>${escapeHtml(tier?.label || "Estándar")} · ${Math.round((tier?.discount || 0) * 100)}% descuento</span></div></div>
      <div class="vip-account-stats"><span>SALDO DISPONIBLE<strong>${formatMoney(membership.saldoDisponibleCop)}</strong></span><span>SALDO BLOQUEADO<strong>${formatMoney(membership.saldoBloqueadoCop || 0)}</strong></span><span>PUNTOS<strong>${Number(membership.loyaltyPoints) || 0} / 10</strong></span></div>
      <label>NOMBRE<input type="text" maxlength="70" value="${escapeHtml(membership.name || "")}" data-client-name="${escapeHtml(membership.phone)}" placeholder="Tu nombre completo"></label>
      <label class="vip-photo-upload">FOTO DE PERFIL<input type="file" accept="image/*" data-client-photo="${escapeHtml(membership.phone)}"></label>
      <button type="button" class="button button-outline" data-vip-recharge="${escapeHtml(membership.phone)}">Recargar saldo (simulación PSE)</button>
      <p class="vip-reward-note">Cada servicio completado suma 1 punto. 10 puntos se canjean por ${formatMoney(24000)} de descuento.</p>
      <div class="vip-account-history"><strong>HISTORIAL DE SERVICIOS</strong>${history.map(appointment => `<span>${formatShortDate(appointment.date)} · ${escapeHtml(state.branches.find(branch => branch.id === appointment.sedeId)?.name || "Duke's Barber Club")} · ${escapeHtml(getBarber(appointment.barberId)?.name || "—")} · ${escapeHtml(getService(appointment.serviceId)?.name || "Servicio")}</span>`).join("") || "<span>Sin servicios completados todavía.</span>"}</div>
      <div class="vip-account-history"><strong>MOVIMIENTOS DE SALDO</strong>${movements.map(movement => `<span>${escapeHtml(movement.label)} · ${movement.direction === "credit" ? "+" : movement.direction === "debit" ? "−" : ""}${formatMoney(movement.amountCop)}</span>`).join("") || "<span>Sin movimientos de saldo.</span>"}</div>
      <button type="button" class="button button-outline" data-client-logout>Cerrar sesión</button>
    </div>`;
    result.hidden = false;
  }

  function updateClientAuthFields() {
    const form = $("#client-auth-form");
    form.elements.password.autocomplete = "current-password";
    $("#client-auth-submit").textContent = "Iniciar sesión";
  }

  function renderBarberWorkspace() {
    const barber = getBarber(session.barberId);
    if (!barber) return;
    $("#barber-name-label").textContent = barber.name;
    const appointments = state.appointments
      .filter(appointment => appointment.barberId === barber.id)
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    const statusLabels = { pending: "Pendiente", chair: "En silla", completed: "Completada", cancelled: "Cancelada" };
    $("#barber-appointments").innerHTML = appointments.map(appointment => {
      const service = getService(appointment.serviceId);
      const key = clientKey(appointment.phone, appointment.id);
      const notes = state.clients[key]?.notes || appointment.notes || "";
      const clientAccount = getClientAccount(appointment.phone);
      const clientAvatar = clientAccount?.photoDataUrl
        ? `<img class="barber-client-photo" src="${escapeHtml(clientAccount.photoDataUrl)}" alt="Foto de ${escapeHtml(appointment.clientName)}">`
        : `<span class="barber-client-photo barber-client-initials">${escapeHtml(appointment.clientName.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase())}</span>`;
      const additions = Array.isArray(appointment.additions) ? appointment.additions : [];
      const requests = Array.isArray(appointment.additionRequests) ? appointment.additionRequests : [];
      const additionTotal = additions.reduce((sum, item) => sum + item.amount, 0);
      const additionMarkup = additions.map(item => `<li>
        <span>${escapeHtml(item.name)} · ${formatMoney(item.amount)}</span>
      </li>`).join("");
      const requestMarkup = requests.map(request => `<li class="addition-request addition-request-${escapeHtml(request.status)}">
        <span>${escapeHtml(request.name)} · ${formatMoney(request.amount)}</span>
        <strong>${request.status === "pendiente_aprobacion" ? "Pendiente de aprobación" : request.status === "rejected" ? `Rechazado: ${escapeHtml(request.reason || "Sin motivo")}` : "Aprobado"}</strong>
      </li>`).join("");
      const selectableItems = [
        ...getServices().map(item => ({ value: `service:${item.id}`, label: `${item.name} · ${formatMoney(item.price)}` })),
        ...state.inventory.products.filter(item => item.stock === null || item.stock > 0)
          .map(item => ({ value: `product:${item.id}`, label: `${item.name} · ${formatMoney(item.price)}` }))
      ];
      let actionMarkup = "";
      if (appointment.status === "pending") {
        actionMarkup = `<div class="barber-addition-controls"><button type="button" class="button button-primary" data-barber-chair="${escapeHtml(appointment.id)}">Iniciar atención</button><button type="button" class="button button-outline" data-barber-cancel="${escapeHtml(appointment.id)}">Cancelar cita</button></div>`;
      } else if (appointment.status === "chair") {
        actionMarkup = `<div class="barber-addition-controls">
          <label>ADICIONAL OFICIAL<select data-barber-addition-select="${escapeHtml(appointment.id)}"><option value="">Selecciona un servicio o producto</option>${selectableItems.map(item => `<option value="${item.value}">${escapeHtml(item.label)}</option>`).join("")}</select></label>
          <button type="button" class="button button-outline" data-barber-addition="${escapeHtml(appointment.id)}">Solicitar adicional</button>
          <button type="button" class="button button-primary" data-barber-ready="${escapeHtml(appointment.id)}"${appointment.readyForPayment || requests.some(item => item.status === "pendiente_aprobacion") ? " disabled" : ""}>${appointment.readyForPayment ? "Listo para cobro" : "Servicio listo"}</button>
          <button type="button" class="button button-outline" data-barber-cancel="${escapeHtml(appointment.id)}">Cancelar cita</button>
        </div>`;
      }
      return `<article class="barber-appointment-card">
        <div class="barber-appointment-heading">
          <div class="barber-client-identity">${clientAvatar}<div><span class="barber-appointment-date">${formatShortDate(appointment.date)} · ${formatTime(appointment.time)}</span><h3>${escapeHtml(appointment.clientName)}</h3></div></div>
          <span class="barber-status barber-status-${escapeHtml(appointment.status)}">${appointment.readyForPayment ? "Lista para cobro" : statusLabels[appointment.status] || "Pendiente"}</span>
        </div>
        <p class="barber-appointment-service">${escapeHtml(service?.name || "Servicio")} · ${formatMoney(service?.price || 0)} · ${escapeHtml(workspaceUses.find(item => item.id === appointment.workspaceUse)?.label || workspaceUses[0].label)}</p>
        <div class="barber-client-notes"><strong>NOTAS DEL CLIENTE</strong><p>${notes ? escapeHtml(notes) : "Sin notas técnicas registradas."}</p></div>
        ${additions.length ? `<div class="barber-additions"><strong>ADICIONALES · ${formatMoney(additionTotal)}</strong><ul>${additionMarkup}</ul></div>` : ""}
        ${requestMarkup ? `<div class="barber-additions"><strong>SOLICITUDES DE ADICIONALES</strong><ul>${requestMarkup}</ul></div>` : ""}
        ${actionMarkup}
      </article>`;
    }).join("") || '<div class="empty-state">No tienes citas asignadas.</div>';

    const stock = state.inventory.stations[barber.id] || {};
    $("#barber-station").innerHTML = inventoryItems.map(item => {
      const quantity = Number(stock[item.id]) || 0;
      const status = quantity === 0 ? "Agotado" : item.kind === "consumible" && quantity <= 1 ? "Bajo" : "Disponible";
      return `<div class="barber-station-row"><span>${escapeHtml(item.name)}</span><strong>${quantity}</strong><em class="stock-status${quantity === 0 ? " empty" : item.kind === "consumible" && quantity <= 1 ? " low" : ""}">${status}</em></div>`;
    }).join("");
    const wallet = getBarberWallet(barber.id);
    $("#barber-wallet-balance").textContent = `Saldo operativo · ${formatMoney(wallet?.saldoDisponibleCop || 0)}`;
    $("#barber-wallet-blocked").textContent = `Saldo bloqueado · ${formatMoney(wallet?.saldoBloqueadoCop || 0)}`;
    $("#barber-settlement-estimate").textContent = `Por liquidar · ${formatMoney(barber.porLiquidarCop || 0)} · Ajuste pendiente ${formatMoney(barber.ajustePendienteCop || 0)}`;
    $("#barber-balance-movements").innerHTML = (wallet?.movements || []).slice(0, 8).map(movement => `
      <div class="balance-movement"><span>${escapeHtml(movement.label)}</span><time>${formatShortDate(todayKey(new Date(movement.date)))}</time><strong class="${movement.direction === "credit" ? "balance-credit" : movement.direction === "debit" ? "balance-debit" : ""}">${movement.direction === "credit" ? "+" : movement.direction === "debit" ? "−" : ""}${formatMoney(movement.amountCop)}</strong></div>
    `).join("") || '<p class="empty-state">Aún no hay movimientos de saldo.</p>';
    $("#barber-liquidation-history").innerHTML = `<strong>LIQUIDACIONES CERRADAS</strong>${(barber.liquidaciones || []).slice(0, 5).map(item =>
      `<div class="balance-movement"><span>${escapeHtml(item.reference || "Comprobante")} · ${item.cycleDays} días</span><time>${formatShortDate(todayKey(new Date(item.closedAt)))}</time><strong>${formatMoney(item.amountCop)}</strong></div>`
    ).join("") || '<p class="empty-state">Aún no hay liquidaciones cerradas.</p>'}`;
    $("#barber-space-reservations").innerHTML = state.workspaceReservations
      .filter(reservation => reservation.barberId === barber.id && reservation.status !== "cancelled")
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
      .map(reservation => `<div class="space-reservation"><span>${escapeHtml(workspaceUses.find(item => item.id === reservation.workspaceUse)?.label || "Coworking")} · ${formatShortDate(reservation.date)} · ${formatTime(reservation.time)}</span><strong>${reservation.equipmentKitId ? `${escapeHtml(equipmentRentalKits.find(item => item.id === reservation.equipmentKitId)?.name || "Equipo")} · ${formatMoney(reservation.amountCop || 0)}` : "Sin alquiler"}</strong><button class="mini-action negative" type="button" data-space-cancel="${escapeHtml(reservation.id)}">Cancelar</button></div>`)
      .join("") || '<p class="empty-state">No tienes reservas de coworking.</p>';
    renderBarberProfileEditor(barber, $("#barber-profile-editor"));
  }

  function renderAccessSettings() {
    const form = $("#access-settings-form");
    form.elements.adminPassword.value = state.access.adminPassword;
    $("#access-pin-grid").innerHTML = state.barbers.map(barber => `
      <label>PIN · ${escapeHtml(barber.name)}<input name="pin-${escapeHtml(barber.id)}" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="new-password" value="${escapeHtml(state.access.barberPins[barber.id])}" required></label>
    `).join("");
  }

  function renderAdminWallets() {
    $("#admin-balance-wallets").innerHTML = state.barbers.map(barber => {
      const wallet = getBarberWallet(barber.id);
      return `<div class="admin-balance-wallet">
        <div><strong>${escapeHtml(barber.name)}</strong><span>Saldo ${formatMoney(wallet?.saldoDisponibleCop || 0)}</span></div>
        <label>RECARGAR COP<input type="number" min="1000" step="1000" value="10000" data-admin-balance-amount="${escapeHtml(barber.id)}"></label>
        <button type="button" class="button button-outline" data-admin-balance-recharge="${escapeHtml(barber.id)}">Recargar</button>
      </div>`;
    }).join("");
  }

  function renderAccessUI() {
    const nav = $("#main-nav");
    const pendingApprovalCount = state.appointments.reduce((total, appointment) =>
    total + (appointment.additionRequests || []).filter(request => request.status === "pendiente_aprobacion").length, 0);
    const links = session.role === "admin"
      ? [["agenda", `Agenda${pendingApprovalCount ? ` · Adicionales ${pendingApprovalCount}` : ""}`], ["reservas", "Reservas"], ["caja", "Caja"], ["liquidaciones", "Liquidaciones"], ["clientes", "Clientes"], ["inventario", "Inventario"]]
      : session.role === "barber" ? [["barbero", "Mis citas"]] : [];
    nav.innerHTML = links.map(([view, label]) => `<button class="nav-link" data-view="${view}" type="button">${label}</button>`).join("");
    nav.hidden = links.length === 0;
    $("#team-access-button").hidden = false;
    $("#team-access-button").textContent = session.role === "client"
      ? "Acceso Equipo"
      : "Cerrar sesión / Volver a vista cliente";
    $("#header-clock").hidden = session.role === "client";
    $("#reset-demo-data").hidden = session.role !== "admin";
    if (session.role === "admin") showView("agenda");
    else showView(session.role === "barber" ? "barbero" : "reservas");
    renderAll();
  }

  function renderAgenda() {
    const dayInput = $("#agenda-date");
    dayInput.value = agendaDate;
    $("#agenda-date-label").textContent = formatLongDate(agendaDate);
    renderAdminAlerts();
    const grid = document.createElement("div");
    grid.className = "agenda-grid";
    grid.style.setProperty("--barber-count", state.barbers.length);
    grid.innerHTML = `<div class="agenda-column-head time-head">HORA</div>${state.barbers.map((barber, index) => `
      <div class="agenda-column-head"><div class="barber-head-name"><span class="barber-avatar">0${index + 1}</span>${escapeHtml(barber.name)}</div><span class="barber-head-role">${escapeHtml(barber.specialty)}</span></div>`).join("")}`;
    for (let hour = 9; hour < 20; hour += 1) {
      const hourText = `${String(hour % 12 || 12).padStart(2, "0")}:00 ${hour >= 12 ? "PM" : "AM"}`;
      const hourCell = document.createElement("div");
      hourCell.className = "agenda-hour";
      hourCell.textContent = hourText;
      grid.appendChild(hourCell);
      state.barbers.forEach(barber => {
        const cell = document.createElement("div");
        cell.className = "agenda-cell";
        const appointments = state.appointments
          .filter(appointment => appointment.date === agendaDate && appointment.barberId === barber.id &&
            minutesFromTime(appointment.time) >= hour * 60 && minutesFromTime(appointment.time) < (hour + 1) * 60)
          .sort((a, b) => a.time.localeCompare(b.time));
        cell.innerHTML = appointments.length
          ? appointments.map(renderAppointmentCard).join("")
          : '<div class="empty-cell">—</div>';
        grid.appendChild(cell);
      });
    }
    const board = $("#agenda-board");
    board.replaceChildren(grid);
  }

  function renderAdminAlerts() {
    const panel = $("#admin-alert-panel");
    if (session.role !== "admin") {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    const requests = state.appointments.flatMap(appointment =>
      (appointment.additionRequests || [])
        .filter(request => request.status === "pendiente_aprobacion")
        .map(request => ({ appointment, request }))
    );
    $("#approval-count").textContent = String(requests.length);
    const agendaLink = $('.nav-link[data-view="agenda"]');
    if (agendaLink) agendaLink.textContent = requests.length ? `Agenda · Adicionales ${requests.length}` : "Agenda";
    $("#addition-approval-list").innerHTML = requests.map(({ appointment, request }) => `
      <article class="approval-item">
        <div><strong>${escapeHtml(request.name)}</strong><span>${escapeHtml(appointment.clientName)} · ${escapeHtml(getBarber(appointment.barberId)?.name || "")} · ${formatShortDate(appointment.date)} ${formatTime(appointment.time)}</span><span>${request.type === "service" ? "Servicio adicional" : "Producto"} · ${formatMoney(request.amount)}${request.type === "service" ? ` · Débito barbero ${formatMoney(request.commissionCop)}` : ""}</span></div>
        <div class="approval-actions"><button type="button" class="button button-primary" data-addition-approve="${escapeHtml(appointment.id)}" data-request-id="${escapeHtml(request.id)}">Aceptar</button><button type="button" class="button button-outline" data-addition-reject="${escapeHtml(appointment.id)}" data-request-id="${escapeHtml(request.id)}">Rechazar</button></div>
      </article>
    `).join("") || '<p class="empty-state">No hay adicionales pendientes de aprobación.</p>';
    const ready = state.appointments.filter(appointment =>
      appointment.status === "chair" && appointment.readyForPayment
    );
    const alert = $("#ready-payment-alert");
    alert.hidden = ready.length === 0;
    alert.innerHTML = ready.length
      ? `<strong>${ready.length === 1 ? "Cita lista para cobro" : `${ready.length} citas listas para cobro`}:</strong> ${ready.map(appointment => `${escapeHtml(appointment.clientName)} · ${escapeHtml(getBarber(appointment.barberId)?.name || "")}`).join(" | ")}`
      : "";
    const reservations = state.workspaceReservations.filter(item => item.date === agendaDate && item.status !== "cancelled");
    $("#admin-space-reservations").innerHTML = reservations.length
      ? `<strong>COWORKING · ${formatShortDate(agendaDate)}</strong>${reservations.map(reservation => `<div class="space-reservation"><span>${escapeHtml(getBarber(reservation.barberId)?.name || "Barbero")} · ${escapeHtml(workspaceUses.find(item => item.id === reservation.workspaceUse)?.label || "Coworking")} · ${formatTime(reservation.time)}</span><strong>${reservation.equipmentKitId ? escapeHtml(equipmentRentalKits.find(item => item.id === reservation.equipmentKitId)?.name || "") : "Sin alquiler"}</strong></div>`).join("")}`
      : "";
  }

  function renderAppointmentCard(appointment) {
    const service = getService(appointment.serviceId);
    const barber = getBarber(appointment.barberId);
    const statusLabels = { pending: "Pendiente", chair: "En silla", completed: "Completada", cancelled: appointment.cancelReason === "no-show" ? "No asistió" : "Cancelada" };
    const cardClass = { pending: "", chair: " card-chair", completed: " card-completed", cancelled: " card-cancelled" }[appointment.status] || "";
    const start = minutesFromTime(appointment.time);
    const end = timeFromMinutes(start + (service?.duration || 0));
    let actions = "";
    if (session.role === "admin" && appointment.status === "pending") {
      actions = `<div class="appointment-actions"><button class="mini-action positive" type="button" data-action="chair" data-id="${escapeHtml(appointment.id)}">En silla</button><button class="mini-action negative" type="button" data-action="no-show" data-id="${escapeHtml(appointment.id)}">No asistió</button><button class="mini-action negative" type="button" data-action="cancel" data-id="${escapeHtml(appointment.id)}">Cancelar</button></div>`;
    } else if (session.role === "admin" && appointment.status === "chair") {
      actions = `<div class="appointment-actions"><button class="mini-action positive" type="button" data-action="complete" data-id="${escapeHtml(appointment.id)}">Cobrar y completar</button><button class="mini-action negative" type="button" data-action="cancel" data-id="${escapeHtml(appointment.id)}">Cancelar</button></div>`;
    } else if (session.role === "admin" && appointment.status === "completed" &&
        Array.isArray(appointment.inventoryApplied) &&
        appointment.inventoryApplied.some(item => item.quantity > 0) &&
        !appointment.inventoryReverted) {
      actions = `<div class="appointment-actions"><button class="mini-action" type="button" data-action="inventory-revert" data-id="${escapeHtml(appointment.id)}">Revertir descuento</button></div>`;
    }
    return `<article class="appointment-card${cardClass}">
      <div class="appointment-top"><span class="appointment-time">${formatTime(appointment.time)} – ${formatTime(end)}</span><span class="appointment-status">${statusLabels[appointment.status] || "Pendiente"}</span></div>
      <div class="appointment-client">${escapeHtml(appointment.clientName)}</div>
      <div class="appointment-service">${escapeHtml(service?.name || "Servicio")}${appointment.additions?.length ? ` + ${appointment.additions.length} adicional(es)` : ""} · ${escapeHtml(barber?.name || "")}${appointment.readyForPayment ? " · Listo para cobro" : ""}</div>
      ${actions}
    </article>`;
  }

  function renderCash() {
    const transactions = state.transactions.filter(transaction => todayKey(new Date(transaction.date)) === agendaDate);
    const income = transactions.filter(transaction => transaction.type === "income");
    const reversals = transactions.filter(transaction => transaction.type === "reversal");
    const expenses = transactions.filter(transaction => transaction.type === "expense");
    const balanceRecharges = transactions.filter(transaction => transaction.type === "recharge");
    const totalIncome = income.reduce((sum, transaction) => sum + transaction.amount, 0) -
      reversals.reduce((sum, transaction) => sum + transaction.amount, 0);
    const cashBalance = income.filter(transaction => transaction.paymentMethod === "Efectivo")
      .reduce((sum, transaction) => sum + transaction.amount, 0) -
      reversals.filter(transaction => transaction.paymentMethod === "Efectivo").reduce((sum, transaction) => sum + transaction.amount, 0) +
      balanceRecharges.filter(transaction => transaction.paymentMethod === "Efectivo")
        .reduce((sum, transaction) => sum + transaction.amount, 0) -
      expenses.filter(transaction => transaction.paymentMethod === "Efectivo")
        .reduce((sum, transaction) => sum + transaction.amount, 0);
    const digitalTotal = income.filter(transaction => ["Nequi", "Daviplata", "Tarjeta"].includes(transaction.paymentMethod))
      .reduce((sum, transaction) => sum + transaction.amount, 0) -
      reversals.filter(transaction => ["Nequi", "Daviplata", "Tarjeta"].includes(transaction.paymentMethod))
        .reduce((sum, transaction) => sum + transaction.amount, 0) +
      balanceRecharges.filter(transaction => ["Nequi", "Daviplata", "Tarjeta"].includes(transaction.paymentMethod))
        .reduce((sum, transaction) => sum + transaction.amount, 0) -
      expenses.filter(transaction => ["Nequi", "Daviplata", "Tarjeta"].includes(transaction.paymentMethod))
        .reduce((sum, transaction) => sum + transaction.amount, 0);
    const cuts = state.appointments.filter(appointment => appointment.date === agendaDate && appointment.status === "completed").length;
    $("#cash-date-label").textContent = formatShortDate(agendaDate);
    const metrics = [
      { label: "INGRESOS DEL DÍA", value: formatMoney(totalIncome), foot: "Servicios y productos", icon: "↗" },
      { label: "EFECTIVO EN CAJA", value: formatMoney(cashBalance), foot: "Efectivo menos gastos", icon: "◉" },
      { label: "TRANSFERENCIAS / TARJETA", value: formatMoney(digitalTotal), foot: "Nequi · Daviplata · tarjeta", icon: "⇄" },
      { label: "CORTES REALIZADOS", value: String(cuts), foot: "Citas completadas", icon: "✳" }
    ];
    $("#cash-metrics").innerHTML = metrics.map(metric => `<article class="metric-card"><div class="metric-label">${metric.label}<span class="metric-icon">${metric.icon}</span></div><div class="metric-value">${metric.value}</div><div class="metric-foot">${metric.foot}</div></article>`).join("");

    const filter = $("#cash-barber-filter");
    const selected = filter.value || "all";
    filter.innerHTML = `<option value="all">Todos</option>${state.barbers.map(barber => `<option value="${escapeHtml(barber.id)}">${escapeHtml(barber.name)}</option>`).join("")}`;
    filter.value = state.barbers.some(barber => barber.id === selected) ? selected : "all";
    const reversedTransactionIds = new Set(state.transactions.filter(transaction => transaction.type === "reversal")
      .map(transaction => transaction.originalTransactionId));
    const visible = transactions
      .filter(transaction => filter.value === "all" || transaction.barberId === filter.value)
      .sort((a, b) => b.date.localeCompare(a.date));
    $("#movement-rows").innerHTML = visible.map(transaction => {
      const time = new Intl.DateTimeFormat("es-CO", { hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date(transaction.date)).toUpperCase();
      const barber = getBarber(transaction.barberId);
      const incomeTransaction = transaction.type === "income";
      const rechargeTransaction = transaction.type === "recharge";
      const reversalTransaction = transaction.type === "reversal";
      const settlementTransaction = transaction.category === "barber_settlement";
      const description = transaction.category === "product"
        ? `${transaction.label} × ${transaction.quantity || 1}`
        : transaction.label;
      return `<tr>
        <td class="movement-time">${time}</td>
        <td><span class="movement-description">${escapeHtml(reversalTransaction ? `Anulación · ${description}` : description)}</span>${reversalTransaction ? `<br><span class="movement-detail">Reversa auditada · ${escapeHtml(transaction.reason || "Motivo no disponible")}</span>` : rechargeTransaction ? '<br><span class="movement-detail">Recarga de saldo de cliente</span>' : settlementTransaction ? '<br><span class="movement-detail">Pago de liquidación</span>' : incomeTransaction ? "" : '<br><span class="movement-detail">Gasto de caja</span>'}</td>
        <td>${escapeHtml(barber?.name || "—")}</td>
        <td class="payment-method">${escapeHtml(transaction.paymentMethod)}</td>
        <td class="${incomeTransaction || rechargeTransaction ? "amount-positive" : "amount-negative"}">${incomeTransaction || rechargeTransaction ? "+" : "−"}${formatMoney(transaction.amount)}</td>
        <td>${incomeTransaction && !reversedTransactionIds.has(transaction.id)
          ? `<button type="button" class="mini-action negative" data-reverse-sale="${escapeHtml(transaction.id)}">Anular venta</button>`
          : reversalTransaction ? "Auditada" : reversedTransactionIds.has(transaction.id) ? "Revertida" : "—"}</td>
      </tr>`;
    }).join("");
    $("#movement-empty").hidden = visible.length > 0;

    renderProductSales();

    let settlementTotal = 0;
    $("#settlement-list").innerHTML = state.barbers.map(barber => {
      const serviceGross = income.filter(transaction => transaction.barberId === barber.id && transaction.category !== "product")
        .reduce((sum, transaction) => sum + transaction.amount, 0) -
        reversals.filter(transaction => transaction.barberId === barber.id && transaction.category !== "product")
          .reduce((sum, transaction) => sum + transaction.amount, 0);
      const productCommission = income.filter(transaction => transaction.barberId === barber.id && transaction.category === "product")
        .reduce((sum, transaction) => sum + (transaction.commissionAmount || 0), 0) -
        reversals.filter(transaction => transaction.barberId === barber.id && transaction.category === "product")
          .reduce((sum, transaction) => sum + (transaction.commissionAmount || 0), 0);
      const amountDue = Math.round(serviceGross * COMMISSION_RATE) + productCommission;
      settlementTotal += amountDue;
      return `<div class="settlement-row">
        <div class="settlement-barber">${escapeHtml(barber.name)}<small>Servicios: ${formatMoney(serviceGross)} · Productos: ${formatMoney(productCommission)} comisión</small></div>
        <span class="commission-rate">50% servicios</span>
        <div class="settlement-value">${formatMoney(amountDue)}</div>
      </div>`;
    }).join("");
    $("#settlement-total-value").textContent = formatMoney(settlementTotal);
    const shopExpenses = expenses.filter(transaction => transaction.category !== "barber_settlement")
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    $("#barbershop-close").innerHTML = `
      <div><span>GASTOS DE LA BARBERÍA</span><strong>−${formatMoney(shopExpenses)}</strong></div>
      <div class="shop-net"><span>NETO BARBERÍA · COMISIONES Y GASTOS</span><strong>${formatMoney(totalIncome - settlementTotal - shopExpenses)}</strong></div>`;
    renderStoreOrders();
  }

  function renderLiquidations() {
    if (session.role !== "admin") return;
    $("#liquidation-preview").innerHTML = state.barbers.map(barber => {
      const cycleDays = settlementCycleDays(barber.cicloLiquidacion);
      const amountCop = (barber.porLiquidarCop || 0) + (barber.ajustePendienteCop || 0);
      const start = formatShortDate(todayKey(new Date(barber.inicioCicloLiquidacion)));
      const closeButton = amountCop < 0
        ? `<button type="button" class="button button-outline" disabled>Ajuste pendiente</button>`
        : `<button type="button" class="button button-primary" data-close-liquidation="${escapeHtml(barber.id)}">Cerrar ciclo</button>`;
      return `<article class="liquidation-preview-card">
        <div><strong>${escapeHtml(barber.name)}</strong><span>Ciclo ${cycleDays} días · Desde ${start}</span><small>Comisiones acumuladas ${formatMoney(barber.porLiquidarCop || 0)} · Ajuste ${formatMoney(barber.ajustePendienteCop || 0)}</small></div>
        <strong class="liquidation-amount">${formatMoney(Math.max(0, amountCop))}</strong>
        <label>REFERENCIA DE PAGO<input type="text" maxlength="80" placeholder="Opcional" data-liquidation-reference="${escapeHtml(barber.id)}"></label>
        ${closeButton}
      </article>`;
    }).join("");
    const records = state.barbers.flatMap(barber => (barber.liquidaciones || []).map(item => ({ barber, item })))
      .sort((a, b) => b.item.closedAt.localeCompare(a.item.closedAt));
    $("#liquidation-history").innerHTML = records.map(({ barber, item }) => `
      <details class="liquidation-receipt">
        <summary><span>${escapeHtml(barber.name)} · ${formatShortDate(todayKey(new Date(item.closedAt)))}</span><strong>${formatMoney(item.amountCop)}</strong></summary>
        <div><span>Periodo: ${formatShortDate(todayKey(new Date(item.periodStart)))} – ${formatShortDate(todayKey(new Date(item.periodEnd)))}</span>
          <span>Ciclo: ${item.cycleDays} días · Comisiones ${formatMoney(item.commissionCop)} · Ajustes ${formatMoney(item.adjustmentCop)}</span>
          <span>Referencia: ${escapeHtml(item.reference || "Sin referencia")}</span>
          <span>Comprobante ${escapeHtml(item.id)}</span></div>
      </details>`).join("") || '<p class="empty-state">Aún no hay liquidaciones cerradas.</p>';
  }

  function closeBarberLiquidation(barberId) {
    if (session.role !== "admin") return;
    const barber = getBarber(barberId);
    if (!barber) {
      notify("No se encontró el barbero para liquidar.", true);
      return;
    }
    const previewAmount = (barber.porLiquidarCop || 0) + (barber.ajustePendienteCop || 0);
    if (previewAmount < 0) {
      notify("El ajuste pendiente supera el acumulado; no es posible cerrar un pago negativo.", true);
      return;
    }
    const referenceInput = $(`[data-liquidation-reference="${CSS.escape(barber.id)}"]`);
    const defaultReference = String(referenceInput?.value || "").trim();
    openModal({
      eyebrow: "ADMINISTRACIÓN · LIQUIDACIÓN",
      title: `Cerrar ciclo · ${barber.name}`,
      html: `<p class="modal-description">Comisiones ${formatMoney(barber.porLiquidarCop || 0)} · Ajuste pendiente ${formatMoney(barber.ajustePendienteCop || 0)} · Total ${formatMoney(previewAmount)}.</p>
        <form id="close-liquidation-form" class="modal-form">
          <label class="full-width">MÉTODO DE PAGO<select name="paymentMethod" required><option>Efectivo</option><option>Nequi</option><option>Daviplata</option><option>Tarjeta</option></select></label>
          <label class="full-width">REFERENCIA DE PAGO (OPCIONAL)<input name="reference" maxlength="80" value="${escapeHtml(defaultReference)}"></label>
          <button type="submit" class="button button-primary full-width">Registrar pago y cerrar ciclo</button>
        </form>`,
      onSubmit: async formData => {
        const paymentMethod = String(formData.get("paymentMethod"));
        const reference = String(formData.get("reference") || "").trim();
        const currentBarber = getBarber(barberId);
        const amountCop = (currentBarber?.porLiquidarCop || 0) + (currentBarber?.ajustePendienteCop || 0);
        if (session.role !== "admin" || !currentBarber || amountCop < 0 ||
            !["Efectivo", "Nequi", "Daviplata", "Tarjeta"].includes(paymentMethod)) {
          return "No se puede cerrar el ciclo con estos datos.";
        }
        const idempotencyKey = [
          barberId,
          currentBarber.inicioCicloLiquidacion || "",
          currentBarber.porLiquidarCop || 0,
          currentBarber.ajustePendienteCop || 0
        ].join(":");
        return window.DukesStorageAdapter.ejecutarLiquidacion({
          barberId,
          paymentMethod,
          reference,
          idempotencyKey,
          localFallback: remoteResult => applyBarberLiquidationLocal(barberId, paymentMethod, reference, remoteResult)
        });
      }
    });
  }

  function applyBarberLiquidationLocal(barberId, paymentMethod, reference, remoteResult) {
    const currentBarber = getBarber(barberId);
    const currentCommission = currentBarber?.porLiquidarCop || 0;
    const currentAdjustment = currentBarber?.ajustePendienteCop || 0;
    const amountCop = currentCommission + currentAdjustment;
    if (session.role !== "admin" || !currentBarber || amountCop < 0 ||
        !["Efectivo", "Nequi", "Daviplata", "Tarjeta"].includes(paymentMethod)) {
      return "No se puede cerrar el ciclo con estos datos.";
    }
    const closedAt = remoteResult?.closed_at || new Date().toISOString();
    const liquidation = {
      id: remoteResult?.id || uid("liquidation"),
      cycleDays: settlementCycleDays(currentBarber.cicloLiquidacion),
      commissionCop: currentCommission,
      adjustmentCop: currentAdjustment,
      amountCop,
      paymentMethod,
      reference,
      periodStart: currentBarber.inicioCicloLiquidacion || closedAt,
      periodEnd: closedAt,
      closedAt,
      sedeId: BRANCH_ID
    };
    const reversedIds = new Set(state.transactions.filter(transaction => transaction.type === "reversal")
      .map(transaction => transaction.originalTransactionId));
    state.transactions.forEach(transaction => {
      if (transaction.type === "income" && transaction.barberId === currentBarber.id &&
          !transaction.liquidationId && !reversedIds.has(transaction.id)) {
        transaction.liquidationId = liquidation.id;
      }
    });
    if (amountCop > 0) {
      state.transactions.push({
        id: uid("barber-payout"),
        type: "expense",
        category: "barber_settlement",
        date: closedAt,
        label: `Liquidación · ${currentBarber.name}`,
        amount: amountCop,
        paymentMethod,
        barberId: currentBarber.id,
        liquidationId: liquidation.id,
        reference,
        sedeId: BRANCH_ID
      });
    }
    currentBarber.liquidaciones = Array.isArray(currentBarber.liquidaciones) ? currentBarber.liquidaciones : [];
    currentBarber.liquidaciones.unshift(liquidation);
    currentBarber.porLiquidarCop = 0;
    currentBarber.ajustePendienteCop = 0;
    currentBarber.inicioCicloLiquidacion = closedAt;
    if (!saveState()) return "No se pudo guardar la liquidación.";
    renderAll();
    notify(`Liquidación de ${currentBarber.name} registrada por ${formatMoney(amountCop)}.`);
    return null;
  }

  function renderClients() {
    const groups = new Map();
    state.appointments.forEach(appointment => {
      const key = clientKey(appointment.phone, appointment.id);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(appointment);
    });
    const clients = Array.from(groups.entries()).map(([key, appointments]) => {
      const stored = state.clients[key] || {};
      const sorted = appointments.slice().sort((a, b) => {
        const byDate = b.date.localeCompare(a.date);
        return byDate || b.time.localeCompare(a.time);
      });
      const completed = sorted.filter(appointment => appointment.status === "completed");
      return {
        key,
        name: stored.name || sorted[0].clientName,
        phone: stored.phone || sorted[0].phone,
        notes: stored.notes || "",
        visits: completed.length,
        latest: completed[0] || null,
        appointments: sorted
      };
    }).sort((a, b) => a.name.localeCompare(b.name, "es"));
    $("#client-count").textContent = `${clients.length} ${clients.length === 1 ? "CLIENTE" : "CLIENTES"}`;
    const query = $("#client-search").value.trim().toLocaleLowerCase("es");
    const filtered = clients.filter(client => `${client.name} ${client.phone}`.toLocaleLowerCase("es").includes(query));
    $("#client-list").innerHTML = filtered.map(client => {
      const initials = client.name.split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("").toUpperCase();
      return `<button type="button" class="client-row${selectedClientKey === client.key ? " selected" : ""}" data-client-key="${escapeHtml(client.key)}">
        <span class="client-avatar">${escapeHtml(initials)}</span><span class="client-row-main"><span class="client-row-name">${escapeHtml(client.name)}</span><span class="client-row-phone">${escapeHtml(client.phone || "Sin teléfono")}</span></span><span class="client-visits">${client.visits} ${client.visits === 1 ? "visita" : "visitas"}</span>
      </button>`;
    }).join("");
    $("#client-empty").hidden = filtered.length > 0;
    const selected = clients.find(client => client.key === selectedClientKey);
    if (!selected) {
      selectedClientKey = null;
      $("#client-profile").innerHTML = '<div class="profile-placeholder"><span>✳</span><h2>Elige un cliente</h2><p>Consulta su historial y guarda sus preferencias de corte para la próxima visita.</p></div>';
      return;
    }
    const latestBarber = getBarber(selected.latest?.barberId);
    const initials = selected.name.split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("").toUpperCase();
    const membership = getClientAccount(selected.phone, true);
    membership.name = selected.name;
    const avatarMarkup = membership.photoDataUrl
      ? `<img class="profile-avatar-image" src="${escapeHtml(membership.photoDataUrl)}" alt="Foto de perfil de ${escapeHtml(selected.name)}">`
      : `<span class="profile-avatar">${escapeHtml(initials)}</span>`;
    $("#client-profile").innerHTML = `
      <div class="client-profile-content">
        <div class="profile-top">${avatarMarkup}<div><h2>${escapeHtml(selected.name)}</h2><div class="profile-phone">${escapeHtml(selected.phone || "Sin teléfono registrado")}</div></div></div>
        <label class="vip-photo-upload">FOTO DE PERFIL<input type="file" accept="image/*" data-client-photo="${escapeHtml(selected.key)}"></label>
        <div class="profile-stats">
          <div class="profile-stat"><span>TOTAL VISITAS</span><strong>${selected.visits}</strong></div>
          <div class="profile-stat"><span>ÚLTIMO BARBERO</span><strong>${escapeHtml(latestBarber?.name || "—")}</strong></div>
          <div class="profile-stat"><span>ÚLTIMA VISITA</span><strong>${selected.latest ? formatShortDate(selected.latest.date) : "—"}</strong></div>
          <div class="profile-stat"><span>PUNTOS DE FIDELIDAD</span><strong>${Number(membership.loyaltyPoints) || 0} / 10</strong></div>
        </div>
        <label class="notes-heading" for="client-notes"><span>NOTAS TÉCNICAS DE CORTE</span><span class="notes-saved" id="notes-saved"></span></label>
        <textarea class="notes-input" id="client-notes" maxlength="600" placeholder="Ej. Fade medio con 0.5, barba cuadrada...">${escapeHtml(selected.notes)}</textarea>
        ${session.role === "admin" && selected.phone ? `<section class="vip-admin-control">
          <div class="profile-history-title">MEMBRESÍA VIP · ${formatMoney(membership.saldoDisponibleCop || 0)}</div>
          <label>NIVEL<select data-client-vip-tier="${escapeHtml(selected.key)}">${membershipTiers.map(tier => `<option value="${tier.id}"${tier.id === (membership?.tier || "standard") ? " selected" : ""}>${escapeHtml(tier.label)} · ${Math.round(tier.discount * 100)}%</option>`).join("")}</select></label>
          <button type="button" class="button button-outline" data-client-vip-save="${escapeHtml(selected.key)}">Guardar nivel</button>
          <label>RECARGAR COP<input type="number" min="1000" step="1000" value="30000" data-client-vip-amount="${escapeHtml(selected.key)}"></label>
          <button type="button" class="button button-primary" data-client-vip-recharge="${escapeHtml(selected.key)}">Recargar en caja</button>
        </section>` : ""}
        <div class="profile-history-title">HISTORIAL RECIENTE</div>
        ${selected.appointments.filter(appointment => appointment.status === "completed").slice(0, 5).map(appointment => `<div class="history-item"><span>${escapeHtml(getService(appointment.serviceId)?.name || "Servicio")} · ${escapeHtml(getBarber(appointment.barberId)?.name || "")}</span><span>${formatShortDate(appointment.date)}</span></div>`).join("") || '<div class="empty-state">Aún no hay visitas completadas.</div>'}
      </div>`;
  }

  function renderStoreOrders() {
    const container = $("#store-orders-list");
    const orders = (state.storeOrders || []).filter(order =>
      ["pending_payment", "paid_waiting_pickup"].includes(order.status)
    );
    container.innerHTML = orders.map(order => `
      <article class="store-order-row">
        <div><strong>${escapeHtml(order.productName)} × ${order.quantity}</strong><span>${escapeHtml(order.clientName)} · ${formatShortDate(todayKey(new Date(order.createdAt)))}</span><span>${order.status === "pending_payment" ? "Pendiente de pago" : "Pagado · pendiente de recogida"} · ${formatMoney(order.amount)}</span></div>
        <div class="store-order-actions">${order.status === "pending_payment"
          ? `<button type="button" class="button button-primary" data-store-order-pay="${escapeHtml(order.id)}">Registrar pago</button><button type="button" class="button button-outline" data-store-order-cancel="${escapeHtml(order.id)}">Cancelar pedido</button>`
          : `<button type="button" class="button button-outline" data-store-order-pickup="${escapeHtml(order.id)}">Marcar recogido</button>`}</div>
      </article>
    `).join("") || '<p class="empty-state">No hay pedidos pendientes de pago o recogida.</p>';
  }

  function openStoreOrderPaymentModal(orderId) {
    if (session.role !== "admin") return;
    const order = state.storeOrders.find(item => item.id === orderId && item.status === "pending_payment");
    if (!order) {
      notify("El pedido ya no está pendiente de pago.", true);
      return;
    }
    openModal({
      eyebrow: "TIENDA · CIERRE DE PEDIDO",
      title: "Registrar pago",
      html: `<p class="modal-description">${escapeHtml(order.productName)} × ${order.quantity} · ${escapeHtml(order.clientName)} · ${formatMoney(order.amount)}</p>
        <form id="store-order-payment-form" class="modal-form">
          <label class="full-width">MÉTODO DE PAGO<select name="method" required>${paymentMethods.map(method => `<option value="${method.value}">${method.label}</option>`).join("")}</select></label>
          <button type="submit" class="button button-primary full-width">Confirmar pago</button>
        </form>`,
      onSubmit: formData => {
        const method = String(formData.get("method"));
        const current = state.storeOrders.find(item => item.id === orderId && item.status === "pending_payment");
        if (!current || !paymentMethods.some(item => item.value === method)) return "El pedido o método de pago ya no es válido.";
        const account = getClientAccount(current.clientPhone);
        if (method === "Saldo COP" && (!account || account.saldoDisponibleCop < current.amount)) {
          return "El saldo COP del cliente no cubre el pedido.";
        }
        if (method === "Saldo COP" && current.amount > 0 &&
            !recordMoneyMovement(account, "consumo_producto", current.amount, `Compra en tienda · ${current.productName}`, current.id)) {
          return "No se pudo descontar el saldo del cliente.";
        }
        current.paymentMethod = method;
        current.status = "paid_waiting_pickup";
        current.paidAt = new Date().toISOString();
        state.transactions.push({
          id: uid("product-sale"),
          type: "income",
          category: "product",
          date: current.paidAt,
          label: current.productName,
          amount: current.amount,
          grossAmount: current.grossAmount,
          discountCop: current.discountCop,
          paymentMethod: method,
          barberId: null,
          appointmentId: null,
          productId: current.productId,
          quantity: current.quantity,
          unitCommission: getProduct(current.productId)?.commission || 0,
          commissionAmount: 0,
          clientPhone: current.clientPhone,
          pointsRedeemed: current.pointsRedeemed || 0,
          storeOrderId: current.id,
          sedeId: BRANCH_ID
        });
        saveState();
        renderAll();
        notify("Pago registrado; el pedido queda listo para recoger.");
        return null;
      }
    });
  }

  function cancelStoreOrder(orderId) {
    if (session.role !== "admin") return;
    const order = state.storeOrders.find(item => item.id === orderId && item.status === "pending_payment");
    if (!order) {
      notify("Solo se pueden cancelar pedidos pendientes de pago.", true);
      return;
    }
    const product = getProduct(order.productId);
    if (product && product.stock !== null) product.stock += order.quantity;
    const account = getClientAccount(order.clientPhone);
    if (account) {
      if (order.pointsRedeemed) account.loyaltyPoints += order.pointsRedeemed;
      if (order.discountCop) recordMoneyMovement(account, "anulacion", order.discountCop, "Reverso del descuento en pedido cancelado", order.id, "info");
    }
    order.status = "cancelled";
    order.cancelledAt = new Date().toISOString();
    saveState();
    renderAll();
    notify("Pedido cancelado; el stock y los puntos canjeados fueron restaurados.");
  }

  function markStoreOrderPickedUp(orderId) {
    if (session.role !== "admin") return;
    const order = state.storeOrders.find(item => item.id === orderId && item.status === "paid_waiting_pickup");
    if (!order) {
      notify("El pedido no está listo para recogida.", true);
      return;
    }
    order.status = "completed";
    order.pickedUpAt = new Date().toISOString();
    saveState();
    renderStoreOrders();
    notify("Pedido marcado como recogido.");
  }

  function reverseSale(transactionId) {
    if (session.role !== "admin") return;
    const transaction = state.transactions.find(item => item.id === transactionId && item.type === "income");
    const alreadyReversed = state.transactions.some(item => item.type === "reversal" && item.originalTransactionId === transactionId);
    if (!transaction || alreadyReversed) {
      notify("La venta ya fue anulada o no está disponible.", true);
      return;
    }
    openModal({
      eyebrow: "CAJA · AUDITORÍA",
      title: "Anular / reversar venta",
      html: `<p class="modal-description">Se agregará una reversa auditada de ${formatMoney(transaction.amount)} para ${escapeHtml(transaction.label)}. El movimiento original no se borrará.</p>
        <form id="reverse-sale-form" class="modal-form">
          <label class="full-width">MOTIVO DE ANULACIÓN<textarea name="reason" maxlength="240" rows="3" required placeholder="Describe por qué se anula la venta"></textarea></label>
          <button type="submit" class="button button-danger full-width">Confirmar reversa</button>
        </form>`,
      onSubmit: async formData => {
        const reason = String(formData.get("reason") || "").trim();
        const original = state.transactions.find(item => item.id === transactionId && item.type === "income");
        if (!reason) return "El motivo de anulación es obligatorio.";
        if (!original || state.transactions.some(item => item.type === "reversal" && item.originalTransactionId === transactionId)) {
          return "La venta ya fue reversada.";
        }
        if (!Number.isSafeInteger(original.amount) || original.amount < 0) return "El valor original no se puede reversar de forma segura.";
        const account = original.clientPhone ? getClientAccount(original.clientPhone) : null;
        if (original.paymentMethod === "Saldo COP" && !account) return "No se encontró la cuenta para reintegrar el saldo.";
        return window.DukesStorageAdapter.anularVenta({
          transactionId,
          reason,
          localFallback: remoteReversalId => applySaleReversalLocal(transactionId, reason, remoteReversalId)
        });
      }
    });
  }

  function applySaleReversalLocal(transactionId, reason, remoteReversalId) {
    const original = state.transactions.find(item => item.id === transactionId && item.type === "income");
    if (session.role !== "admin" || !original ||
        state.transactions.some(item => item.type === "reversal" && item.originalTransactionId === transactionId)) {
      return "La venta ya fue reversada o no está disponible.";
    }
    if (!Number.isSafeInteger(original.amount) || original.amount < 0) {
      return "El valor original no se puede reversar de forma segura.";
    }
    const account = original.clientPhone ? getClientAccount(original.clientPhone) : null;
    if (original.paymentMethod === "Saldo COP" && !account) return "No se encontró la cuenta para reintegrar el saldo.";
    if (original.paymentMethod === "Saldo COP" && original.amount > 0 &&
        !recordMoneyMovement(account, "anulacion", original.amount, `Reintegro por anulación · ${original.label}`, transactionId, "credit")) {
      return "No se pudo reintegrar el saldo del cliente.";
    }
    const product = original.category === "product" ? getProduct(original.productId) : null;
    if (product && product.stock !== null) product.stock += original.quantity || 1;
    const barber = getBarber(original.barberId);
    const commissionAmount = transactionCommission(original);
    if (barber && commissionAmount > 0) {
      if (original.liquidationId) barber.ajustePendienteCop -= commissionAmount;
      else barber.porLiquidarCop = Math.max(0, (barber.porLiquidarCop || 0) - commissionAmount);
    }
    const appointment = original.appointmentId && state.appointments.find(item => item.id === original.appointmentId);
    if (original.category === "service" && appointment && !appointment.inventoryReverted &&
        Array.isArray(appointment.inventoryApplied) && appointment.inventoryApplied.length) {
      const station = state.inventory.stations[appointment.barberId];
      if (station) {
        appointment.inventoryApplied.forEach(change => {
          station[change.itemId] = (Number(station[change.itemId]) || 0) + change.quantity;
        });
        appointment.inventoryReverted = true;
        state.inventory.movements.push({
          id: uid("inventory"),
          type: "reversal",
          date: new Date().toISOString(),
          appointmentId: appointment.id,
          barberId: appointment.barberId,
          items: appointment.inventoryApplied.map(item => ({ ...item })),
          reason,
          sedeId: BRANCH_ID
        });
      }
    }
    if (original.pointsRedeemed && original.clientPhone) {
      const account = getClientAccount(original.clientPhone, true);
      account.loyaltyPoints += original.pointsRedeemed;
    }
    if (original.pointsEarned && original.clientPhone) {
      const account = getClientAccount(original.clientPhone);
      if (account) {
        account.loyaltyPoints = Math.max(0, account.loyaltyPoints - original.pointsEarned);
        const appointment = state.appointments.find(item => item.id === original.appointmentId);
        if (appointment) appointment.loyaltyPointAwarded = false;
      }
      if (original.discountCop && original.clientPhone) {
        recordMoneyMovement(getClientAccount(original.clientPhone, true), "anulacion", original.discountCop, `Reverso de descuento · ${original.label}`, transactionId, "info");
      }
    }
    original.reversedAt = new Date().toISOString();
    original.status = "anulada";
    original.reversalReason = reason;
    state.transactions.push({
      id: remoteReversalId || uid("reversal"),
      type: "reversal",
      category: original.category,
      date: original.reversedAt,
      label: original.label,
      amount: original.amount,
      paymentMethod: original.paymentMethod,
      barberId: original.barberId || null,
      appointmentId: original.appointmentId || null,
      productId: original.productId || null,
      quantity: original.quantity || 1,
      commissionAmount: original.commissionAmount || 0,
      reason,
      pointsRedeemed: original.pointsRedeemed || 0,
      pointsEarned: original.pointsEarned || 0,
      clientPhone: original.clientPhone || null,
      originalTransactionId: original.id,
      storeOrderId: original.storeOrderId || null,
      sedeId: BRANCH_ID
    });
    if (original.storeOrderId) {
      const order = state.storeOrders.find(item => item.id === original.storeOrderId);
      if (order) {
        order.status = "reversed";
        order.reversedAt = original.reversedAt;
      }
    }
    saveState();
    renderAll();
    notify("Venta reversada; se conservó el historial y se actualizó el cierre.");
    return null;
  }

  function getProduct(id) {
    return state.inventory.products.find(product => product.id === id);
  }

  function renderInventoryProducts() {
    $("#inventory-products").innerHTML = state.inventory.products.map(product => {
      const stock = product.stock === null
        ? "Sin control"
        : `${product.stock} ${product.stock === 1 ? "unidad" : "unidades"}${product.stock === 0 ? " · Agotado" : product.stock <= 2 ? " · Bajo" : ""}`;
      return `<tr>
        <td>${escapeHtml(product.name)}</td>
        <td>${escapeHtml(stock)}</td>
        <td>${formatMoney(product.price)}</td>
        <td>${formatMoney(product.commission)}</td>
        <td><div class="inventory-row-actions"><button type="button" class="mini-action" data-product-edit="${escapeHtml(product.id)}">Editar</button><button type="button" class="mini-action positive" data-product-sale="${escapeHtml(product.id)}">Vender</button></div></td>
      </tr>`;
    }).join("");
  }

  function renderProductSales() {
    const filter = $("#cash-barber-filter");
    const selectedBarberId = filter?.value || "all";
    const sales = state.transactions
      .filter(transaction => transaction.category === "product" &&
        (selectedBarberId === "all" || transaction.barberId === selectedBarberId))
      .sort((a, b) => b.date.localeCompare(a.date));
    $("#product-sales-rows").innerHTML = sales.map(transaction => {
      const barber = getBarber(transaction.barberId);
      const reversed = transaction.type === "reversal";
      const annulled = transaction.status === "anulada";
      return `<tr>
        <td>${formatShortDate(todayKey(new Date(transaction.date)))}</td>
        <td>${annulled ? "ANULADA · " : reversed ? "Anulación · " : ""}${escapeHtml(transaction.label)}</td>
        <td>${escapeHtml(barber?.name || "—")}</td>
        <td>${transaction.quantity || 1}</td>
        <td class="align-right">${reversed ? "−" : ""}${formatMoney(transaction.amount)}</td>
        <td class="align-right">${reversed ? "−" : ""}${formatMoney(transaction.commissionAmount || 0)}</td>
      </tr>`;
    }).join("");
    $("#product-sales-empty").hidden = sales.length > 0;
  }

  function renderStationInventory() {
    const select = $("#station-barber-select");
    if (!state.barbers.some(barber => barber.id === selectedStationBarberId)) {
      selectedStationBarberId = state.barbers[0]?.id || "";
    }
    select.innerHTML = state.barbers.map(barber =>
      `<option value="${escapeHtml(barber.id)}">${escapeHtml(barber.name)}</option>`
    ).join("");
    select.value = selectedStationBarberId;
    const stock = state.inventory.stations[selectedStationBarberId] || {};
    const alerts = inventoryItems.filter(item => {
      const quantity = Number(stock[item.id]) || 0;
      return item.kind === "consumible" ? quantity <= 1 : quantity === 0;
    });
    $("#station-alert").innerHTML = alerts.length
      ? `<span class="stock-alert-label">ALERTA DE STOCK</span> ${alerts.map(item => `${escapeHtml(item.name)}: ${Number(stock[item.id]) || 0}`).join(" · ")}`
      : "Existencias de puesto sin alertas.";
    $("#station-inventory-rows").innerHTML = inventoryItems.map(item => {
      const quantity = Number(stock[item.id]) || 0;
      const status = quantity === 0 ? "Agotado" : item.kind === "consumible" && quantity <= 1 ? "Bajo" : "Disponible";
      return `<tr>
        <td>${escapeHtml(item.name)}</td>
        <td>${item.kind === "consumible" ? "Consumible" : "Herramienta"}</td>
        <td>${quantity}</td>
        <td><span class="stock-status${quantity === 0 ? " empty" : item.kind === "consumible" && quantity <= 1 ? " low" : ""}">${status}</span></td>
      </tr>`;
    }).join("");
  }

  function renderConsumptionTable() {
    const consumables = inventoryItems.filter(item => item.kind === "consumible");
    const columns = [
      { id: "b2", label: "CORTE B2" },
      { id: "m3", label: "CORTE M3" },
      { id: "h4", label: "CORTE H4" },
      { id: "full", label: "FULL EXPERIENCE" },
      { id: "additional", label: "ADICIONAL EN SILLA" }
    ];
    $("#consumption-grid").innerHTML = `<table class="data-table consumption-table">
      <thead><tr><th>INSUMO</th>${columns.map(column => `<th>${column.label}</th>`).join("")}</tr></thead>
      <tbody>${consumables.map(item => `<tr><td>${escapeHtml(item.name)}</td>${columns.map(column => `
        <td><input type="number" min="0" max="99" step="1" inputmode="numeric" aria-label="${escapeHtml(item.name)} para ${column.label}" data-consumption-service="${column.id}" data-consumption-item="${item.id}" value="${Number(state.inventory.consumption?.[column.id]?.[item.id]) || 0}"></td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
  }

  function renderServicePricing() {
    $("#service-pricing-fields").innerHTML = getServices().map(service => `
      <label>${escapeHtml(service.name)} · PRECIO COP
        <input type="number" name="price-${escapeHtml(service.id)}" min="1" step="1" inputmode="numeric" value="${service.price}" required>
      </label>
    `).join("");
  }

  function saveServicePricing(event) {
    event.preventDefault();
    if (session.role !== "admin") {
      notify("Solo Administración puede editar las tarifas.", true);
      return;
    }
    const form = event.currentTarget;
    const nextPrices = {};
    for (const service of services) {
      const price = Number(form.elements[`price-${service.id}`]?.value);
      if (!Number.isSafeInteger(price) || price <= 0) {
        notify(`Ingresa una tarifa entera válida para ${service.name}.`, true);
        return;
      }
      nextPrices[service.id] = price;
    }
    state.servicePrices = nextPrices;
    saveState();
    renderAll();
    notify("Tarifas guardadas. Se mantienen las comisiones 50/50.");
  }

  function renderEquipment() {
    const barberOptions = `<option value="">Sin asignar</option>${state.barbers.map(barber =>
      `<option value="${escapeHtml(barber.id)}">${escapeHtml(barber.name)}</option>`
    ).join("")}`;
    $("#equipment-rows").innerHTML = state.inventory.equipment.map(item => `
      <tr data-equipment-id="${escapeHtml(item.id)}">
        <td>${escapeHtml(item.name)}</td>
        <td><select data-equipment-status aria-label="Estado de ${escapeHtml(item.name)}">
          <option value="operational"${item.status === "operational" ? " selected" : ""}>Operativo</option>
          <option value="maintenance"${item.status === "maintenance" ? " selected" : ""}>En mantenimiento</option>
          <option value="assigned"${item.status === "assigned" ? " selected" : ""}>Asignado a silla</option>
        </select></td>
        <td><select data-equipment-barber aria-label="Silla asignada a ${escapeHtml(item.name)}">${barberOptions}</select></td>
        <td><input type="text" maxlength="160" data-equipment-notes aria-label="Observaciones de ${escapeHtml(item.name)}" value="${escapeHtml(item.notes || "")}" placeholder="Observaciones"></td>
      </tr>`).join("");
    state.inventory.equipment.forEach(item => {
      const select = $(`[data-equipment-id="${CSS.escape(item.id)}"] [data-equipment-barber]`);
      if (select) select.value = item.barberId || "";
    });
  }

  function renderInventory() {
    renderInventoryProducts();
    renderStationInventory();
    renderConsumptionTable();
    renderEquipment();
    renderServicePricing();
    renderAccessSettings();
    renderAdminWallets();
    renderAdminBarberProfiles();
    renderAdminBranches();
  }

  function clearPrivateViewData() {
    [
      "#agenda-board", "#cash-metrics", "#movement-rows", "#settlement-list", "#product-sales-rows",
      "#client-list", "#client-profile", "#inventory-products", "#station-inventory-rows",
      "#consumption-grid", "#equipment-rows", "#barber-appointments",
      "#barber-station", "#barber-balance-movements", "#barber-space-reservations",
      "#admin-balance-wallets", "#addition-approval-list", "#admin-space-reservations", "#store-orders-list",
      "#access-pin-grid", "#service-pricing-fields", "#admin-barber-profiles", "#admin-branch-list",
      "#liquidation-preview", "#liquidation-history", "#barber-profile-editor", "#barber-liquidation-history"
    ].forEach(selector => $(selector).replaceChildren());
    $("#barbershop-close").replaceChildren();
    $("#access-settings-form").elements.adminPassword.value = "";
    $("#client-count").textContent = "";
    $("#station-alert").textContent = "";
    $("#settlement-total-value").textContent = "";
    $("#cash-date-label").textContent = "";
    $("#agenda-date-label").textContent = "";
    $("#barber-wallet-balance").textContent = "";
    $("#barber-wallet-blocked").textContent = "";
    $("#approval-count").textContent = "";
    $("#ready-payment-alert").hidden = true;
    $("#admin-alert-panel").hidden = true;
  }

  function renderAll() {
    renderBranchMap();
    if (session.role !== "barber") renderBookingOptions();
    if (session.role === "client") {
      clearPrivateViewData();
      renderPublicStore();
      renderClientAccount();
    } else if (session.role === "barber") {
      clearPrivateViewData();
      $("#public-products").replaceChildren();
      $("#client-account-content").replaceChildren();
      $("#client-account-content").hidden = true;
      renderBarberWorkspace();
    } else {
      renderPublicStore();
      renderClientAccount();
      renderAgenda();
      renderCash();
      renderClients();
      renderInventory();
      renderLiquidations();
      renderBarberWorkspace();
    }
  }

  function renderBranchMap() {
    const origin = branchOrigin;
    const branches = state.branches.slice().sort((a, b) => {
      if (!origin) return String(a.name).localeCompare(String(b.name), "es");
      const distance = branch => {
        const radians = value => value * Math.PI / 180;
        const dLat = radians(Number(branch.latitude) - origin.latitude);
        const dLon = radians(Number(branch.longitude) - origin.longitude);
        const lat1 = radians(origin.latitude);
        const lat2 = radians(Number(branch.latitude));
        const haversine = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
        return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
      };
      return distance(a) - distance(b);
    });
    $("#branch-location-status").textContent = branchLocationStatus;
    $("#branch-list").innerHTML = branches.map(branch => {
      const coordinates = `${Number(branch.latitude).toFixed(6)},${Number(branch.longitude).toFixed(6)}`;
      const distance = origin
        ? (() => {
          const toRadians = value => value * Math.PI / 180;
          const dLat = toRadians(Number(branch.latitude) - origin.latitude);
          const dLon = toRadians(Number(branch.longitude) - origin.longitude);
          const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(origin.latitude)) *
            Math.cos(toRadians(Number(branch.latitude))) * Math.sin(dLon / 2) ** 2;
          return `${(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1)} km`;
        })()
        : "";
      return `<article class="branch-card"><div><strong>${escapeHtml(branch.name)}</strong><span>${escapeHtml(branch.address)}</span><small>${coordinates}${distance ? ` · ${distance}` : ""}</small></div><a class="button button-outline" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(coordinates)}" target="_blank" rel="noopener noreferrer">Abrir mapa</a></article>`;
    }).join("") || '<p class="empty-state">No hay sedes configuradas.</p>';
  }

  function renderAdminBranches() {
    if (session.role !== "admin") return;
    $("#admin-branch-list").innerHTML = state.branches.map(branch => `
      <form class="branch-edit-form" data-branch-edit="${escapeHtml(branch.id)}">
        <label>NOMBRE<input name="name" value="${escapeHtml(branch.name)}" maxlength="70" required></label>
        <label>DIRECCIÓN<input name="address" value="${escapeHtml(branch.address)}" maxlength="160" required></label>
        <label>LATITUD<input name="latitude" type="number" step="0.000001" min="-90" max="90" value="${Number(branch.latitude)}" required></label>
        <label>LONGITUD<input name="longitude" type="number" step="0.000001" min="-180" max="180" value="${Number(branch.longitude)}" required></label>
        <button type="submit" class="button button-outline">Guardar sede</button>
      </form>`).join("");
  }

  function showView(name) {
    const allowed = session.role === "admin"
      ? ["agenda", "reservas", "caja", "liquidaciones", "clientes", "inventario"]
      : session.role === "barber" ? ["barbero"] : ["reservas"];
    if (!allowed.includes(name)) return;
    $$(".view").forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
    $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === name));
    $("#brand-cover").hidden = name !== "reservas";
    if (name === "reservas") renderBookingOptions();
    if (name === "agenda") renderAgenda();
    if (name === "caja") renderCash();
    if (name === "liquidaciones") renderLiquidations();
    if (name === "clientes") renderClients();
    if (name === "inventario") renderInventory();
  }

  function refundAppointmentExtras(appointment, refundRental = true, rejectionReason = "Cita cancelada por Recepción.") {
    const wallet = getBarberWallet(appointment.barberId);
    (appointment.additions || []).forEach(addition => {
      if (addition.type === "service" && addition.commissionCop && !addition.commissionReversed) {
        recordMoneyMovement(wallet, "anulacion", addition.commissionCop, `Reverso de comisión · ${addition.name}`, appointment.id, "credit");
        addition.commissionReversed = true;
      }
      const product = addition.type === "product" ? getProduct(addition.itemId) : null;
      if (product && product.stock !== null && addition.stockDebited && !addition.stockRefunded) {
        product.stock += 1;
        addition.stockRefunded = true;
      }
    });
    if (refundRental && appointment.equipmentKitId && !appointment.rentalRefunded) {
      const membership = getClientAccount(appointment.phone);
      const kit = equipmentRentalKits.find(item => item.id === appointment.equipmentKitId);
      if (membership && kit) recordMoneyMovement(membership, "anulacion", kit.costCop, "Reembolso por alquiler cancelado", appointment.id, "credit");
      appointment.rentalRefunded = true;
    }
    appointment.additionRequests = (appointment.additionRequests || []).map(request =>
      request.status === "pendiente_aprobacion" ? { ...request, status: "rejected", reason: rejectionReason } : request
    );
  }

  function setAppointmentStatus(id, status, reason = "") {
    const appointment = state.appointments.find(item => item.id === id);
    if (!appointment) {
      notify("No se encontró la cita seleccionada.", true);
      return;
    }
    const canStartOwnAppointment = session.role === "barber" && appointment.barberId === session.barberId &&
      appointment.status === "pending" && status === "chair";
    if (session.role !== "admin" && !canStartOwnAppointment) {
      notify("No tienes permiso para cambiar esta cita.", true);
      return;
    }
    if (appointment.status === "completed" || appointment.status === "cancelled") {
      notify("Esta cita ya no admite cambios de estado.", true);
      return;
    }
    if (status === "cancelled" && session.role === "admin") {
      refundAppointmentExtras(appointment, reason !== "no-show");
    }
    appointment.status = status;
    appointment.cancelReason = reason;
    saveState();
    renderAll();
  }

  function openModal({ eyebrow = "NUEVA OPERACIÓN", title, html, onSubmit }) {
    $("#modal-eyebrow").textContent = eyebrow;
    $("#modal-title").textContent = title;
    $("#modal-content").innerHTML = html;
    $("#modal-backdrop").hidden = false;
    const form = $("#modal-content form");
    if (form && onSubmit) {
      form.addEventListener("submit", async event => {
        event.preventDefault();
        const submitButton = event.submitter || $("button[type='submit']", form);
        if (submitButton) submitButton.disabled = true;
        const oldError = $(".modal-error", form);
        if (oldError) oldError.remove();
        try {
          const error = await onSubmit(new FormData(form), form);
          if (error) {
            const errorMessage = document.createElement("p");
            errorMessage.className = "modal-error";
            errorMessage.textContent = error;
            form.appendChild(errorMessage);
            if (submitButton) submitButton.disabled = false;
          } else {
            closeModal();
          }
        } catch (error) {
          console.error("No se pudo completar la operación del formulario.", error);
          const errorMessage = document.createElement("p");
          errorMessage.className = "modal-error";
          errorMessage.textContent = error.message || "No se pudo completar la operación.";
          form.appendChild(errorMessage);
          if (submitButton) submitButton.disabled = false;
        }
      });
    }
    $("#close-modal").focus();
  }

  function closeModal() {
    $("#modal-backdrop").hidden = true;
    $("#modal-content").replaceChildren();
  }

  function closeAccessModal() {
    $("#access-backdrop").hidden = true;
    $("#access-error").hidden = true;
  }

  function updateAccessFormFields() {
    const form = $("#access-form");
    const isBarber = form.elements.role.value === "barber";
    $("[data-admin-credential]").hidden = isBarber;
    $("[data-barber-credential]").hidden = !isBarber;
    $("[data-pin-credential]").hidden = !isBarber;
    form.elements.adminPassword.required = !isBarber;
    form.elements.barberId.required = isBarber;
    form.elements.pin.required = isBarber;
  }

  function openAccessModal() {
    const form = $("#access-form");
    form.reset();
    form.elements.barberId.innerHTML = state.barbers.map(barber =>
      `<option value="${escapeHtml(barber.id)}">${escapeHtml(barber.name)}</option>`
    ).join("");
    $("#access-error").hidden = true;
    updateAccessFormFields();
    $("#access-backdrop").hidden = false;
    form.elements.role.focus();
  }

  function signOutToClient() {
    session.role = "client";
    session.barberId = null;
    authenticatedClientPhone = null;
    vipLookupPhone = "";
    $("#client-auth-form").reset();
    updateClientAuthFields();
    $("#client-auth-status").textContent = "Sesión cerrada. La información de la cuenta ya no se muestra.";
    renderClientAccount();
    closeModal();
    closeAccessModal();
    renderAccessUI();
  }

  function renderWalkInTimes(form) {
    const serviceId = form.elements.serviceId.value;
    const barberId = form.elements.barberId.value;
    const date = form.elements.date.value;
    const select = form.elements.time;
    if (!serviceId || !barberId || !date) {
      select.innerHTML = '<option value="">Elige servicio, barbero y fecha</option>';
      return;
    }
    const times = getBookableTimes(serviceId, barberId, date);
    const previous = select.value;
    select.innerHTML = times.length
      ? times.map(time => `<option value="${time}">${formatTime(time)}</option>`).join("")
      : '<option value="">Sin horarios disponibles</option>';
    if (times.includes(previous)) select.value = previous;
  }

  function openWalkInModal() {
    const serviceOptions = getServices().map(service => `<option value="${service.id}">${escapeHtml(service.name)} · ${formatMoney(service.price)}</option>`).join("");
    const barberOptions = state.barbers.map(barber => `<option value="${escapeHtml(barber.id)}">${escapeHtml(barber.name)}</option>`).join("");
    openModal({
      eyebrow: "RECEPCIÓN · NUEVA CITA",
      title: "Registrar cita",
      html: `<p class="modal-description">Reserva manual o cliente que llega sin cita. El horario se comprueba antes de guardar.</p>
        <form id="walkin-form" class="modal-form">
          <label class="full-width">NOMBRE DEL CLIENTE<input name="name" required maxlength="70" placeholder="Nombre y apellido" autocomplete="name"></label>
          <label class="full-width">WHATSAPP <span>(opcional)</span><input name="phone" type="tel" maxlength="20" inputmode="tel" placeholder="300 123 4567"></label>
          <label>SERVICIO<select name="serviceId">${serviceOptions}</select></label>
          <label>BARBERO<select name="barberId">${barberOptions}</select></label>
          <label>FECHA<input name="date" type="date" value="${agendaDate}" required></label>
          <label>HORA<select name="time" required></select></label>
          <button type="submit" class="button button-primary full-width">Guardar cita <span>→</span></button>
        </form>`,
      onSubmit: formData => {
        const name = String(formData.get("name") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const service = getService(String(formData.get("serviceId")));
        const barberId = String(formData.get("barberId"));
        const date = String(formData.get("date"));
        const time = String(formData.get("time"));
        if (!name || !service || !getBarber(barberId) || !time) return "Completa todos los campos requeridos.";
        if (!isAvailable(barberId, date, time, service.duration)) return "Ese horario acaba de ocuparse. Elige otro horario.";
        addAppointment({ name, phone, serviceId: service.id, barberId, date, time, source: "Llegó sin reserva" });
        agendaDate = date;
        $("#agenda-date").value = date;
        renderAll();
        notify("Cita registrada correctamente.");
        return null;
      }
    });
    const form = $("#walkin-form");
    renderWalkInTimes(form);
    form.addEventListener("change", event => {
      if (["serviceId", "barberId", "date"].includes(event.target.name)) renderWalkInTimes(form);
    });
  }

  function addAppointment({ name, phone, serviceId, barberId, date, time, source, workspaceUse = "barber-service", equipmentKitId = "", equipmentIds = [] }) {
    const appointment = {
      id: uid("appointment"), date, time, serviceId, barberId,
      clientName: name, phone, status: "pending", source, notes: "",
      workspaceUse,
      equipmentKitId,
      equipmentIds,
      additions: [],
      additionRequests: [],
      sedeId: BRANCH_ID
    };
    state.appointments.push(appointment);
    const key = clientKey(phone, appointment.id);
    if (!state.clients[key]) state.clients[key] = { name, phone, notes: "", sedeId: BRANCH_ID };
    else {
      state.clients[key].name = name;
      if (phone) state.clients[key].phone = phone;
    }
    const account = getClientAccount(phone, true);
    if (account) {
      if (!account.name) account.name = name;
      account.sedeId = BRANCH_ID;
    }
    saveState();
    return appointment;
  }

  function openProductSaleModal(productId = state.inventory.products[0]?.id) {
    const product = getProduct(productId);
    if (!product) {
      notify("No se encontró el producto seleccionado.", true);
      return;
    }
    const productOptions = state.inventory.products.map(item =>
      `<option value="${escapeHtml(item.id)}"${item.id === product.id ? " selected" : ""}>${escapeHtml(item.name)} · ${formatMoney(item.price)}</option>`
    ).join("");
    const barberOptions = `<option value="">Sin asignar</option>${state.barbers.map(barber =>
      `<option value="${escapeHtml(barber.id)}">${escapeHtml(barber.name)}</option>`
    ).join("")}`;
    openModal({
      eyebrow: "VITRINA · NUEVA VENTA",
      title: "Registrar venta",
      html: `<p class="modal-description">La comisión por unidad es fija para cada producto; el precio de venta puede editarse desde la vitrina.</p>
        <form id="product-sale-form" class="modal-form">
          <label class="full-width">PRODUCTO<select name="productId" required>${productOptions}</select></label>
          <label>CANTIDAD<input name="quantity" type="number" min="1" step="1" value="1" required inputmode="numeric"></label>
          <label>BARBERO<select name="barberId">${barberOptions}</select></label>
          <label class="full-width">WHATSAPP DEL CLIENTE (VIP)<input name="clientPhone" type="tel" inputmode="tel" placeholder="300 123 4567"></label>
          <p class="modal-description full-width" id="product-sale-vip-quote">Ingresa el WhatsApp del cliente para aplicar el descuento VIP disponible.</p>
          <label class="full-width">MÉTODO DE PAGO<select name="paymentMethod" required>${paymentMethods.map(method => `<option value="${method.value}">${method.label}</option>`).join("")}</select></label>
          <button type="submit" class="button button-primary full-width">Registrar venta <span>→</span></button>
        </form>`,
      onSubmit: formData => {
        const selectedProduct = getProduct(String(formData.get("productId")));
        const quantity = Number(formData.get("quantity"));
        const barberId = String(formData.get("barberId") || "");
        const clientPhone = String(formData.get("clientPhone") || "").trim();
        const paymentMethod = String(formData.get("paymentMethod"));
        if (!selectedProduct || !Number.isSafeInteger(quantity) || quantity <= 0 ||
            (barberId && !getBarber(barberId)) ||
            !paymentMethods.some(method => method.value === paymentMethod)) {
          return "Revisa producto, cantidad, barbero y método de pago.";
        }
        if (selectedProduct.stock !== null && selectedProduct.stock < quantity) {
          return `Stock insuficiente de ${selectedProduct.name}. Hay ${selectedProduct.stock} unidades.`;
        }
        const grossAmount = selectedProduct.price * quantity;
        const vipQuote = getVipQuote(clientPhone, grossAmount);
        const amount = grossAmount - vipQuote.discountCop;
        const commissionAmount = selectedProduct.commission * quantity;
        if (!Number.isSafeInteger(grossAmount) || !Number.isSafeInteger(amount) || !Number.isSafeInteger(commissionAmount)) {
          return "El valor total o la comisión de la venta excede el límite permitido.";
        }
        const membership = getClientAccount(clientPhone);
        if (paymentMethod === "Saldo COP" && (!membership || membership.saldoDisponibleCop < amount)) {
          return "El saldo COP disponible no cubre esta compra.";
        }
        if (paymentMethod === "Saldo COP" && amount > 0 && !recordMoneyMovement(membership, "consumo_producto", amount, `Compra en vitrina · ${selectedProduct.name}`)) {
          return "No se pudo descontar el saldo COP.";
        }
        if (vipQuote.discountCop && membership) {
          recordMoneyMovement(membership, "descuento_vip", vipQuote.discountCop, `Descuento aplicado · ${selectedProduct.name}`);
          if (vipQuote.pointsToRedeem) membership.loyaltyPoints -= vipQuote.pointsToRedeem;
        }
        if (selectedProduct.stock !== null) selectedProduct.stock -= quantity;
        const transaction = {
          id: uid("product-sale"),
          type: "income",
          category: "product",
          date: new Date().toISOString(),
          label: selectedProduct.name,
          amount,
          grossAmount,
          discountCop: vipQuote.discountCop,
          paymentMethod,
          barberId: barberId || null,
          appointmentId: null,
          productId: selectedProduct.id,
          quantity,
          unitCommission: selectedProduct.commission,
          commissionAmount,
          clientPhone: membership?.phone || null,
          pointsRedeemed: vipQuote.pointsToRedeem,
          sedeId: BRANCH_ID
        };
        if (barberId && !accrueBarberCommission(barberId, commissionAmount)) {
          return "No se pudo actualizar la liquidación del barbero.";
        }
        state.transactions.push(transaction);
        saveState();
        renderAll();
        notify(vipQuote.discountCop
          ? `Venta registrada con descuento VIP de ${formatMoney(vipQuote.discountCop)}.`
          : "Venta registrada y stock actualizado.");
        return null;
      }
    });
    const form = $("#product-sale-form");
    const updateVipQuote = () => {
      const selectedProduct = getProduct(form.elements.productId.value);
      const quantity = Number(form.elements.quantity.value);
      const phone = form.elements.clientPhone.value;
      const quote = selectedProduct && Number.isSafeInteger(quantity) && quantity > 0
        ? getVipQuote(phone, selectedProduct.price * quantity)
        : { discountCop: 0, tier: null };
      $("#product-sale-vip-quote").textContent = quote.discountCop
        ? `${quote.tier?.label || "Membresía"}: descuento ${formatMoney(quote.discountCop)}${quote.pointsToRedeem ? " · incluye canje de 10 puntos" : ""}.`
        : "Sin descuento VIP disponible para este WhatsApp o saldo.";
    };
    form.addEventListener("input", updateVipQuote);
    form.addEventListener("change", updateVipQuote);
  }

  function openProductEditModal(productId) {
    const product = getProduct(productId);
    if (!product) {
      notify("No se encontró el producto seleccionado.", true);
      return;
    }
    openModal({
      eyebrow: "VITRINA · CONFIGURACIÓN",
      title: `Editar ${product.name}`,
      html: `<form id="product-edit-form" class="modal-form">
        <label class="full-width">PRECIO DE VENTA (COP)<input name="price" type="number" min="1" step="1" value="${product.price}" required inputmode="numeric"></label>
        <label class="full-width">STOCK<input name="stock" type="number" min="0" step="1" value="${product.stock ?? ""}" inputmode="numeric" ${product.stock === null ? "disabled" : ""}></label>
        <label class="full-width inventory-checkbox"><input type="checkbox" name="trackStock"${product.stock === null ? "" : " checked"}> Controlar stock de este producto</label>
        <p class="modal-description full-width">Comisión fija por unidad: ${formatMoney(product.commission)}. No es editable.</p>
        <button type="submit" class="button button-primary full-width">Guardar producto <span>→</span></button>
      </form>`,
      onSubmit: formData => {
        const price = Number(formData.get("price"));
        const trackStock = formData.get("trackStock") === "on";
        const rawStock = String(formData.get("stock") || "").trim();
        const stock = Number(rawStock);
        if (!Number.isSafeInteger(price) || price <= 0) return "Ingresa un precio entero mayor que cero.";
        if (trackStock && (!rawStock || !Number.isSafeInteger(stock) || stock < 0)) return "Ingresa una existencia entera igual o mayor que cero.";
        product.price = price;
        product.stock = trackStock ? stock : null;
        saveState();
        renderAll();
        notify("Producto actualizado.");
        return null;
      }
    });
    const form = $("#product-edit-form");
    form.elements.trackStock.addEventListener("change", () => {
      form.elements.stock.disabled = !form.elements.trackStock.checked;
    });
  }

  function saveConsumptionConfig() {
    const next = {};
    for (const serviceId of serviceConsumptionKeys) {
      next[serviceId] = {};
      for (const item of inventoryItems.filter(entry => entry.kind === "consumible")) {
        const input = $(`[data-consumption-service="${serviceId}"][data-consumption-item="${item.id}"]`);
        const rawQuantity = input.value.trim();
        const quantity = Number(rawQuantity);
        if (!rawQuantity || !Number.isSafeInteger(quantity) || quantity < 0 || quantity > 99) {
          notify("Cada consumo debe ser un número entero entre 0 y 99.", true);
          input.focus();
          return;
        }
        next[serviceId][item.id] = quantity;
      }
    }
    state.inventory.consumption = next;
    saveState();
    renderInventory();
    notify("Consumos por servicio guardados.");
  }

  function openReplenishModal() {
    const barber = getBarber(selectedStationBarberId);
    if (!barber) {
      notify("Selecciona un puesto válido.", true);
      return;
    }
    const itemOptions = inventoryItems.map(item =>
      `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`
    ).join("");
    const productOptions = state.inventory.products.map(product =>
      `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)} · ${product.stock === null ? "stock sin control" : `${product.stock} disponibles`}</option>`
    ).join("");
    openModal({
      eyebrow: "INVENTARIO · REPOSICIÓN",
      title: `Reponer ${barber.name}`,
      html: `<p class="modal-description">La reposición aumenta el stock del puesto. Si sale de caja, se registra como gasto y no modifica las comisiones del servicio.</p>
        <form id="replenish-form" class="modal-form">
          <label class="full-width">INSUMO O HERRAMIENTA<select name="itemId" required>${itemOptions}</select></label>
          <label>CANTIDAD<input name="quantity" type="number" min="1" step="1" value="1" required inputmode="numeric"></label>
          <label class="full-width">ORIGEN<select name="source"><option value="showcase">Vitrina</option><option value="cash">Gasto de caja</option></select></label>
          <label class="full-width" data-showcase-source>PRODUCTO QUE SALE DE VITRINA<select name="productId">${productOptions}</select></label>
          <label class="full-width" data-cash-source hidden>VALOR DEL GASTO (COP)<input name="cost" type="number" min="1" step="1" inputmode="numeric" placeholder="0"></label>
          <button type="submit" class="button button-primary full-width">Reponer puesto <span>→</span></button>
        </form>`,
      onSubmit: formData => {
        const itemId = String(formData.get("itemId"));
        const item = inventoryItems.find(entry => entry.id === itemId);
        const quantity = Number(formData.get("quantity"));
        const source = String(formData.get("source"));
        const station = state.inventory.stations[barber.id];
        if (!item || !station || !Number.isSafeInteger(quantity) || quantity <= 0) return "Selecciona un insumo y una cantidad válida.";
        const updatedStock = (Number(station[item.id]) || 0) + quantity;
        if (!Number.isSafeInteger(updatedStock)) return "La existencia resultante excede el límite permitido.";
        let sourceProduct = null;
        let cost = 0;
        if (source === "showcase") {
          sourceProduct = getProduct(String(formData.get("productId")));
          if (!sourceProduct || sourceProduct.stock === null) return "Este producto no tiene stock controlado. Registra su existencia o elige gasto de caja.";
          if (sourceProduct.stock < quantity) return `Stock insuficiente en vitrina: hay ${sourceProduct.stock} unidades.`;
          sourceProduct.stock -= quantity;
        } else if (source === "cash") {
          cost = Number(formData.get("cost"));
          if (!Number.isSafeInteger(cost) || cost <= 0) return "Ingresa el costo real de la reposición.";
          state.transactions.push({
            id: uid("move"),
            type: "expense",
            category: "expense",
            date: new Date().toISOString(),
            label: `Reposición puesto · ${item.name} · ${barber.name}`,
            amount: cost,
            paymentMethod: "Efectivo",
            barberId: null,
            appointmentId: null,
            sedeId: BRANCH_ID
          });
        } else {
          return "Selecciona un origen válido para la reposición.";
        }
        station[item.id] = updatedStock;
        state.inventory.movements.push({
          id: uid("inventory"),
          type: "replenishment",
          date: new Date().toISOString(),
          barberId: barber.id,
          itemId: item.id,
          quantity,
          source,
          productId: sourceProduct?.id || null,
          cost,
          sedeId: BRANCH_ID
        });
        saveState();
        renderAll();
        notify("Puesto repuesto correctamente.");
        return null;
      }
    });
    const form = $("#replenish-form");
    const updateSource = () => {
      const fromCash = form.elements.source.value === "cash";
      $("[data-showcase-source]", form).hidden = fromCash;
      $("[data-cash-source]", form).hidden = !fromCash;
    };
    form.elements.source.addEventListener("change", updateSource);
    updateSource();
  }

  function appointmentInventoryChanges(appointment, includeAdditional) {
    const totals = {};
    const addUsage = configuration => {
      Object.entries(configuration || {}).forEach(([itemId, quantity]) => {
        if (inventoryItems.some(item => item.id === itemId && item.kind === "consumible")) {
          totals[itemId] = (totals[itemId] || 0) + (Number(quantity) || 0);
        }
      });
    };
    addUsage(state.inventory.consumption[appointment.serviceId]);
    (appointment.additions || []).filter(addition => addition.type === "service")
      .forEach(addition => addUsage(state.inventory.consumption[addition.itemId]));
    if (includeAdditional) addUsage(state.inventory.consumption.additional);
    return Object.entries(totals)
      .filter(([, quantity]) => quantity > 0)
      .map(([itemId, quantity]) => ({ itemId, quantity, sedeId: BRANCH_ID }));
  }

  function applyAppointmentInventory(appointment, includeAdditional) {
    const station = state.inventory.stations[appointment.barberId];
    if (!station) return "No se encontró el inventario del puesto asignado.";
    const changes = appointmentInventoryChanges(appointment, includeAdditional);
    const shortage = changes.find(change => (Number(station[change.itemId]) || 0) < change.quantity);
    if (shortage) {
      const item = inventoryItems.find(entry => entry.id === shortage.itemId);
      return `Stock insuficiente de ${item?.name || "insumo"} en ${getBarber(appointment.barberId)?.name || "el puesto"}. Reponlo antes de completar la cita.`;
    }
    changes.forEach(change => {
      station[change.itemId] -= change.quantity;
    });
    appointment.inventoryApplied = changes;
    appointment.inventoryReverted = false;
    appointment.additionalApplied = Boolean(includeAdditional);
    return null;
  }

  function revertAppointmentInventory(appointmentId) {
    const appointment = state.appointments.find(item => item.id === appointmentId);
    if (!appointment || appointment.status !== "completed" ||
        !Array.isArray(appointment.inventoryApplied) || !appointment.inventoryApplied.length ||
        appointment.inventoryReverted) {
      notify("Esta cita no tiene un descuento de inventario pendiente por revertir.", true);
      return;
    }
    const station = state.inventory.stations[appointment.barberId];
    if (!station) {
      notify("No se encontró el puesto para revertir el descuento.", true);
      return;
    }
    appointment.inventoryApplied.forEach(change => {
      station[change.itemId] = (Number(station[change.itemId]) || 0) + change.quantity;
    });
    appointment.inventoryReverted = true;
    state.inventory.movements.push({
      id: uid("inventory"),
      type: "reversal",
      date: new Date().toISOString(),
      appointmentId: appointment.id,
      barberId: appointment.barberId,
      items: appointment.inventoryApplied.map(item => ({ ...item })),
      sedeId: BRANCH_ID
    });
    saveState();
    renderAll();
    notify("Descuento de inventario revertido. La cita y el cobro no se modificaron.");
  }

  function addBarberAdditional(appointmentId) {
    const appointment = state.appointments.find(item => item.id === appointmentId);
    if (session.role !== "barber" || !appointment || appointment.barberId !== session.barberId || appointment.status !== "chair") {
      notify("Solo puedes proponer adicionales para una cita tuya que esté en silla.", true);
      return;
    }
    const wallet = getBarberWallet(session.barberId);
    if (!wallet || wallet.saldoDisponibleCop < MIN_BARBER_BALANCE_COP) {
      notify(`Necesitas un saldo mínimo de ${formatMoney(MIN_BARBER_BALANCE_COP)} para proponer adicionales.`, true);
      return;
    }
    const select = $(`[data-barber-addition-select="${CSS.escape(appointmentId)}"]`);
    const [type, itemId] = (select?.value || "").split(":");
    const item = type === "service" ? getService(itemId) : type === "product" ? getProduct(itemId) : null;
    if (!item) {
      notify("Selecciona un servicio o producto oficial.", true);
      return;
    }
    const reservedProducts = [
      ...(appointment.additions || []).filter(addition => addition.type === "product" && addition.itemId === itemId),
      ...(appointment.additionRequests || []).filter(request => request.type === "product" && request.itemId === itemId && request.status === "pendiente_aprobacion")
    ].length;
    if (type === "product" && item.stock !== null && item.stock <= reservedProducts) {
      notify(`Stock insuficiente de ${item.name}.`, true);
      return;
    }
    appointment.additionRequests = appointment.additionRequests || [];
    appointment.additionRequests.push({
      id: uid("addition"),
      type,
      itemId,
      name: item.name,
      amount: item.price,
      commissionCop: type === "service" ? Math.round(item.price * COMMISSION_RATE) : 0,
      status: "pendiente_aprobacion",
      requestedAt: new Date().toISOString(),
      sedeId: BRANCH_ID
    });
    appointment.readyForPayment = false;
    saveState();
    renderAll();
    notify(`${item.name} enviado para aprobación de Recepción.`);
  }

  function approveBarberAdditional(appointmentId, requestId) {
    if (session.role !== "admin") {
      notify("Solo Administración puede aprobar adicionales.", true);
      return;
    }
    const appointment = state.appointments.find(item => item.id === appointmentId);
    const request = appointment?.additionRequests?.find(item => item.id === requestId);
    if (!appointment || appointment.status !== "chair" || !request || request.status !== "pendiente_aprobacion") {
      notify("La solicitud ya no está disponible para aprobación.", true);
      return;
    }
    if (request.type === "service") {
      const wallet = getBarberWallet(appointment.barberId);
      if (!wallet || wallet.saldoDisponibleCop < request.commissionCop) {
        notify("El barbero no tiene saldo COP suficiente para autorizar el débito del 50%.", true);
        return;
      }
      if (!recordMoneyMovement(wallet, "comision_adicional_50", request.commissionCop, `Comisión compartida · ${request.name}`, appointment.id)) {
        notify("No se pudo descontar la comisión en COP.", true);
        return;
      }
    } else if (request.type === "product") {
      const product = getProduct(request.itemId);
      if (!product || (product.stock !== null && product.stock < 1)) {
        notify(`No hay stock disponible de ${request.name}.`, true);
        return;
      }
      if (product.stock !== null) product.stock -= 1;
      request.stockDebited = product.stock !== null;
    }
    request.status = "approved";
    request.approvedAt = new Date().toISOString();
    appointment.additions = appointment.additions || [];
    appointment.additions.push({
      id: request.id,
      type: request.type,
      itemId: request.itemId,
      name: request.name,
      amount: request.amount,
      commissionCop: request.commissionCop || 0,
      stockDebited: Boolean(request.stockDebited),
      sedeId: BRANCH_ID
    });
    saveState();
    renderAll();
    notify(`${request.name} aprobado y agregado al cobro.`);
  }

  function openRejectAdditionalModal(appointmentId, requestId) {
    if (session.role !== "admin") return;
    const appointment = state.appointments.find(item => item.id === appointmentId);
    const request = appointment?.additionRequests?.find(item => item.id === requestId);
    if (!request || request.status !== "pendiente_aprobacion") {
      notify("La solicitud ya no está pendiente.", true);
      return;
    }
    openModal({
      eyebrow: "RECEPCIÓN · ADICIONAL",
      title: "Rechazar solicitud",
      html: `<p class="modal-description">${escapeHtml(request.name)} · ${escapeHtml(appointment.clientName)}</p>
        <form id="reject-addition-form" class="modal-form">
          <label class="full-width">MOTIVO DEL RECHAZO<textarea name="reason" required maxlength="240" rows="3" placeholder="Indica por qué no se aprueba"></textarea></label>
          <button type="submit" class="button button-danger full-width">Rechazar adicional</button>
        </form>`,
      onSubmit: formData => {
        const reason = String(formData.get("reason") || "").trim();
        const current = state.appointments.find(item => item.id === appointmentId);
        const currentRequest = current?.additionRequests?.find(item => item.id === requestId);
        if (!reason) return "El motivo del rechazo es obligatorio.";
        if (!currentRequest || currentRequest.status !== "pendiente_aprobacion") return "La solicitud ya no está pendiente.";
        currentRequest.status = "rejected";
        currentRequest.reason = reason;
        currentRequest.rejectedAt = new Date().toISOString();
        saveState();
        renderAll();
        notify("Adicional rechazado; se informó el motivo al barbero.");
        return null;
      }
    });
  }

  function markBarberAppointmentReady(appointmentId) {
    const appointment = state.appointments.find(item => item.id === appointmentId);
    if (session.role !== "barber" || !appointment || appointment.barberId !== session.barberId || appointment.status !== "chair") {
      notify("Solo puedes finalizar una cita tuya que esté en silla.", true);
      return;
    }
    if ((appointment.additionRequests || []).some(request => request.status === "pendiente_aprobacion")) {
      notify("Recepción debe aprobar o rechazar todos los adicionales antes de finalizar.", true);
      return;
    }
    appointment.readyForPayment = true;
    saveState();
    renderBarberWorkspace();
    notify("Servicio listo para cobro en recepción.");
  }

  function renderWorkspaceBookingTimes(form) {
    const date = form.elements.date.value;
    const kitId = form.elements.equipmentKitId.value;
    const select = form.elements.time;
    const previous = select.value;
    const duration = 60;
    const earliest = date === todayKey() ? new Date().getHours() * 60 + new Date().getMinutes() : BUSINESS_OPEN;
    const times = [];
    for (let minute = BUSINESS_OPEN; minute + duration <= BUSINESS_CLOSE; minute += 15) {
      const time = timeFromMinutes(minute);
      if (minute < earliest || !isAvailable(session.barberId, date, time, duration)) continue;
      if (kitId && !getEquipmentKitIds(kitId, date, time, duration).length) continue;
      times.push(time);
    }
    select.innerHTML = times.length
      ? times.map(time => `<option value="${time}">${formatTime(time)}</option>`).join("")
      : '<option value="">Sin horarios disponibles</option>';
    if (times.includes(previous)) select.value = previous;
  }

  function openWorkspaceBookingModal() {
    if (session.role !== "barber" || !getBarber(session.barberId)) {
      notify("Solo un barbero puede reservar un espacio autónomo.", true);
      return;
    }
    const wallet = getBarberWallet(session.barberId);
    if (!wallet || wallet.saldoDisponibleCop < MIN_BARBER_BALANCE_COP) {
      notify(`Necesitas al menos ${formatMoney(MIN_BARBER_BALANCE_COP)} para confirmar una reserva.`, true);
      return;
    }
    const kitOptions = `<option value="">Sin alquiler</option>${equipmentRentalKits.map(kit =>
      `<option value="${escapeHtml(kit.id)}">${escapeHtml(kit.name)} · ${formatMoney(kit.costCop)}</option>`
    ).join("")}`;
    openModal({
      eyebrow: "COWORKING · RESERVA AUTÓNOMA",
      title: "Reservar espacio",
      html: `<p class="modal-description">Creación de Contenido y Asesoría duran 60 minutos. Los equipos se cobran en COP al confirmar.</p>
        <form id="workspace-booking-form" class="modal-form">
          <label class="full-width">TIPO DE USO<select name="workspaceUse" required><option value="content-creation">Creación de Contenido</option><option value="consulting">Asesoría</option></select></label>
          <label class="full-width">FECHA<input name="date" type="date" value="${todayKey()}" min="${todayKey()}" required></label>
          <label class="full-width">EQUIPO OPCIONAL<select name="equipmentKitId">${kitOptions}</select></label>
          <label class="full-width">HORA DISPONIBLE<select name="time" required></select></label>
          <button type="submit" class="button button-primary full-width">Confirmar reserva</button>
        </form>`,
      onSubmit: formData => {
        const workspaceUse = String(formData.get("workspaceUse"));
        const date = String(formData.get("date"));
        const time = String(formData.get("time"));
        const equipmentKitId = String(formData.get("equipmentKitId") || "");
        const kit = equipmentRentalKits.find(item => item.id === equipmentKitId);
        const equipmentIds = kit ? getEquipmentKitIds(kit.id, date, time, 60) : [];
        const currentWallet = getBarberWallet(session.barberId);
        if (!workspaceUses.some(item => item.id === workspaceUse && item.id !== "barber-service") || !time) {
          return "Selecciona un uso y horario disponibles.";
        }
        if (!isAvailable(session.barberId, date, time, 60) || (kit && !equipmentIds.length)) {
          return "Ese horario o equipo acaba de ocuparse. Elige otra opción.";
        }
        if (!currentWallet || currentWallet.saldoDisponibleCop < MIN_BARBER_BALANCE_COP + (kit?.costCop || 0)) {
          return `Conserva el mínimo de ${formatMoney(MIN_BARBER_BALANCE_COP)} y saldo suficiente para el alquiler.`;
        }
        if (kit && !recordMoneyMovement(currentWallet, "consumo_servicio", kit.costCop, `Alquiler ${kit.name}`)) {
          return "No se pudo descontar el alquiler del saldo COP.";
        }
        state.workspaceReservations.push({
          id: uid("space"),
          barberId: session.barberId,
          workspaceUse,
          date,
          time,
          duration: 60,
          equipmentKitId,
          equipmentIds,
          amountCop: kit?.costCop || 0,
          status: "booked",
          sedeId: BRANCH_ID
        });
        saveState();
        renderAll();
        notify("Reserva de coworking confirmada.");
        return null;
      }
    });
    const form = $("#workspace-booking-form");
    form.elements.date.addEventListener("change", () => renderWorkspaceBookingTimes(form));
    form.elements.equipmentKitId.addEventListener("change", () => renderWorkspaceBookingTimes(form));
    renderWorkspaceBookingTimes(form);
  }

  function cancelWorkspaceReservation(reservationId) {
    const reservation = state.workspaceReservations.find(item => item.id === reservationId);
    if (session.role !== "barber" || !reservation || reservation.barberId !== session.barberId || reservation.status !== "booked") {
      notify("No se pudo cancelar esta reserva de coworking.", true);
      return;
    }
    reservation.status = "cancelled";
    reservation.cancelledAt = new Date().toISOString();
    if (reservation.amountCop) {
      recordMoneyMovement(getBarberWallet(session.barberId), "anulacion", reservation.amountCop, "Reembolso por cancelación de coworking", reservation.id, "credit");
    }
    saveState();
    renderAll();
    notify("Reserva cancelada; se devolvió el saldo del alquiler.");
  }

  function openWalletRechargeModal(barberId = session.barberId, asAdmin = false) {
    if (!getBarber(barberId) || (asAdmin ? session.role !== "admin" : session.role !== "barber" || barberId !== session.barberId)) {
      notify("No tienes permiso para recargar esta cartera.", true);
      return;
    }
    openModal({
      eyebrow: asAdmin ? "ADMINISTRACIÓN · CARTERA" : "CARTERA PERSONAL · SIMULACIÓN",
      title: "Recargar saldo COP",
      html: `<p class="modal-description">El saldo se registra en pesos colombianos. La simulación PSE es local y no procesa un pago real.</p>
        <form id="balance-recharge-form" class="modal-form">
          <label class="full-width">VALOR A RECARGAR (COP)<input name="amountCop" type="number" min="1000" step="1000" value="10000" required inputmode="numeric"></label>
          <button type="submit" class="button button-primary full-width">${asAdmin ? "Aplicar recarga administrativa" : "Simular recarga PSE"}</button>
        </form>`,
      onSubmit: formData => {
        const amountCop = Number(formData.get("amountCop"));
        if (!Number.isSafeInteger(amountCop) || amountCop < 1000) {
          return "Ingresa un valor entero de al menos $1.000 COP.";
        }
        if (!recordMoneyMovement(getBarberWallet(barberId), asAdmin ? "recarga_admin" : "recarga_pse_sim", amountCop, asAdmin ? "Recarga administrativa" : "Recarga PSE simulada")) {
          return "No se pudo registrar la recarga.";
        }
        saveState();
        renderAll();
        notify(`${formatMoney(amountCop)} agregados a la cartera de ${getBarber(barberId).name}.`);
        return null;
      }
    });
  }

  function openClientRechargeModal(phone) {
    if (session.role !== "client" || !authenticatedClientPhone ||
        authenticatedClientPhone !== membershipKey(phone)) {
      notify("Inicia sesión con tu Cuenta de Cliente para recargar saldo.", true);
      return;
    }
    const account = getClientAccount(authenticatedClientPhone);
    if (!account) {
      notify("No se encontró la cuenta iniciada.", true);
      return;
    }
    openModal({
      eyebrow: "CUENTA DUKE'S · SIMULACIÓN PSE",
      title: "Recargar saldo COP",
      html: `<p class="modal-description">Saldo actual: ${formatMoney(account.saldoDisponibleCop)}. Esta simulación local no procesa pagos reales.</p>
        <form id="client-balance-recharge-form" class="modal-form">
          <label class="full-width">VALOR A RECARGAR (COP)<input name="amountCop" type="number" min="1000" step="1000" value="30000" required inputmode="numeric"></label>
          <button type="submit" class="button button-primary full-width">Simular recarga PSE</button>
        </form>`,
      onSubmit: formData => {
        const amountCop = Number(formData.get("amountCop"));
        if (!Number.isSafeInteger(amountCop) || amountCop < 1000) return "Ingresa un valor entero de al menos $1.000 COP.";
        if (!recordMoneyMovement(account, "recarga_pse_sim", amountCop, "Recarga PSE simulada")) {
          return "No se pudo registrar la recarga.";
        }
        if (!saveState()) return "No se pudo guardar la recarga.";
        renderClientAccount();
        renderPublicStore();
        notify(`${formatMoney(amountCop)} agregados a tu saldo disponible.`);
        return null;
      }
    });
  }

  function openBarberCancellationModal(appointmentId) {
    const appointment = state.appointments.find(item => item.id === appointmentId);
    if (session.role !== "barber" || !appointment || appointment.barberId !== session.barberId ||
        !["pending", "chair"].includes(appointment.status)) {
      notify("Solo puedes cancelar una cita tuya que siga activa.", true);
      return;
    }
    const startsAt = new Date(`${appointment.date}T${appointment.time}:00`).getTime();
    const late = startsAt - Date.now() < LATE_CANCELLATION_WINDOW_MINUTES * 60 * 1000;
    const fee = late ? LATE_CANCELLATION_FEE_COP : 0;
    openModal({
      eyebrow: "CANCELACIÓN · SLA",
      title: "Cancelar cita",
      html: `<p class="modal-description">${escapeHtml(appointment.clientName)} · ${formatShortDate(appointment.date)} · ${formatTime(appointment.time)}.${fee ? ` La cancelación está dentro de las 2 horas previas: se descontarán ${formatMoney(fee)} y se abonarán al cliente.` : " La cancelación es con al menos 2 horas de anticipación; no genera penalización."}</p>
        <form id="barber-cancel-form" class="modal-form"><button type="submit" class="button button-danger full-width">Confirmar cancelación</button></form>`,
      onSubmit: () => {
        const current = state.appointments.find(item => item.id === appointmentId);
        const wallet = getBarberWallet(session.barberId);
        if (!current || !["pending", "chair"].includes(current.status)) return "La cita ya no está activa.";
        if (fee && (!wallet || wallet.saldoDisponibleCop < fee)) return `Saldo insuficiente para la penalización de ${formatMoney(fee)}. Contacta a Recepción o recarga saldo.`;
        if (fee) {
          const membership = getClientAccount(current.phone, true);
          if (!Number.isSafeInteger(membership.saldoDisponibleCop + fee)) return "No se puede abonar la compensación al saldo del cliente.";
          if (!recordMoneyMovement(wallet, "penalizacion_sla", fee, "Penalización por cancelación tardía", current.id)) {
            return "No se pudo registrar la penalización en la cartera del barbero.";
          }
          if (!recordMoneyMovement(membership, "compensacion_sla", fee, "Compensación por cancelación tardía", current.id)) {
            recordMoneyMovement(wallet, "anulacion", fee, "Reverso de penalización no abonada", current.id, "credit");
            return "No se pudo registrar la compensación al cliente; se revirtió la penalización.";
          }
        }
        refundAppointmentExtras(current, true, "Cita cancelada por el barbero.");
        current.status = "cancelled";
        current.cancelledBy = "barber";
        current.cancelReason = "cancelled";
        current.cancelledAt = new Date().toISOString();
        saveState();
        renderAll();
        notify(fee ? `Cita cancelada; ${formatMoney(fee)} abonados al cliente.` : "Cita cancelada sin penalización.");
        return null;
      }
    });
  }

  function openPaymentModal(appointmentId) {
    if (session.role !== "admin") {
      notify("El cobro debe registrarse desde Recepción.", true);
      return;
    }
    const appointment = state.appointments.find(item => item.id === appointmentId);
    if (!appointment || (appointment.status !== "chair" && appointment.status !== "pending")) {
      notify("La cita no está disponible para cobro.", true);
      return;
    }
    if ((appointment.additionRequests || []).some(request => request.status === "pendiente_aprobacion")) {
      notify("Aprueba o rechaza los adicionales antes de cobrar la cita.", true);
      return;
    }
    const service = getService(appointment.serviceId);
    const barber = getBarber(appointment.barberId);
    const additions = Array.isArray(appointment.additions) ? appointment.additions : [];
    const total = (service?.price || 0) + additions.reduce((sum, item) => sum + item.amount, 0);
    const vipQuote = getVipQuote(appointment.phone, total);
    const totalAfterDiscount = total - vipQuote.discountCop;
    const additionDetails = additions.map(item => `<div class="payment-addition"><span>${escapeHtml(item.name)}</span><strong>${formatMoney(item.amount)}</strong></div>`).join("");
    openModal({
      eyebrow: "RECEPCIÓN · REGISTRO DE PAGO",
      title: "Cerrar servicio",
      html: `<p class="modal-description">${escapeHtml(appointment.clientName)} · ${escapeHtml(service?.name || "Servicio")} · ${escapeHtml(barber?.name || "")}</p>
        <div class="payment-summary"><div class="payment-addition"><span>Servicio base</span><strong>${formatMoney(service?.price || 0)}</strong></div>${additionDetails}<div class="payment-addition"><span>Subtotal</span><strong>${formatMoney(total)}</strong></div>${vipQuote.discountCop ? `<div class="payment-addition vip-discount-line"><span>Descuento ${escapeHtml(vipQuote.tier?.label || "VIP")}${vipQuote.pointsToRedeem ? " + recompensa de puntos" : ""}</span><strong>−${formatMoney(vipQuote.discountCop)}</strong></div>` : ""}<div class="payment-total"><span>TOTAL A PAGAR</span><strong>${formatMoney(totalAfterDiscount)}</strong></div></div>
        <form id="payment-form" class="modal-form">
          <label class="full-width">MÉTODO DE PAGO<select name="method" required>${paymentMethods.map(method => `<option value="${method.value}">${method.label}</option>`).join("")}</select></label>
          <label class="full-width inventory-checkbox"><input type="checkbox" name="additional"> Aplicar consumo configurado de un adicional en silla</label>
          <button type="submit" class="button button-primary full-width">Registrar pago y completar <span>→</span></button>
        </form>`,
      onSubmit: formData => {
        const current = state.appointments.find(item => item.id === appointmentId);
        if (!current || (current.status !== "chair" && current.status !== "pending")) return "La cita ya fue cerrada o cancelada.";
        const paymentMethod = String(formData.get("method"));
        if (!paymentMethods.some(method => method.value === paymentMethod)) return "Selecciona un método de pago válido.";
        const currentService = getService(current.serviceId);
        const currentAdditions = Array.isArray(current.additions) ? current.additions : [];
        if ((current.additionRequests || []).some(request => request.status === "pendiente_aprobacion")) {
          return "Aprueba o rechaza los adicionales pendientes antes de cobrar.";
        }
        const grossTotal = (currentService?.price || 0) + currentAdditions.reduce((sum, item) => sum + item.amount, 0);
        const currentVipQuote = getVipQuote(current.phone, grossTotal);
        const membership = getClientAccount(current.phone);
        const netTotal = grossTotal - currentVipQuote.discountCop;
        if (paymentMethod === "Saldo COP" && (!membership || membership.saldoDisponibleCop < netTotal)) {
          return "El saldo COP disponible no cubre el cobro.";
        }
        const productQuantities = {};
        currentAdditions.filter(item => item.type === "product" && !item.stockDebited).forEach(item => {
          productQuantities[item.itemId] = (productQuantities[item.itemId] || 0) + 1;
        });
        const unavailableProduct = Object.entries(productQuantities).find(([productId, quantity]) => {
          const product = getProduct(productId);
          return !product || (product.stock !== null && product.stock < quantity);
        });
        if (unavailableProduct) {
          const product = getProduct(unavailableProduct[0]);
          return `Stock insuficiente de ${product?.name || "un producto adicional"}. Actualiza la cita antes de cobrar.`;
        }
        const inventoryError = applyAppointmentInventory(current, formData.get("additional") === "on");
        if (inventoryError) return inventoryError;
        if (currentVipQuote.discountCop && membership) {
          recordMoneyMovement(membership, "descuento_vip", currentVipQuote.discountCop, `Descuento aplicado · ${current.clientName}`, current.id);
          if (currentVipQuote.pointsToRedeem) membership.loyaltyPoints -= currentVipQuote.pointsToRedeem;
        }
        current.status = "completed";
        current.completedAt = new Date().toISOString();
        current.paymentMethod = paymentMethod;
        current.vipDiscountCop = currentVipQuote.discountCop;
        const charges = [
          { type: "service", label: currentService?.name || "Servicio", amount: currentService?.price || 0, product: null },
          ...currentAdditions.map(addition => ({
            type: addition.type,
            label: addition.name,
            amount: addition.amount,
            product: addition.type === "product" ? getProduct(addition.itemId) : null,
            addition
          }))
        ];
        const awardsLoyaltyPoint = Boolean(membership && !current.loyaltyPointAwarded);
        let remainingDiscount = currentVipQuote.discountCop;
        charges.forEach((charge, index) => {
          const discount = index === charges.length - 1
            ? remainingDiscount
            : Math.min(remainingDiscount, Math.floor((currentVipQuote.discountCop * charge.amount / Math.max(grossTotal, 1)) / 10) * 10);
          remainingDiscount -= discount;
          const paidAmount = charge.amount - discount;
          const commissionAmount = charge.type === "product"
            ? Number(charge.product?.commission || 0)
            : Math.round(paidAmount * COMMISSION_RATE);
          if (paymentMethod === "Saldo COP" && paidAmount > 0) {
            const movementType = charge.type === "product" ? "consumo_producto" : "consumo_servicio";
            if (!recordMoneyMovement(membership, movementType, paidAmount, `Pago de ${charge.label}`, current.id)) {
              return "No se pudo descontar el saldo COP; verifica la cuenta antes de continuar.";
            }
          }
          if (charge.product && charge.product.stock !== null && !charge.addition.stockDebited) charge.product.stock -= 1;
          const transaction = {
            id: uid("move"),
            type: "income",
            category: charge.type,
            date: new Date().toISOString(),
            label: charge.label,
            amount: paidAmount,
            grossAmount: charge.amount,
            discountCop: discount,
            paymentMethod,
            barberId: current.barberId,
            appointmentId: current.id,
            productId: charge.product?.id || null,
            quantity: charge.product ? 1 : undefined,
            unitCommission: charge.product?.commission,
            commissionAmount,
            pointsRedeemed: index === 0 ? currentVipQuote.pointsToRedeem : 0,
            pointsEarned: index === 0 && awardsLoyaltyPoint ? 1 : 0,
            sedeId: BRANCH_ID
          };
          if (!accrueBarberCommission(current.barberId, commissionAmount)) {
            return "No se pudo actualizar la liquidación del barbero.";
          }
          state.transactions.push(transaction);
        });
        if (awardsLoyaltyPoint) {
          membership.loyaltyPoints += 1;
          current.loyaltyPointAwarded = true;
        }
        saveState();
        renderAll();
        notify("Pago registrado y cita completada.");
        return null;
      }
    });
  }

  function openExpenseModal() {
    openModal({
      eyebrow: "CAJA · SALIDA DE EFECTIVO",
      title: "Registrar gasto",
      html: `<p class="modal-description">El gasto se descuenta automáticamente del efectivo disponible en caja.</p>
        <form id="expense-form" class="modal-form">
          <label class="full-width">CONCEPTO<input name="label" required maxlength="70" placeholder="Ej. Insumos, café, cuchillas"></label>
          <label class="full-width">VALOR (COP)<input name="amount" type="number" min="1" step="1" required inputmode="numeric" placeholder="0"></label>
          <button type="submit" class="button button-primary full-width">Guardar gasto <span>→</span></button>
        </form>`,
      onSubmit: formData => {
        const label = String(formData.get("label") || "").trim();
        const amount = Number(formData.get("amount"));
        if (!label || !Number.isSafeInteger(amount) || amount <= 0) return "Ingresa un concepto y un valor válido en pesos.";
        state.transactions.push({
          id: uid("move"), type: "expense", category: "expense", date: new Date().toISOString(),
          label, amount, paymentMethod: "Efectivo", barberId: null, appointmentId: null,
          sedeId: BRANCH_ID
        });
        saveState();
        renderCash();
        notify("Gasto descontado del efectivo en caja.");
        return null;
      }
    });
  }

  function openResetDemoModal() {
    openModal({
      eyebrow: "ADMINISTRACIÓN · DATOS DE PRUEBA",
      title: "Restablecer datos",
      html: `<p class="modal-description">Se reemplazarán citas, cobros, productos, ventas, pedidos, existencias, equipos, gastos, clientes, perfiles, puntos, aprobaciones, reservas, carteras en COP y cuentas VIP por el conjunto completo de datos de prueba. Esta acción elimina los movimientos actuales de la aplicación.</p>
        <form id="reset-form" class="modal-form">
          <button type="submit" class="button button-danger full-width">Restablecer con datos completos</button>
        </form>`,
      onSubmit: () => {
        const previousState = JSON.parse(JSON.stringify(state));
        const freshState = createSeedState();
        Object.keys(state).forEach(key => delete state[key]);
        Object.assign(state, freshState);
        agendaDate = todayKey();
        selectedClientKey = null;
        booking.serviceId = null;
        booking.barberChoice = null;
        booking.barberId = null;
        booking.date = todayKey();
        booking.time = null;
        authenticatedClientPhone = null;
        vipLookupPhone = "";
        branchOrigin = null;
        branchLocationStatus = "";
        $("#booking-form").reset();
        $("#booking-form").hidden = false;
        $("#client-auth-form").reset();
        updateClientAuthFields();
        $("#client-auth-status").textContent = "Datos restablecidos. Inicia sesión o solicita tu cuenta en Recepción.";
        renderClientAccount();
        $("#booking-confirmation").hidden = true;
        $("#booking-date").value = booking.date;
        $("#booking-date").min = booking.date;
        if (!saveState()) {
          Object.keys(state).forEach(key => delete state[key]);
          Object.assign(state, previousState);
          renderAll();
          return "No se pudieron guardar los datos nuevos; se conservaron los datos anteriores.";
        }
        const legacyDataRemoved = window.DukesStorageAdapter.removeLegacyState([
          LEGACY_STORAGE_KEY,
          PREVIOUS_STORAGE_KEY,
          V5_STORAGE_KEY,
          OLDER_STORAGE_KEY,
          V3_STORAGE_KEY,
          OLDEST_STORAGE_KEY
        ], error => console.error("No se pudieron eliminar los datos anteriores de Duke's Barber Club.", error));
        if (!legacyDataRemoved) {
          notify("El catálogo se actualizó, pero no se pudo eliminar una copia de datos anteriores.", true);
        }
        renderBookingOptions();
        renderAll();
        notify("Datos de prueba restablecidos con el catálogo oficial.");
        return null;
      }
    });
  }

  function bookAppointment(formData) {
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    if (!booking.serviceId || !booking.barberChoice || !booking.time || !booking.barberId) {
      notify("Completa servicio, barbero y horario antes de confirmar.", true);
      return;
    }
    if (name.length < 2 || normalizePhone(phone).length < 7) {
      notify("Ingresa tu nombre y un WhatsApp válido.", true);
      return;
    }
    const service = getService(booking.serviceId);
    const barber = getBarber(booking.barberId);
    if (!service || !barber || !isAvailable(barber.id, booking.date, booking.time, service.duration)) {
      booking.time = null;
      booking.barberId = null;
      renderTimeSlots();
      notify("Ese horario ya no está disponible. Elige otro.", true);
      return;
    }
    const appointment = addAppointment({
      name, phone, serviceId: service.id, barberId: barber.id,
      date: booking.date, time: booking.time, source: "Reserva en línea"
    });
    const clientAccount = getClientAccount(phone, true);
    if (clientAccount && authenticatedClientPhone === membershipKey(phone)) clientAccount.name = name;
    saveState();
    const vipQuote = getVipQuote(phone, service.price, true);
    const phoneForWhatsApp = normalizePhone(phone);
    const internationalPhone = phoneForWhatsApp.startsWith("57") ? phoneForWhatsApp : `57${phoneForWhatsApp}`;
    const message = `Hola, ${name}. Tu cita en Duke's Barber Club está confirmada.\n\n${service.name} · ${durationLabel(service.duration)}\n${formatLongDate(booking.date)} a las ${formatTime(booking.time)}\n${barber.name}\nBogotá — Operaciones\nValor base: ${formatMoney(service.price)}${vipQuote.discountCop ? `\nDescuento VIP estimado: −${formatMoney(vipQuote.discountCop)}` : ""}\n\n¡Te esperamos!`;
    const whatsappUrl = `https://wa.me/${internationalPhone}?text=${encodeURIComponent(message)}`;
    const confirmation = $("#booking-confirmation");
    confirmation.innerHTML = `
      <div class="confirmation-brand"><img src="assets/dukeslogoeditable.svg.svg" data-logo-fallback="assets/LOGO%20GRIS.png" alt=""> <span>DUKE'S BARBER CLUB</span></div>
      <div class="eyebrow"><span class="eyebrow-line"></span> CITA CONFIRMADA</div>
      <h3>Listo, ${escapeHtml(name.split(/\s+/)[0])}. Nos vemos pronto.</h3>
      <p>Tu silla ya está reservada. Guarda los detalles y compártelos por WhatsApp.</p>
      <div class="confirmation-details">
        <div>SERVICIO<strong>${escapeHtml(service.name)}</strong></div>
        <div>BARBERO<strong>${escapeHtml(barber.name)}</strong></div>
        <div>FECHA Y HORA<strong>${formatLongDate(booking.date)} · ${formatTime(booking.time)}</strong></div>
        ${vipQuote.discountCop ? `<div>DESCUENTO VIP ESTIMADO<strong>−${formatMoney(vipQuote.discountCop)}</strong></div>` : ""}
        <div>VALOR BASE<strong>${formatMoney(service.price)}</strong></div>
      </div>
      <a class="confirmation-link" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Enviar comprobante por WhatsApp <span aria-hidden="true">↗</span></a>`;
    attachLogoFallback($(".confirmation-brand img", confirmation));
    confirmation.hidden = false;
    $("#booking-form").hidden = true;
    notify("Reserva confirmada. ¡Te esperamos!");
    renderAll();
    return appointment;
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      if (!file?.type?.startsWith("image/") || file.size > 20 * 1024 * 1024) {
        reject(new Error("Selecciona una imagen válida de menos de 20 MB."));
        return;
      }
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const ratio = Math.min(1, 800 / Math.max(image.naturalWidth, image.naturalHeight));
        const width = Math.max(1, Math.round(image.naturalWidth * ratio));
        const height = Math.max(1, Math.round(image.naturalHeight * ratio));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("No se pudo preparar la imagen en este navegador."));
          return;
        }
        context.fillStyle = "#d0d0d0";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("No se pudo abrir la imagen seleccionada."));
      };
      image.src = objectUrl;
    });
  }

  async function saveClientPhoto(file, phone) {
    if (session.role !== "admin" &&
        (session.role !== "client" || authenticatedClientPhone !== membershipKey(phone))) {
      notify("Solo puedes cambiar tu propia foto de perfil.", true);
      return;
    }
    const account = getClientAccount(phone, session.role === "admin");
    if (!account) {
      notify("No se encontró la cuenta del cliente.", true);
      return;
    }
    try {
      const previousPhoto = account.photoDataUrl;
      account.photoDataUrl = await compressImage(file);
      if (!saveState()) {
        account.photoDataUrl = previousPhoto;
        return;
      }
      if (session.role === "admin") renderClients();
      else renderClientAccount();
      notify("Foto de perfil guardada en este dispositivo.");
    } catch (error) {
      console.error("No se pudo guardar la foto de perfil.", error);
      notify(error.message || "No se pudo guardar la foto de perfil.", true);
    }
  }

  async function saveBarberPhoto(input) {
    const barberId = input.dataset.barberPhoto || input.dataset.barberWorkPhoto;
    const barber = getBarber(barberId);
    if (!barber || (session.role !== "admin" && (session.role !== "barber" || session.barberId !== barberId))) {
      notify("No tienes permiso para cambiar estas fotos.", true);
      return;
    }
    try {
      const dataUrl = await compressImage(input.files[0]);
      const photo = await window.DukesStorageAdapter.uploadBarberoFoto({
        sedeId: BRANCH_ID,
        barberoId,
        slot: input.dataset.barberWorkPhoto
          ? `trabajo-${Number(input.dataset.photoIndex) + 1}`
          : "perfil",
        dataUrl
      });
      const previous = input.dataset.barberWorkPhoto
        ? barber.fotosTrabajos[Number(input.dataset.photoIndex)]
        : barber.fotoPerfil;
      if (input.dataset.barberWorkPhoto) {
        const index = Number(input.dataset.photoIndex);
        if (!Number.isInteger(index) || index < 0 || index > 2) throw new Error("Espacio de foto inválido.");
        barber.fotosTrabajos[index] = photo;
      } else {
        barber.fotoPerfil = photo;
      }
      if (!saveState()) {
        if (input.dataset.barberWorkPhoto) barber.fotosTrabajos[Number(input.dataset.photoIndex)] = previous;
        else barber.fotoPerfil = previous;
        return;
      }
      renderAll();
      notify(photo.startsWith("data:") ? "Foto del perfil guardada en este dispositivo." : "Foto del perfil guardada en Supabase.");
    } catch (error) {
      console.error("No se pudo guardar la foto del barbero.", error);
      notify(error.message || "No se pudo guardar la foto seleccionada.", true);
    }
  }

  function initialize() {
    saveState();
    initializePwaSupport();
    $$("[data-logo-fallback]").forEach(attachLogoFallback);
    $("#booking-date").value = todayKey();
    $("#booking-date").min = todayKey();
    $("#agenda-date").value = agendaDate;
    $("#booking-date").addEventListener("change", event => {
      booking.date = event.target.value || todayKey();
      booking.time = null;
      booking.barberId = null;
      renderTimeSlots();
    });
    $("#service-grid").addEventListener("click", event => {
      const button = event.target.closest("[data-service-id]");
      if (!button) return;
      booking.serviceId = button.dataset.serviceId;
      booking.time = null;
      booking.barberId = null;
      renderBookingOptions();
    });
    $("#booking-barbers").addEventListener("click", event => {
      const button = event.target.closest("[data-barber-id]");
      if (!button) return;
      booking.barberChoice = button.dataset.barberId;
      booking.time = null;
      booking.barberId = null;
      renderBookingOptions();
    });
    $("#time-slots").addEventListener("click", event => {
      const button = event.target.closest("[data-time]");
      if (!button || !booking.serviceId || !booking.barberChoice) return;
      const available = availableBarberIds(
        booking.barberChoice,
        booking.date,
        button.dataset.time,
        getService(booking.serviceId).duration
      );
      if (!available.length) {
        renderTimeSlots();
        notify("Ese horario acaba de ocuparse. Elige otro.", true);
        return;
      }
      booking.time = button.dataset.time;
      booking.barberId = available[0];
      renderTimeSlots();
    });
    $("#booking-form").addEventListener("submit", event => {
      event.preventDefault();
      bookAppointment(new FormData(event.currentTarget));
    });
    $("#booking-form").elements.phone.addEventListener("input", renderBookingVipStatus);
    $("#client-auth-form").addEventListener("submit", handleClientAuth);
    $("#admin-client-create-form").addEventListener("submit", handleAdminClientCreate);
    $("#public-products").addEventListener("click", event => {
      const button = event.target.closest("[data-store-cart-add]");
      if (button) addStoreProductToCart(button.dataset.storeCartAdd);
    });
    $("#public-cart-items").addEventListener("click", event => {
      const remove = event.target.closest("[data-cart-remove]");
      if (!remove) return;
      state.storeCart = state.storeCart.filter(item => item.productId !== remove.dataset.cartRemove);
      saveState();
      renderStoreCart();
    });
    $("#checkout-cart").addEventListener("click", openStoreCartCheckoutModal);
    $("#client-account-content").addEventListener("click", event => {
      if (event.target.closest("[data-client-logout]")) {
        authenticatedClientPhone = null;
        vipLookupPhone = "";
        $("#client-auth-form").reset();
        updateClientAuthFields();
        $("#client-auth-status").textContent = "Sesión cerrada. La información de la cuenta ya no se muestra.";
        renderClientAccount();
        renderPublicStore();
        renderBookingVipStatus();
        return;
      }
      const recharge = event.target.closest("[data-vip-recharge]");
      if (recharge) openClientRechargeModal(recharge.dataset.vipRecharge);
    });
    $("#client-account-content").addEventListener("change", event => {
      const photo = event.target.closest("[data-client-photo]");
      if (photo?.files?.[0]) saveClientPhoto(photo.files[0], photo.dataset.clientPhoto);
      const input = event.target.closest("[data-client-name]");
      if (!input) return;
      if (authenticatedClientPhone !== input.dataset.clientName) {
        notify("Inicia sesión con esta cuenta para cambiar su nombre.", true);
        return;
      }
      const account = getClientAccount(authenticatedClientPhone);
      const name = input.value.trim();
      if (!account || name.length < 2) {
        notify("El nombre debe tener al menos 2 caracteres.", true);
        return;
      }
      account.name = name;
      if (saveState()) {
        $("#client-auth-status").textContent = `Sesión iniciada para ${account.name}.`;
        renderClientAccount();
      }
    });
    $("#barber-profile-editor").addEventListener("submit", event => {
      if (!event.target.matches("[data-barber-profile-form]")) return;
      event.preventDefault();
      saveBarberProfile(event.target);
    });
    $("#admin-barber-profiles").addEventListener("submit", event => {
      if (!event.target.matches("[data-barber-profile-form]")) return;
      event.preventDefault();
      saveBarberProfile(event.target);
    });
    [$("#barber-profile-editor"), $("#admin-barber-profiles")].forEach(container => container.addEventListener("change", event => {
      if (event.target.matches("[data-barber-photo], [data-barber-work-photo]") && event.target.files?.[0]) {
        saveBarberPhoto(event.target);
      }
    }));
    $("#use-my-location").addEventListener("click", () => {
      if (!navigator.geolocation) {
        branchLocationStatus = "Este navegador no permite consultar la ubicación. Se muestran las sedes por nombre.";
        branchOrigin = null;
        renderBranchMap();
        return;
      }
      navigator.geolocation.getCurrentPosition(position => {
        branchOrigin = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        branchLocationStatus = "Sedes ordenadas por cercanía.";
        renderBranchMap();
      }, () => {
        branchOrigin = null;
        branchLocationStatus = "No se pudo acceder a tu ubicación. Se muestran todas las sedes por nombre.";
        renderBranchMap();
      }, { enableHighAccuracy: false, timeout: 10000 });
    });
    $("#admin-branch-list").addEventListener("submit", event => {
      const form = event.target.closest("[data-branch-edit]");
      if (!form) return;
      event.preventDefault();
      const branch = state.branches.find(item => item.id === form.dataset.branchEdit);
      const formData = new FormData(form);
      const latitude = Number(formData.get("latitude"));
      const longitude = Number(formData.get("longitude"));
      const name = String(formData.get("name") || "").trim();
      const address = String(formData.get("address") || "").trim();
      if (session.role !== "admin" || !branch || !name || !address ||
          !Number.isFinite(latitude) || latitude < -90 || latitude > 90 ||
          !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
        notify("Verifica permisos, dirección y coordenadas de la sede.", true);
        return;
      }
      Object.assign(branch, { name, address, latitude, longitude });
      if (saveState()) {
        renderAdminBranches();
        renderBranchMap();
        notify("Sede actualizada.");
      }
    });
    $("#branch-form").addEventListener("submit", event => {
      event.preventDefault();
      if (session.role !== "admin") return;
      const form = event.currentTarget;
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const address = String(formData.get("address") || "").trim();
      const latitude = Number(formData.get("latitude"));
      const longitude = Number(formData.get("longitude"));
      if (!name || !address || !Number.isFinite(latitude) || latitude < -90 || latitude > 90 ||
          !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
        notify("Ingresa un nombre, dirección y coordenadas válidas.", true);
        return;
      }
      state.branches.push({ id: uid("branch"), name, address, latitude, longitude, sedeId: BRANCH_ID });
      if (saveState()) {
        form.reset();
        renderAdminBranches();
        renderBranchMap();
        notify("Sede afiliada agregada.");
      }
    });
    $("#liquidation-preview").addEventListener("click", event => {
      const button = event.target.closest("[data-close-liquidation]");
      if (button) closeBarberLiquidation(button.dataset.closeLiquidation);
    });
    $("#main-nav").addEventListener("click", event => {
      const button = event.target.closest("[data-view]");
      if (button) showView(button.dataset.view);
    });
    $("#team-access-button").addEventListener("click", () => {
      if (session.role === "client") openAccessModal();
      else signOutToClient();
    });
    $("#close-access-modal").addEventListener("click", closeAccessModal);
    $("#access-backdrop").addEventListener("click", event => {
      if (event.target === $("#access-backdrop")) closeAccessModal();
    });
    $("#access-form").elements.role.addEventListener("change", updateAccessFormFields);
    $("#access-form").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      const role = form.elements.role.value;
      let valid = false;
      if (role === "admin") {
        valid = form.elements.adminPassword.value === state.access.adminPassword;
        if (valid) session.role = "admin";
      } else if (role === "barber") {
        const barberId = form.elements.barberId.value;
        const barber = getBarber(barberId);
        valid = Boolean(barber && state.access.barberPins[barberId] === form.elements.pin.value);
        if (valid) {
          session.role = "barber";
          session.barberId = barberId;
        }
      }
      if (!valid) {
        $("#access-error").textContent = "Credenciales incorrectas. Verifica e inténtalo de nuevo.";
        $("#access-error").hidden = false;
        return;
      }
      closeAccessModal();
      renderAccessUI();
    });
    $("#access-settings-form").addEventListener("submit", event => {
      event.preventDefault();
      if (session.role !== "admin") {
        notify("Solo Administración puede cambiar estas credenciales.", true);
        return;
      }
      const form = event.currentTarget;
      const adminPassword = String(form.elements.adminPassword.value || "");
      const barberPins = {};
      if (adminPassword.length < 6) {
        notify("La contraseña de administración debe tener al menos 6 caracteres.", true);
        return;
      }
      for (const barber of state.barbers) {
        const pin = String(form.elements[`pin-${barber.id}`]?.value || "");
        if (!/^\d{4}$/.test(pin)) {
          notify(`El PIN de ${barber.name} debe tener exactamente 4 dígitos.`, true);
          return;
        }
        barberPins[barber.id] = pin;
      }
      state.access = { adminPassword, barberPins };
      saveState();
      renderAccessSettings();
      notify("Credenciales del equipo actualizadas.");
    });
    $("#service-pricing-form").addEventListener("submit", saveServicePricing);
    $("#barber-balance-recharge").addEventListener("click", () => openWalletRechargeModal());
    $("#barber-space-booking").addEventListener("click", openWorkspaceBookingModal);
    $("#barber-space-reservations").addEventListener("click", event => {
      const button = event.target.closest("[data-space-cancel]");
      if (button) cancelWorkspaceReservation(button.dataset.spaceCancel);
    });
    $("#barber-appointments").addEventListener("click", event => {
      const start = event.target.closest("[data-barber-chair]");
      const add = event.target.closest("[data-barber-addition]");
      const ready = event.target.closest("[data-barber-ready]");
      const cancel = event.target.closest("[data-barber-cancel]");
      if (start) setAppointmentStatus(start.dataset.barberChair, "chair");
      if (add) addBarberAdditional(add.dataset.barberAddition);
      if (ready) markBarberAppointmentReady(ready.dataset.barberReady);
      if (cancel) openBarberCancellationModal(cancel.dataset.barberCancel);
    });
    $("#admin-alert-panel").addEventListener("click", event => {
      const approve = event.target.closest("[data-addition-approve]");
      const reject = event.target.closest("[data-addition-reject]");
      if (approve) approveBarberAdditional(approve.dataset.additionApprove, approve.dataset.requestId);
      if (reject) openRejectAdditionalModal(reject.dataset.additionReject, reject.dataset.requestId);
    });
    $("#agenda-date").addEventListener("change", event => {
      agendaDate = event.target.value || todayKey();
      renderAll();
    });
    $("#previous-day").addEventListener("click", () => shiftAgendaDate(-1));
    $("#next-day").addEventListener("click", () => shiftAgendaDate(1));
    $("#today-button").addEventListener("click", () => {
      agendaDate = todayKey();
      renderAll();
    });
    $("#open-walkin").addEventListener("click", openWalkInModal);
    $("#open-expense").addEventListener("click", openExpenseModal);
    $("#cash-barber-filter").addEventListener("change", renderCash);
    $("#movement-rows").addEventListener("click", event => {
      const button = event.target.closest("[data-reverse-sale]");
      if (button) reverseSale(button.dataset.reverseSale);
    });
    $("#store-orders-list").addEventListener("click", event => {
      const pay = event.target.closest("[data-store-order-pay]");
      const cancel = event.target.closest("[data-store-order-cancel]");
      const pickup = event.target.closest("[data-store-order-pickup]");
      if (pay) openStoreOrderPaymentModal(pay.dataset.storeOrderPay);
      if (cancel) cancelStoreOrder(cancel.dataset.storeOrderCancel);
      if (pickup) markStoreOrderPickedUp(pickup.dataset.storeOrderPickup);
    });
    $("#open-product-sale").addEventListener("click", () => openProductSaleModal());
    $("#inventory-products").addEventListener("click", event => {
      const saleButton = event.target.closest("[data-product-sale]");
      if (saleButton) {
        openProductSaleModal(saleButton.dataset.productSale);
        return;
      }
      const editButton = event.target.closest("[data-product-edit]");
      if (editButton) openProductEditModal(editButton.dataset.productEdit);
    });
    $("#station-barber-select").addEventListener("change", event => {
      selectedStationBarberId = event.target.value;
      renderStationInventory();
    });
    $("#open-replenish").addEventListener("click", openReplenishModal);
    $("#admin-balance-wallets").addEventListener("click", event => {
      const button = event.target.closest("[data-admin-balance-recharge]");
      if (!button || session.role !== "admin") return;
      const barberId = button.dataset.adminBalanceRecharge;
      const input = $(`[data-admin-balance-amount="${CSS.escape(barberId)}"]`);
      const amountCop = Number(input?.value);
      if (!Number.isSafeInteger(amountCop) || amountCop < 1000) {
        notify("Ingresa una recarga entera de al menos $1.000 COP.", true);
        return;
      }
      if (!recordMoneyMovement(getBarberWallet(barberId), "recarga_admin", amountCop, "Recarga administrativa")) {
        notify("No se pudo registrar la recarga.", true);
        return;
      }
      saveState();
      renderInventory();
      notify(`${formatMoney(amountCop)} recargados para ${getBarber(barberId)?.name || "el barbero"}.`);
    });
    $("#save-consumption").addEventListener("click", saveConsumptionConfig);
    $("#barber-profiles").addEventListener("change", event => {
      const select = event.target.closest("[data-profile-rating]");
      if (!select || session.role !== "admin") return;
      const barber = getBarber(select.dataset.profileRating);
      const rating = Number(select.value);
      if (!barber || !Number.isInteger(rating) || rating < 0 || rating > 5) {
        notify("No se pudo guardar la calificación seleccionada.", true);
        return;
      }
      barber.rating = rating;
      saveState();
      renderBookingOptions();
      notify(`Calificación de ${barber.name} actualizada.`);
    });
    $("#equipment-rows").addEventListener("change", event => {
      const row = event.target.closest("[data-equipment-id]");
      const equipment = row && state.inventory.equipment.find(item => item.id === row.dataset.equipmentId);
      if (!equipment) return;
      if (event.target.matches("[data-equipment-status]")) {
        equipment.status = event.target.value;
        if (equipment.status === "assigned" && !equipment.barberId) equipment.barberId = selectedStationBarberId;
        if (equipment.status !== "assigned") equipment.barberId = null;
      } else if (event.target.matches("[data-equipment-barber]")) {
        equipment.barberId = event.target.value || null;
        if (equipment.barberId) equipment.status = "assigned";
      } else if (event.target.matches("[data-equipment-notes]")) {
        equipment.notes = event.target.value.trim();
      } else {
        return;
      }
      saveState();
      renderEquipment();
      notify("Estado del equipo guardado.");
    });
    $("#client-search").addEventListener("input", renderClients);
    $("#client-list").addEventListener("click", event => {
      const button = event.target.closest("[data-client-key]");
      if (!button) return;
      selectedClientKey = button.dataset.clientKey;
      renderClients();
    });
    $("#client-profile").addEventListener("input", event => {
      if (event.target.id !== "client-notes" || !selectedClientKey) return;
      const client = state.clients[selectedClientKey];
      if (!client) return;
      client.notes = event.target.value;
      saveState();
      const saved = $("#notes-saved");
      if (saved) {
        saved.textContent = "GUARDADO";
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
          const current = $("#notes-saved");
          if (current) current.textContent = "";
        }, 1300);
      }
    });
    $("#client-profile").addEventListener("change", event => {
      const input = event.target.closest("[data-client-photo]");
      if (!input?.files?.[0]) return;
      const client = state.clients[input.dataset.clientPhoto];
      if (!client?.phone) {
        notify("No se encontró la cuenta de este cliente.", true);
        return;
      }
      saveClientPhoto(input.files[0], client.phone);
    });
    $("#client-profile").addEventListener("click", event => {
      const saveTier = event.target.closest("[data-client-vip-save]");
      const recharge = event.target.closest("[data-client-vip-recharge]");
      const key = saveTier?.dataset.clientVipSave || recharge?.dataset.clientVipRecharge;
      if (!key || session.role !== "admin") return;
      const client = state.clients[key];
      if (!client?.phone) {
        notify("Este cliente necesita un WhatsApp para administrar su Membresía VIP.", true);
        return;
      }
      const membership = getClientAccount(client.phone, true);
      if (saveTier) {
        const select = $(`[data-client-vip-tier="${CSS.escape(key)}"]`);
        if (!membershipTiers.some(tier => tier.id === select?.value)) {
          notify("Selecciona un nivel VIP válido.", true);
          return;
        }
        membership.tier = select.value;
        membership.name = client.name;
        membership.sedeId = BRANCH_ID;
        saveState();
        renderClients();
        notify("Nivel de Membresía VIP actualizado.");
        return;
      }
      const amountInput = $(`[data-client-vip-amount="${CSS.escape(key)}"]`);
      const amount = Number(amountInput?.value);
      if (!Number.isSafeInteger(amount) || amount < 1000) {
        notify("Ingresa una recarga entera de al menos $1.000 COP.", true);
        return;
      }
      if (!recordMoneyMovement(membership, "recarga_admin", amount, "Recarga VIP administrativa")) {
        notify("No se pudo registrar la recarga VIP.", true);
        return;
      }
      membership.name = client.name;
      state.transactions.push({
        id: uid("client-recharge"),
        type: "recharge",
        category: "client_balance",
        date: new Date().toISOString(),
        label: `Recarga de saldo · ${client.name}`,
        amount,
        paymentMethod: "Efectivo",
        barberId: null,
        appointmentId: null,
        clientPhone: membership.phone,
        sedeId: BRANCH_ID
      });
      saveState();
      renderClients();
      notify(`${formatMoney(amount)} agregados a la Membresía VIP.`);
    });
    $("#reset-demo-data").addEventListener("click", openResetDemoModal);
    document.addEventListener("click", event => {
      const actionButton = event.target.closest("[data-action]");
      if (actionButton) {
        const { action, id } = actionButton.dataset;
        if (session.role !== "admin") return;
        if (action === "chair") setAppointmentStatus(id, "chair");
        if (action === "complete") openPaymentModal(id);
        if (action === "no-show") setAppointmentStatus(id, "cancelled", "no-show");
        if (action === "cancel") setAppointmentStatus(id, "cancelled", "cancelled");
        if (action === "inventory-revert") revertAppointmentInventory(id);
      }
      if (event.target === $("#modal-backdrop")) closeModal();
    });
    $("#close-modal").addEventListener("click", closeModal);
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !$("#modal-backdrop").hidden) closeModal();
      if (event.key === "Escape" && !$("#access-backdrop").hidden) closeAccessModal();
    });
    renderBookingOptions();
    renderAccessUI();
    updateClock();
    window.setInterval(updateClock, 30000);
  }

  function shiftAgendaDate(days) {
    const [year, month, day] = agendaDate.split("-").map(Number);
    const date = new Date(year, month - 1, day + days);
    agendaDate = todayKey(date);
    renderAll();
  }

  function updateClock() {
    $("#current-time").textContent = new Intl.DateTimeFormat("es-CO", {
      hour: "2-digit", minute: "2-digit", hour12: false
    }).format(new Date());
  }

  function initializePwaSupport() {
    const installButton = $("#install-app-button");
    const installGuide = $("#install-guide");
    const closeGuideButton = $("#close-install-guide");
    let deferredInstallPrompt = null;
    let guideReturnFocus = null;
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    if (["http:", "https:"].includes(window.location.protocol) && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(error => {
        console.error("No se pudo registrar el service worker de Duke's Barber Club.", error);
      });
    }

    if (isStandalone) return;

    if (isIos) installButton.hidden = false;
    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      installButton.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      installButton.hidden = true;
    });

    installButton.addEventListener("click", async () => {
      if (!deferredInstallPrompt) {
        if (!isIos) return;
        guideReturnFocus = document.activeElement;
        installGuide.hidden = false;
        closeGuideButton.focus();
        return;
      }

      const installPrompt = deferredInstallPrompt;
      deferredInstallPrompt = null;
      try {
        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice.outcome === "accepted") installButton.hidden = true;
      } catch (error) {
        console.error("No se pudo iniciar la instalación de Duke's Barber Club.", error);
        notify("No se pudo iniciar la instalación. Inténtalo nuevamente desde el navegador.", true);
      }
    });

    const closeGuide = () => {
      installGuide.hidden = true;
      if (guideReturnFocus && typeof guideReturnFocus.focus === "function") guideReturnFocus.focus();
    };
    closeGuideButton.addEventListener("click", closeGuide);
    installGuide.addEventListener("click", event => {
      if (event.target === installGuide) closeGuide();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !installGuide.hidden) closeGuide();
    });
  }

  initialize();
})();
