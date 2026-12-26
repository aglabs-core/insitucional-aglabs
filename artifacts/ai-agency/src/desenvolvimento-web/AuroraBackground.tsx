import { useEffect, useRef } from "react";

// The procedural silk shader is adapted from the component supplied for this page.
const SIMPLEX = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`

const VERT = /* glsl */ `
${SIMPLEX}

uniform float uTime;
uniform vec2 offset;
uniform float aspect;
const vec3 cameraPosition = vec3(0., 2.05, 3.4);
uniform float uAmp;
uniform float uFreq;

out vec3  vWorld;
out vec3  vNormal;
out vec2  vUv;
out float vH;

/**
 * One dominant low-frequency fold plus decaying detail. A textbook fbm gives
 * every octave similar visual weight, which reads as rough terrain; fabric is
 * a few long folds with fine creases riding on top.
 *
 * The x/y anisotropy is what makes it cloth rather than dunes — real folds run
 * in a direction, they do not form a lumpy field.
 */
float surface(vec2 xy, float t){
  vec2 q = xy * vec2(uFreq * 0.55, uFreq * 1.75);
  float h = snoise(vec3(q, t));
#if OCTAVES > 1
  h += 0.26 * snoise(vec3(q * 2.15 + 17.0, t * 1.35));
#endif
#if OCTAVES > 2
  h += 0.085 * snoise(vec3(q * 4.4 + 31.0, t * 1.9));
#endif
  return h;
}

void main(){
  int stride = SEGMENTS + 1;
  vUv = vec2(gl_VertexID % stride, gl_VertexID / stride) / float(SEGMENTS);
  vec3 p = vec3((vUv - 0.5) * vec2(30., 22.), 0.);

  float t = uTime * 0.075;

  // Settle the near edge so the sheet meets the viewport cleanly instead of
  // clipping through the camera.
  float settle = smoothstep(0.0, 0.30, vUv.y);
  float amp = uAmp * settle;

  float h = surface(p.xy, t);
  p.z += h * amp;
  vH = h;

  // Finite-difference normal. Screen-space derivatives are cheaper but they
  // shade the flat triangle rather than the surface, which is exactly what
  // made the first pass look like faceted rock.
  float e = 0.18;
  float hx = surface(p.xy + vec2(e, 0.0), t) * amp;
  float hy = surface(p.xy + vec2(0.0, e), t) * amp;
  vec3 tx = vec3(e, 0.0, hx - h * amp);
  vec3 ty = vec3(0.0, e, hy - h * amp);
  // Rotate the plane -90 degrees around X and project with a 40° vertical FOV.
  vec3 n = normalize(cross(tx, ty));
  // Match the original camera looking at the origin from (0, 2.05, 3.4).
  vec3 back = normalize(cameraPosition);
  vec3 up = vec3(0., back.z, -back.y);
  mat3 view = transpose(mat3(vec3(1., 0., 0.), up, back));
  vNormal = view * vec3(n.x, n.z, -n.y);
  vWorld = vec3(p.x, p.z, -p.y) + vec3(0., offset);
  vec3 eye = view * (vWorld - cameraPosition);
  float f = 1. / tan(radians(20.));
  gl_Position = vec4(eye.x * f / aspect, eye.y * f, -1.0001 * eye.z - 0.2, -eye.z);
}
`

const FRAG = /* glsl */ `
out vec4 pixel;
const vec3 cameraPosition = vec3(0., 2.05, 3.4);
uniform vec3  uA;
uniform vec3  uB;
uniform vec3  uC;
uniform vec3  uBg;
uniform float uTime;
uniform float uSheen;

in vec3  vWorld;
in vec3  vNormal;
in vec2  vUv;
in float vH;

vec3 ramp(float t){
  t = clamp(t, 0.0, 1.0);
  return t < 0.5 ? mix(uA, uB, t * 2.0) : mix(uB, uC, (t - 0.5) * 2.0);
}

