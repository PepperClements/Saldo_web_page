import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { PRESET_META, type RingPreset } from "@/data/ringPresets";
import { createRingRenderer } from "./ringRenderer";

export type PreviewFailure = "load" | "render";

interface ViewerOptions {
  getPreset: () => RingPreset;
  onProgress: (percent: number) => void;
  onReady: () => void;
  onFailure: (reason: PreviewFailure, error: unknown) => void;
}

export function mountRing(container: HTMLElement, options: ViewerOptions) {
  let disposed = false;
  let frameId = 0;
  let needsDraw = true;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.25, 6.2);
  const backend = createRingRenderer(container, scene, camera);

  function resize() {
    backend.resize();
    needsDraw = true;
  }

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

  const ringMaterial = new THREE.MeshStandardMaterial();
  const rootGroup = new THREE.Group();
  rootGroup.rotation.set(0.24, -0.45, 0.08);
  scene.add(rootGroup);

  const ringGroup = new THREE.Group();
  rootGroup.add(ringGroup);

  // Keep the original CAD geometry across material changes.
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
        options.onFailure("load", new Error("Empty STL"));
        return;
      }
      geometry.center();
      const size = new THREE.Vector3();
      geometry.boundingBox?.getSize(size);
      const maxDimension = Math.max(size.x, size.y, size.z);
      if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
        geometry.dispose();
        options.onFailure("load", new Error("Invalid STL dimensions"));
        return;
      }

      const mesh = new THREE.Mesh(geometry, ringMaterial);
      mesh.scale.setScalar(2.65 / maxDimension);
      // CAD STL is Z-up (27.1 x 8.6 x 26.2 mm); rotate -90deg on X so whale sits upright (+Y)
      mesh.rotation.x = -Math.PI / 2;
      ringGroup.add(mesh);

      model = mesh;
      frameId = requestAnimationFrame(animate);
    },
    (xhr) => {
      if (disposed) return;
      if (xhr.lengthComputable && xhr.total > 0) {
        options.onProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
      }
    },
    (error) => {
      if (!disposed) options.onFailure("load", error);
    }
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
    const elapsed = reducedMotion || backend.softwareOnly ? 0 : (time - startTime) / 1000;

    const active = options.getPreset();
    if (active !== lastAppliedPreset) {
      needsDraw = true;
      lastAppliedPreset = active;
      const cfg = PRESET_META[active];
      ringMaterial.color.setHex(cfg.colorHex);
      ringMaterial.emissive.setHex(cfg.emissiveHex);
      ringMaterial.emissiveIntensity = cfg.emissiveIntensity;
      const directLightingOnly = !backend.softwareOnly && !scene.environment;
      ringMaterial.metalness = directLightingOnly ? Math.min(0.55, cfg.metalness) : cfg.metalness;
      ringMaterial.roughness = cfg.roughness;
      ringMaterial.envMapIntensity = cfg.envMapIntensity;
      ringMaterial.needsUpdate = true;
    }

    if (backend.softwareOnly && !needsDraw) {
      frameId = requestAnimationFrame(animate);
      return;
    }
    currentPointerX += (targetPointerX - currentPointerX) * 0.06;
    currentPointerY += (targetPointerY - currentPointerY) * 0.06;

    const spin = elapsed * 0.34;
    const bob = Math.sin(elapsed * 1.15) * 0.06;

    ringGroup.position.y = bob;
    ringGroup.rotation.y = -0.35 + spin + dragOffsetY + currentPointerX;
    ringGroup.rotation.x = 0.22 + dragOffsetX + currentPointerY;
    ringGroup.rotation.z = 0.08 + Math.sin(elapsed * 0.6) * 0.025;

    try {
      backend.draw(model);
    } catch (error) {
      options.onFailure("render", error);
      return;
    }
    needsDraw = false;
    if (firstFrame) {
      firstFrame = false;
      options.onReady();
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
    model?.geometry.dispose();
    ringMaterial.dispose();
    backend.dispose();
  };
}
