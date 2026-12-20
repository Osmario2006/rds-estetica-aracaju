// Node 24 • node --test tests/orcamento.test.mjs
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { services, vehicles, whatsappUrl } from "../lib/catalog.ts";

// Resolve o alias do projeto sem iniciar o servidor ou alterar o código testado.
const hooks = registerHooks({
  resolve(name, context, next) {
    if (name === "@/lib/catalog") {
      return { shortCircuit: true, url: new URL("../lib/catalog.ts", import.meta.url).href };
    }
    return next(name, context);
  },
});
const { GET } = await import("../app/api/orcamento/route.ts");
hooks.deregister();

async function consultar(query, status) {
  const request = new Request(`https://rds.invalid/api/orcamento?${new URLSearchParams(query)}`);
  const response = await GET(request);
  assert.equal(response.status, status);
  assert.match(response.headers.get("content-type"), /^application\/json\b/);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  const result = await response.json();
  if (status === 400) {
    assert.deepEqual(Object.keys(result), ["error"]);
    assert.match(result.error, /\S/);
  }
  return result;
}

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
      test(`Recusa combinação incompatível • ${titulo} e ${vehicle}`, async () => {
        assert.throws(() => whatsappUrl(service, vehicle), RangeError);
        await consultar({ service, vehicle }, 400);
      });
      continue;
    }
    test(`Prepara orçamento • ${titulo} e ${vehicle}`, async () => {
      const data = await consultar({ service, vehicle }, 200);
      assert.deepEqual(data, { url: whatsappUrl(service, vehicle) });
      const link = new URL(data.url);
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

for (const [caso, query] of [
  ["sem parâmetros", ""],
  ["serviço ausente", "vehicle=Carro"],
  ["veículo ausente", "service=comfort"],
  ["serviço vazio", "service=&vehicle=Carro"],
  ["veículo vazio", "service=comfort&vehicle="],
  ["serviço repetido", "service=comfort&service=comfort&vehicle=Carro"],
  ["veículos diferentes", "service=comfort&vehicle=Carro&vehicle=Moto"],
  ["chave extra", "service=comfort&vehicle=Carro&tipo=moto"],
  ["categoria antiga de lavagem", "service=lavagem&vehicle=Carro"],
  ["erro no serviço", "service=comfor&vehicle=Carro"],
  ["erro no veículo", "service=comfort&vehicle=Caro"],
]) {
  test(`Recusa pedido • ${caso}`, async () => { await consultar(query, 400); });
}
