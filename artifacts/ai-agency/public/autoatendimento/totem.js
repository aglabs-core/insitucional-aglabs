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
    const foco = [...raiz.querySelectorAll("button")].indexOf(document.activeElement);
    const qtd = [...itens.values()].reduce((n, [, q]) => n + q, 0);
    raiz.innerHTML = `<div class="tt-topo">${c.loja}<span>Comer aqui</span></div>
      <button type="button" class="tt-faixa" data-item="${destaque[1]}" aria-label="Adicionar ${destaque[1]}"><b>${frase}</b><em>${reais(destaque[2])}</em><img src="/autoatendimento/img/${foto}.webp" alt=""></button>
      <div class="tt-meio"><div class="tt-cats">${Object.entries(c.categorias).map(([n, l]) => `<button type="button" data-cat="${n}" aria-pressed="${n === cat}"><i><img src="/autoatendimento/img/${l[0][0]}.webp" alt=""></i>${n}</button>`).join("")}</div>
      <div class="tt-itens">${c.categorias[cat].map(([f, n, v]) => { const q = itens.get(n)?.[1] || 0; return `<button type="button" data-item="${n}" class="${q ? "tem" : ""}" aria-label="Adicionar ${n}, ${reais(v)}"><img src="/autoatendimento/img/${f}.webp" alt=""><strong>${n}</strong><small>${reais(v)}</small><i>${q || "+"}</i></button>`; }).join("")}</div></div>
      <div class="tt-base"><p>Seu pedido<b>${qtd} ${qtd === 1 ? "item" : "itens"}</b></p><button type="button" class="tt-pedir" ${itens.size ? "" : "disabled"}><span>Finalizar</span><span>${reais(total())}</span></button></div>`;
    if (foco >= 0) raiz.querySelectorAll("button")[foco]?.focus({ preventScroll: true });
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
// Põe uma tela de l x a nos 4 cantos do equipamento (frações da imagem, em sentido horário a partir do alto à esquerda).
// A perspectiva é calculada aqui e pintada em um canvas comum. Com matrix3d no CSS, alguns navegadores com aceleração de vídeo deixavam de desenhar o texto.
// O HTML da tela continua no lugar, transparente, para leitor de tela e teclado, e o clique no canvas vai para o botão correspondente.
function projetar(el, l, a, cantos, W, H) {
  (el._tela ||= criarTela(el, l, a)).encaixar(cantos.map(([x, y]) => [x * W, y * H]));
}
function criarTela(el, l, a) {
  const BORDA = 4, saida = document.createElement("canvas"), fonte = document.createElement("canvas"), cs = saida.getContext("2d", { willReadFrequently: true }), cf = fonte.getContext("2d", { willReadFrequently: true });
  let m, inv, x0, y0, bw, bh, sx, sy, marcado = 0;
  saida.className = "proj-tela"; saida.setAttribute("aria-hidden", "true"); el.after(saida);

  const encaixar = (c) => {
    const [[ax, ay], [bx, by], [cx, cy], [dx, dy]] = c;
    const dx1 = bx - cx, dx2 = dx - cx, dy1 = by - cy, dy2 = dy - cy, px = ax - bx + cx - dx, py = ay - by + cy - dy, d = dx1 * dy2 - dx2 * dy1, g = (px * dy2 - dx2 * py) / d, h = (dx1 * py - px * dy1) / d;
    m = [(bx - ax + g * bx) / l, (dx - ax + h * dx) / a, ax, (by - ay + g * by) / l, (dy - ay + h * dy) / a, ay, g / l, h / a, 1];
    const [A, B, C, D, E, F, G, I, J] = m;
    inv = [E * J - F * I, C * I - B * J, B * F - C * E, F * G - D * J, A * J - C * G, C * D - A * F, D * I - E * G, B * G - A * I, A * E - B * D];
    const xs = c.map((p) => p[0]), ys = c.map((p) => p[1]);
    x0 = Math.floor(Math.min(...xs)) - 3; y0 = Math.floor(Math.min(...ys)) - 3; bw = Math.ceil(Math.max(...xs)) + 3 - x0; bh = Math.ceil(Math.max(...ys)) + 3 - y0;
    sx = bw / l; sy = bh / a;
    el.style.transform = `matrix(${sx},0,0,${sy},${x0},${y0})`;
    saida.style.cssText = `left:${x0}px;top:${y0}px;width:${bw}px;height:${bh}px`;
    pedir();
  };
  const pedir = () => { marcado ||= requestAnimationFrame(() => { marcado = 0; if (m) { copiar(); deformar(); } }); };

  // Copia o HTML da tela, de frente, para o canvas de origem.
  const copiar = () => {
    const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.2e6 / (bw * bh))), s = Math.min(2 * d * Math.max(sx, sy), 2400 / Math.max(l, a)), raiz = el.getBoundingClientRect();
    saida.width = Math.round(bw * d); saida.height = Math.round(bh * d);
    fonte.width = Math.ceil((l + 2 * BORDA) * s); fonte.height = Math.ceil((a + 2 * BORDA) * s);
    fonte.s = s; cf.imageSmoothingQuality = "high";
    cf.fillStyle = getComputedStyle(el).backgroundColor; cf.fillRect(0, 0, fonte.width, fonte.height);
    cf.setTransform(s, 0, 0, s, BORDA * s, BORDA * s);
    const caixa = (r) => [(r.left - raiz.left) / sx, (r.top - raiz.top) / sy, r.width / sx, r.height / sy];
    pintar(el, caixa, true);
    // Reflexo do vidro.
    const t = 118 * Math.PI / 180, n = (Math.abs(l * Math.sin(t)) + Math.abs(a * Math.cos(t))) / 2, vx = Math.sin(t) * n, vy = -Math.cos(t) * n, g = cf.createLinearGradient(l / 2 - vx, a / 2 - vy, l / 2 + vx, a / 2 + vy);
    g.addColorStop(0, "#ffffff1c"); g.addColorStop(.26, "#ffffff0a"); g.addColorStop(.262, "#fff0"); cf.fillStyle = g; cf.fillRect(0, 0, l, a);
  };
  const pintar = (no, caixa, raiz) => {
    const st = getComputedStyle(no); if (st.display === "none") return;
    const [x, y, w, h] = caixa(no.getBoundingClientRect()); if (!w || !h) return;
    const r = st.borderRadius.endsWith("%") ? Math.min(w, h) * parseFloat(st.borderRadius) / 100 : Math.min(parseFloat(st.borderRadius) || 0, w / 2, h / 2), b = parseFloat(st.borderTopWidth) || 0;
    const forma = (e) => { const R = Math.max(0, r - e), X = x + e, Y = y + e, L = w - 2 * e, A = h - 2 * e; cf.beginPath(); cf.moveTo(X + R, Y); cf.arcTo(X + L, Y, X + L, Y + A, R); cf.arcTo(X + L, Y + A, X, Y + A, R); cf.arcTo(X, Y + A, X, Y, R); cf.arcTo(X, Y, X + L, Y, R); cf.closePath(); };
    cf.save(); cf.globalAlpha *= raiz ? 1 : +st.opacity;
    if (!raiz) { cf.fillStyle = st.backgroundColor; forma(0); cf.fill(); }
    if (b) { cf.strokeStyle = st.borderTopColor; cf.lineWidth = b; forma(b / 2); cf.stroke(); }
    const foco = no.matches("button:focus-visible");
    cf.save();
    if (st.overflowX === "hidden" || (no.tagName === "IMG" && r)) { forma(b); cf.clip(); }
    if (no.tagName === "IMG") { if (no.complete && no.naturalWidth) {
      const e = st.objectFit === "contain" ? Math.min(w / no.naturalWidth, h / no.naturalHeight) : st.objectFit === "cover" ? Math.max(w / no.naturalWidth, h / no.naturalHeight) : 0, L = e ? no.naturalWidth * e : w, A = e ? no.naturalHeight * e : h;
      cf.drawImage(no, x + (w - L) / 2, y + (h - A) / 2, L, A);
    } } else for (const f of no.childNodes) { if (f.nodeType === 3) escrever(f, st, caixa); else if (f.nodeType === 1) pintar(f, caixa); }
    cf.restore();
    if (foco) { cf.strokeStyle = st.color; cf.lineWidth = 5; forma(3); cf.stroke(); }
    cf.restore();
  };
  // Cada linha de texto vai no lugar e na largura que o navegador calculou para ela.
  const escrever = (no, st, caixa) => {
    const linhas = [], faixa = document.createRange();
    [...no.data].reduce((i, ch) => {
      faixa.setStart(no, i); faixa.setEnd(no, i + ch.length); const q = faixa.getClientRects()[0];
      if (q && q.width) { const [x, y, w] = caixa(q), u = linhas.at(-1); if (u && Math.abs(u.y - y) < 2) { u.t += ch; u.f = x + w; } else linhas.push({ t: ch, x, y, f: x + w }); }
      return i + ch.length;
    }, 0);
    cf.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`; if ("letterSpacing" in cf) cf.letterSpacing = st.letterSpacing === "normal" ? "0px" : st.letterSpacing;
    cf.fillStyle = st.color; cf.textBaseline = "alphabetic"; cf.textAlign = "left";
    for (const { t, x, y, f } of linhas) {
      const s = (st.textTransform === "uppercase" ? t.toUpperCase() : t).trimEnd(); if (!s.trim()) continue;
      const todo = cf.measureText(st.textTransform === "uppercase" ? t.toUpperCase() : t), e = todo.width ? (f - x) / todo.width : 1;
      cf.save(); cf.translate(x, y + (todo.fontBoundingBoxAscent ?? parseFloat(st.fontSize) * .88)); cf.scale(e, 1); cf.fillText(s, 0, 0); cf.restore();
    }
  };

  // Leva cada ponto do canvas de saída ao ponto correspondente da tela, com 4 amostras por ponto.
  const deformar = () => {
    const w = saida.width, h = saida.height, fw = fonte.width, fh = fonte.height, s = fonte.s, kx = bw / w, ky = bh / h;
    let px = null;
    try { px = cf.getImageData(0, 0, fw, fh).data; } catch { /* leitura bloqueada */ }
    // Há navegador que embaralha a leitura do canvas por privacidade: a margem tem uma cor só, então serve de prova.
    if (px) { const c = [0, 4 * (fw - 1), 4 * fw * (fh - 1), 4 * (fw * fh - 1)]; if (c.some((i) => px[i + 3] < 250 || [0, 1, 2].some((k) => Math.abs(px[i + k] - px[k]) > 8))) px = null; }
    if (!px) return emFaixas(kx, ky);
    const img = cs.createImageData(w, h), o = img.data, [A, B, C, D, E, F, G, I, J] = inv;
    for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
      let R = 0, V = 0, Z = 0, n = 0;
      for (let q = 0; q < 4; q++) {
        const X = x0 + (i + (q & 1 ? .75 : .25)) * kx, Y = y0 + (j + (q & 2 ? .75 : .25)) * ky, z = G * X + I * Y + J;
        const u = ((A * X + B * Y + C) / z + BORDA) * s, v = ((D * X + E * Y + F) / z + BORDA) * s;
        if (u >= 0 && v >= 0 && u < fw && v < fh) { const p = 4 * ((v | 0) * fw + (u | 0)); R += px[p]; V += px[p + 1]; Z += px[p + 2]; n++; }
      }
      if (n) { o[k] = R / n; o[k + 1] = V / n; o[k + 2] = Z / n; o[k + 3] = n * 63.75; }
    }
    cs.putImageData(img, 0, 0);
  };
  const emFaixas = (kx, ky) => {
    const N = 48, P = (u, v) => { const z = m[6] * u + m[7] * v + 1; return [((m[0] * u + m[1] * v + m[2]) / z - x0) / kx, ((m[3] * u + m[4] * v + m[5]) / z - y0) / ky]; };
    cs.setTransform(1, 0, 0, 1, 0, 0); cs.clearRect(0, 0, saida.width, saida.height);
    for (let i = 0; i < N; i++) {
      const u = i * l / N, L = l / N, [ax, ay] = P(u, 0), [bx, by] = P(u + L, 0), [cx, cy] = P(u, a), f = fonte.s, larg = Math.min(L + 1.5, l + BORDA - u);
      cs.setTransform((bx - ax) / L, (by - ay) / L, (cx - ax) / a, (cy - ay) / a, ax, ay);
      cs.drawImage(fonte, (u + BORDA) * f, BORDA * f, larg * f, a * f, 0, 0, larg, a);
    }
    cs.setTransform(1, 0, 0, 1, 0, 0);
  };

  const alvo = (e) => {
    const c = saida.getBoundingClientRect(), X = x0 + (e.clientX - c.left) * bw / c.width, Y = y0 + (e.clientY - c.top) * bh / c.height, z = inv[6] * X + inv[7] * Y + inv[8];
    const u = (inv[0] * X + inv[1] * Y + inv[2]) / z * sx, v = (inv[3] * X + inv[4] * Y + inv[5]) / z * sy, r = el.getBoundingClientRect();
    return [...(el.querySelector(".tt-ok") || el).querySelectorAll("button:enabled")].reverse().find((b) => { const q = b.getBoundingClientRect(); return u >= q.left - r.left && u < q.right - r.left && v >= q.top - r.top && v < q.bottom - r.top; });
  };
  saida.onclick = (e) => alvo(e)?.click();
  saida.onpointermove = (e) => { saida.style.cursor = alvo(e) ? "pointer" : ""; };
  new MutationObserver(pedir).observe(el, { childList: true, subtree: true, characterData: true, attributes: true });
  el.addEventListener("load", pedir, true); el.addEventListener("focusin", pedir); el.addEventListener("focusout", pedir);
  document.fonts?.ready.then(pedir); document.fonts?.addEventListener?.("loadingdone", pedir);
  return { encaixar };
}
