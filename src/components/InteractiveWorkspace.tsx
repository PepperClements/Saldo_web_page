"use client";

import { useState } from "react";
import {
  Box,
  Calendar,
  Gem,
  LayoutGrid,
  List,
  RotateCcw,
  Tag,
  TrendingDown,
  TrendingUp,
  Wallet,
  ClipboardList,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  INITIAL_INVENTORY,
  INITIAL_ORDERS,
  MONTHLY_BARS,
  PRODUCTION_PHASES,
  type Lang,
  type ProductionOrder,
} from "@/data/saldoData";
import { SaldoLogo } from "./SaldoLogo";

export type WorkspaceTab = "resumen" | "movimientos" | "inventario" | "produccion";

const MOVEMENTS = [
  {
    id: "m-1",
    title: "Venta anillo ballena + estuche",
    category: "Ventas",
    account: "Banco principal",
    date: "15 dic",
    by: "Camila",
    type: "ingreso" as const,
    amount: "+$145.000",
    hasBundle: true,
  },
  {
    id: "m-2",
    title: "Anillo esmeralda talla 6",
    category: "Producción",
    account: "Cuenta de producción",
    date: "14 dic",
    by: "Daniel",
    type: "produccion" as const,
    amount: "$183.000",
    hasBundle: false,
  },
  {
    id: "m-3",
    title: "Pago de cliente · engaste",
    category: "Servicios",
    account: "Billetera digital",
    date: "14 dic",
    by: "Camila",
    type: "ingreso" as const,
    amount: "+$720.000",
    hasBundle: false,
  },
  {
    id: "m-4",
    title: "Compra de insumos y cajas",
    category: "Materiales",
    account: "Caja menor",
    date: "13 dic",
    by: "Laura",
    type: "gasto" as const,
    amount: "-$325.000",
    hasBundle: false,
  },
];

