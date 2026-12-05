# Plano — Marco 2

## Objetivo

Transformar o protótipo mock do Marco 1 em uma aplicação que lê dados reais do PostgreSQL (Supabase), renderiza no servidor com Server Components e está publicada em URL pública. O escopo continua somente leitura: listagem e detalhe de estudantes.

## Abordagem

O trabalho segue a ordem dos capítulos 6, 8 e 9, para que cada falha tenha um lugar claro de diagnóstico:

1. **Interface base (Cap. 6):** rotas do App Router, layouts aninhados, `loading.tsx`, `error.tsx`, `not-found.tsx`, listagem e detalhe ainda apoiados na camada de dados.
2. **Banco (Cap. 8):** Supabase local via CLI, migração com `pgcrypto`, CHECKs, `UNIQUE` na matrícula e índices; seed com 15 estudantes cobrindo os três status.
3. **Dados reais (Cap. 9):** clientes browser e server, tipos gerados do schema, camada de dados trocada sem mudar as assinaturas e páginas convertidas em Server Components assíncronos.
4. **Estilo (Cap. 5):** tokens, `cn()`, variantes CVA, tema claro/escuro com anti-FOUC e layout responsivo.
5. **Entrega:** build de produção, deploy na Netlify com as variáveis do Supabase remoto e README operacional.

## Estrutura

- `src/app/`: rotas, layouts, estados especiais e `globals.css` com os tokens.
- `src/components/`: apresentação (`students/`), UI com CVA (`ui/`) e tema (`theme/`).
- `src/lib/`: clientes Supabase (`supabase/`), camada de dados (`data/`) e utilitários (`utils/`).
- `src/types/`: domínio (`domain.ts`) e schema gerado (`database.types.ts`).
- `supabase/`: migrações versionadas e seed de demonstração.
- `public/`: diagramas UML e DER exportados do Marco 1.

## Design

Mantém o estilo "editorial técnico" do Marco 1: azul-marinho, ciano como sinal de estado, âmbar e vermelho para status. As cores viram tokens semânticos (`bg`, `panel`, `ink`, `muted`, `line`, `accent`, `warn`, `danger`) e o espaçamento usa a escala de tokens do Tailwind, sem valores arbitrários no JSX. O tema claro/escuro é alternável via `data-theme`, com script anti-FOUC. A listagem vai de 1 coluna no mobile a 3 no desktop.

## Verificação

- `npm run typecheck` sem erros.
- `npm run build` sem erros.
- Navegar da listagem ao detalhe e voltar.
- Desligar o Supabase local e confirmar que o `error.tsx` aparece e o botão de nova tentativa recupera a tela.
- Conferir a URL pública e o README em um clone limpo.
