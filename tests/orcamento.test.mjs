// Node 24 • node --test tests/orcamento.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { chatUrl, services, vehicles, whatsappUrl } from "../lib/catalog.ts";

const titulos = {
  comfort: "Lavagem Comfort",
  sport: "Lavagem Sport",
  sportplus: "Lavagem Sportplus",
  detalhamento: "Detalhamento",
  polimento: "Polimento",
  motos: "Estética de motos",
};
const tipos = ["Carro", "SUV ou picape", "Moto"];

const pacotes = {
  comfort: {
    price: "R$ 80,00",
    features: ["Lavagem externa", "Aspiração do veículo"],
  },
  sport: {
    price: "A partir de R$ 119,90",
    features: [
      "Tudo da Comfort",
      "Revitalização de plásticos internos e externos",
      "Aplicação de cera",
      "Selante de pneu",
      "Hidratação de couro",
    ],
  },
  sportplus: {
    price: "A partir de R$ 159,90",
    features: [
      "Tudo da Sport",
      "Descontaminação de vidros",
      "Cristalização dos vidros",
      "Descontaminação de pintura",
      "Aplicação de cera premium",
    ],
  },
};

for (const [id, esperado] of Object.entries(pacotes)) {
  test(`Preço e itens da tabela • ${titulos[id]}`, () => {
    const { price, features } = services.find(item => item.id === id);
    assert.deepEqual({ price, features }, esperado);
  });
}

test("Catálogo apresenta todas as opções uma única vez", () => {
  assert.deepEqual(services.map(({ id }) => id).sort(), Object.keys(titulos).sort());
  assert.deepEqual([...vehicles].sort(), [...tipos].sort());
  for (const { id, title, description, price, features } of services) {
    assert.equal(title, titulos[id]);
    assert.match(description, /\S/);
    assert.ok(Array.isArray(features));
    if (!(id in pacotes)) assert.equal(price, "Sob consulta");
  }
});

for (const [service, titulo] of Object.entries(titulos)) {
  for (const vehicle of tipos) {
    if ((service === "motos") !== (vehicle === "Moto")) {
      test(`Recusa combinação incompatível • ${titulo} e ${vehicle}`, () => {
        assert.throws(() => whatsappUrl(service, vehicle), RangeError);
      });
      continue;
    }
    test(`Prepara orçamento • ${titulo} e ${vehicle}`, () => {
      const link = new URL(whatsappUrl(service, vehicle));
      assert.equal(link.origin + link.pathname, "https://wa.me/5579999575737");
      assert.equal(link.hash, "");
      assert.deepEqual([...link.searchParams.keys()], ["text"]);
      assert.equal(link.searchParams.get("text"), [
        "Olá, RDS! Gostaria de solicitar um orçamento.",
        `Serviço: ${titulo}`,
        `Veículo: ${vehicle}`,
        "Podem confirmar o valor e os horários disponíveis para atendimento em Aracaju?",
      ].join("\n"));
    });
  }
}

for (const [caso, service, vehicle] of [
  ["serviço vazio", "", "Carro"],
  ["veículo vazio", "comfort", ""],
  ["categoria antiga de lavagem", "lavagem", "Carro"],
  ["erro no serviço", "comfor", "Carro"],
  ["erro no veículo", "comfort", "Caro"],
]) {
  test(`Recusa pedido • ${caso}`, () => {
    assert.throws(() => whatsappUrl(service, vehicle), RangeError);
  });
}

test("Links gerais do WhatsApp levam a mensagem completa", () => {
  const link = new URL(chatUrl("Olá, RDS! Tudo bem? 100% & mais"));
  assert.equal(link.origin + link.pathname, "https://wa.me/5579999575737");
  assert.equal(link.searchParams.get("text"), "Olá, RDS! Tudo bem? 100% & mais");
});

test("Bairro é opcional e entra limpo na mensagem", () => {
  const texto = (...bairro) => new URL(whatsappUrl("sport", "Carro", ...bairro)).searchParams.get("text");
  assert.equal(texto("   "), texto());
  assert.match(texto("  Treze \n de   Julho "), /\nBairro: Treze de Julho\n/);
});

test("Modelo é opcional e entra limpo, entre o veículo e o bairro", () => {
  const texto = (...extras) => new URL(whatsappUrl("sport", "Carro", ...extras)).searchParams.get("text");
  assert.equal(texto("", "   "), texto());
  assert.match(texto("Atalaia", "  Onix \n  2022 "), /\nVeículo: Carro\nModelo: Onix 2022\nBairro: Atalaia\n/);
});
