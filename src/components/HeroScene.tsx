"use client";

import { useEffect, useRef, useState } from "react";
import { softwarePreview } from "./softwarePreview";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type RingPreset = "silver" | "gold" | "wax";

interface HeroSceneProps {
  preset: RingPreset;
  onPresetChange: (preset: RingPreset) => void;
  lang: "en" | "es";
}

const PRESET_META: Record<
  RingPreset,
  {
    colorHex: number;
    emissiveHex: number;
    emissiveIntensity: number;
    metalness: number;
    roughness: number;
    envMapIntensity: number;
    labelEn: string;
    labelEs: string;
    specEn: string;
    specEs: string;
    costCop: string;
    saleCop: string;
    marginPct: string;
  }
> = {
  silver: {
    colorHex: 0xe6ece9,
    emissiveHex: 0x000000,
    emissiveIntensity: 0,
    metalness: 1.0,
    roughness: 0.16,
    envMapIntensity: 1.55,
    labelEn: "Anillo Ballena · 925 Silver",
    labelEs: "Anillo Ballena · Plata 925",
    specEn: "anillo-ballena.stl · 5.8 g Silver 925 · Size 7",
    specEs: "anillo-ballena.stl · 5,8 g Plata 925 · Talla 7",
    costCop: "$78.000",
    saleCop: "$145.000",
    marginPct: "+46.2%",
  },
  gold: {
    colorHex: 0xf1c76e,
    emissiveHex: 0x000000,
    emissiveIntensity: 0,
    metalness: 1.0,
    roughness: 0.17,
    envMapIntensity: 1.6,
    labelEn: "Anillo Ballena · 18k Gold",
    labelEs: "Anillo Ballena · Oro 18k",
    specEn: "anillo-ballena.stl · 7.6 g 18k Gold · Size 7",
    specEs: "anillo-ballena.stl · 7,6 g Oro 18k · Talla 7",
    costCop: "$2.156.000",
    saleCop: "$3.780.000",
    marginPct: "+43.0%",
  },
  wax: {
    colorHex: 0x6ce39a,
    emissiveHex: 0x0d3b26,
    emissiveIntensity: 0.45,
    metalness: 0.12,
    roughness: 0.28,
    envMapIntensity: 1.2,
    labelEn: "Anillo Ballena · Casting Wax",
    labelEs: "Anillo Ballena · Cera de fundición",
    specEn: "460,800 tris · 27.1 × 8.6 × 26.2 mm CAD",
    specEs: "460.800 triángulos · 27,1 × 8,6 × 26,2 mm CAD",
    costCop: "$72.000",
    saleCop: "$145.000",
    marginPct: "+50.3%",
  },
};

