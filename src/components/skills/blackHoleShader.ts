
export const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

float streaks(float angle, float r, float time) {
  float a = angle + time * 7.0 / pow(r, 1.5);
  vec3 q = vec3(cos(a) * 2.2, sin(a) * 2.2, r * 2.6);
  return noise(q) * 0.65 + noise(q * 2.3) * 0.35;
}

vec4 disk(vec3 p, vec3 dir) {
  float r = length(p.xz);
  if (r < 2.2 || r > 7.0) return vec4(0.0);
  float angle = atan(p.z, p.x);
  float t1 = mod(uTime, 8.0);
  float t2 = mod(uTime + 4.0, 8.0);
  float n = mix(streaks(angle, r, t1), streaks(angle, r, t2), abs(t1 - 4.0) / 4.0);
  float edge = smoothstep(2.2, 2.7, r) * (1.0 - smoothstep(4.8, 7.0, r));
  float heat = 1.0 - smoothstep(2.4, 6.2, r);
  vec3 color = mix(vec3(0.85, 0.34, 0.03), vec3(1.0, 0.72, 0.2), smoothstep(0.0, 0.6, heat));
  color = mix(color, vec3(1.0, 0.86, 0.48), smoothstep(0.6, 1.0, heat));
  vec3 flow = normalize(vec3(-p.z, 0.0, p.x));
  float beam = 1.0 + 0.3 * dot(flow, -dir);
  float density = edge * smoothstep(0.1, 0.8, n);
  return vec4(color * beam * (0.8 + n * 0.55), clamp(density * 1.35, 0.0, 1.0));
}

void main() {
  float c = cos(-0.22);
  float s = sin(-0.22);
  vec2 uv = mat2(c, s, -s, c) * vUv;
  vec3 pos = vec3(0.0, 2.1, -16.0);
  vec3 forward = normalize(-pos);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 up = cross(forward, right);
  vec3 dir = normalize(forward + (right * uv.x + up * uv.y) * 0.5);
  vec3 momentum = cross(pos, dir);
  float h2 = dot(momentum, momentum);

  vec3 color = vec3(0.0);
  float alpha = 0.0;
  float closest = 100.0;
  bool captured = false;

  for (int i = 0; i < 120; i++) {
    float r = length(pos);
    closest = min(closest, r);
    if (r < 1.02) { captured = true; break; }
    if (r > 18.0 && dot(pos, dir) > 0.0) break;
    float dt = clamp(0.11 * (r - 0.7), 0.05, 1.4);
    dir += -1.5 * h2 * pos / pow(r, 5.0) * dt;
    vec3 next = pos + dir * dt;
    if (pos.y * next.y < 0.0) {
      vec3 hit = mix(pos, next, pos.y / (pos.y - next.y));
      vec4 d = disk(hit, normalize(dir));
      color += (1.0 - alpha) * d.rgb * d.a;
      alpha += (1.0 - alpha) * d.a;
    }
    pos = next;
    if (alpha > 0.99) break;
  }

  if (captured) {
    alpha = 1.0;
  } else {
    float halo = exp(-max(closest - 1.5, 0.0) * 1.7) * 0.5;
    color += (1.0 - alpha) * vec3(1.0, 0.7, 0.25) * halo;
    alpha += (1.0 - alpha) * halo;
  }

  float fade = 1.0 - smoothstep(0.82, 1.0, length(vUv));
  vec3 rgb = color / max(alpha, 0.001);
  rgb /= max(1.0, rgb.r);
  gl_FragColor = vec4(rgb, alpha * fade);
}
`;
