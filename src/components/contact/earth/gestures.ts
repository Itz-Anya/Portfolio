import type { Group, PerspectiveCamera, Sprite } from "three";
import { limitZoom } from "./config";
import type { EarthState, Three } from "./types";

export type Gestures = {

  pointers: Map<number, { x: number; y: number }>;

  idle: number;
  detach: () => void;
};

const TAP_TRAVEL = 8;

export function attachGestures(
  THREE: Three,
  { canvas, camera, earth, state, satellites, onSelect }: {
    canvas: HTMLCanvasElement;
    camera: PerspectiveCamera;
    earth: Group;
    state: EarthState;
    satellites: Sprite[];
    onSelect: (name: string) => void;
  },
): Gestures {
  const gestures: Gestures = { pointers: new Map(), idle: 0, detach: () => undefined };
  const { pointers } = gestures;
  const ray = new THREE.Raycaster();
  let travelled = 0;
  let pinched = false;

  const spread = () => {
    const [a, b] = Array.from(pointers.values());
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const down = (e: PointerEvent) => {
    if (pointers.size === 0) {
      travelled = 0;
      pinched = false;
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    state.aim = false;
    gestures.idle = 0;
  };

  const move = (e: PointerEvent) => {
    const last = pointers.get(e.pointerId);
    if (!last) return;
    const before = pointers.size === 2 ? spread() : 0;
    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    travelled += Math.abs(dx) + Math.abs(dy);

    if (pointers.size === 2) {
      pinched = true;
      if (before > 0) state.zoom = limitZoom(state.zoom * (spread() / before));
    } else if (pointers.size === 1) {
      earth.rotation.y += (dx * 0.008) / camera.zoom;
      earth.rotation.x = THREE.MathUtils.clamp(earth.rotation.x + (dy * 0.005) / camera.zoom, -0.9, 0.9);
    }
    gestures.idle = 0;
  };

  const up = (e: PointerEvent) => {
    const isTap = pointers.has(e.pointerId) && pointers.size === 1 && !pinched && travelled < TAP_TRAVEL;
    if (isTap) {
      const box = canvas.getBoundingClientRect();
      ray.setFromCamera(
        new THREE.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1),
        camera,
      );
      const hit = ray.intersectObjects(satellites)[0];
      if (hit) onSelect(hit.object.userData.name);
    }
    pointers.delete(e.pointerId);
  };

  const cancel = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
  };

  const wheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    state.zoom = limitZoom(state.zoom * Math.exp(-e.deltaY * 0.01));
  };

  const doubleClick = () => {
    state.zoom = state.zoom > 1.2 ? 1 : 1.8;
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("pointerleave", cancel);
  canvas.addEventListener("wheel", wheel, { passive: false });
  canvas.addEventListener("dblclick", doubleClick);

  gestures.detach = () => {
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", up);
    canvas.removeEventListener("pointercancel", cancel);
    canvas.removeEventListener("pointerleave", cancel);
    canvas.removeEventListener("wheel", wheel);
    canvas.removeEventListener("dblclick", doubleClick);
  };
  return gestures;
}
