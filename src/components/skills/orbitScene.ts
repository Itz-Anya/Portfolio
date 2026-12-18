
import { TECH, type Tech } from "./techData";
import { drawLogo } from "./drawLogo";
import { vertexShader, fragmentShader } from "./blackHoleShader";

type T3 = typeof import("three");

export type OrbitHandle = {

  setPaused: (paused: boolean) => void;
  dispose: () => void;
};

export type OrbitOptions = {
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  reducedMotion: boolean;

  onHover: (id: string | null, x: number, y: number) => void;

  onSelect: (id: string, clientX: number, clientY: number) => void;
};

const GLOBE_RADIUS = 2.4;
const CAMERA_Z = 8.2;
const ORB_SIZE = 0.9;

let hasEmerged = false;

const hexA = (hex: string, a: number): string => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export async function createOrbitScene(opts: OrbitOptions): Promise<OrbitHandle> {
  const THREE: T3 = await import("three");
  const { container, canvas } = opts;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.z = CAMERA_Z;

  const textures: { dispose: () => void }[] = [];
  const makeTexture = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    textures.push(t);
    return t;
  };
  const newCanvas = (size: number) => {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    return c;
  };

  const planetTexture = (tech: Tech) => {
    const S = 256;
    const c = newCanvas(S);
    const ctx = c.getContext("2d")!;

    const halo = ctx.createRadialGradient(S / 2, S / 2, 50, S / 2, S / 2, S / 2);
    halo.addColorStop(0, hexA(tech.accent, 0.35));
    halo.addColorStop(1, hexA(tech.accent, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, S, S);

    ctx.save();
    ctx.shadowColor = "rgba(88, 40, 160, 0.30)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    const disc = ctx.createLinearGradient(0, S * 0.2, 0, S * 0.8);
    disc.addColorStop(0, "#ffffff");
    disc.addColorStop(1, "#f3ebff");
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, 84, 0, Math.PI * 2);
    ctx.fillStyle = disc;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(S / 2, S / 2, 84, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.strokeStyle = tech.accent;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, 73, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = hexA(tech.accent, 0.35);
    ctx.stroke();

    drawLogo(ctx, tech.logo, S / 2 - 40, S / 2 - 40, 80);
    return makeTexture(c);
  };

  const holeMat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uTime: { value: 2.5 } },
    transparent: true,
    depthWrite: false,
  });
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 4.7), holeMat);
  scene.add(hole);

  const starPositions: number[] = [];
  for (let i = 0; i < 260; i++) {
    starPositions.push((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11, -3 - Math.random() * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xfff7d6, size: 0.035, transparent: true, opacity: 0.8 }),
  );
  scene.add(stars);

  const globe = new THREE.Group();
  scene.add(globe);

  type Orb = { sprite: InstanceType<T3["Sprite"]>; tech: Tech; home: InstanceType<T3["Vector3"]>; targetScale: number };
  const orbs: Orb[] = TECH.map((tech, i) => {

    const y = 1 - ((i + 0.5) / TECH.length) * 2;
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    const r = Math.sqrt(1 - y * y);
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: planetTexture(tech), transparent: true, depthWrite: false }),
    );
    const home = new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r).multiplyScalar(GLOBE_RADIUS);
    sprite.position.copy(home);
    sprite.userData.id = tech.id;
    globe.add(sprite);
    return { sprite, tech, home, targetScale: 1 };
  });
  const orbSprites = orbs.map((o) => o.sprite);

  const axisX = new THREE.Vector3(1, 0, 0);
  const axisY = new THREE.Vector3(0, 1, 0);
  const turn = new THREE.Quaternion();
  const rotate = (axis: InstanceType<T3["Vector3"]>, angle: number) =>
    globe.quaternion.premultiply(turn.setFromAxisAngle(axis, angle));
  rotate(axisX, 0.35);

  let orbSize = ORB_SIZE;

  const layout = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w > 700 ? 1.25 : 1.5));
    renderer.setSize(w, h, false);
    orbSize = ORB_SIZE * (w < 320 ? 1.3 : w < 480 ? 1.15 : 1);
    camera.aspect = w / h;

    camera.position.z = CAMERA_Z * Math.max(1, 1 / camera.aspect);
    camera.updateProjectionMatrix();
  };
  layout();

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let hoveredId: string | null = null;
  let paused = false;

  const pick = (clientX: number, clientY: number): string | null => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    for (const h of ray.intersectObjects(orbSprites, false)) {

      if (h.uv && Math.hypot(h.uv.x - 0.5, h.uv.y - 0.5) > 0.37) continue;
      return (h.object.userData.id as string) ?? null;
    }
    return null;
  };

  const setHover = (id: string | null, clientX: number, clientY: number) => {
    const rect = container.getBoundingClientRect();
    if (id !== hoveredId) {
      hoveredId = id;
      canvas.style.cursor = id ? "pointer" : "";
      orbs.forEach((o) => (o.targetScale = o.tech.id === id ? 1.18 : 1));
    }
    opts.onHover(id, clientX - rect.left, clientY - rect.top);
  };

  let drag: { x: number; y: number; moved: number } | null = null;
  let spin = 0.004;

  const onDown = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, moved: 0 };
    setHover(null, 0, 0);
  };
  const onMove = (e: PointerEvent) => {
    if (drag) {
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY, moved: drag.moved + Math.abs(dx) + Math.abs(dy) };
      rotate(axisY, dx * 0.008);
      rotate(axisX, dy * 0.008);
      spin = dx * 0.002;
    } else if (e.pointerType === "mouse") {
      setHover(pick(e.clientX, e.clientY), e.clientX, e.clientY);
    }
  };
  const onUp = (e: PointerEvent) => {
    if (drag && drag.moved < 8) {
      const id = pick(e.clientX, e.clientY);
      if (id) opts.onSelect(id, e.clientX, e.clientY);
    }
    drag = null;
  };
  const onCancel = () => {
    drag = null;
    setHover(null, 0, 0);
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);
  canvas.addEventListener("pointerleave", onCancel);

  let visible = true;
  let released = opts.reducedMotion || hasEmerged;
  let age = released ? 60 : 0;
  let releaseTimer: ReturnType<typeof setTimeout> | undefined;
  const release = () => {
    released = true;
    hasEmerged = true;
  };
  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      visible = entry.isIntersecting;
      if (!released && entry.intersectionRatio >= 0.45) release();
      clearTimeout(releaseTimer);
      if (!released && entry.isIntersecting) releaseTimer = setTimeout(release, 1200);
    },
    { threshold: [0, 0.2, 0.45, 0.75] },
  );
  io.observe(container);

  const ro = new ResizeObserver(layout);
  ro.observe(container);

  const world = new THREE.Vector3();
  let speed = 1;
  let last = performance.now();
  const motion = opts.reducedMotion ? 0 : 1;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    const target = paused ? 0.05 : hoveredId ? 0.35 : 1;
    speed += (target - speed) * (1 - Math.exp(-dt * 4));

    if (released) age += dt;
    holeMat.uniforms.uTime.value += dt * speed * motion;

    if (!drag && motion) {
      spin += (0.003 * speed - spin) * 0.03;
      rotate(axisY, spin * (dt * 60));
    }

    orbs.forEach((o, i) => {

      const t = clamp((age - 0.35 - i * 0.11) / 1.5, 0, 1);
      const out = 1 - Math.pow(1 - t, 3);
      const pop = t === 0 ? 0 : 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
      o.sprite.position.copy(o.home).applyAxisAngle(axisY, (1 - out) * 5).multiplyScalar(pop);
      o.sprite.visible = t > 0;
      o.sprite.getWorldPosition(world);
      o.sprite.material.opacity = 0.45 + clamp((world.z + GLOBE_RADIUS) / (GLOBE_RADIUS * 2), 0, 1) * 0.55;
      const s = o.sprite.scale.x;
      const goal = orbSize * o.targetScale * Math.max(out, 0.05);
      const ns = s + (goal - s) * (1 - Math.exp(-dt * 10));
      o.sprite.scale.set(ns, ns, 1);
    });

    if (motion) stars.rotation.z += 0.0004 * (dt * 60);
    renderer.render(scene, camera);
  };
  let raf = requestAnimationFrame(frame);

  return {
    setPaused(p) {
      paused = p;
    },
    dispose() {
      cancelAnimationFrame(raf);
      clearTimeout(releaseTimer);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      canvas.removeEventListener("pointerleave", onCancel);
      scene.traverse((obj: unknown) => {
        const o = obj as {
          geometry?: { dispose: () => void };
          material?: { dispose: () => void } | { dispose: () => void }[];
        };
        o.geometry?.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material?.dispose();
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
