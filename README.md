# Fernando Nery Advogacia

Site institucional em Next.js (App Router), React, TypeScript e Tailwind CSS 4. Requer Node.js 20.9 ou superior.

## Executar

```sh
npm install
npm run dev
```

Abra http://localhost:3000. Para produção: `npm run build` e `npm start`.

## Arquitetura

- `src/domain`: contratos e entidades sem dependência de frameworks.
- `src/application`: casos de uso puros, incluindo geração do contato WhatsApp.
- `src/lib/office.ts`: configuração institucional centralizada e fachada pública dos casos de uso. Personalize os dados verificados aqui.
- `src/presentation/components/atoms`: Button e Accordion.
- `src/presentation/components/molecules`: marca e botão compartilhado de WhatsApp.
- `src/presentation/components/organisms`: cabeçalho, rodapé e FAQ.
- `src/presentation/components/templates`: composição das páginas.
- `src/app`: rotas, metadados, layout e estilos globais com tokens Tailwind.

As dependências apontam para dentro: domínio não conhece aplicação ou apresentação; aplicação não importa React/Next.js. Como o conteúdo é local, não há repositórios ou adaptadores de infraestrutura artificiais. Componentes interativos delimitam as fronteiras client; páginas e templates usam Server Components.

A página inicial mantém navegação por âncoras; a privacidade está em /privacidade. Campos profissionais pendentes devem ser preenchidos com informações verificadas antes da publicação.

## Verificação

`npm run typecheck`, `npm run lint`, `npm test` e `npm run build`. O Vite é usado apenas internamente pelo Vitest para testes, nunca como servidor ou build da aplicação.
