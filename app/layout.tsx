import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import "./globals.css";

const site = "https://osmario2006.github.io/rds-estetica-aracaju/";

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
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><head>
    <meta httpEquiv="Content-Security-Policy" content="base-uri 'self'; object-src 'none'; form-action 'self'; script-src-attr 'none'"/>
    <link rel="preload" href={asset("/fonts/BebasNeue_400Regular.woff")} as="font" type="font/woff" crossOrigin="anonymous"/>
  </head><body>{children}</body></html>;
}
