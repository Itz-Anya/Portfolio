
export const EARTH_RADIUS = 1.6;
export const CLOUD_RADIUS = 1.614;
export const GLOW_RADIUS = 1.88;
export const ORBIT_RADIUS = 2.4;
export const ORBIT_TILT = 0.42;
export const CAMERA_DISTANCE = 7.8;

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4.5;
export const limitZoom = (value: number) => Math.min(Math.max(value, MIN_ZOOM), MAX_ZOOM);

export const TEXTURE_URLS = {
  day: "https://cdn.jsdelivr.net/npm/three-globe@2/example/img/earth-blue-marble.jpg",
  night: "https://cdn.jsdelivr.net/npm/three-globe@2/example/img/earth-night.jpg",
  relief: "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/earth_normal_2048.jpg",
  water: "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/earth_specular_2048.jpg",
  clouds: "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/earth_clouds_1024.png",
  day4k: "https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/2_no_clouds_4k.jpg",
  night4k: "https://cdn.jsdelivr.net/gh/turban/webgl-earth@master/images/5_night_4k.jpg",
} as const;
