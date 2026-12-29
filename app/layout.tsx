import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import { business, site } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  title: "RDS Estética Automotiva | Lavagem a domicílio em Aracaju",
  description: "Lavagem automotiva, detalhamento, polimento e cuidados para motos em Aracaju, SE. Escolha seu serviço e peça um orçamento pelo WhatsApp da RDS.",
  icons: { icon: asset("/favicon.svg") },
  alternates: { canonical: site },
  referrer: "same-origin",
  openGraph: {
    title: "RDS Estética Automotiva | Aracaju",
    description: "Cuidado para seu carro ou moto no local que você escolher em Aracaju.",
    locale: "pt_BR", type: "website", url: site,
    images: [{ url: site + "compartilhar.jpg", width: 1200, height: 630, alt: "RDS Estética Automotiva. Lavagem a domicílio em Aracaju" }],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><head>
    <meta httpEquiv="Content-Security-Policy" content="base-uri 'self'; object-src 'none'; form-action 'self'; script-src-attr 'none'"/>
    <link rel="preload" href={asset("/fonts/BebasNeue_400Regular.woff")} as="font" type="font/woff" crossOrigin="anonymous"/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replaceAll("<", "\\u003c") }}/>
  </head><body>{children}</body></html>;
}
