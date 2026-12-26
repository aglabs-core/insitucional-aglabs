// O agente em partículas da abertura: WebGL puro, sem biblioteca 3D. A mesma
// figura dos retratos, em pontos de luz. A rolagem da página muda os números
// de `FigureState` e o desenho acompanha.

export interface FigureState {
  /** Os objetos dos módulos em volta da figura, de 0 a 1. */
  modules: number;
  /** As outras figuras da equipe, de 0 a 1. */
  team: number;
  /** Partículas soltas, de 0 (figura montada) a 1. */
  scatter: number;
  zoom: number;
  /** Deslocamento vertical, em alturas de cabeça. */
  lift: number;
}

export const RESTING: FigureState = { modules: 0, team: 0, scatter: 0, zoom: 0.88, lift: -0.04 };

type Vec = [number, number, number];

/** Sorteio com semente: toda visita desenha a mesma figura. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x9e3779b9) | 0;
    let t = Math.imul(state ^ (state >>> 16), 0x21f0aaad);
    t = Math.imul(t ^ (t >>> 15), 0x735a2d97);
    return ((t ^ (t >>> 15)) >>> 0) / 4294967296;
  };
}

function ease(from: number, to: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/** Cabeça ovalada, de queixo mais fino. O centro fica em y = 0,5. */
function headPoint(u: number, v: number): Vec {
  const y = Math.cos(v);
  const ring = Math.sin(v);
  const narrow = 1 - 0.17 * ease(0.3, -1, y);
  return [Math.cos(u) * ring * 0.385 * narrow, 0.5 + y * 0.5, 0.03 + Math.sin(u) * ring * 0.43 * narrow];
}

/** Pescoço, ombros e peito em fatias; v vai do pescoço (0) para baixo (1). */
function bodyPoint(u: number, v: number): Vec {
  const depth = -0.12 + v * 1.4;
  const round = Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, Math.max(0, (depth - 0.13) / 0.5))) ** 2));
  const width = 0.17 + 0.27 * ease(-0.02, 0.34, depth) + 0.5 * round;
  const thick = 0.17 + 0.16 * ease(0, 0.62, depth) + 0.05 * ease(0.6, 1.4, depth);
  return [Math.cos(u) * width, -depth, -0.03 + Math.sin(u) * thick];
}

function normalAt(surface: (u: number, v: number) => Vec, u: number, v: number): Vec {
  const e = 0.004;
  const [a, b, c, d] = [surface(u + e, v), surface(u - e, v), surface(u, v + e), surface(u, v - e)];
  const s = a.map((value, i) => value - b[i]);
  const t = c.map((value, i) => value - d[i]);
  const n: Vec = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]];
  const size = Math.hypot(...n) || 1;
  return [n[0] / size, n[1] / size, n[2] / size];
}

/** x, y, z, normal (3), sorteio, tipo (0 figura, 1 fone, 2 a 4 módulos, 5 olhos). */
const STRIDE = 8;

