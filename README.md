# RDS Estética Automotiva

[Site da RDS](https://rds-estetica-aracaju.lushvole2048.chatgpt.site) · [Instagram](https://www.instagram.com/garage.rds79/)

Site de estética automotiva a domicílio em Aracaju, SE. Inclui comparação dos pacotes Comfort, Sport e Sportplus, catálogo de serviços, carrossel e simulação de lavagem controlada pela rolagem. As imagens de veículos são ilustrativas.

## Executar localmente

Use Node.js 24 e npm.

```sh
npm ci
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). Para testar e executar em produção, use os comandos abaixo.

```sh
npm test
npm run build
npm start
```

## Manutenção

- O catálogo e a montagem da mensagem ficam em `lib/catalog.ts`. Ao atualizar preços, revise também as perguntas frequentes em `app/page.tsx` e os testes em `tests/orcamento.test.mjs`.
- A rota `GET /api/orcamento` valida o serviço e o veículo. O visitante revisa e envia a mensagem no WhatsApp. A equipe confirma a reserva na conversa.
- O código usa Next.js, React e TypeScript. A aplicação precisa de um servidor compatível com as rotas do Next.js. A publicação do site no link acima é independente deste repositório.
- As licenças das fontes estão em `public/fonts`.
