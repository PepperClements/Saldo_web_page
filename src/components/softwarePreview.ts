import * as THREE from "three";

// Sandboxed previews can disable WebGL entirely. Rasterize the same STL triangles
// into a depth buffer on demand, using the viewer's camera and drag transforms.
export function softwarePreview(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");
  const view = new THREE.Matrix4();
  const normalMatrix = new THREE.Matrix3();
  const normal = new THREE.Vector3();
  const vertices = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const color = new THREE.Color();
  let image = context.createImageData(1, 1);
  let depth = new Float32Array(1);

  return (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>, camera: THREE.Camera) => {
    const { width, height } = canvas;
    if (image.width !== width || image.height !== height) {
      image = context.createImageData(width, height);
      depth = new Float32Array(width * height);
    }
    image.data.fill(0);
    depth.fill(Infinity);
    camera.updateMatrixWorld();
    mesh.updateWorldMatrix(true, false);
    view.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld);
    normalMatrix.getNormalMatrix(view);
    view.premultiply(camera.projectionMatrix);
    const { position, normal: normals } = mesh.geometry.attributes;
    const [a, b, c] = vertices;
    const { metalness, roughness } = mesh.material;
    for (let i = 0; i < position.count; i += 3) {
      for (let j = 0; j < 3; j++) {
        const point = vertices[j].fromBufferAttribute(position, i + j).applyMatrix4(view);
        point.x = (1 + point.x) * width / 2;
        point.y = (1 - point.y) * height / 2;
      }
      const bx = b.x - a.x, by = b.y - a.y;
      const cx = c.x - a.x, cy = c.y - a.y;
      const area = bx * cy - by * cx;
      if (area >= 0) continue;
      const left = Math.max(0, Math.ceil(Math.min(a.x, b.x, c.x)));
      const right = Math.min(width - 1, Math.floor(Math.max(a.x, b.x, c.x)));
      const top = Math.max(0, Math.ceil(Math.min(a.y, b.y, c.y)));
      const bottom = Math.min(height - 1, Math.floor(Math.max(a.y, b.y, c.y)));
      if (left > right || top > bottom) continue;

      normal.fromBufferAttribute(normals, i).applyNormalMatrix(normalMatrix);
      const light = Math.max(0, normal.x * 0.45 + normal.y * 0.65 + normal.z * 0.6);
      const highlight = Math.pow(light, 4 / roughness);
      const rim = Math.pow(1 - Math.abs(normal.z), 3);
      color.copy(mesh.material.color)
        .multiplyScalar(0.08 + light * 0.65 + metalness * (rim + highlight))
        .addScalar(0.3 * highlight).convertLinearToSRGB();

      for (let y = top; y <= bottom; y++) {
        for (let x = left; x <= right; x++) {
          const u = ((x - a.x) * cy - (y - a.y) * cx) / area;
          const v = ((y - a.y) * bx - (x - a.x) * by) / area;
          if (u < 0 || v < 0 || u + v > 1) continue;
          const z = a.z + u * (b.z - a.z) + v * (c.z - a.z);
          const index = y * width + x;
          if (z >= depth[index]) continue;
          depth[index] = z;
          image.data[index * 4] = color.r * 255;
          image.data[index * 4 + 1] = color.g * 255;
          image.data[index * 4 + 2] = color.b * 255;
          image.data[index * 4 + 3] = 255;
        }
      }
    }
    context.putImageData(image, 0, 0);
  };
}
