export type Lang = "en" | "es";

export interface InventoryItem {
  id: string;
  name: string;
  reference: string;
  group: "raw" | "finished" | "supplies";
  unit: "g" | "ct" | "ud";
  quantity: string;
  bookCostCop: string;
  marketEstimateCop: string | null;
}

export interface ProductionOrder {
  id: string;
  title: string;
  destination: "order" | "stock";
  quoteLabel: string;
  phaseIndex: number;
  materialsCostCop: string;
  laborCostCop: string;
  date: string;
}

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: "silver",
    name: "Plata",
    reference: "Plata 925",
    group: "raw",
    unit: "g",
    quantity: "185,5 g",
    bookCostCop: "$4.100 / g",
    marketEstimateCop: "$5.200 / g",
  },
  {
    id: "gold",
    name: "Oro",
    reference: "Oro de 18 quilates",
    group: "raw",
    unit: "g",
    quantity: "24,75 g",
    bookCostCop: "$260.000 / g",
    marketEstimateCop: "$310.000 / g",
  },
  {
    id: "emerald",
    name: "Esmeraldas",
    reference: "Lote de piedras talladas",
    group: "raw",
    unit: "ct",
    quantity: "6,85 ct",
    bookCostCop: "$235.000 / ct",
    marketEstimateCop: "$320.000 / ct",
  },
  {
    id: "boxes",
    name: "Cajas para joyería",
    reference: "Caja pequeña",
    group: "supplies",
    unit: "ud",
    quantity: "42 ud",
    bookCostCop: "$4.800 / ud",
    marketEstimateCop: null,
  },
  {
    id: "postcards",
    name: "Tarjetas postales",
    reference: "Tarjeta impresa",
    group: "supplies",
    unit: "ud",
    quantity: "75 ud",
    bookCostCop: "$1.200 / ud",
    marketEstimateCop: null,
  },
  {
    id: "ring",
    name: "Anillo ballena",
    reference: "Anillo terminado · plata 925 · talla 7",
    group: "finished",
    unit: "ud",
    quantity: "8 ud",
    bookCostCop: "$72.000 / ud",
    marketEstimateCop: "$145.000 / ud",
  },
  {
    id: "pendant",
    name: "Dije con esmeralda",
    reference: "Dije terminado · plata 925",
    group: "finished",
    unit: "ud",
    quantity: "3 ud",
    bookCostCop: "$195.000 / ud",
    marketEstimateCop: "$360.000 / ud",
  },
];

export const PRODUCTION_PHASES = [
  { key: "received", es: "Recibido", en: "Received" },
  { key: "progress", es: "En proceso", en: "In Bench" },
  { key: "completed", es: "Completado", en: "Completed" },
  { key: "shipped", es: "Enviado", en: "Shipped" },
  { key: "delivered", es: "Entregado", en: "Delivered" },
];

export const INITIAL_ORDERS: ProductionOrder[] = [
  {
    id: "ord-101",
    title: "Anillo esmeralda talla 6",
    destination: "order",
    quoteLabel: "Margen est. 48,4%",
    phaseIndex: 0,
    materialsCostCop: "$138.000",
    laborCostCop: "$45.000",
    date: "14 dic 2026",
  },
  {
    id: "ord-102",
    title: "Lote 4 argollas plata 925",
    destination: "stock",
    quoteLabel: "Para inventario",
    phaseIndex: 1,
    materialsCostCop: "$98.400",
    laborCostCop: "$110.000",
    date: "12 dic 2026",
  },
  {
    id: "ord-103",
    title: "Dije oro 18k + esmeralda",
    destination: "order",
    quoteLabel: "Margen est. 43,1%",
    phaseIndex: 2,
    materialsCostCop: "$682.500",
    laborCostCop: "$180.000",
    date: "10 dic 2026",
  },
  {
    id: "ord-104",
    title: "Anillo ballena talla 7",
    destination: "order",
    quoteLabel: "Margen est. 51,0%",
    phaseIndex: 3,
    materialsCostCop: "$32.800",
    laborCostCop: "$48.000",
    date: "08 dic 2026",
  },
];

export const MONTHLY_BARS = [
  { month: "Jul", income: 1900000, expense: 1450000 },
  { month: "Ago", income: 2400000, expense: 1700000 },
  { month: "Sep", income: 1900000, expense: 1560000 },
  { month: "Oct", income: 2700000, expense: 1980000 },
  { month: "Nov", income: 2250000, expense: 1750000 },
  { month: "Dic", income: 2860000, expense: 1725000, current: true },
];

