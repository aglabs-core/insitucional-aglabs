// Os personagens dos cargos: a forma é a ferramenta de cada um e a cor é a da
// área. As formas são nossas; quem dá volume, pelo e movimento é a biblioteca
// open-bot-avatar (MIT). Coordenadas em uma caixa de 100 por 100.
import type { AvatarDefinition } from "open-bot-avatar";
import { roles } from "./content";

type Point = [number, number];

const n = (value: number) => Math.round(value * 100) / 100;

/** Polígono de cantos arredondados, no sentido horário. */
function shape(points: Point[], radius: number) {
  return points
    .map((point, i) => {
      const before = points[(i + points.length - 1) % points.length];
      const after = points[(i + 1) % points.length];
      const toward = ([x, y]: Point): Point => {
        const size = Math.hypot(x - point[0], y - point[1]);
        const step = Math.min(radius, size / 2) / size;
        return [n(point[0] + (x - point[0]) * step), n(point[1] + (y - point[1]) * step)];
      };
      return `${i ? "L" : "M"}${toward(before).join(" ")}Q${point.join(" ")} ${toward(after).join(" ")}`;
    })
    .join("") + "Z";
}

function box(x: number, y: number, w: number, h: number, radius: number) {
  return shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], radius);
}

function oval(x: number, y: number, rx: number, ry = rx) {
  return `M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z`;
}

/** Furo: o mesmo oval no sentido contrário. */
function hole(x: number, y: number, rx: number, ry = rx) {
  return `M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`;
}

/** Traço grosso de ponta redonda, de um ponto a outro. */
function limb([x1, y1]: Point, [x2, y2]: Point, r: number) {
  const size = Math.hypot(x2 - x1, y2 - y1);
  const [dx, dy] = [((y2 - y1) / size) * r, (-(x2 - x1) / size) * r];
  return `M${n(x1 + dx)} ${n(y1 + dy)}L${n(x2 + dx)} ${n(y2 + dy)}A${r} ${r} 0 0 1 ${n(x2 - dx)} ${n(y2 - dy)}L${n(x1 - dx)} ${n(y1 - dy)}A${r} ${r} 0 0 1 ${n(x1 + dx)} ${n(y1 + dy)}Z`;
}

function bot(id: string, path: string, x: number, y: number, spacing = 17, scale = 1.2): AvatarDefinition {
  return { version: 1, id, name: id, body: { path }, eyes: { x, y, spacing, scale } };
}