function buildPoints(total: number, eyePoints: number, propPoints: number) {
  const random = seeded(4211);
  const data = new Float32Array((total + eyePoints + propPoints) * STRIDE);
  let index = 0;
  const push = (p: Vec, n: Vec, kind: number) => {
    data.set([...p, ...n, random(), kind], index * STRIDE);
    index += 1;
  };

  // Os mesmos dois olhos dos personagens, pousados na frente do rosto.
  for (let i = 0; i < eyePoints; i++) {
    const t = random() * Math.PI * 2;
    const r = Math.sqrt(random());
    const x = (i % 2 ? 1 : -1) * 0.125 + Math.cos(t) * r * 0.034;
    const y = Math.sin(t) * r * 0.082;
    push([x, 0.53 + y, 0.47 - x * x * 1.6], [0, 0, 1], 5);
  }

  // Cabeça e corpo intercalados: um pedaço qualquer do começo já é a figura inteira.
  for (let i = 0; i < total; i++) {
    const u = random() * Math.PI * 2;
    if (i % 5 < 2) {
      const v = Math.acos(1 - 2 * random());
      push(headPoint(u, v), normalAt(headPoint, u, v), 0);
    } else {
      const v = Math.sqrt(random());
      push(bodyPoint(u, v), normalAt(bodyPoint, u, v), 0);
    }
  }

  const facing: Vec = [0, 0, 1];
  const line = (a: [number, number], b: [number, number]): Vec => {
    const t = random();
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (random() - 0.5) * 0.03];
  };
  const circle = (radius: number, x = 0, y = 0): Vec => {
    const t = random() * Math.PI * 2;
    return [x + Math.cos(t) * radius, y + Math.sin(t) * radius, (random() - 0.5) * 0.04];
  };
  const pick = <T,>(items: T[]) => items[Math.floor(random() * items.length)];

  const props: (() => [Vec, number])[] = [
    // Fone: o arco, as duas conchas e a haste do microfone.
    () => {
      const part = random();
      if (part < 0.5) {
        const t = random() * Math.PI;
        const tube = random() * Math.PI * 2;
        return [[Math.cos(t) * (0.45 + Math.cos(tube) * 0.022), 0.52 + Math.sin(t) * (0.53 + Math.cos(tube) * 0.022), Math.sin(tube) * 0.05], 1];
      }
      if (part < 0.86) {
        const t = random() * Math.PI * 2;
        const r = Math.sqrt(random()) * 0.14;
        return [[(random() < 0.5 ? -1 : 1) * (0.42 + random() * 0.07), 0.5 + Math.cos(t) * r, 0.03 + Math.sin(t) * r], 1];
      }
      const t = random();
      return [[0.44 * (1 - t * t * 0.75), 0.42 - 0.24 * Math.sin((t * Math.PI) / 2), 0.05 + 0.45 * t], 1];
    },
    // Agenda: folha com os dias.
    () => {
      const [w, h] = [0.27, 0.25];
      if (random() < 0.5) return [line(...pick<[[number, number], [number, number]]>([[[-w, -h], [w, -h]], [[w, -h], [w, h]], [[w, h], [-w, h]], [[-w, h], [-w, -h]], [[-w, 0.12], [w, 0.12]]])), 2];
      const day = Math.floor(random() * 12);
      return [[-0.18 + (day % 4) * 0.12 + (random() - 0.5) * 0.055, 0.03 - Math.floor(day / 4) * 0.1 + (random() - 0.5) * 0.05, 0], 2];
    },
    // Pedido: caixa vista de quina.
    () => {
      const [w, d, h] = [0.26, 0.13, 0.27];
      const top: [number, number][] = [[0, h], [w, h - d], [0, h - 2 * d], [-w, h - d]];
      const edges: [[number, number], [number, number]][] = [
        [top[0], top[1]], [top[1], top[2]], [top[2], top[3]], [top[3], top[0]],
        [top[1], [w, -h + d]], [top[2], [0, -h]], [top[3], [-w, -h + d]],
        [[w, -h + d], [0, -h]], [[0, -h], [-w, -h + d]], [[-w / 2, h - d / 2], [w / 2, h - d * 1.5]],
      ];
      return [line(...pick(edges)), 3];
    },
    // Pagamento: moeda com o sinal de confirmado.
    () => {
      const part = random();
      if (part < 0.45) return [circle(0.25), 4];
      if (part < 0.65) return [circle(0.2), 4];
      return [part < 0.76 ? line([-0.1, 0], [-0.02, -0.08]) : line([-0.02, -0.08], [0.12, 0.09]), 4];
    },
  ];
  for (let i = 0; i < propPoints; i++) push(...((([p, kind]) => [p, facing, kind]) as (x: [Vec, number]) => [Vec, Vec, number])(props[i % props.length]()));
  return data;
}

