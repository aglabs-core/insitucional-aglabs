{
  const $ = (id) => document.getElementById(id);
  const zap = (t) => `https://wa.me/5564993259857?text=${encodeURIComponent(t)}`;
  document.querySelectorAll("[data-zap]").forEach((a) => { a.href = zap(a.dataset.zap); });

  // Cenas: a imagem cobre a seção com o equipamento em um ponto fixo, e a tela viva acompanha os cantos.
  const estreito = matchMedia("(max-width:820px)");
  const encaixar = (caixa, tela, l, a, cena, foco, onde, zoomCel) => {
    const pai = caixa.parentElement, m = estreito.matches && zoomCel === 0;
    let W, H, x = 0, y = 0;
    if (m) { W = pai.clientWidth; H = W / cena.r; caixa.style.cssText = ""; }
    else {
      if (!estreito.matches) caixa.style.cssText = "";
      const larg = pai.clientWidth, alt = estreito.matches ? larg * .82 : caixa.clientHeight;
      W = Math.max(larg * (estreito.matches ? zoomCel : 1), alt * cena.r); H = W / cena.r;
      x = Math.min(0, Math.max(larg - W, larg * (estreito.matches ? .5 : onde) - foco[0] * W)); y = Math.min(0, Math.max(alt - H, alt * .5 - foco[1] * H));
      if (estreito.matches) { caixa.style.cssText = `width:${larg}px;height:${alt}px`; } else caixa.style.cssText = "";
      const img = caixa.querySelector(":scope>picture img,:scope>img"); img.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${W}px;height:${H}px`;
    }
    if (m) caixa.querySelector("picture img").style.cssText = "";
    projetar(tela, l, a, cena.c.map(([u, v]) => [u + x / W, v + y / H]), W, H);
    caixa.classList.add("pronta");
  };
  const ajustar = () => {
    encaixar($("cena-hero"), $("totem"), 540, 960, estreito.matches ? CENAS.herom : CENAS.hero, [.73, .45], .745, 0);
    encaixar($("cena-marca"), $("abertura"), 960, 600, CENAS.perto, CENAS.foco, .725, 2.05);
  };

  const totem = criarTotem($("totem"), (p) => { pedido = { ...p, pronto: false }; fluxo(); });
  document.querySelector(".troca").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    totem.abrir(b.dataset.tipo);
    document.querySelectorAll(".troca button").forEach((o) => o.setAttribute("aria-pressed", o === b));
  };
  new ResizeObserver(ajustar).observe(document.body); addEventListener("resize", ajustar); ajustar();

  // O mesmo pedido na cozinha, na senha e no caixa.
  let pedido = { numero: 37, itens: [[1, "Bacon em dobro", 36], [1, "Refrigerante", 8]], total: 44, pronto: false };
  const fluxo = () => {
    const { numero: n, itens, total, pronto } = pedido;
    $("c-num").textContent = $("r-num").textContent = n;
    $("c-itens").innerHTML = itens.map(([q, nome]) => `<li><b>${q}×</b>${nome}</li>`).join("");
    document.querySelector(".comanda").classList.toggle("pronta", pronto);
    $("c-pronto").textContent = pronto ? "Voltar para o preparo" : "Marcar como pronto";
    $("s-prep").innerHTML = [n - 4, n - 3, n - 2, ...(pronto ? [] : [n])].map((v) => `<span>${v}</span>`).join("");
    $("s-pronto").innerHTML = pronto ? `<b>${n}</b><span>${n - 1}</span><span>${n - 5}</span>` : `<b>${n - 1}</b><span>${n - 5}</span><span>${n - 6}</span>`;
    $("senha").classList.toggle("chamou", pronto);
    const nota = Math.ceil((total + 1) / 50) * 50;
    $("r-itens").innerHTML = itens.map(([q, nome, v]) => `<div><dt>${q}× ${nome}</dt><dd>${reais(v)}</dd></div>`).join("") + `<div class="tot"><dt>Total</dt><dd>${reais(total)}</dd></div><div><dt>Dinheiro</dt><dd>${reais(nota)}</dd></div><div class="tro"><dt>Troco</dt><dd>${reais(nota - total)}</dd></div>`;
  };
  $("c-pronto").onclick = () => { pedido.pronto = !pedido.pronto; fluxo(); };
  fluxo();

  // Atendimento na mesa: o celular do cliente e o do garçom lançam na mesma conta.
  const MESA = [["Duplo cheddar", 34, "b-duplo", "c"], ["Anéis de cebola", 22, "b-aneis", "c"], ["Refrigerante", 8, "b-refri", "c"], ["Bacon em dobro", 36, "b-bacon", "g"], ["Milk-shake", 19, "b-milkshake", "g"]];
  const qtd = [1, 1, 0, 0, 1]; let pessoas = 1;
  const mesa = () => {
    const total = MESA.reduce((t, [, v], i) => t + v * qtd[i], 0);
    MESA.forEach((_, i) => { const b = document.querySelector(`[data-mesa="${i}"]`); b.classList.toggle("tem", qtd[i] > 0); b.querySelector("i").textContent = qtd[i] || "+"; });
    $("m-itens").innerHTML = MESA.map(([n, v, , de], i) => qtd[i] ? `<div><dt>${qtd[i]}× ${n} <small>${de === "c" ? "QR code" : "garçom"}</small></dt><dd>${reais(v * qtd[i])}</dd></div>` : "").join("") + `<div class="tot"><dt>Total</dt><dd>${reais(total)}</dd></div>`;
    document.querySelectorAll(".dividir button").forEach((b) => b.setAttribute("aria-pressed", +b.textContent === pessoas));
    $("m-cada").textContent = pessoas === 1 ? `Cobrar ${reais(total)}` : `Cada um paga ${reais(Math.ceil(total * 100 / pessoas) / 100)}`;
  };
  for (const [id, de] of [["f-cliente", "c"], ["f-garcom", "g"]]) {
    const lista = document.querySelector(`#${id} .f-itens`);
    lista.innerHTML = MESA.map(([n, v, f, d], i) => d === de ? `<button type="button" data-mesa="${i}" aria-label="Pedir ${n}, ${reais(v)}"><img loading="lazy" src="/autoatendimento/img/${f}.webp" alt=""><span>${n}<small>${reais(v)}</small></span><i></i></button>` : "").join("");
    lista.onclick = (e) => { const b = e.target.closest("button"); if (b) { const i = +b.dataset.mesa; qtd[i] = qtd[i] % 9 + 1; mesa(); } };
  }
  const aviso = (t) => { const a = $("m-aviso"); a.classList.toggle("toca", !!t); a.firstElementChild.textContent = t || "Sem avisos das mesas"; a.lastElementChild.hidden = !t; };
  document.querySelector(".f-chamar").onclick = (e) => { const b = e.target.closest("button"); if (b) aviso(b.dataset.aviso); };
  $("m-aviso").lastElementChild.onclick = () => aviso("");
  document.querySelector(".dividir").onclick = (e) => { const b = e.target.closest("button"); if (b) { pessoas = +b.textContent; mesa(); } };
  mesa();

  const trilho = $("trilho"), figs = [...trilho.children];
  const vai = (d) => { const ini = trilho.scrollLeft, x = (f) => f.offsetLeft - figs[0].offsetLeft; const i = figs.reduce((m, f, k) => Math.abs(x(f) - ini) < Math.abs(x(figs[m]) - ini) ? k : m, 0); trilho.scrollTo({ left: x(figs[Math.min(figs.length - 1, Math.max(0, i + d))]) }); };
  document.querySelector(".setas").onclick = (e) => { const b = e.target.closest("button"); if (b) vai(+b.dataset.vai); };
  trilho.onkeydown = (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); vai(e.key === "ArrowRight" ? 1 : -1); } };

  const CORES = [["Vermelho", "#d5121b"], ["Laranja", "#d24a00"], ["Verde", "#0b5c3f"], ["Azul", "#143f8f"], ["Roxo", "#5a2475"], ["Preto", "#1c1512"]];
  $("cores").innerHTML = CORES.map(([n, c]) => `<button type="button" aria-label="${n}" data-cor="${c}" style="background:${c}"></button>`).join("");
  const cor = (v) => { $("abertura").style.setProperty("--cor", v); [...$("cores").children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.cor === v)); };
  $("cores").onclick = (e) => { const b = e.target.closest("button"); if (b) cor(b.dataset.cor); };
  const loja = () => { const n = $("nome-loja").value.trim(); $("p-nome").textContent = n || "Seu restaurante"; $("zap-marca").href = zap(n && n !== "Fornada Burger" ? `Olá! Quero o autoatendimento com a marca do meu restaurante: ${n}.` : "Olá! Quero o autoatendimento com a marca do meu restaurante."); };
  $("nome-loja").addEventListener("input", loja);
  loja(); cor(CORES[0][1]);
}
