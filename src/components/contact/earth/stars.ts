import type { Scene } from "three";
import type { Three } from "./types";

export function createStars(THREE: Three, scene: Scene, count = 700) {
  const geometry = new THREE.BufferGeometry();
  const positions = Array.from({ length: count }, () => [
    (Math.random() - 0.5) * 14,
    (Math.random() - 0.5) * 14,
    -3 - Math.random() * 3,
  ]).flat();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  scene.add(
    new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: 0xb38cff, size: 0.03, transparent: true, opacity: 0.7 }),
    ),
  );
}
