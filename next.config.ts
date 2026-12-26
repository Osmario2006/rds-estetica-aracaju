import type { NextConfig } from "next";

// O GitHub Pages publica o site em osmario2006.github.io/rds-estetica-aracaju.
// Com um domínio próprio, use "" aqui e ajuste também as fontes em app/globals.css.
const basePath = "/rds-estetica-aracaju";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default config;
