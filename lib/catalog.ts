export const phone = "5579999575737";
export const instagram = "https://www.instagram.com/garage.rds79/";

/** Link do WhatsApp da RDS com a mensagem já escrita. */
export const chatUrl = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export const services = [
  {
    id: "comfort",
    title: "Lavagem Comfort",
    description: "Lavagem por fora e aspiração por dentro para manter o carro limpo no dia a dia.",
    price: "R$ 80,00",
    features: ["Lavagem externa", "Aspiração do veículo"],
  },
  {
    id: "sport",
    title: "Lavagem Sport",
    description: "Além da lavagem, a Sport inclui cera na pintura e cuidados com plásticos, pneus e couro.",
    price: "A partir de R$ 119,90",
    features: [
      "Tudo da Comfort",
      "Revitalização de plásticos internos e externos",
      "Aplicação de cera",
      "Selante de pneu",
      "Hidratação de couro",
    ],
  },
  {
    id: "sportplus",
    title: "Lavagem Sportplus",
    description: "O pacote mais completo combina a Sport com tratamento dos vidros e da pintura e cera premium.",
    price: "A partir de R$ 159,90",
    features: [
      "Tudo da Sport",
      "Descontaminação de vidros",
      "Cristalização dos vidros",
      "Descontaminação de pintura",
      "Aplicação de cera premium",
    ],
  },
  {
    id: "detalhamento",
    title: "Detalhamento",
    description: "Uma limpeza minuciosa que alcança cantos, frestas e acabamentos do veículo.",
    price: "Sob consulta",
    features: [],
  },
  {
    id: "polimento",
    title: "Polimento",
    description: "Suavize marcas superficiais e realce a cor e o reflexo da pintura.",
    price: "Sob consulta",
    features: [],
  },
  {
    id: "motos",
    title: "Estética de motos",
    description: "Limpeza cuidadosa das rodas, carenagens e demais detalhes da sua moto.",
    price: "Sob consulta",
    features: [],
  },
];

export const vehicles = ["Carro", "SUV ou picape", "Moto"];

export function whatsappUrl(service: string, vehicle: string, neighborhood = "", model = ""): string {
  const item = services.find(({ id }) => id === service);
  if (!item || !vehicles.includes(vehicle) || (service === "motos") !== (vehicle === "Moto")) {
    throw new RangeError("Escolha um serviço compatível com o veículo.");
  }

  // Aceita o texto como a pessoa digitar: tira espaços sobrando e quebras de linha.
  const limpar = (texto: string) => texto.replace(/\s+/g, " ").trim().slice(0, 60);
  const bairro = limpar(neighborhood);
  const modelo = limpar(model);

  const message = [
    "Olá, RDS! Gostaria de solicitar um orçamento.",
    `Serviço: ${item.title}`,
    `Veículo: ${vehicle}`,
    ...(modelo ? [`Modelo: ${modelo}`] : []),
    ...(bairro ? [`Bairro: ${bairro}`] : []),
    "Podem confirmar o valor e os horários disponíveis para atendimento em Aracaju?",
  ].join("\n");
  return chatUrl(message);
}
