{
  const zap = `https://wa.me/5564993259857?text=${encodeURIComponent("Olá! Preciso de ajuda com o sistema para restaurantes.")}`;
  document.querySelectorAll("[data-zap]").forEach((a) => { a.href = zap; });

  // O link de uma resposta abre a resposta, também com a página já aberta.
  const abrir = () => {
    const alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (alvo?.tagName === "DETAILS") { alvo.open = true; alvo.scrollIntoView(); }
  };
  addEventListener("hashchange", abrir);
  abrir();

  // Busca: todas as palavras precisam aparecer na pergunta ou na resposta, sem ligar para acento.
  const simples = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const respostas = [...document.querySelectorAll(".a-grupos details")].map((d) => [d, simples(d.textContent)]);
  const grupos = document.querySelectorAll(".a-grupos>section");
  const form = document.querySelector(".a-busca");
  const campo = document.getElementById("busca");
  const achados = document.getElementById("achados");
  const vazias = new Set(["a", "o", "as", "os", "de", "do", "da", "e", "em", "no", "na", "um", "uma", "como", "que", "faco", "para"]);
  const buscar = () => {
    const palavras = simples(campo.value).split(/[^a-z0-9]+/).filter((p) => p && !vazias.has(p));
    let total = 0;
    respostas.forEach(([d, texto]) => { d.hidden = !palavras.every((p) => texto.includes(p)); if (!d.hidden) total++; });
    grupos.forEach((g) => { g.hidden = !g.querySelector("details:not([hidden])"); });
    if (total === 1 && palavras.length) respostas.find(([d]) => !d.hidden)[0].open = true;
    achados.textContent = !palavras.length ? "" : total ? `${total} ${total === 1 ? "resposta" : "respostas"} abaixo` : "Nenhuma resposta com essas palavras. Tente outra ou fale com a gente no WhatsApp.";
  };
  campo.addEventListener("input", buscar);
  document.querySelector(".a-menu").addEventListener("click", () => { campo.value = ""; buscar(); });
  form.addEventListener("submit", (e) => { e.preventDefault(); document.querySelector(".a-corpo").scrollIntoView(); });
  form.hidden = false;
}
