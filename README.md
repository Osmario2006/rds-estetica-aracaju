# RDS Estética Automotiva

[Site da RDS](https://osmario2006.github.io/rds-estetica-aracaju/) · [Instagram](https://www.instagram.com/garage.rds79/)

Site de estética automotiva a domicílio em Aracaju, SE. Inclui comparação dos pacotes Comfort, Sport e Sportplus, catálogo de serviços, carrossel e simulação de lavagem controlada pela rolagem. As imagens de veículos são ilustrativas.

## Executar localmente

Use Node.js 24 e npm.

```sh
npm ci
npm run dev
```

Acesse [localhost:3000/rds-estetica-aracaju](http://localhost:3000/rds-estetica-aracaju/). Para testar e gerar a versão publicada na pasta `out`, use os comandos abaixo.

```sh
npm test
npm run build
```

## Manutenção

- O catálogo e a montagem da mensagem ficam em `lib/catalog.ts`. Ao atualizar preços, revise também as perguntas frequentes em `app/page.tsx` e os testes em `tests/orcamento.test.mjs`.
- Os dados do negócio lidos pelo Google ficam em `lib/schema.ts`. A imagem do link no WhatsApp é `public/compartilhar.jpg`.
- As fotos `-celular.webp` são recortes das originais. Ao trocar uma foto, refaça o recorte com o mesmo nome.
- O visitante revisa e envia a mensagem no WhatsApp. A equipe confirma a reserva na conversa.
- O código usa Next.js, React e TypeScript e gera um site estático, sem servidor.
- Cada envio para a branch `main` testa e publica o site no GitHub Pages (`.github/workflows/pages.yml`).
- O caminho `/rds-estetica-aracaju` fica em `next.config.ts` e nas fontes de `app/globals.css`. Para usar um domínio próprio, altere os dois e o endereço em `app/layout.tsx`.
- As licenças das fontes estão em `public/fonts`.