void main(){
  vec3 n = normalize(vNormal);
  vec3 v = normalize(cameraPosition - vWorld);
  float ndv = abs(dot(n, v));

  float fres = pow(1.0 - ndv, 2.6);

  // Thin-film banding. Weighted toward view angle rather than height so the
  // hue sweeps in broad continuous bands along each fold — height-dominant
  // banding just speckles the noise back onto the surface.
  //
  // The 0.62 phase offset matters: fres sits near zero across most of a sheet
  // facing the camera, so without it the ramp parks on its middle stop and the
  // first colour never appears at all.
  float phase = fres * 1.35 + vH * 0.20 + uTime * 0.02 + 0.62;
  float band  = 0.5 + 0.5 * sin(6.2831 * phase);
  vec3 col = ramp(band);

  // Two lights at opposing rakes. One sheen line reads as plastic; the second,
  // dimmer and colder, is what suggests a fabric weave catching the room.
  vec3 l1 = normalize(vec3(0.30, 0.86, 0.42));
  vec3 l2 = normalize(vec3(-0.55, 0.42, 0.72));
  float s1 = pow(max(dot(reflect(-l1, n), v), 0.0), 52.0);
  float s2 = pow(max(dot(reflect(-l2, n), v), 0.0), 22.0);
  col += s1 * uSheen + s2 * uSheen * 0.30;

  // Diffuse wrap keeps the troughs from going flat black.
  float wrap = clamp(dot(n, l1) * 0.5 + 0.5, 0.0, 1.0);
  col *= 0.34 + 0.58 * wrap;

  // Distance haze — the far edge dissolves into the page instead of ending.
  float depth = smoothstep(-13.0, 1.0, vWorld.z);
  col = mix(uBg, col, depth);

  float edge = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
  float alpha = edge * depth;

  vec3 srgb = mix(1.055 * pow(max(col, vec3(0.)), vec3(1./2.4)) - 0.055,
                  12.92 * col, lessThanEqual(col, vec3(0.0031308)));
  pixel = vec4(srgb, alpha);
}
`

type Quality = { segments: number; octaves: number; maxDpr: number; sheen: number };

function getQuality(): Quality {
  const mobile = window.innerWidth < 768;
  const restrained = navigator.hardwareConcurrency <= 4;
  if (mobile || restrained) return { segments: 92, octaves: 2, maxDpr: 1.2, sheen: 0.28 };
  if (window.innerWidth < 1440) return { segments: 144, octaves: 3, maxDpr: 1.25, sheen: 0.32 };
  return { segments: 192, octaves: 3, maxDpr: 1.25, sheen: 0.36 };
}


function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true, antialias: false, powerPreference: "low-power",
  });
  if (!gl) return;
  const { segments, octaves, maxDpr, sheen } = getQuality();
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, `#version 300 es
precision highp float;
#define OCTAVES ${octaves}
#define SEGMENTS ${segments}
${source}`);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  // Share vertices between adjacent triangles. The vertex shader derives UVs from the index.
  const indices = new Uint16Array(segments * segments * 6);
  for (let y = 0; y < segments; y++) {
    for (let x = 0; x < segments; x++) {
      const a = y * (segments + 1) + x;
      const b = a + segments + 1;
      indices.set([a, a + 1, b + 1, a, b + 1, b], (y * segments + x) * 6);
    }
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const time = uniform("uTime");
  gl.uniform1f(uniform("uAmp"), 0.68);
  gl.uniform1f(uniform("uFreq"), 0.16);
  gl.uniform1f(uniform("uSheen"), sheen);
  const linear = (n: number) => ((n / 255 + 0.055) / 1.055) ** 2.4;
  gl.uniform3f(uniform("uA"), linear(220), linear(232), 1);
  gl.uniform3f(uniform("uB"), linear(143), linear(178), 1);
  gl.uniform3f(uniform("uC"), linear(36), linear(84), linear(230));
  gl.uniform3f(uniform("uBg"), 1, 1, 1);

  const resize = new ResizeObserver(([{ contentRect: { width, height } }]) => {
    const ratio = Math.min(devicePixelRatio, maxDpr);
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniform("aspect"), canvas.width / canvas.height);
    if (height > width) gl.uniform2f(uniform("offset"), -2.35, -8.5);
    else gl.uniform2f(uniform("offset"), -1.85, -6);
  });
  resize.observe(canvas);
  let frame = 0;
  let elapsed = 3.5;
  let previous = performance.now();
  const draw = (now: number) => {
    elapsed += Math.min((now - previous) / 1000, 0.05);
    previous = now;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, elapsed);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    frame = requestAnimationFrame(draw);
  };
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  observer.observe(canvas);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    gl.deleteBuffer(buffer);
    gl.useProgram(null);
    gl.deleteProgram(program);
  };
}

export default function AuroraBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current!;
    let stop = start(element);
    const lost = (event: Event) => {
      event.preventDefault();
      stop?.();
    };
    const restore = () => { stop = start(element); };
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", restore);
    return () => {
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", restore);
      stop?.();
    };
  }, []);
  return (
    <div className="hero-aurora" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
