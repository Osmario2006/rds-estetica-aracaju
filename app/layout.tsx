import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RDS Estética Automotiva | Lavagem a domicílio em Aracaju",
  description: "Lavagem automotiva, detalhamento, polimento e cuidados para motos em Aracaju, SE. Escolha seu serviço e peça um orçamento pelo WhatsApp da RDS.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "RDS Estética Automotiva | Aracaju",
    description: "Cuidado para seu carro ou moto no local que você escolher em Aracaju.",
    locale: "pt_BR", type: "website",
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><head>
    <link rel="preload" href="/fonts/BebasNeue_400Regular.woff" as="font" type="font/woff" crossOrigin="anonymous"/>
  </head><body>{children}</body></html>;
}