export function HeroScene({ preset, onPresetChange, lang }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const presetRef = useRef<RingPreset>(preset);
  const [webglFailed, setWebglFailed] = useState(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    let envTarget: THREE.WebGLRenderTarget | undefined;
    let drawSoftware: ReturnType<typeof softwarePreview> | undefined;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    function fail(error: unknown) {
      if (disposed) return;
      console.error("STL preview failed", error);
      setWebglFailed(true);
    }

    function resize() {
      const width = container!.clientWidth;
      const height = container!.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (renderer) {
        renderer.setSize(width, height, false);
      } else {
        canvas.width = width;
        canvas.height = height;
      }
      needsDraw = true;
    }

    let needsDraw = true;
    let canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    container.appendChild(canvas);

    function switchToCanvas() {
      canvas.removeEventListener("webglcontextlost", switchToCanvas);
      envTarget?.dispose();
      envTarget = undefined;
      scene.environment = null;
      renderer?.dispose();
      renderer = undefined;
      const replacement = canvas.cloneNode(false) as HTMLCanvasElement;
      canvas.replaceWith(replacement);
      canvas = replacement;
      try {
        drawSoftware = softwarePreview(canvas);
        resize();
      } catch (error) {
        fail(error);
      }
    }

    try {
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true })
        ?? canvas.getContext("webgl2", { alpha: true, antialias: false });
      if (!context) throw new Error("WebGL 2 unavailable");
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      canvas.addEventListener("webglcontextlost", switchToCanvas);
      resize();
    } catch (error) {
      console.warn("Using canvas STL preview", error);
      switchToCanvas();
    }

    // PMREM requires renderable floating-point textures, often restricted in previews.
    if (renderer?.extensions.has("EXT_color_buffer_float")) {
      let pmrem: THREE.PMREMGenerator | undefined;
      let room: RoomEnvironment | undefined;
      try {
        pmrem = new THREE.PMREMGenerator(renderer);
        room = new RoomEnvironment();
        envTarget = pmrem.fromScene(room, 0.04);
        scene.environment = envTarget.texture;
      } catch (error) {
        console.warn("Using direct studio lighting", error);
        renderer.setRenderTarget(null);
        renderer.resetState();
      } finally {
        room?.dispose();
        pmrem?.dispose();
      }
    }
    if (!scene.environment) scene.add(new THREE.HemisphereLight(0xffffff, 0x476358, 1.5));

    // Studio jewelry lighting
    const keyLight = new THREE.DirectionalLight(0xfff8ea, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd6f398, 1.5);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x46b98b, 1.3, 14);
    fillLight.position.set(0, -3, 3);
    scene.add(fillLight);

    const disposables: { dispose: () => void }[] = [];

    const initialCfg = PRESET_META[presetRef.current];
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: initialCfg.colorHex,
      emissive: initialCfg.emissiveHex,
      emissiveIntensity: initialCfg.emissiveIntensity,
      metalness: initialCfg.metalness,
      roughness: initialCfg.roughness,
      envMapIntensity: initialCfg.envMapIntensity,
    });
    disposables.push(ringMaterial);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0.24, -0.45, 0.08);
    scene.add(rootGroup);

    const ringGroup = new THREE.Group();
    rootGroup.add(ringGroup);

    // Subtle orbital telemetry rings + floating chartreuse & emerald granules
    const orbitGroup = new THREE.Group();
    rootGroup.add(orbitGroup);

    const orbitMat1 = new THREE.MeshBasicMaterial({
      color: 0xd6f398,
      transparent: true,
      opacity: 0.24,
    });
    const orbitMat2 = new THREE.MeshBasicMaterial({
      color: 0x8db8a2,
      transparent: true,
      opacity: 0.18,
    });
    disposables.push(orbitMat1, orbitMat2);

    const orbitGeo1 = new THREE.TorusGeometry(2.02, 0.006, 8, 140);
    const orbitGeo2 = new THREE.TorusGeometry(2.32, 0.005, 8, 140);
    disposables.push(orbitGeo1, orbitGeo2);

    const orbitRing1 = new THREE.Mesh(orbitGeo1, orbitMat1);
    orbitRing1.rotation.set(Math.PI * 0.42, 0.35, 0);
    const orbitRing2 = new THREE.Mesh(orbitGeo2, orbitMat2);
    orbitRing2.rotation.set(-Math.PI * 0.34, -0.42, 0.2);
    orbitGroup.add(orbitRing1, orbitRing2);

    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMatLime = new THREE.MeshBasicMaterial({ color: 0xd6f398 });
    const nodeMatGem = new THREE.MeshStandardMaterial({
      color: 0x26a66c,
      roughness: 0.15,
      metalness: 0.2,
      flatShading: true,
    });
    disposables.push(nodeGeo, nodeMatLime, nodeMatGem);

    const orbitNodes: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      tiltX: number;
      tiltZ: number;
    }[] = [];

    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        nodeGeo,
        i % 2 === 0 ? nodeMatLime : nodeMatGem
      );
      mesh.scale.setScalar(i % 2 === 0 ? 0.85 : 1.15);
      orbitGroup.add(mesh);
      orbitNodes.push({
        mesh,
        radius: i % 2 === 0 ? 2.02 : 2.32,
        speed: i % 2 === 0 ? 0.35 : -0.25,
        phase: (i * Math.PI) / 3,
        tiltX: i % 2 === 0 ? Math.PI * 0.42 : -Math.PI * 0.34,
        tiltZ: i % 2 === 0 ? 0.35 : -0.42,
      });
    }

    // Load the user's anillo-ballena.stl file
    let model: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
    const loader = new STLLoader();
    loader.load(
      "/models/anillo-ballena.stl",
      (geometry) => {
        if (disposed) {
          geometry.dispose();
          return;
        }
        if (!geometry.attributes.position?.count) {
          geometry.dispose();
          fail(new Error("Empty STL"));
          return;
        }
        geometry.computeBoundingBox();
        geometry.center();

        const box = geometry.boundingBox;
        const size = new THREE.Vector3();
        box?.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.65 / maxDim;

        const mesh = new THREE.Mesh(geometry, ringMaterial);
        mesh.scale.setScalar(scale);
        // CAD STL is Z-up (27.1 x 8.6 x 26.2 mm); rotate -90deg on X so whale sits upright (+Y)
        mesh.rotation.x = -Math.PI / 2;
        ringGroup.add(mesh);
        disposables.push(geometry);

        model = mesh;
        frameId = requestAnimationFrame(animate);
      },
      (xhr) => {
        if (disposed) return;
        if (xhr.lengthComputable && xhr.total > 0) {
          setLoadProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      fail
    );

    // Pointer interaction for smooth 360 inspection
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let isDragging = false;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointerX = nx * 0.4;
      targetPointerY = ny * 0.25;
      if (isDragging) {
        needsDraw = true;
        dragOffsetY += (event.clientX - lastClientX) * 0.009;
        dragOffsetX += (event.clientY - lastClientY) * 0.006;
        dragOffsetX = Math.max(-0.9, Math.min(0.9, dragOffsetX));
        lastClientX = event.clientX;
        lastClientY = event.clientY;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      container.style.cursor = "grabbing";
    };

    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = "grab";
    };

    const onPointerLeave = () => {
      isDragging = false;
      targetPointerX = 0;
      targetPointerY = 0;
      container.style.cursor = "grab";
    };

    container.style.cursor = "grab";
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let firstFrame = true;
    let startTime: number | undefined;
    let lastAppliedPreset: RingPreset | null = null;

    const animate = (time: number) => {
      if (disposed || !model) return;
      if (!container.clientWidth || !container.clientHeight) {
        frameId = requestAnimationFrame(animate);
        return;
      }
      startTime ??= time;
      const elapsed = (time - startTime) / 1000;

      const active = presetRef.current;
      if (active !== lastAppliedPreset) {
        needsDraw = true;
        lastAppliedPreset = active;
        const cfg = PRESET_META[active];
        ringMaterial.color.setHex(cfg.colorHex);
        ringMaterial.emissive.setHex(cfg.emissiveHex);
        ringMaterial.emissiveIntensity = cfg.emissiveIntensity;
        ringMaterial.metalness = renderer && !scene.environment ? Math.min(0.55, cfg.metalness) : cfg.metalness;
        ringMaterial.roughness = cfg.roughness;
        ringMaterial.envMapIntensity = cfg.envMapIntensity;
        ringMaterial.needsUpdate = true;
      }

      if (drawSoftware && !needsDraw) {
        frameId = requestAnimationFrame(animate);
        return;
      }
      currentPointerX += (targetPointerX - currentPointerX) * 0.06;
      currentPointerY += (targetPointerY - currentPointerY) * 0.06;

      const spin = reducedMotion ? 0 : elapsed * 0.34;
      const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.06;

      ringGroup.position.y = bob;
      ringGroup.rotation.y = -0.35 + spin + dragOffsetY + currentPointerX;
      ringGroup.rotation.x = 0.22 + dragOffsetX + currentPointerY;
      ringGroup.rotation.z = 0.08 + Math.sin(elapsed * 0.6) * 0.025;

      orbitGroup.rotation.y = reducedMotion ? 0 : -elapsed * 0.12;
      for (const node of orbitNodes) {
        const t = node.phase + (reducedMotion ? 0 : elapsed * node.speed);
        const v = new THREE.Vector3(
          Math.cos(t) * node.radius,
          Math.sin(t) * node.radius,
          0
        );
        v.applyEuler(new THREE.Euler(node.tiltX, node.tiltZ, 0));
        node.mesh.position.copy(v);
        node.mesh.rotation.x = elapsed * 0.9;
        node.mesh.rotation.y = elapsed * 0.7;
      }

      try {
        if (renderer) {
          renderer.render(scene, camera);
          if (renderer.getContext().isContextLost()) {
            switchToCanvas();
            frameId = requestAnimationFrame(animate);
            return;
          }
        } else if (drawSoftware) {
          drawSoftware(model, camera);
        } else {
          return;
        }
        needsDraw = false;
        if (firstFrame) {
          firstFrame = false;
          setModelReady(true);
        }
      } catch (error) {
        if (!renderer) return fail(error);
        console.warn("WebGL draw failed, switching to canvas", error);
        switchToCanvas();
      }
      frameId = requestAnimationFrame(animate);
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      for (const item of disposables) {
        item.dispose();
      }
      canvas.removeEventListener("webglcontextlost", switchToCanvas);
      envTarget?.dispose();
      renderer?.dispose();
      canvas.remove();
    };
  }, [webglFailed]);

  const meta = PRESET_META[preset];

  return (
    <div className="relative h-[460px] sm:h-[520px] lg:h-[580px] w-full select-none">
      {/* Ambient emerald spotlight backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(214,243,152,0.14)_0%,rgba(44,122,92,0.22)_38%,transparent_72%)] blur-2xl"
      />

      {webglFailed ? (
        <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#2d5347] bg-[#16332b]/80 p-8 text-center">
          <div className="max-w-xs space-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6f398]/40 bg-[#d6f398]/20 font-mono text-sm font-bold text-[#d6f398]">
              STL
            </div>
            <p className="text-sm font-semibold text-[#e6efe8]">
              {lang === "en" ? meta.labelEn : meta.labelEs}
            </p>
            <p className="text-xs text-[#a5beb0]">
              {lang === "en" ? meta.specEn : meta.specEs}
            </p>
          </div>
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
                    style={{ width: `${Math.max(12, loadProgress)}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Top-right interaction hint */}
      <div className="pointer-events-none absolute top-4 right-4 hidden items-center gap-2 rounded-full border border-[#2f5549] bg-[#102620]/80 px-3 py-1.5 text-[11px] font-medium text-[#b7cbc0] backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d6f398]" />
        {lang === "en"
          ? "Drag to inspect STL · Three.js"
          : "Arrastra para inspeccionar · Three.js"}
      </div>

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
