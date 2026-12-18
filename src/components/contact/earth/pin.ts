import type { Group, Scene, Vector3 } from "three";
import { toVector } from "./astro";
import { EARTH_RADIUS } from "./config";
import type { EarthHome, Three } from "./types";

export type HomePin = {

  surface: Vector3;

  update: (frame: { from: Vector3; wave: number; zoom: number }) => void;
  dispose: () => void;
};

const drawTag = (text: string) => {
  const tag = document.createElement("canvas");
  tag.width = 384;
  tag.height = 96;
  const g = tag.getContext("2d")!;
  g.fillStyle = "rgba(255, 255, 255, 0.95)";
  g.strokeStyle = "#d9348a";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(48, 4);
  g.arcTo(380, 4, 380, 92, 44);
  g.arcTo(380, 92, 4, 92, 44);
  g.arcTo(4, 92, 4, 4, 44);
  g.arcTo(4, 4, 380, 4, 44);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = "#6b2d86";
  g.font = "bold 44px sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 192, 50);
  return tag;
};

export function createHomePin(THREE: Three, earth: Group, scene: Scene, home: EarthHome): HomePin {
  const normal = new THREE.Vector3(...toVector(home.lat, home.lon));
  const surface = normal.clone().multiplyScalar(EARTH_RADIUS + 0.005);

  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  dot.position.copy(surface);

  const pulse = new THREE.Mesh(
    new THREE.RingGeometry(0.05, 0.065, 48),
    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, side: THREE.DoubleSide }),
  );
  pulse.position.copy(surface);
  pulse.lookAt(surface.clone().multiplyScalar(2));

  const beacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003, 0.014, 0.3, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  beacon.position.copy(normal).multiplyScalar(EARTH_RADIUS + 0.15);
  beacon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  earth.add(dot, pulse, beacon);

  const tagTexture = new THREE.CanvasTexture(drawTag(home.short));
  tagTexture.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tagTexture, transparent: true, depthTest: false, depthWrite: false }),
  );
  label.renderOrder = 20;
  scene.add(label);

  return {
    surface,
    update: ({ from, wave, zoom }) => {
      pulse.scale.setScalar(1 + wave * 2);
      pulse.material.opacity = 1 - wave;

      const facing = from.z / from.length();
      label.position.copy(from).normalize().multiplyScalar(1.9);
      label.position.y += 0.06;
      label.scale.set(0.62, 0.155, 1).multiplyScalar(1 / Math.sqrt(Math.max(zoom, 1)));
      label.material.opacity = THREE.MathUtils.smoothstep(facing, 0.12, 0.4);
    },
    dispose: () => tagTexture.dispose(),
  };
}
