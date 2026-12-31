// Totem de amostra e projeção das telas sobre as imagens dos equipamentos.
const reais = (n) => `R$ ${n.toFixed(2).replace(".", ",")}`;
const CARDAPIOS = {
  burger: { loja: "Fornada Burger", faixa: ["Bacon em dobro", 0, "b-bacon"], categorias: {
    Burgers: [["b-bacon", "Bacon em dobro", 36], ["b-duplo", "Duplo cheddar", 34], ["b-frango", "Frango picante", 32], ["b-cogumelo", "Cogumelos", 35], ["b-casa", "Burger da casa", 33], ["b-cheese", "Cheese burger", 28]],
    Porções: [["b-aneis", "Anéis de cebola", 22], ["b-nuggets", "Nuggets", 24], ["p-batata-rustica", "Batata rústica", 26], ["p-bolinhas-de-queijo", "Bolinhas de queijo", 24]],
    Bebidas: [["b-refri", "Refrigerante", 8], ["b-milkshake", "Milk-shake", 19], ["p-limonada", "Limonada", 12]] } },
  pizza: { loja: "Pizzaria Fornada", faixa: ["Meio a meio", 1, "p-pepperoni"], categorias: {
    Pizzas: [["p-margherita", "Margherita", 52], ["p-pepperoni", "Pepperoni", 58], ["p-quatro-queijos", "Quatro queijos", 60], ["p-espinafre-e-ricota", "Espinafre e ricota", 54], ["p-cogumelos", "Cogumelos", 56], ["p-vegetariana", "Vegetariana", 54]],
    Porções: [["p-batata-rustica", "Batata rústica", 26], ["p-pao-de-alho", "Pão de alho", 18], ["p-bolinhas-de-queijo", "Bolinhas de queijo", 24]],
    Bebidas: [["p-refrigerante", "Refrigerante", 8], ["p-limonada", "Limonada", 12], ["p-milk-shake-de-chocolate", "Milk-shake", 19]] } },
};
function criarTotem(raiz, aoPedir) {
  let tipo = "burger", cat, itens, numero = 37;
  const abrir = (novo) => { tipo = novo; cat = Object.keys(CARDAPIOS[tipo].categorias)[0]; itens = new Map(); const p = CARDAPIOS[tipo].categorias[cat]; itens.set(p[0][1], [p[0], 1]); itens.set(CARDAPIOS[tipo].categorias.Bebidas[0][1], [CARDAPIOS[tipo].categorias.Bebidas[0], 1]); desenhar(); };
  const total = () => [...itens.values()].reduce((s, [p, q]) => s + p[2] * q, 0);
  const desenhar = () => {
    const c = CARDAPIOS[tipo], [frase, k, foto] = c.faixa, destaque = Object.values(c.categorias)[0][k];
    raiz.classList.remove("burger", "pizza"); raiz.classList.add("tt", tipo);
    const qtd = [...itens.values()].reduce((n, [, q]) => n + q, 0);
    raiz.innerHTML = `<div class="tt-topo">${c.loja}<span>Comer aqui</span></div>
      <button type="button" class="tt-faixa" data-item="${destaque[1]}" aria-label="Adicionar ${destaque[1]}"><b>${frase}</b><em>${reais(destaque[2])}</em><img src="/autoatendimento/img/${foto}.webp" alt=""></button>
      <div class="tt-meio"><div class="tt-cats">${Object.entries(c.categorias).map(([n, l]) => `<button type="button" data-cat="${n}" aria-pressed="${n === cat}"><i><img src="/autoatendimento/img/${l[0][0]}.webp" alt=""></i>${n}</button>`).join("")}</div>
      <div class="tt-itens">${c.categorias[cat].map(([f, n, v]) => { const q = itens.get(n)?.[1] || 0; return `<button type="button" data-item="${n}" class="${q ? "tem" : ""}" aria-label="Adicionar ${n}, ${reais(v)}"><img src="/autoatendimento/img/${f}.webp" alt=""><strong>${n}</strong><small>${reais(v)}</small><i>${q || "+"}</i></button>`; }).join("")}</div></div>
      <div class="tt-base"><p>Seu pedido<b>${qtd} ${qtd === 1 ? "item" : "itens"}</b></p><button type="button" class="tt-pedir" ${itens.size ? "" : "disabled"}><span>Finalizar</span><span>${reais(total())}</span></button></div>`;
  };
  raiz.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cat) { cat = b.dataset.cat; desenhar(); }
    else if (b.dataset.item) { const p = Object.values(CARDAPIOS[tipo].categorias).flat().find((x) => x[1] === b.dataset.item); itens.set(p[1], [p, (itens.get(p[1])?.[1] || 0) + 1]); desenhar(); }
    else if (b.classList.contains("tt-pedir")) {
      numero++; const pedido = { numero, itens: [...itens.values()].map(([p, q]) => [q, p[1], p[2] * q]), total: total() };
      raiz.insertAdjacentHTML("beforeend", `<div class="tt-ok">Seu pedido é o<strong>${numero}</strong>A cozinha já recebeu.<br>Pague no balcão.<button type="button" data-nova>Fazer outro</button></div>`);
      aoPedir?.(pedido);
    } else if ("nova" in b.dataset) { itens = new Map(); desenhar(); }
  });
  abrir(tipo);
  return { abrir };
}
// Encaixa um elemento de l x a nos 4 cantos (frações da imagem, a partir do alto à esquerda, em sentido horário).
function projetar(el, l, a, cantos, W, H) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = cantos.map(([x, y]) => [x * W, y * H]);
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
  const m = [(x1 - x0 + g * x1) / l, (y1 - y0 + g * y1) / l, 0, g / l, (x3 - x0 + h * x3) / a, (y3 - y0 + h * y3) / a, 0, h / a, 0, 0, 1, 0, x0, y0, 0, 1];
  el.style.transform = `matrix3d(${m.map((v) => +v.toFixed(8)).join(",")})`;
}