const definitions = [
  // Balão de conversa
  bot("atendente", box(10, 16, 80, 56, 24) + shape([[24, 58], [52, 62], [22, 90]], 5), 50, 43, 20, 1.3),
  // Cabeça com fone
  bot("suporte", oval(50, 53, 30, 32) + box(9, 40, 20, 32, 9) + box(71, 40, 20, 32, 9) + "M14 48A36 38 0 0 1 86 48L76 48A26 27 0 0 0 24 48Z", 50, 54, 18, 1.25),
  // Telefone de mesa
  bot("telefone", shape([[28, 38], [72, 38], [90, 86], [10, 86]], 12) + box(34, 26, 32, 20, 4) + "M8 34C8 8 92 8 92 34L92 38Q92 43 87 43L74 43Q69 43 69 38L69 32C60 27 40 27 31 32L31 38Q31 43 26 43L13 43Q8 43 8 38Z", 50, 62, 18, 1.2),
  // Etiqueta de preço
  bot("sdr", shape([[50, 9], [80, 34], [80, 91], [20, 91], [20, 34]], 13) + hole(50, 27, 5.5), 50, 60, 19, 1.3),
  // Lupa
  bot("prospeccao", oval(42, 41, 31) + limb([60, 60], [82, 82], 9), 42, 41, 18, 1.25),
  // Sino
  bot("acompanhamento", oval(50, 16, 8) + "M50 14C70 14 77 30 78 48C79 62 83 66 89 72Q92 80 84 80L16 80Q8 80 11 72C17 66 21 62 22 48C23 30 30 14 50 14Z" + oval(50, 82, 12, 9), 50, 51, 18, 1.25),
  // Megafone
  bot("marketing", shape([[10, 34], [36, 32], [78, 10], [78, 80], [36, 60], [10, 58]], 9) + box(70, 10, 13, 70, 6) + limb([30, 58], [36, 82], 9) + oval(82, 45, 9, 12), 50, 45, 17, 1.2),
  // Coração
  bot("social", "M50 89C36 78 9 60 9 36C9 20 21 11 33 11C41 11 47 15 50 21C53 15 59 11 67 11C79 11 91 20 91 36C91 60 64 78 50 89Z", 50, 44, 20, 1.35),
  // Lápis
  bot("seo", shape([[34, 24], [66, 24], [66, 68], [50, 93], [34, 68]], 5) + box(32, 7, 36, 24, 9), 50, 48, 15, 1.15),
  // Caixa de correio
  bot("email", "M10 62L10 40C10 22 22 13 36 13L62 13C76 13 86 22 86 40L86 62Q86 68 80 68L16 68Q10 68 10 62Z" + box(40, 60, 17, 32, 5) + shape([[80, 48], [80, 20], [93, 20], [93, 33], [88, 33], [88, 48]], 3), 46, 41, 19, 1.3),
  // Cofrinho
  bot("financeiro", oval(48, 52, 35, 27) + box(76, 42, 16, 20, 7) + box(24, 66, 15, 22, 6) + box(58, 66, 15, 22, 6) + shape([[56, 32], [62, 11], [76, 36]], 5) + limb([15, 46], [11, 36], 4), 59, 49, 16, 1.2),
  // Recibo, picotado em cima e embaixo
  bot("cobranca", shape([[19, 20], [29, 9], [39, 20], [50, 9], [61, 20], [71, 9], [81, 20], [81, 80], [71, 91], [61, 80], [50, 91], [39, 80], [29, 91], [19, 80]], 3), 50, 48, 19, 1.3),
  // Pasta
  bot("contabil", box(9, 27, 82, 58, 10) + box(9, 15, 38, 30, 9), 50, 57, 20, 1.3),
  // Ímã
  bot("recrutamento", "M9 86L9 46C9 24 27 10 50 10C73 10 91 24 91 46L91 86Q91 90 87 90L69 90Q65 90 65 86L65 52C65 43 59 38 50 38C41 38 35 43 35 52L35 86Q35 90 31 90L13 90Q9 90 9 86Z", 50, 25, 17, 1.1),
  // Crachá
  bot("rh", box(18, 28, 64, 63, 12) + box(38, 9, 24, 28, 7) + hole(50, 19, 4.5), 50, 58, 19, 1.3),
  // Livro aberto
  bot("interno", "M50 27C40 17 22 17 12 21Q8 22 8 27L8 74Q8 80 14 78C26 75 40 77 50 86C60 77 74 75 86 78Q92 80 92 74L92 27Q92 22 88 21C78 17 60 17 50 27Z", 50, 50, 21, 1.3),
  // Caixa aberta
  bot("estoque", box(18, 40, 64, 49, 7) + shape([[22, 48], [50, 40], [36, 18], [7, 28]], 5) + shape([[50, 40], [78, 48], [93, 28], [64, 18]], 5), 50, 64, 19, 1.3),
  // Sacola
  bot("marketplace", shape([[20, 34], [80, 34], [88, 91], [12, 91]], 9) + "M28 40L28 31C28 1 72 1 72 31L72 40L62 40L62 31C62 14 38 14 38 31L38 40Z", 50, 61, 19, 1.3),
  // Carimbo
  bot("contratos", oval(50, 24, 17, 15) + "M40 32L60 32C60 48 68 52 78 54Q90 56 90 66L90 74L10 74L10 66Q10 56 22 54C32 52 40 48 40 32Z" + box(14, 70, 72, 19, 5), 50, 66, 19, 1.15),
  // Gráfico de barras
  bot("dados", box(8, 58, 27, 32, 7) + box(32, 38, 36, 52, 7) + box(65, 10, 27, 80, 7), 50, 58, 14, 1.15),
  // Maleta
  bot("executivo", box(8, 30, 84, 56, 12) + "M30 36L30 24Q30 12 42 12L58 12Q70 12 70 24L70 36L60 36L60 25Q60 22 57 22L43 22Q40 22 40 25L40 36Z", 50, 57, 20, 1.3),
  // Cronômetro
  bot("projetos", oval(50, 57, 35) + box(43, 14, 14, 14, 3) + box(35, 8, 30, 12, 6) + limb([77, 30], [84, 23], 6), 50, 56, 20, 1.3),
  // Coroa
  bot("orquestrador", "M12 32Q11 25 17 28L33 44L46 15Q50 8 54 15L67 44L83 28Q89 25 88 32L82 80Q81 87 74 87L26 87Q19 87 18 80Z" + oval(13, 27, 7) + oval(50, 14, 7.5) + oval(87, 27, 7), 50, 62, 20, 1.35),
  // Ovo: o agente que ainda vai nascer
  bot("sobmedida", "M50 10C68 10 82 36 82 57C82 77 68 90 50 90C32 90 18 77 18 57C18 36 32 10 50 10Z", 50, 54, 19, 1.35),
];

export const bots: Record<string, AvatarDefinition> = Object.fromEntries(definitions.map((definition) => [definition.id, definition]));

const areaColor: Record<string, string> = {
  Atendimento: "#2f7bff",
  Comercial: "#ff6a2b",
  Marketing: "#ff4f93",
  Financeiro: "#1fbf68",
  Pessoas: "#ffb21a",
  Operação: "#8b5cf6",
};

/** Orquestrador e agente sob medida não pertencem a uma área. */
export function botColor(id: string) {
  const role = roles.find((item) => item.id === id);
  if (role) return areaColor[role.area];
  return id === "orquestrador" ? "#e6edff" : "#93a3bf";
}