const VERTEX = `
attribute vec3 aPos;
attribute vec3 aNor;
attribute vec2 aInfo;
uniform vec2 uView;     // largura e altura, em alturas de cabeça
uniform float uDot;
uniform float uTime;
uniform vec2 uLook;     // para onde a cabeça olha
uniform float uIntro;
uniform float uModules;
uniform float uScatter;
uniform float uSpread;
uniform vec4 uPlace;    // x, y, escala e luz desta figura
varying vec4 vColor;

float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }

vec3 turn(vec3 v, vec2 by) {
  float cy = cos(by.x), sy = sin(by.x), cp = cos(by.y), sp = sin(by.y);
  v = vec3(cy * v.x + sy * v.z, v.y, cy * v.z - sy * v.x);
  return vec3(v.x, cp * v.y - sp * v.z, sp * v.y + cp * v.z);
}

void main() {
  float seed = aInfo.x;
  float kind = aInfo.y;
  float isEye = step(4.5, kind);
  float isProp = step(0.5, kind) - isEye;
  float floating = step(1.5, kind) - isEye;
  vec3 p = aPos;
  vec3 n = aNor;

  // A cabeça acompanha o cursor; o corpo só respira.
  float head = max(smoothstep(-0.05, 0.12, p.y), step(0.5, kind) * (1.0 - floating));
  // Piscada rápida a cada quatro segundos e pouco.
  p.y = mix(p.y, 0.53 + (p.y - 0.53) * (1.0 - 0.92 * smoothstep(0.14, 0.0, abs(mod(uTime, 4.3) - 4.1))), isEye);
  vec2 look = uLook * mix(0.18, 1.0, head) * (1.0 - floating);
  p = turn(p, look);
  n = turn(n, look);
  p += n * 0.006 * sin(uTime * 1.1 + p.y * 3.0) * (1.0 - isProp);

  // Módulos: cada objeto flutua no próprio lugar.
  float shown = 1.0;
  if (isProp > 0.5) {
    shown = uModules;
    if (floating > 0.5) {
      vec3 home = kind < 2.5 ? vec3(1.12, 0.62, 0.2) : kind < 3.5 ? vec3(-1.14, 0.18, 0.3) : vec3(-0.92, 0.9, 0.0);
      home.x *= uSpread;
      p = turn(p, vec2(0.45 * sin(uTime * 0.5 + kind * 2.0), 0.12)) + home;
      p.y += 0.03 * sin(uTime * 0.9 + kind * 2.4);
    }
  }

  // Partículas soltas: chegam no começo, saem no fim e trazem os módulos.
  float loose = max(max(1.0 - uIntro, uScatter), isProp * (1.0 - uModules));
  loose = smoothstep(0.0, 1.0, clamp(loose * 1.6 - hash(seed) * 0.6, 0.0, 1.0));
  vec3 drift = vec3(hash(seed + 1.3) - 0.5, hash(seed + 2.1) - 0.5, hash(seed + 3.7) - 0.5) * vec3(4.4, 2.8, 2.6);
  p += drift * loose;

  // Contorno claro, frente escura e uma faixa de luz que sobe devagar.
  float rim = pow(1.0 - clamp(abs(n.z), 0.0, 1.0), 1.7);
  float key = max(0.0, dot(n, normalize(vec3(-0.6, 0.75, 0.45))));
  float sweep = exp(-pow((aPos.y + 1.3 - mod(uTime * 0.42, 3.6)) * 6.0, 2.0));
  float light = 0.24 + rim * 0.95 + pow(key, 2.0) * 0.75 + sweep * 0.6;
  float visible = mix(smoothstep(-0.25, 0.1, n.z), 1.0, isProp);
  float fade = mix(smoothstep(-1.3, -0.6, aPos.y), 1.0, isProp);
  light = mix(light, 0.85, isProp) * mix(visible * fade, 0.5, loose);
  light = mix(light, 1.15 * mix(visible, 0.5, loose), isEye);
  float twinkle = 0.8 + 0.2 * sin(uTime * 2.0 + seed * 60.0);

  vec3 blue = vec3(0.16, 0.4, 1.0);
  vec3 ice = vec3(0.86, 0.92, 1.0);
  vec3 tone = mix(blue, ice, clamp(rim * 0.55 + pow(key, 2.0) * 0.75 + sweep * 0.3, 0.0, 1.0));
  tone = mix(tone, vec3(0.42, 0.62, 1.0), isProp);
  tone = mix(tone, vec3(1.0), isEye);
  vColor = vec4(tone, light * twinkle * uPlace.w * shown);

  float camera = 5.2 / (5.2 - p.z);
  vec2 at = (p.xy * camera * uPlace.z + uPlace.xy) / (uView * 0.5);
  gl_Position = vec4(at, 0.0, 1.0);
  gl_PointSize = uDot * camera * mix(0.75, 1.35, hash(seed + 9.0)) * mix(uPlace.z, 1.0, 0.5);
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = vColor.a * smoothstep(0.5, 0.22, d);
  gl_FragColor = vec4(vColor.rgb * a, a);
}`;

