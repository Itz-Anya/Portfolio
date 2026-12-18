import type { Scene, Vector3 } from "three";
import type { Three } from "./types";

export type Beam = {

  update: (frame: { from: Vector3; target: Vector3; sent: number; time: number; still: boolean }) => void;
};

const STEPS = 60;

export function createBeam(THREE: Three, scene: Scene): Beam {
  const geometry = new THREE.BufferGeometry().setFromPoints(Array.from({ length: STEPS + 1 }, () => new THREE.Vector3()));
  const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xd9348a }));
  line.frustumCulled = false;
  const packet = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), new THREE.MeshBasicMaterial({ color: 0xd9348a }));
  scene.add(line, packet);

  const curve = new THREE.QuadraticBezierCurve3();
  const middle = new THREE.Vector3();
  const point = new THREE.Vector3();
  const positions = geometry.attributes.position;

  return {
    update: ({ from, target, sent, time, still }) => {

      middle.copy(from).add(target);
      if (middle.lengthSq() < 0.01) middle.set(0, 1, 0);
      middle.normalize().multiplyScalar(3.1);
      curve.v0.copy(from);
      curve.v1.copy(middle);
      curve.v2.copy(target);

      for (let i = 0; i <= STEPS; i++) {
        curve.getPoint((i / STEPS) * sent, point);
        positions.setXYZ(i, point.x, point.y, point.z);
      }
      positions.needsUpdate = true;

      curve.getPoint(still ? 1 : (time * 0.55) % 1, packet.position);
      packet.visible = sent === 1;
    },
  };
}
