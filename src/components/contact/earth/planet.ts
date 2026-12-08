import type { Group, Mesh, Scene, Texture, WebGLRenderer } from "three";
import { subsolarPoint, toVector } from "./astro";
import { CLOUD_RADIUS, EARTH_RADIUS, GLOW_RADIUS, TEXTURE_URLS } from "./config";
import { cloudFragment, earthFragment, earthVertex, glowFragment } from "./shaders";
import type { Three } from "./types";

export type Planet = {
  earth: Group;
  syncSun: () => void;
  drift: (delta: number) => void;
  upgrade: () => Promise<void>;
  dispose: () => void;
};

export function createPlanet(
  THREE: Three,
  scene: Scene,
  renderer: WebGLRenderer,
  isCancelled: () => boolean,
): Planet {
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin("anonymous");

  const solid = (r: number, g: number, b: number) => {
    const texture = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1);
    texture.needsUpdate = true;
    return texture;
  };

  const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  const owned = new Set<Texture>();
  const dayPlaceholder = solid(30, 78, 138);
  const nightPlaceholder = solid(4, 5, 14);
  owned.add(dayPlaceholder);
  owned.add(nightPlaceholder);

  const now = subsolarPoint(new Date());
  const sunLocal = new THREE.Vector3(...toVector(now.lat, now.lon));
  const sunWorld = { value: sunLocal.clone() };
  const uniforms = {
    dayMap: { value: dayPlaceholder as Texture },
    nightMap: { value: nightPlaceholder as Texture },
    normalMap: { value: dayPlaceholder as Texture },
    specMap: { value: dayPlaceholder as Texture },
    sunW: sunWorld,
    hasNormal: { value: 0 },
    hasSpec: { value: 0 },
  };

  const earth = new THREE.Group();
  earth.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS, 96, 96),
      new THREE.ShaderMaterial({ vertexShader: earthVertex, fragmentShader: earthFragment, uniforms }),
    ),
  );
  scene.add(earth);
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(GLOW_RADIUS, 48, 48),
      new THREE.ShaderMaterial({
        vertexShader: earthVertex,
        fragmentShader: glowFragment,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    ),
  );

  let clouds: Mesh | null = null;

  const adopt = async (url: string) => {
    try {
      const texture = await loader.loadAsync(url);
      if (isCancelled()) {
        texture.dispose();
        return null;
      }
      texture.anisotropy = anisotropy;
      owned.add(texture);
      return texture;
    } catch {
      return null;
    }
  };

  const replace = (current: Texture, next: Texture) => {
    owned.delete(current);
    current.dispose();
    return next;
  };

  const upgrade = async () => {
    const [day, night] = await Promise.all([
      adopt(TEXTURE_URLS.day).then((texture) => {
        if (texture) uniforms.dayMap.value = replace(uniforms.dayMap.value, texture);
        return texture;
      }),
      adopt(TEXTURE_URLS.night).then((texture) => {
        if (texture) uniforms.nightMap.value = replace(uniforms.nightMap.value, texture);
        return texture;
      }),
    ]);
    if (isCancelled() || (!day && !night)) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const lightweight = Boolean(connection?.saveData) || window.innerWidth < 600;

    const [relief, water, cover] = await Promise.all([
      lightweight ? null : adopt(TEXTURE_URLS.relief),
      lightweight ? null : adopt(TEXTURE_URLS.water),
      adopt(TEXTURE_URLS.clouds),
    ]);
    if (isCancelled()) return;
    if (relief) {
      uniforms.normalMap.value = relief;
      uniforms.hasNormal.value = 1;
    }
    if (water) {
      uniforms.specMap.value = water;
      uniforms.hasSpec.value = 1;
    }
    if (cover) {
      clouds = new THREE.Mesh(
        new THREE.SphereGeometry(CLOUD_RADIUS, 64, 64),
        new THREE.ShaderMaterial({
          vertexShader: earthVertex,
          fragmentShader: cloudFragment,
          uniforms: { cloudMap: { value: cover }, sunW: sunWorld },
          transparent: true,
          depthWrite: false,
        }),
      );
      earth.add(clouds);
    }

    if (lightweight || window.innerWidth < 1000 || renderer.capabilities.maxTextureSize < 4096) return;
    const [day4k, night4k] = await Promise.all([adopt(TEXTURE_URLS.day4k), adopt(TEXTURE_URLS.night4k)]);
    if (isCancelled()) return;
    if (day4k) uniforms.dayMap.value = replace(uniforms.dayMap.value, day4k);
    if (night4k) uniforms.nightMap.value = replace(uniforms.nightMap.value, night4k);
  };

  return {
    earth,
    syncSun: () => {
      sunWorld.value.copy(sunLocal).applyQuaternion(earth.quaternion);
    },
    drift: (delta) => {
      if (clouds) clouds.rotation.y += delta * 0.006;
    },
    upgrade,
    dispose: () => owned.forEach((texture) => texture.dispose()),
  };
}
