import type { Scene, Sprite } from "three";
import { ORBIT_RADIUS, ORBIT_TILT } from "./config";
import { loadIcon, orbCanvas } from "./orb";
import type { Station, Three } from "./types";

export type Satellites = {
  sprites: Sprite[];
  update: (time: number, selected: string) => void;
};

export function createSatellites(THREE: Three, scene: Scene, stations: Station[], isCancelled: () => boolean): Satellites {
  const sprites = stations.map((station) => {
    const texture = new THREE.CanvasTexture(orbCanvas(station.name));
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
    sprite.userData.name = station.name;
    scene.add(sprite);

    void loadIcon(station.logo).then((img) => {
      if (isCancelled() || !img) return;
      texture.image = orbCanvas(station.name, img);
      texture.needsUpdate = true;
    });
    return sprite;
  });

  const track = new THREE.Mesh(
    new THREE.TorusGeometry(ORBIT_RADIUS, 0.006, 6, 160),
    new THREE.MeshBasicMaterial({ color: 0xb38cff, transparent: true, opacity: 0.5 }),
  );
  track.rotation.x = Math.PI / 2 - ORBIT_TILT;
  scene.add(track);

  const tiltAxis = new THREE.Vector3(1, 0, 0);

  return {
    sprites,
    update: (time, selected) => {
      sprites.forEach((sprite, i) => {
        const angle = (i / sprites.length) * Math.PI * 2 + time * 0.12;
        sprite.position
          .set(Math.cos(angle) * ORBIT_RADIUS, 0, Math.sin(angle) * ORBIT_RADIUS)
          .applyAxisAngle(tiltAxis, -ORBIT_TILT);
        sprite.scale.setScalar(sprite.userData.name === selected ? 0.78 : 0.52);
      });
    },
  };
}