/** Posição, escala e luz de cada figura; as laterais saem de trás da principal. */
const CREW = [
  { x: 0, y: 0, scale: 1, light: 1 },
  { x: -1.3, y: 0.02, scale: 0.86, light: 0.72 },
  { x: 1.3, y: 0.02, scale: 0.86, light: 0.72 },
  { x: -2.42, y: 0.04, scale: 0.74, light: 0.48 },
  { x: 2.42, y: 0.04, scale: 0.74, light: 0.48 },
];

/** Liga a figura ao canvas. Devolve null quando o navegador não tem WebGL. */
export function startFigure(canvas: HTMLCanvasElement, state: FigureState, still: boolean) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "low-power" });
  if (!gl) return null;

  const small = canvas.clientWidth < 768;
  const surface = small ? 22000 : 52000;
  const eyePoints = small ? 1400 : 2600;
  const propPoints = small ? 6400 : 12000;
  const points = buildPoints(surface, eyePoints, propPoints);

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  [["aPos", 3, 0], ["aNor", 3, 3], ["aInfo", 2, 6]].forEach(([name, size, offset]) => {
    const location = gl.getAttribLocation(program, name as string);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size as number, gl.FLOAT, false, STRIDE * 4, (offset as number) * 4);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    view: uniform("uView"), dot: uniform("uDot"), time: uniform("uTime"), look: uniform("uLook"), intro: uniform("uIntro"),
    modules: uniform("uModules"), scatter: uniform("uScatter"), spread: uniform("uSpread"), place: uniform("uPlace"),
  };

  let unit = 1;
  let ratio = 1;
  const pointer = { x: 0, y: 0 };
  const look = { x: -0.25, y: 0 };
  const begin = performance.now();
  let frame = 0;

  function draw(now: number) {
    const time = still ? 4 : (now - begin) / 1000;
    const width = canvas.width / ratio / unit;
    const height = canvas.height / ratio / unit;
    look.x += (pointer.x * 0.55 - look.x) * 0.05;
    look.y += (pointer.y * 0.28 - look.y) * 0.05;
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform2f(at.view, width, height);
    gl!.uniform1f(at.dot, Math.max(1.7, unit * 0.0066) * ratio);
    gl!.uniform1f(at.time, time);
    gl!.uniform2f(at.look, look.x, look.y);
    gl!.uniform1f(at.intro, still ? 1 : 1 - (1 - Math.min(1, time / 2.2)) ** 3);
    gl!.uniform1f(at.scatter, state.scatter);
    // Em tela estreita os objetos ficam mais perto, para não saírem dela.
    gl!.uniform1f(at.spread, Math.min(1, (width / 2 / state.zoom - 0.3) / 1.14));
    CREW.forEach(({ x, y, scale, light }, i) => {
      const main = i === 0;
      const out = main ? 1 : Math.min(1, Math.max(0, state.team * 1.5 - (i > 2 ? 0.5 : 0)));
      if (out === 0) return;
      gl!.uniform1f(at.modules, main ? state.modules : 0);
      gl!.uniform4f(at.place, x * out * state.zoom, (y + state.lift) * state.zoom - 0.02, scale * state.zoom, light * out);
      gl!.drawArrays(gl!.POINTS, 0, main ? points.length / STRIDE : eyePoints + surface / 2);
    });
  }

  function loop(now: number) {
    draw(now);
    frame = requestAnimationFrame(loop);
  }
  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    const { clientWidth: w, clientHeight: h } = canvas;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    unit = Math.min(h * 0.5, w * 0.8);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    draw(performance.now());
  }
  function move(event: PointerEvent) {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  }

  const size = new ResizeObserver(resize);
  size.observe(canvas);
  // Fora da tela, nada é desenhado.
  const sight = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
  });
  sight.observe(canvas);
  if (!still) window.addEventListener("pointermove", move, { passive: true });
  resize();

  return {
    redraw: () => draw(performance.now()),
    stop() {
      cancelAnimationFrame(frame);
      size.disconnect();
      sight.disconnect();
      window.removeEventListener("pointermove", move);
    },
  };
}