export const COPY = {
  en: {
    nav: {
      overview: "Platform",
      demo: "Live Preview",
      workflow: "How It Works",
      architecture: "Team & Sync",
      cta: "Open Workshop Demo",
    },
    hero: {
      eyebrow: "Built for Jewelry Workshops · COP",
      titleStart: "Accounting, inventory, and bench production in ",
      titleItalic: "one shared ledger.",
      subtitle:
        "Saldo connects every peso in your accounts with every gram of 925 silver, 18k gold, carat of emerald, and custom order on your workbench.",
      primaryCta: "Explore Live Workspace",
      secondaryCta: "See the 5-Stage Flow",
      stats: [
        { value: "g · ct · ud", label: "Precious metals, gems & boxes" },
        { value: "COP", label: "Colombian peso ledger & margins" },
        { value: "5 Stages", label: "Received to delivered Kanban" },
      ],
    },
    preview: {
      badge: "Interactive Workspace Preview",
      heading: "Every gram, box, and peso accounted for.",
      subheading:
        "Switch between Saldo's real views below. Try advancing a jewelry order across the production board or toggling raw metals and finished pieces.",
      tabs: [
        { id: "resumen", label: "Resumen", sub: "Cash & Chart" },
        { id: "movimientos", label: "Movimientos", sub: "Sales & Packaging" },
        { id: "inventario", label: "Inventario", sub: "Metals & Gems" },
        { id: "produccion", label: "Producción", sub: "Kanban Board" },
      ],
    },
    pillars: {
      badge: "Three Integrated Engines",
      heading: "No disconnected spreadsheets between the bench and the bank.",
      items: [
        {
          num: "01",
          title: "Multi-Account Cash & Audit Trail",
          desc: "Track Banco principal, Caja menor, and Billetera digital side by side. Reconcile balances against bank statements and log immutable revision trails whenever a movement is corrected.",
          bullets: [
            "Real-time available cash after upcoming bills",
            "Automatic reconciliation review flags on prior edits",
            "Colombian peso (COP) precision down to cents",
          ],
        },
        {
          num: "02",
          title: "Grams, Carats & Packaging Bundling",
          desc: "Separate raw metals (g), cut gemstones (ct), packaging supplies (ud), and finished pieces. Record book cost independently from estimated market resale value.",
          bullets: [
            "Sell 1 ring → deducts 1 ring, 1 box & 1 postcard",
            "Instant COP profit & margin % calculated per sale",
            "Full unit-level movement history per SKU",
          ],
        },
        {
          num: "03",
          title: "Made-to-Order & Stock Production",
          desc: "Quote custom pieces using reference ring/pendant recipes before touching silver. Log actual metal and labor into Cuenta de producción, then receive finished batches into inventory.",
          bullets: [
            "5-stage Kanban: Recibido → En proceso → Entregado",
            "Accumulates material book cost + bench labor",
            "Feeds exact unit cost back into finished stock",
          ],
        },
      ],
    },
    flow: {
      badge: "End-to-End Traceability",
      heading: "Follow one emerald ring from raw silver to reconciled cash.",
      steps: [
        {
          tag: "01 · Raw Stock",
          title: "Deduct 5.0 g Plata 925 & 0.50 ct Emerald",
          detail: "Logged at exact weighted book cost ($4.100/g + $235.000/ct) into Cuenta de producción.",
        },
        {
          tag: "02 · Bench Work",
          title: "Add Casting, Setting & Polishing Labor",
          detail: "Extra fabrication costs are paid from Caja menor or Banco principal and linked to the order.",
        },
        {
          tag: "03 · Stock or Delivery",
          title: "Advance Through 5 Kanban Phases",
          detail: "Customer orders track shipment & delivery; stock runs enter finished goods at true unit cost.",
        },
        {
          tag: "04 · Sale & Margin",
          title: "Sell Piece + Box + Postcard Together",
          detail: "One movement credits Banco principal (+$145.000) and displays net margin in COP & %.",
        },
      ],
    },
    trust: {
      badge: "Team-Ready Architecture",
      heading: "Built for the owner, the bench, and the showroom.",
      cards: [
        {
          title: "Google Sign-In Allowlist",
          desc: "Workshop owners approve each teammate's Google account before they can view or post to the ledger.",
        },
        {
          title: "Shared Cloud Ledger",
          desc: "Powered by Firebase Realtime Database with atomic commits so Camila, Daniel, and Laura never overwrite each other.",
        },
        {
          title: "Installable PWA",
          desc: "Runs smoothly on workshop tablets, showroom laptops, and phones as a standalone web app.",
        },
      ],
    },
    cta: {
      heading: "Bring clarity to every carat and every peso.",
      sub: "Built specifically for Colombian jewelry workshops that craft, stock, and sell with precision.",
      primary: "Launch Interactive Preview",
      secondary: "Review Architecture",
    },
  },
  es: {
    nav: {
      overview: "Plataforma",
      demo: "Vista previa",
      workflow: "Flujo",
      architecture: "Equipo y Sync",
      cta: "Explorar taller demo",
    },
    hero: {
      eyebrow: "Diseñado para talleres de joyería · COP",
      titleStart: "Contabilidad, inventario y producción en ",
      titleItalic: "un solo libro compartido.",
      subtitle:
        "Saldo conecta cada peso en tus cuentas con cada gramo de plata 925, oro de 18k, quilate de esmeralda y pedido personalizado en el banco de trabajo.",
      primaryCta: "Probar espacio interactivo",
      secondaryCta: "Ver flujo de 5 fases",
      stats: [
        { value: "g · ct · ud", label: "Metales, piedras y estuches" },
        { value: "COP", label: "Control de caja y márgenes" },
        { value: "5 Fases", label: "Tablero de Recibido a Entregado" },
      ],
    },
    preview: {
      badge: "Vista Interactiva del Producto",
      heading: "Cada gramo, caja y peso en su lugar.",
      subheading:
        "Navega por las vistas reales de Saldo. Avanza un pedido en el tablero de producción o alterna entre materias primas y joyas terminadas.",
      tabs: [
        { id: "resumen", label: "Resumen", sub: "Caja y gráfico" },
        { id: "movimientos", label: "Movimientos", sub: "Ventas y empaque" },
        { id: "inventario", label: "Inventario", sub: "Metales y gemas" },
        { id: "produccion", label: "Producción", sub: "Tablero Kanban" },
      ],
    },
    pillars: {
      badge: "Tres Motores Conectados",
      heading: "Sin hojas de cálculo sueltas entre el taller y el banco.",
      items: [
        {
          num: "01",
          title: "Cuentas, Conciliación y Auditoría",
          desc: "Controla Banco principal, Caja menor y Billetera digital en paralelo. Concilia extractos bancarios y conserva un historial inmutable de correcciones.",
          bullets: [
            "Disponible real descontando pagos próximos",
            "Alertas automáticas si editas un corte conciliado",
            "Montos en pesos colombianos (COP) con precisión",
          ],
        },
        {
          num: "02",
          title: "Gramos, Quilates y Empaque",
          desc: "Distingue materias primas (g), gemas (ct), insumos (ud) y joyas terminadas. Registra costo contable por separado del valor estimado de mercado.",
          bullets: [
            "Al vender 1 anillo descuenta anillo, caja y tarjeta",
            "Ganancia neta en COP y porcentaje al instante",
            "Historial detallado de entradas y salidas por SKU",
          ],
        },
        {
          num: "03",
          title: "Pedidos a Medida y Lotes de Stock",
          desc: "Presupuesta encargos usando modelos de referencia antes de fundir. Registra plata y mano de obra en Cuenta de producción e ingresa el lote terminado.",
          bullets: [
            "Kanban de 5 fases: Recibido → En proceso → Entregado",
            "Acumula costo de materiales y fabricación",
            "Actualiza el costo unitario real al terminar",
          ],
        },
      ],
    },
    flow: {
      badge: "Trazabilidad Completa",
      heading: "Sigue un anillo con esmeralda desde la plata bruta hasta el banco.",
      steps: [
        {
          tag: "01 · Materia Prima",
          title: "Salida de 5,0 g Plata 925 y 0,50 ct Esmeralda",
          detail: "Se descuenta al costo contable exacto ($4.100/g + $235.000/ct) hacia Cuenta de producción.",
        },
        {
          tag: "02 · Mano de Obra",
          title: "Registro de fundición, engaste y pulido",
          detail: "Los gastos adicionales salen de Caja menor o Banco y quedan ligados al pedido.",
        },
        {
          tag: "03 · Tablero Kanban",
          title: "Avanza por las 5 fases de taller",
          detail: "Los encargos registran envío y entrega; los lotes para stock entran al inventario terminado.",
        },
        {
          tag: "04 · Venta y Margen",
          title: "Entrega joya + caja + postal en un movimiento",
          detail: "Acredita Banco principal (+$145.000) y calcula la ganancia neta en COP y %.",
        },
      ],
    },
    trust: {
      badge: "Arquitectura para Equipos",
      heading: "Pensado para la dirección, el banco y la vitrina.",
      cards: [
        {
          title: "Acceso aprobado con Google",
          desc: "Quien administra el taller autoriza cada cuenta de Google antes de abrir el libro compartido.",
        },
        {
          title: "Sincronización en Firebase",
          desc: "Actualizaciones atómicas en tiempo real para que Camila, Daniel y Laura trabajen desde cualquier dispositivo.",
        },
        {
          title: "PWA instalable",
          desc: "Funciona como aplicación independiente en tablets de taller, portátiles y teléfonos.",
        },
      ],
    },
    cta: {
      heading: "Claridad total en cada quilate y cada peso.",
      sub: "Hecho para joyerías y talleres colombianos que fabrican, controlan existencias y venden con precisión.",
      primary: "Ir a la vista interactiva",
      secondary: "Ver arquitectura",
    },
  },
} as const;
