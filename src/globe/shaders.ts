import { CAMERA } from './math'

export const vertex = /* glsl */ `
  precision highp float;

  attribute vec4 home;  // xyz on the globe, w is the kind of particle
  attribute vec3 mark;  // the same particle's place in the Monetunes mark
  attribute vec2 seed;

  uniform float time, spin, tilt, size;
  uniform float formed; // 0 scattered, 1 in place
  uniform float morph;  // 0 globe, 1 mark
  uniform float level;  // height of the scanner, 1 is the north pole
  uniform float lit;    // how red the scanned part is
  uniform vec2 pointer;

  varying vec4 color;

  const float PI = 3.14159;
  const float CAMERA = ${CAMERA.toFixed(1)};
  const vec3 RED = vec3(0.847, 0.102, 0.216);
  const vec3 WHITE = vec3(0.98);

  mat2 rotate(float angle) {
    return mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  }

  void main() {
    bool isLand = home.w == 0.0;
    bool isCore = home.w == 1.0;
    bool isRoyalty = home.w == 2.0;
    bool isScanner = home.w == 3.0;

    vec3 p = home.xyz;
    float alpha = 1.0;
    float red = 1.0;

    if (isLand) {
      float wave = lit * exp(-pow((home.y - level) * 12.0, 2.0));
      p *= 1.0 + wave * 0.09;
      red = lit * step(level, home.y);
    }
    if (isRoyalty) {
      float trip = fract(time * 0.14 + seed.x);
      p *= mix(1.0, 0.28, trip * trip);
      alpha = sin(trip * PI);
    }
    if (isScanner) {
      float radius = sqrt(max(0.0, 1.0 - level * level));
      p = vec3(home.x * radius * 1.04, level, home.z * radius * 1.04);
      alpha = lit * smoothstep(0.0, 0.2, radius);
    }

    p.xz = rotate(spin) * p.xz;
    p.yz = rotate(-tilt) * p.yz;
    if (isLand) alpha *= mix(0.1, 0.95, smoothstep(-0.35, 0.55, p.z));
    // The globe is dark in front of the core, so the mark stays readable.
    if (isLand) alpha *= mix(0.12, 1.0, smoothstep(0.28, 0.6, length(p.xy)));
    if (isCore) p = mark * 0.36;

    // Particles leave one after another and swirl on the way.
    float moved = smoothstep(0.0, 1.0, morph * 1.8 - seed.x * 0.8);
    float flight = sin(moved * PI);
    p = mix(p, mark, moved);
    p += home.xyz * flight * (0.2 + seed.y * 0.6);
    p.xy = rotate(flight * 0.9) * p.xy;

    float arrived = smoothstep(0.0, 1.0, formed * 1.7 - seed.x * 0.7);
    p += home.xyz * (1.0 - arrived) * (0.5 + seed.y * 1.6);

    float shine = exp(-pow((mark.x + mark.y) * 2.6 - (fract(time * 0.14) * 14.0 - 7.0), 2.0));
    vec3 markColor = mix(RED, WHITE, shine * 0.85);
    color.rgb = mix(WHITE, RED, max(red, moved));
    if (isCore) color.rgb = markColor;
    color.rgb = mix(color.rgb, markColor, moved);
    color.a = mix(alpha, 0.95, moved) * arrived;
    float perspective = CAMERA / (CAMERA - p.z);
    // The canvas is 1.6 times as wide as the globe, so particles have room to fly.
    vec2 position = p.xy * perspective / 1.6;
    vec2 away = position - pointer;
    float gap = max(length(away), 0.001);
    position += away / gap * exp(-gap * gap * 70.0) * (0.04 + seed.y * 0.1);

    color.a *= smoothstep(1.0, 0.75, max(abs(position.x), abs(position.y)));
    color.rgb *= color.a;

    gl_Position = vec4(position, 0.0, 1.0);
    gl_PointSize = size * perspective * (0.75 + seed.y * 0.5) * mix(isCore ? 0.85 : 1.0, 1.3, moved);
  }
`

export const fragment = /* glsl */ `
  precision mediump float;
  varying vec4 color;

  void main() {
    float edge = smoothstep(0.5, 0.32, length(gl_PointCoord - 0.5));
    gl_FragColor = color * edge;
  }
`
