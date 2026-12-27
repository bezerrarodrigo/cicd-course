# Regras do projeto

## Comandos

- Node.js: use a versao definida em `.nvmrc` (Node 24).
- Instalar dependencias: `npm ci`
- Servidor em desenvolvimento: `npm run dev`
- Servidor compilado: `npm run build` e depois `npm start`
- Verificacao completa local: `npm run lint && npm run typecheck && npm test && npm run build`
- Apenas lint: `npm run lint`
- Apenas verificacao de tipos: `npm run typecheck`
- Todos os testes uma vez: `npm test`
- Testes em modo watch: `npm run test:watch`
- Um arquivo de testes: `npm test -- tests/api.test.ts` ou `npm test -- tests/quotes.test.ts`
- Um teste pelo nome: `npm test -- -t "returns a list of quotes"`

O CI em `.github/workflows/ci.yaml` executa lint, typecheck, testes e build em pushes e pull requests para `main`. Nos testes de CI, `WELCOME_MESSAGE` deve estar configurado como uma variable do repositorio para manter a resposta de `/` previsivel.

## Arquitetura

Este projeto e uma API Express em TypeScript para uma lista de quotes mantida em memoria.

- `src/app.ts`: cria e exporta a aplicacao Express, define todas as rotas e nao inicia um listener.
- `src/server.ts`: usa a aplicacao exportada por `src/app.ts`, inicia o listener na porta `PORT` ou em `4000` e informa a URL no console.
- `src/quotes.ts`: define o tipo `Quote`, os dados iniciais e a funcao `filterQuotes`.
- `tests/api.test.ts`: testes HTTP de integracao usando Supertest sobre a aplicacao exportada.
- `tests/quotes.test.ts`: testes unitarios da funcao de filtro.
- `dist/`: saida de compilacao ignorada pelo Git.

Os endpoints existentes sao `/`, `/api/quotes`, `/api/quotes?category=<categoria>` e `/api/quotes/:id`.

## Convencoes do codigo

- Mantenha a aplicacao importavel sem ouvir uma porta em `src/app.ts`; o listener pertence a `src/server.ts`.
- Use imports locais no padrao ESM com extensao `.js`, por exemplo `./app.js`, mesmo quando o arquivo fonte e `.ts`. Isso permite que o build use NodeNext sem alterar os imports.
- Mantenha os dados e tipos do dominio em `src/quotes.ts`; a API em `src/app.ts` deve consumir os helpers existentes em vez de duplicar a filtragem.
- Preserve o typecheck estrito de TypeScript e a configuracao NodeNext.
- Teste rotas diretamente com Supertest e a aplicacao exportada. Use Vitest para `describe`, `it` e `expect`.
- Configure variaveis locais por `.env` para o modo `dev` e pelo ambiente do processo em CI/deploy; `.env`, `.env.*` e artefatos locais sao ignorados pelo Git.
