import { test } from "node:test";
import assert from "node:assert/strict";
import { quoteMessage } from "./quote-message.ts";

const example = {
  business: "Cafeteria de teste",
  project: "Um novo site",
  idea: "Quero um menu com retirada.",
};

test("preserva o texto das visitas sem origem e com ideia opcional", () => {
  assert.equal(quoteMessage(example, ""),
    "Olá, AG LABS! Quero um orçamento para meu projeto.\n\nNegócio: Cafeteria de teste\n\nO que preciso: Um novo site\n\nSobre o projeto: Quero um menu com retirada.");
  assert.doesNotMatch(quoteMessage({ ...example, idea: "" }, ""), /Sobre o projeto/);
});

test("a indicação do blog vem de uma opção fixa e não copia o endereço", () => {
  const message = quoteMessage(example, "?origem=blog-sites&ref=nao-expor");
  assert.match(message, /Vim pelo blog da AG LABS/);
  assert.doesNotMatch(message, /nao-expor|origem|blog-sites/);
  assert.ok(message.endsWith(example.idea));
  assert.equal(decodeURIComponent(encodeURIComponent(message)), message);
});

test("valor desconhecido, vazio ou repetido segue o atendimento geral", () => {
  for (const search of [
    "?origem=outro", "?origem=", "?origem=blog-sites&origem=outro",
    "?origem=blog-sites&origem=blog-sites", "?origem=blog-sites%0Aoutra",
    "?ref=blog-sites", "?origem=blog-sites+nome", "?origem=nome%40example.invalid",
  ]) assert.equal(quoteMessage(example, search), quoteMessage(example, ""));
});
