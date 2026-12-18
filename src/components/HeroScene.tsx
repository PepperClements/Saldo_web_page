"use client";

import { useEffect, useRef, useState } from "react";
import { PRESET_META, type RingPreset } from "@/data/ringPresets";
import { mountRing, type PreviewFailure } from "./ringViewer";

interface HeroSceneProps {
  preset: RingPreset;
  onPresetChange: (preset: RingPreset) => void;
  lang: "en" | "es";
}

const failureMessages = {
  load: { en: "Couldn’t load the ring model.", es: "No se pudo cargar el modelo del anillo." },
  render: { en: "Couldn’t display the 3D preview.", es: "No se pudo mostrar la vista 3D." },
};

export function HeroScene({ preset, onPresetChange, lang }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const presetRef = useRef<RingPreset>(preset);
  const [failure, setFailure] = useState<PreviewFailure | null>(null);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    function reportFailure(reason: PreviewFailure, error: unknown) {
      console.error("STL preview failed", reason, error);
      setFailure(reason);
    }

    try {
      return mountRing(container, {
        getPreset: () => presetRef.current,
        onProgress: setLoadProgress,
        onReady: () => setModelReady(true),
        onFailure: reportFailure,
      });
    } catch (error) {
      queueMicrotask(() => reportFailure("render", error));
    }
  }, [failure]);

  function retry() {
    setLoadProgress(0);
    setModelReady(false);
    setFailure(null);
  }

  const meta = PRESET_META[preset];

  return (
    <div className="relative h-[460px] sm:h-[520px] lg:h-[580px] w-full select-none">
      {/* Ambient emerald spotlight backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(214,243,152,0.14)_0%,rgba(44,122,92,0.22)_38%,transparent_72%)] blur-2xl"
      />

      {failure ? (
        <div role="alert" className="absolute inset-x-0 top-1/3 text-center text-sm text-[#e6efe8]">
          <p>{failureMessages[failure][lang]}</p>
          <button type="button" onClick={retry} className="mt-3 rounded-full bg-[#d6f398] px-4 py-2 text-[#122b25]">
            {lang === "en" ? "Retry" : "Reintentar"}
          </button>
        </div>
      ) : (
        <>
          <div
            ref={mountRef}
            className="h-full w-full touch-none"
            aria-label={
              lang === "en"
                ? "Interactive 3D Anillo Ballena STL ring preview"
                : "Vista previa 3D interactiva del STL Anillo Ballena"
            }
          />
          {!modelReady && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-[#2f564a] bg-[#0e231e]/85 px-4 py-3 text-center backdrop-blur-md">
                <div className="text-xs font-semibold text-[#e6efe8]">
                  {lang === "en"
                    ? "Loading anillo-ballena.stl…"
                    : "Cargando anillo-ballena.stl…"}
                </div>
                <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-[#1e3d33]">
                  <div
                    className="h-full bg-[#d6f398] transition-all duration-150"
                    style={{ width: `${loadProgress}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {modelReady && !failure && (
        <div className="pointer-events-none absolute top-4 right-4 hidden items-center gap-2 rounded-full border border-[#2f5549] bg-[#102620]/80 px-3 py-1.5 text-[11px] font-medium text-[#b7cbc0] backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d6f398]" />
          {lang === "en"
            ? "Drag to inspect STL · Three.js"
            : "Arrastra para inspeccionar · Three.js"}
        </div>
      )}

      {/* Floating BOM + Margin Telemetry Card synced to selected 3D preset */}
      <div className="animate-float-slow pointer-events-none absolute bottom-16 left-2 max-w-[275px] rounded-2xl border border-[#2f564a] bg-[#0e231e]/88 p-3.5 text-[#edf5ee] shadow-2xl backdrop-blur-md sm:left-4">
        <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-wider text-[#9db8aa]">
          <span>{lang === "en" ? meta.labelEn : meta.labelEs}</span>
          <span className="rounded-full bg-[#d6f398]/15 px-2 py-0.5 font-mono font-semibold text-[#d6f398]">
            {meta.marginPct}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-medium text-[#dce9e0]">
          {lang === "en" ? meta.specEn : meta.specEs}
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-[#234339] pt-2 font-mono text-xs tabular-nums">
          <div>
            <span className="block text-[10px] text-[#8ca89a]">
              {lang === "en" ? "Book cost" : "Costo"}
            </span>
            <span className="font-semibold text-[#e6efe8]">{meta.costCop}</span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-[#8ca89a]">
              {lang === "en" ? "Est. Sale (COP)" : "Venta est."}
            </span>
            <span className="font-semibold text-[#d6f398]">{meta.saleCop}</span>
          </div>
        </div>
      </div>

      {/* Material / Finish Switcher Pills */}
      <div
        className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#2d5347] bg-[#0e231e]/90 p-1 shadow-xl backdrop-blur-md"
        role="group"
        aria-label={lang === "en" ? "3D Ring Material" : "Material del anillo 3D"}
      >
        {(["silver", "gold", "wax"] as const).map((key) => {
          const active = preset === key;
          const label =
            key === "silver"
              ? lang === "en"
                ? "925 Silver"
                : "Plata 925"
              : key === "gold"
                ? lang === "en"
                  ? "18k Gold"
                  : "Oro 18k"
                : lang === "en"
                  ? "Casting Wax"
                  : "Cera CAD";
          return (
            <button
              key={key}
              aria-pressed={active}
              type="button"
              onClick={() => onPresetChange(key)}
              className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#d6f398] text-[#122b25]"
                  : "text-[#c3d6cb] hover:bg-[#1b3d33] hover:text-white"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
