"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Database,
  Gem,
  Globe,
  Layers,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { RingPreset } from "@/data/ringPresets";
import { HeroScene } from "@/components/HeroScene";
import {
  InteractiveWorkspace,
  type WorkspaceTab,
} from "@/components/InteractiveWorkspace";
import { SaldoLogo } from "@/components/SaldoLogo";
import { COPY, type Lang } from "@/data/saldoData";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [ringPreset, setRingPreset] = useState<RingPreset>("silver");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("resumen");

  const t = COPY[lang];

  const scrollToDemo = (tab?: WorkspaceTab) => {
    if (tab) setActiveTab(tab);
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8f5] text-[#172b24]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#204237] bg-[#122b25]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#" aria-label="Saldo home">
            <SaldoLogo showSub />
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-[#cbdbd1] md:flex"
            aria-label="Primary"
          >
            <a href="#pillars" className="transition-colors hover:text-[#d6f398]">
              {t.nav.overview}
            </a>
            <a href="#demo" className="transition-colors hover:text-[#d6f398]">
              {t.nav.demo}
            </a>
            <a href="#flow" className="transition-colors hover:text-[#d6f398]">
              {t.nav.workflow}
            </a>
            <a href="#architecture" className="transition-colors hover:text-[#d6f398]">
              {t.nav.architecture}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              className="inline-flex rounded-full border border-[#2c5447] bg-[#0e221d] p-0.5 text-xs font-bold"
              role="group"
              aria-label="Language switcher"
            >
              {(["en", "es"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors ${
                    lang === code
                      ? "bg-[#d6f398] text-[#122b25]"
                      : "text-[#a5beb0] hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToDemo("resumen")}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl bg-[#d6f398] px-4 py-2 text-xs font-bold text-[#122b25] transition-transform hover:scale-[1.02] sm:inline-flex"
            >
              <span>{t.nav.cta}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section with Three.js 3D Jewelry Centerpiece */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_22%,#1d483b_0%,#122b25_52%,#0a1915_100%)] text-[#edf5ee]">
          {/* Subtle architectural grid lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #d6f398 1px, transparent 1px), linear-gradient(to bottom, #d6f398 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:py-16">
            {/* Hero Copy */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2c5649] bg-[#16362d]/80 px-3.5 py-1.5 text-xs font-semibold text-[#d6f398]">
                <Gem className="h-3.5 w-3.5" />
                <span>{t.hero.eyebrow}</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.55rem]">
                {t.hero.titleStart}
                <span className="font-serif font-normal italic text-[#d6f398]">
                  {t.hero.titleItalic}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#bdd2c5] sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToDemo("resumen")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#d6f398] px-5 py-3.5 text-sm font-bold text-[#122b25] shadow-lg shadow-[#d6f398]/10 transition-all hover:bg-[#e1f7b0]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
                <a
                  href="#flow"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#325a4e] bg-[#17362d]/70 px-5 py-3.5 text-sm font-semibold text-[#e6efe8] transition-colors hover:border-[#4d8271] hover:bg-[#1c4036]"
                >
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>

              {/* Grounded Telemetry Bar */}
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#23483d] pt-6">
                {t.hero.stats.map((stat) => (
                  <div key={stat.value}>
                    <dt className="font-mono text-lg font-bold text-[#d6f398] sm:text-xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-[#9eb9aa]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Three.js Interactive 3D Jewelry Canvas */}
            <div className="relative">
              <HeroScene
                preset={ringPreset}
                onPresetChange={setRingPreset}
                lang={lang}
              />
            </div>
          </div>
        </section>

        {/* Interactive Workspace Preview Section */}
        <section id="demo" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-22">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cce0d0] bg-[#e8f3ea] px-3 py-1 text-xs font-bold text-[#146047]">
                <Sparkles className="h-3.5 w-3.5" />
                {t.preview.badge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#172b24] sm:text-4xl">
                {t.preview.heading}
              </h2>
              <p className="mt-3 text-base text-[#596b62]">
                {t.preview.subheading}
              </p>
            </div>

            {/* Quick Tab Pills */}
            <div className="flex flex-wrap gap-2">
              {t.preview.tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left transition-all ${
                      active
                        ? "border-[#122b25] bg-[#122b25] text-white shadow-sm"
                        : "border-[#dfe8e1] bg-white text-[#172b24] hover:border-[#b7cdb9]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{tab.label}</span>
                    <span
                      className={`block text-[11px] ${
                        active ? "text-[#d6f398]" : "text-[#596b62]"
                      }`}
                    >
                      {tab.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <InteractiveWorkspace
              lang={lang}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>
        </section>

        {/* Three Integrated Pillars */}
        <section
          id="pillars"
          className="border-y border-[#dfe8e1] bg-white py-16 sm:py-22"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cce0d0] bg-[#e8f3ea] px-3 py-1 text-xs font-bold text-[#146047]">
                <Layers className="h-3.5 w-3.5" />
                {t.pillars.badge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#172b24] sm:text-4xl">
                {t.pillars.heading}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {t.pillars.items.map((item, idx) => {
                const Icon = idx === 0 ? Scale : idx === 1 ? Gem : Layers;
                return (
                  <article
                    key={item.num}
                    className="flex flex-col justify-between rounded-[20px] border border-[#dfe8e1] bg-[#f5f8f5] p-6 sm:p-7 transition-shadow hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#122b25] text-[#d6f398]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-sm font-bold text-[#82968b]">
                          {item.num}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold tracking-tight text-[#172b24]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#596b62]">
                        {item.desc}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-[#dfe8e1] pt-5 text-xs font-medium text-[#172b24]">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#d6f398] text-[#122b25]">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* End-to-End Traceability Flow */}
        <section id="flow" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-22">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cce0d0] bg-[#e8f3ea] px-3 py-1 text-xs font-bold text-[#146047]">
              {t.flow.badge}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#172b24] sm:text-4xl">
              {t.flow.heading}
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.flow.steps.map((step, idx) => (
              <div
                key={step.tag}
                className="relative rounded-[18px] border border-[#dfe8e1] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#e8f3ea] px-2.5 py-1 font-mono text-[11px] font-bold text-[#146047]">
                    {step.tag}
                  </span>
                  {idx < t.flow.steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-4 w-4 text-[#9bb0a3] lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-4 text-base font-bold leading-snug text-[#172b24]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#596b62]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Access & Architecture */}
        <section
          id="architecture"
          className="border-t border-[#dfe8e1] bg-[#e8f3ea]/60 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c3dcc8] bg-white px-3 py-1 text-xs font-bold text-[#146047]">
                {t.trust.badge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[#172b24] sm:text-4xl">
                {t.trust.heading}
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {t.trust.cards.map((card, idx) => {
                const Icon =
                  idx === 0 ? ShieldCheck : idx === 1 ? Database : Smartphone;
                return (
                  <div
                    key={card.title}
                    className="rounded-[18px] border border-[#d6e4d9] bg-white p-6"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e8f3ea] text-[#146047]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#172b24]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#596b62]">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="relative overflow-hidden rounded-[26px] bg-[radial-gradient(ellipse_at_88%_14%,#2d5d48_0%,#173a2f_48%,#122b25_100%)] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
                {t.cta.heading}
              </h2>
              <p className="mt-3 text-base text-[#c3d9cc]">{t.cta.sub}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToDemo("produccion")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#d6f398] px-5 py-3 text-sm font-bold text-[#122b25] transition-colors hover:bg-[#e1f7b0]"
                >
                  <span>{t.cta.primary}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#pillars"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#355f52] bg-[#16362d]/80 px-5 py-3 text-sm font-semibold text-[#e6efe8] transition-colors hover:bg-[#1e463b]"
                >
                  <Globe className="h-4 w-4 text-[#d6f398]" />
                  <span>{t.cta.secondary}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#dfe8e1] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-7 text-xs text-[#596b62] sm:px-8">
          <SaldoLogo dark showSub={false} />
          <p>
            Saldo · Control de caja, inventario y producción para talleres de
            joyería en Colombia (COP).
          </p>
        </div>
      </footer>
    </div>
  );
}
