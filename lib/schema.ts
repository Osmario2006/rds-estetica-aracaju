import { instagram, phone, services } from "./catalog";

export const site = "https://osmario2006.github.io/rds-estetica-aracaju/";

function offer({ title, description, price }: (typeof services)[number]) {
  const value = price.match(/R\$ ([\d.]+,\d{2})/)?.[1].replaceAll(".", "").replace(",", ".");
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: title, description },
    ...(value && {
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "BRL",
        [price.startsWith("A partir") ? "minPrice" : "price"]: value,
      },
    }),
  };
}

/** Dados do negócio para o Google. Inclua endereço e horário aqui quando a RDS confirmar. */
export const business = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  "@id": `${site}#rds`,
  name: "RDS Estética Automotiva",
  description: "Lavagem, detalhamento e polimento de carros e motos com atendimento a domicílio em Aracaju, SE.",
  url: site,
  telephone: `+${phone}`,
  image: `${site}compartilhar.jpg`,
  sameAs: [instagram],
  address: { "@type": "PostalAddress", addressLocality: "Aracaju", addressRegion: "SE", addressCountry: "BR" },
  areaServed: { "@type": "City", name: "Aracaju" },
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Serviços", itemListElement: services.map(offer) },
};
