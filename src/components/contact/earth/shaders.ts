
export const earthVertex = `
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vUv = uv;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vView = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const earthFragment = `
uniform sampler2D dayMap;
uniform sampler2D nightMap;
uniform sampler2D normalMap;
uniform sampler2D specMap;
uniform vec3 sunW;
uniform float hasNormal;
uniform float hasSpec;
varying vec2 vUv;
varying vec3 vNormalWorld;
varying vec3 vWorld;
varying vec3 vView;

vec3 relief(vec3 N) {
  vec3 m = texture2D(normalMap, vUv).xyz * 2.0 - 1.0;
  m.xy *= 1.1;
  vec3 q0 = dFdx(vWorld);
  vec3 q1 = dFdy(vWorld);
  vec2 s0 = dFdx(vUv);
  vec2 s1 = dFdy(vUv);
  vec3 q1p = cross(q1, N);
  vec3 q0p = cross(N, q0);
  vec3 T = q1p * s0.x + q0p * s1.x;
  vec3 B = q1p * s0.y + q0p * s1.y;
  float det = max(dot(T, T), dot(B, B));
  float k = det == 0.0 ? 0.0 : inversesqrt(det);
  return normalize(T * (m.x * k) + B * (m.y * k) + N * m.z);
}

void main() {
  vec3 N = normalize(vNormalWorld);
  float cosine = dot(N, sunW);
  float light = smoothstep(-0.18, 0.28, cosine);
  vec3 Np = hasNormal > 0.5 ? relief(N) : N;
  float shade = hasNormal > 0.5 ? clamp(1.0 + 0.9 * (dot(Np, sunW) - cosine), 0.72, 1.3) : 1.0;
  vec3 dayTex = texture2D(dayMap, vUv).rgb;
  vec3 day = dayTex * 1.15 * shade;
  float water = hasSpec > 0.5 ? texture2D(specMap, vUv).r : 0.0;
  float glint = pow(max(dot(reflect(-sunW, Np), vView), 0.0), 36.0);
  day += vec3(1.0, 0.93, 0.8) * glint * water * 0.85;
  vec3 night = texture2D(nightMap, vUv).rgb * 1.5 + dayTex * 0.12;
  vec3 color = mix(night, day, light);
  float twilight = smoothstep(-0.14, 0.0, cosine) * (1.0 - smoothstep(0.0, 0.2, cosine));
  color += vec3(1.0, 0.45, 0.18) * twilight * 0.16;
  float rim = pow(1.0 - max(dot(N, vView), 0.0), 3.0);
  gl_FragColor = vec4(color + vec3(0.3, 0.65, 1.0) * rim * (0.35 + 0.65 * light), 1.0);
}
`;

export const cloudFragment = `
uniform sampler2D cloudMap;
uniform vec3 sunW;
varying vec2 vUv;
varying vec3 vNormalWorld;
void main() {
  vec4 t = texture2D(cloudMap, vUv);
  float a = t.a < 0.999 ? t.a : t.r;
  float light = smoothstep(-0.12, 0.3, dot(normalize(vNormalWorld), sunW));
  gl_FragColor = vec4(mix(vec3(0.1, 0.12, 0.2), vec3(1.0), light), a * 0.8);
}
`;

export const glowFragment = `
varying vec3 vNormalWorld;
varying vec3 vView;
void main() {
  float strength = pow(clamp(-dot(vNormalWorld, vView) * 1.8, 0.0, 1.0), 2.5);
  gl_FragColor = vec4(0.35, 0.65, 1.0, strength * 0.75);
}
`;
