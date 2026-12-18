import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { softwarePreview } from "./softwarePreview";

type Ring = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

function createReflections(renderer: THREE.WebGLRenderer) {
  if (!renderer.extensions.has("EXT_color_buffer_float")) return;
  let generator: THREE.PMREMGenerator | undefined;
  let room: RoomEnvironment | undefined;
  try {
    generator = new THREE.PMREMGenerator(renderer);
    room = new RoomEnvironment();
    return generator.fromScene(room, 0.04);
  } catch (error) {
    console.warn("Using direct lighting for the STL preview", error);
    renderer.setRenderTarget(null);
    renderer.resetState();
  } finally {
    room?.dispose();
    generator?.dispose();
  }
}

// Keep the loaded mesh and camera when switching between graphics backends.
export function createRingRenderer(container: HTMLElement, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
  let renderer: THREE.WebGLRenderer | undefined;
  let environment: THREE.WebGLRenderTarget | undefined;
  let software: ReturnType<typeof softwarePreview> | undefined;
  let canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  container.appendChild(canvas);

  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (renderer) {
      renderer.setSize(width, height, false);
    } else {
      canvas.width = width;
      canvas.height = height;
    }
  }

  function releaseWebGL() {
    scene.environment = null;
    environment?.dispose();
    environment = undefined;
    renderer?.dispose();
    renderer = undefined;
  }

  function switchToCanvas(error: unknown) {
    console.warn("Using canvas for the STL preview", error);
    releaseWebGL();
    const replacement = canvas.cloneNode(false) as HTMLCanvasElement;
    canvas.replaceWith(replacement);
    canvas = replacement;
    software = softwarePreview(canvas);
    resize();
  }

  function dispose() {
    releaseWebGL();
    canvas.remove();
  }

  try {
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true })
      ?? canvas.getContext("webgl2", { alpha: true });
    if (!context) throw new Error("WebGL 2 unavailable");
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    resize();
    environment = createReflections(renderer);
    if (environment) scene.environment = environment.texture;
    else scene.add(new THREE.HemisphereLight(0xffffff, 0x476358, 1.5));
  } catch (error) {
    try {
      switchToCanvas(error);
    } catch (fallbackError) {
      dispose();
      throw fallbackError;
    }
  }

  function draw(model: Ring) {
    if (renderer) {
      try {
        renderer.render(scene, camera);
        if (renderer.getContext().isContextLost()) throw new Error("WebGL context lost");
        return;
      } catch (error) {
        switchToCanvas(error);
      }
    }
    software?.(model, camera);
  }

  return { draw, resize, dispose, get softwareOnly() { return Boolean(software); } };
}