export function InteractiveWorkspace({
  lang,
  activeTab,
  onTabChange,
}: {
  lang: Lang;
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
}) {
  const [invView, setInvView] = useState<"production" | "finished">("production");
  const [invSearch, setInvSearch] = useState("");
  const [movFilter, setMovFilter] = useState<"all" | "ingreso" | "gasto" | "produccion">("all");
  const [showBundleDetail, setShowBundleDetail] = useState(true);
  const [orders, setOrders] = useState<ProductionOrder[]>(INITIAL_ORDERS);
  const [hoveredMonth, setHoveredMonth] = useState<string | null>("Dic");

  const filteredInventory = INITIAL_INVENTORY.filter((item) => {
    const matchesGroup =
      invView === "production"
        ? item.group === "raw" || item.group === "supplies"
        : item.group === "finished";
    const matchesQuery =
      !invSearch.trim() ||
      item.name.toLowerCase().includes(invSearch.toLowerCase()) ||
      item.reference.toLowerCase().includes(invSearch.toLowerCase());
    return matchesGroup && matchesQuery;
  });

  const filteredMovements = MOVEMENTS.filter(
    (m) => movFilter === "all" || m.type === movFilter
  );

  const advanceOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id && o.phaseIndex < PRODUCTION_PHASES.length - 1
          ? { ...o, phaseIndex: o.phaseIndex + 1 }
          : o
      )
    );
  };

  const resetOrders = () => setOrders(INITIAL_ORDERS);

  const maxBar = 2900000;

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#d6e2d9] bg-[#f5f8f5] shadow-[0_28px_80px_-24px_rgba(18,43,37,0.22)]">
      <div className="grid lg:grid-cols-[216px_1fr]">
        {/* Authentic Saldo Dark Forest Sidebar */}
        <aside className="flex flex-col justify-between bg-[#122b25] p-5 text-[#e6efe8]">
          <div>
            <div className="mb-7 pl-1">
              <SaldoLogo showSub />
            </div>
            <div className="mb-2.5 pl-2.5 text-[10px] font-bold tracking-[0.11em] text-[#a5beb0]">
              ESPACIO DE TRABAJO
            </div>
            <nav
              className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1"
              aria-label="Saldo app sections"
            >
              {[
                { id: "resumen" as const, label: "Resumen", icon: LayoutGrid },
                { id: "movimientos" as const, label: "Movimientos", icon: List },
                { id: "inventario" as const, label: "Inventario", icon: Box },
                { id: "produccion" as const, label: "Producción", icon: ClipboardList },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTabChange(item.id)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-[9px] px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#2a493b] text-[#e2fbb2]"
                        : "text-[#cbdbd1] hover:bg-[#203d34]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-6 hidden items-center gap-2.5 border-t border-[#385147] pt-3.5 lg:flex">
            <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#314d3e] text-xs font-bold text-[#e2fbb2]">
              TD
            </div>
            <div className="leading-tight">
              <strong className="block text-sm font-semibold">Taller Demo</strong>
              <small className="text-xs text-[#b1c6ba]">Camila · Daniel · Laura</small>
            </div>
          </div>
        </aside>

        {/* Main Workspace Frame */}
        <div className="flex min-w-0 flex-col bg-[#f5f8f5]">
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfe8e1] bg-white px-5 py-3.5 text-sm font-semibold">
            <div className="flex items-center gap-2 text-[#172b24]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#146047]" />
              <span>Taller Demo · Joyería</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dceadb] bg-[#edf5e8] px-3 py-1 text-xs font-medium text-[#345e3d]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4c8550]" />
              {lang === "en" ? "Interactive Demo Data (COP)" : "Datos de ejemplo (COP)"}
            </span>
          </header>

          <div className="p-5 sm:p-6">
            {activeTab === "resumen" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#172b24]">
                      Resumen
                    </h3>
                    <p className="text-xs text-[#596b62]">
                      {lang === "en"
                        ? "December 2026 · Consolidated accounts & cash flow"
                        : "Diciembre 2026 · Cuentas consolidadas y flujo de caja"}
                    </p>
                  </div>
                </div>

                {/* 4 Metric Cards */}
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <article className="rounded-[15px] border border-[#1c3b31] bg-[radial-gradient(ellipse_at_96%_12%,#30624b_0%,#173a2f_45%,#122b25_100%)] p-4 text-white">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#dbe9df]">
                      <span>Saldo total</span>
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#d6f398] text-[#193b2c]">
                        <Wallet className="h-4 w-4" />
                      </span>
                    </div>
                    <strong className="mt-2.5 block font-mono text-2xl font-bold tracking-tight tabular-nums">
                      $3.650.000
                    </strong>
                    <small className="mt-1.5 block text-[11px] text-[#c1d7c9]">
                      3 cuentas activas en COP
                    </small>
                  </article>

                  <article className="rounded-[15px] border border-[#dfe8e1] bg-white p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#172b24]">
                      <span>Disponible est.</span>
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e9f3ea] text-[#146047]">
                        <Calendar className="h-4 w-4" />
                      </span>
                    </div>
                    <strong className="mt-2.5 block font-mono text-2xl font-bold tracking-tight tabular-nums text-[#172b24]">
                      $3.092.000
                    </strong>
                    <small className="mt-1.5 block text-[11px] text-[#596b62]">
                      Tras -$558.000 en pagos próximos
                    </small>
                  </article>

                  <article className="rounded-[15px] border border-[#dfe8e1] bg-white p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#172b24]">
                      <span>Ingresos del mes</span>
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e9f3ea] text-[#146047]">
                        <TrendingUp className="h-4 w-4" />
                      </span>
                    </div>
                    <strong className="mt-2.5 block font-mono text-2xl font-bold tracking-tight tabular-nums text-[#146047]">
                      $2.860.000
                    </strong>
                    <small className="mt-1.5 block text-[11px] text-[#596b62]">
                      Ventas de joyería y servicios
                    </small>
                  </article>

                  <article className="rounded-[15px] border border-[#dfe8e1] bg-white p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#172b24]">
                      <span>Gastos del mes</span>
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#f7eee7] text-[#8c4b2e]">
                        <TrendingDown className="h-4 w-4" />
                      </span>
                    </div>
                    <strong className="mt-2.5 block font-mono text-2xl font-bold tracking-tight tabular-nums text-[#172b24]">
                      $1.725.000
                    </strong>
                    <small className="mt-1.5 block text-[11px] text-[#596b62]">
                      Arriendo, insumos y fabricación
                    </small>
                  </article>
                </div>

                {/* Chart + Accounts Split */}
                <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
                  <section className="rounded-[15px] border border-[#dfe8e1] bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#172b24]">
                        Ingresos vs. gastos (6 meses)
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-[#596b62]">
                        <span className="flex items-center gap-1.5">
                          <i className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[#28745a]" />
                          Ingresos
                        </span>
                        <span className="flex items-center gap-1.5">
                          <i className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[#a9bf83]" />
                          Gastos
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-6 gap-2 pt-2">
                      {MONTHLY_BARS.map((bar) => {
                        const inH = Math.round((bar.income / maxBar) * 120);
                        const outH = Math.round((bar.expense / maxBar) * 120);
                        const active = hoveredMonth === bar.month;
                        return (
                          <button
                            key={bar.month}
                            type="button"
                            onMouseEnter={() => setHoveredMonth(bar.month)}
                            onClick={() => setHoveredMonth(bar.month)}
                            className={`group flex cursor-pointer flex-col items-center rounded-lg p-1.5 transition-colors ${
                              active ? "bg-[#f0f6f1]" : "hover:bg-[#f7faf7]"
                            }`}
                          >
                            <div className="flex h-[126px] items-end gap-1.5 border-b border-[#e7eee8] px-1 pb-0.5">
                              <span
                                style={{ height: `${inH}px` }}
                                className="w-3.5 sm:w-4 rounded-t-[4px] bg-[#28745a] transition-all"
                              />
                              <span
                                style={{ height: `${outH}px` }}
                                className="w-3.5 sm:w-4 rounded-t-[4px] bg-[#a9bf83] transition-all"
                              />
                            </div>
                            <span
                              className={`mt-1.5 text-xs ${
                                bar.current || active
                                  ? "font-bold text-[#146047]"
                                  : "text-[#596b62]"
                              }`}
                            >
                              {bar.month}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {hoveredMonth && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#e8f3ea] px-3 py-2 text-xs">
                        <span className="font-semibold text-[#172b24]">
                          {hoveredMonth} 2026
                        </span>
                        <div className="flex gap-4 font-mono tabular-nums">
                          <span className="font-semibold text-[#146047]">
                            +
                            {(
                              (MONTHLY_BARS.find((b) => b.month === hoveredMonth)
                                ?.income ?? 0) / 1000000
                            ).toFixed(2)}
                            M COP
                          </span>
                          <span className="text-[#596b62]">
                            -
                            {(
                              (MONTHLY_BARS.find((b) => b.month === hoveredMonth)
                                ?.expense ?? 0) / 1000000
                            ).toFixed(2)}
                            M COP
                          </span>
                        </div>
                      </div>
                    )}
                  </section>

                  <div className="space-y-4">
                    <section className="rounded-[15px] border border-[#dfe8e1] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[#172b24]">Cuentas</h4>
                        <span className="text-xs font-semibold text-[#146047]">
                          Conciliadas
                        </span>
                      </div>
                      <ul className="mt-2 divide-y divide-[#edf1ed] text-sm">
                        <li className="flex items-center justify-between py-2.5">
                          <div>
                            <strong className="block text-xs font-semibold">
                              Banco principal
                            </strong>
                            <span className="text-[11px] text-[#596b62]">
                              Cuenta bancaria
                            </span>
                          </div>
                          <span className="font-mono text-xs font-bold tabular-nums">
                            $2.345.000
                          </span>
                        </li>
                        <li className="flex items-center justify-between py-2.5">
                          <div>
                            <strong className="block text-xs font-semibold">
                              Caja menor
                            </strong>
                            <span className="text-[11px] text-[#596b62]">Efectivo</span>
                          </div>
                          <span className="font-mono text-xs font-bold tabular-nums">
                            $485.000
                          </span>
                        </li>
                        <li className="flex items-center justify-between py-2.5">
                          <div>
                            <strong className="block text-xs font-semibold">
                              Billetera digital
                            </strong>
                            <span className="text-[11px] text-[#596b62]">Nequi / QR</span>
                          </div>
                          <span className="font-mono text-xs font-bold tabular-nums">
                            $820.000
                          </span>
                        </li>
                      </ul>
                    </section>

                    <section className="rounded-[15px] border border-[#dfe8e1] bg-white p-4">
                      <h4 className="text-sm font-bold text-[#172b24]">
                        Próximos pagos
                      </h4>
                      <ul className="mt-2 divide-y divide-[#edf1ed] text-xs">
                        <li className="flex items-center justify-between py-2">
                          <span>Internet del taller · en 4 días</span>
                          <strong className="font-mono tabular-nums">$98.000</strong>
                        </li>
                        <li className="flex items-center justify-between py-2">
                          <span>Pago a proveedor · en 9 días</span>
                          <strong className="font-mono tabular-nums">$460.000</strong>
                        </li>
                      </ul>
                    </section>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "movimientos" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#172b24]">
                      Movimientos
                    </h3>
                    <p className="text-xs text-[#596b62]">
                      {lang === "en"
                        ? "Sales automatically deduct finished pieces + packaging and show COP margin"
                        : "Las ventas descuentan joya + estuche y calculan margen en COP"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "all", label: "Todos" },
                        { id: "ingreso", label: "Ingresos" },
                        { id: "gasto", label: "Gastos" },
                        { id: "produccion", label: "A producción" },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setMovFilter(f.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          movFilter === f.id
                            ? "border-[#122b25] bg-[#122b25] text-white"
                            : "border-[#dfe8e1] bg-white text-[#172b24] hover:bg-[#eef5ef]"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-[15px] border border-[#dfe8e1] bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-[#dfe8e1] bg-[#fafcfa] text-[#596b62]">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Concepto</th>
                          <th className="px-4 py-3 font-semibold">Cuenta</th>
                          <th className="px-4 py-3 font-semibold">Fecha</th>
                          <th className="px-4 py-3 text-right font-semibold">Monto</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#edf1ed]">
                        {filteredMovements.map((mov) => (
                          <tr
                            key={mov.id}
                            onClick={() =>
                              mov.hasBundle && setShowBundleDetail((s) => !s)
                            }
                            className={
                              mov.hasBundle
                                ? "cursor-pointer bg-[#f4faf5] hover:bg-[#eaf5ec]"
                                : "hover:bg-[#fafcfa]"
                            }
                          >
                            <td className="px-4 py-3">
                              <div className="font-semibold text-[#172b24]">
                                {mov.title}
                              </div>
                              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#596b62]">
                                <span>{mov.category}</span>
                                <span>·</span>
                                <span>{mov.by}</span>
                                {mov.hasBundle && (
                                  <span className="rounded bg-[#d6f398] px-1.5 py-0.5 font-semibold text-[#122b25]">
                                    3 ítems descontados
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-xs text-[#596b62]">
                              {mov.account}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#596b62]">
                              {mov.date}
                            </td>
                            <td
                              className={`px-4 py-3 text-right font-mono font-bold tabular-nums ${
                                mov.type === "ingreso"
                                  ? "text-[#146047]"
                                  : mov.type === "gasto"
                                    ? "text-[#9f3b36]"
                                    : "text-[#172b24]"
                              }`}
                            >
                              {mov.amount}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {showBundleDetail && (
                  <div className="rounded-[15px] border border-[#cbe0cf] bg-[#e8f3ea] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#146047]">
                        {lang === "en"
                          ? "Automatic Stock & Packaging Deduction"
                          : "Salida automática de inventario y empaque"}
                      </span>
                      <span className="rounded-full bg-[#122b25] px-2.5 py-0.5 font-mono text-xs font-bold text-[#d6f398]">
                        Ganancia: +$67.000 (+46,2%)
                      </span>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {[
                        { name: "Anillo ballena · Talla 7", qty: "-1 ud", cost: "$72.000" },
                        { name: "Cajas para joyería", qty: "-1 ud", cost: "$4.800" },
                        { name: "Tarjetas postales", qty: "-1 ud", cost: "$1.200" },
                      ].map((line) => (
                        <div
                          key={line.name}
                          className="rounded-lg border border-[#d4e6d8] bg-white px-3 py-2 text-xs"
                        >
                          <div className="font-semibold text-[#172b24]">{line.name}</div>
                          <div className="mt-1 flex justify-between font-mono text-[#596b62]">
                            <span>{line.qty}</span>
                            <span>{line.cost}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "inventario" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#172b24]">
                      Inventario
                    </h3>
                    <p className="text-xs text-[#596b62]">
                      {lang === "en"
                        ? "Precious metals in grams (g), gems in carats (ct), and units (ud)"
                        : "Metales en gramos (g), gemas en quilates (ct) y unidades (ud)"}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setInvView("production")}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        invView === "production"
                          ? "border-[#122b25] bg-[#122b25] text-white"
                          : "border-[#dfe8e1] bg-white text-[#172b24]"
                      }`}
                    >
                      Producción (5)
                    </button>
                    <button
                      type="button"
                      onClick={() => setInvView("finished")}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        invView === "finished"
                          ? "border-[#122b25] bg-[#122b25] text-white"
                          : "border-[#dfe8e1] bg-white text-[#172b24]"
                      }`}
                    >
                      Productos terminados (2)
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    value={invSearch}
                    onChange={(e) => setInvSearch(e.target.value)}
                    placeholder={
                      lang === "en"
                        ? "Filter Plata 925, Oro 18k, Esmeraldas..."
                        : "Buscar Plata 925, Oro 18k, Esmeraldas..."
                    }
                    className="w-full rounded-lg border border-[#cbd9ce] bg-white px-3 py-2 text-xs text-[#172b24] outline-none focus:border-[#146047]"
                  />
                </div>

                <div className="divide-y divide-[#dfe8e1] rounded-[15px] border border-[#dfe8e1] bg-white px-4">
                  {filteredInventory.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-3 py-3.5 sm:grid-cols-[1.2fr_1fr_1fr_1fr] sm:items-center"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e8f3ea] text-[#146047]">
                          {item.group === "raw" ? (
                            <Gem className="h-4 w-4" />
                          ) : item.group === "finished" ? (
                            <Tag className="h-4 w-4" />
                          ) : (
                            <Box className="h-4 w-4" />
                          )}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-[#172b24]">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-[#596b62]">
                            {item.reference}
                          </div>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] uppercase tracking-wide text-[#596b62]">
                          Existencia
                        </span>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#172b24]">
                          {item.quantity}
                        </span>
                      </div>

                      <div>
                        <span className="block text-[10px] uppercase tracking-wide text-[#596b62]">
                          Costo libro
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#172b24]">
                          {item.bookCostCop}
                        </span>
                      </div>

                      <div>
                        <span className="block text-[10px] uppercase tracking-wide text-[#596b62]">
                          Valor estimado
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#146047]">
                          {item.marketEstimateCop ?? "Sin estimación"}
                        </span>
                      </div>
                    </div>
                  ))}
                  {filteredInventory.length === 0 && (
                    <p className="py-6 text-center text-xs text-[#596b62]">
                      Sin artículos coincidentes.
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeTab === "produccion" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#172b24]">
                      Producción
                    </h3>
                    <p className="text-xs text-[#596b62]">
                      {lang === "en"
                        ? "Click Advance on any jewelry order to move it across the 5 workshop stages"
                        : "Pulsa Avanzar en cualquier pedido para moverlo por las 5 fases"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetOrders}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#dfe8e1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#172b24] hover:bg-[#eef5ef]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {lang === "en" ? "Reset board" : "Reiniciar"}
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-5">
                  {PRODUCTION_PHASES.map((phase, idx) => {
                    const phaseOrders = orders.filter((o) => o.phaseIndex === idx);
                    return (
                      <section
                        key={phase.key}
                        className="flex flex-col rounded-[14px] border border-[#dfe8e1] bg-white p-3"
                      >
                        <div className="flex items-center justify-between border-b border-[#edf1ed] pb-2">
                          <h4 className="text-xs font-bold text-[#172b24]">
                            {phase.es}
                          </h4>
                          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#e8f3ea] px-1.5 font-mono text-[11px] font-bold text-[#146047]">
                            {phaseOrders.length}
                          </span>
                        </div>

                        <div className="mt-2.5 flex-1 space-y-2">
                          {phaseOrders.length === 0 ? (
                            <p className="py-4 text-center text-[11px] text-[#8da095]">
                              Sin pedidos
                            </p>
                          ) : (
                            phaseOrders.map((order) => (
                              <div
                                key={order.id}
                                className="rounded-[10px] border border-[#dfe8e1] bg-[#f5f8f5] p-2.5"
                              >
                                <div className="text-xs font-bold leading-snug text-[#172b24]">
                                  {order.title}
                                </div>
                                <div className="mt-1 text-[11px] text-[#146047] font-medium">
                                  {order.quoteLabel}
                                </div>
                                <div className="mt-1.5 flex items-center justify-between border-t border-[#e3ece5] pt-1.5 font-mono text-[10px] text-[#596b62]">
                                  <span>Mat: {order.materialsCostCop}</span>
                                  <span>MO: {order.laborCostCop}</span>
                                </div>
                                {idx < PRODUCTION_PHASES.length - 1 ? (
                                  <button
                                    type="button"
                                    onClick={() => advanceOrder(order.id)}
                                    className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-md border border-[#cbd9ce] bg-white px-2 py-1 text-[11px] font-bold text-[#122b25] transition-colors hover:bg-[#122b25] hover:text-[#d6f398]"
                                  >
                                    <span>Avanzar</span>
                                    <ArrowRight className="h-3 w-3" />
                                  </button>
                                ) : (
                                  <div className="mt-2 flex items-center justify-center gap-1 rounded-md bg-[#e8f3ea] px-2 py-1 text-[11px] font-semibold text-[#146047]">
                                    <CheckCircle2 className="h-3 w-3" />
                                    <span>Entregado</span>
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
