# Marco 2 — Sistema de Avaliação Atitudinal

Implementação dos artefatos de **Componentes, Banco e Visualização**. O protótipo do Marco 1 passa a ler dados reais de um PostgreSQL (Supabase), renderiza no servidor com Server Components e é publicado na Vercel. O escopo continua centrado no estudante e é **somente leitura**: listagem e detalhe de estudantes.

**URL pública:** <https://tcd-marco2.vercel.app>

![Listagem de estudantes em produção](docs/screenshot-listagem.png)

## Integrantes da equipe

- Bernardo Pinho de Paula
- Daniel Alves Cruz
- Luiz Felipe Silveira Tomaz
- Pablo Zafirelli Soares

## Stack

Node 24 · Next.js 16 (App Router) · React 19 · TypeScript 7 · Tailwind CSS 4 · Supabase (PostgreSQL, `@supabase/ssr`) · CVA · Vercel (hospedagem).

## Pré-requisitos

- Node.js 24 e npm.
- Docker em execução (para o Supabase local).
- Contas no [Supabase](https://supabase.com) e na [Vercel](https://vercel.com) (somente para o deploy).

## Executar localmente

```bash
npm install
cp .env.example .env.local      # os valores padrão apontam para o Supabase local
npx supabase start              # sobe PostgreSQL, Studio etc.; copie a "Publishable key" exibida
npx supabase db reset           # aplica a migração e executa o seed
npm run dev
```

Abra <http://localhost:3000> (redireciona para `/students`). O Studio fica em <http://localhost:54323>.

Scripts úteis: `npm run build` (build de produção), `npm run typecheck` e `npm run types` (regenera `src/types/database.types.ts` a partir do banco local; rode sempre que o schema mudar).

## Deploy

O sistema está publicado na Vercel em <https://tcd-marco2.vercel.app>, lendo o projeto Supabase remoto (fora do ambiente local).

1. **Banco remoto:** crie um projeto no Supabase e execute `npx supabase link --project-ref <ref>` e `npx supabase db push` (aplica as migrações). O seed **não** é aplicado pelo `db push`: copie o conteúdo de `supabase/seeds/seed.sql` e execute no SQL Editor do projeto remoto.
2. **Vercel:** importe o repositório do GitHub em **Add New → Project** (ou rode `npx vercel link` e `npx vercel deploy --prod`). O Next.js é detectado automaticamente (build `npm run build`).
3. Em **Settings → Environment Variables**, cadastre para Production, Preview e Development:
   - `NEXT_PUBLIC_SUPABASE_URL` — URL do projeto remoto (Supabase → Settings → API).
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — chave publishable do projeto remoto.
4. Faça o deploy e teste a listagem, o detalhe e o botão de voltar na URL pública. Com o repositório conectado, cada push na `main` gera um novo deploy e cada pull request gera um deploy preview.

O projeto Supabase remoto usado em produção é o `tcd-marco2` (ref `unxrtqloyknneisbhkim`, região `us-west-2`); as chaves ficam apenas nas variáveis de ambiente da Vercel e no `.env.local` (não versionado).

## Estrutura de arquivos

- `src/app/layout.tsx`: layout raiz com `ThemeProvider`, script anti-FOUC, cabeçalho e `ThemeToggle`.
- `src/app/page.tsx`: redireciona `/` para `/students`.
- `src/app/not-found.tsx`: página 404 personalizada.
- `src/app/globals.css`: Tailwind 4 e design tokens (`@theme inline`), temas claro e escuro.
- `src/app/students/layout.tsx`: cabeçalho comum à listagem e ao detalhe.
- `src/app/students/(list)/page.tsx`: listagem (Server Component assíncrono).
- `src/app/students/(list)/loading.tsx`: esqueleto exibido enquanto o Supabase responde. Fica no route group `(list)` para não envolver o detalhe em streaming — assim `notFound()` no detalhe responde HTTP 404 de verdade.
- `src/app/students/error.tsx`: error boundary (Client Component) com botão de nova tentativa.
- `src/app/students/[studentId]/layout.tsx`: botão de voltar para a listagem.
- `src/app/students/[studentId]/page.tsx`: detalhe do estudante em `<dl>` (Server Component).
- `src/components/students/student-card.tsx`: cartão clicável com nome, matrícula e status.
- `src/components/students/status-badge.tsx`: selo de status com variantes CVA.
- `src/components/ui/button.tsx` e `text-field.tsx`: componentes com `variant` e `size` tipados (CVA).
- `src/components/theme/`: `ThemeProvider`, `ThemeToggle` e script anti-FOUC.
- `src/lib/supabase/client.ts`: cliente de navegador (`createBrowserClient`).
- `src/lib/supabase/server.ts`: cliente de servidor (`createServerClient`, `server-only`, cookies).
- `src/lib/data/index.ts`: `listStudents` e `getStudent`, mesmas assinaturas do Marco 1, agora consultando o Supabase.
- `src/lib/utils/cn.ts`: composição de classes sem conflito (`clsx` + `tailwind-merge`).
- `src/types/domain.ts`: tipos de domínio (fonte da verdade da aplicação).
- `src/types/database.types.ts`: tipos do schema no formato gerado pelo `supabase gen types`.
- `supabase/config.jsonc`: configuração do projeto local, gerada pelo `supabase init` da CLI 3.x (formato que substitui o `config.toml` das versões anteriores); o seed é lido de `supabase/seeds/`.
- `supabase/migrations/20261201172821_initial_schema.sql`: migração inicial com `pgcrypto`, CHECKs, `UNIQUE` e índices.
- `supabase/migrations/20261206120000_restrict_public_grants.sql`: revoga os privilégios de escrita que o Supabase concede por padrão a `anon`/`authenticated` e mantém apenas `SELECT`.
- `supabase/seeds/seed.sql`: 3 turmas e 15 estudantes fictícios (os 3 status representados).
- `docs/screenshot-listagem.png`: captura da listagem em produção.
- `public/uml.png` e `public/der.png`: diagramas do Marco 1 (fontes em `uml.mmd` e `der.mmd`).
- `plan.md`: plano de execução do marco (ordem dos capítulos, estrutura e verificação).
- `documentation/README.md`: comentários de pesquisa, dificuldades e soluções, e os elementos-chave da implementação.

## Decisões de modelagem

- **`classrooms` + `students`:** o DER do Marco 1 já modelava a turma como entidade própria, então ela virou tabela; `students.classroom_id` é FK com `ON DELETE RESTRICT` (apagar uma turma não deve apagar estudantes). Professores, categorias e avaliações ficam para os próximos marcos.
- **`id UUID DEFAULT gen_random_uuid()`:** identificadores não sequenciais; `pgcrypto` habilitado explicitamente para não depender da versão do PostgreSQL.
- **`registration UNIQUE` com CHECK de formato (`AAAA-NNNN`):** a matrícula identifica o estudante na escola e não pode se repetir.
- **`status` com CHECK (`active`, `inactive`, `transferred`):** espelha a união literal `StudentStatus` do TypeScript; o banco recusa qualquer outro valor.
- **`name` com CHECK de comprimento (3 a 120):** impede nomes vazios ou absurdos.
- **`created_at`/`updated_at TIMESTAMPTZ`:** instantes com fuso, convertidos para ISO 8601 na camada de dados.
- **Índices** em `students.classroom_id` (junção com turmas) e `students.name` (ordenação da listagem).
- **Sem RLS ainda:** o marco é somente leitura e os dados são fictícios; a leitura pública usa a chave publishable. Como o Supabase concede ALL por padrão em tabelas do schema `public`, a migração `20261206120000_restrict_public_grants.sql` revoga `INSERT`/`UPDATE`/`DELETE`/`TRUNCATE` de `anon` e `authenticated` e deixa apenas `SELECT`. As políticas de RLS virão no Capítulo 11, junto com a autenticação.
- **Camada de dados:** converte as linhas (snake_case) para o tipo `Student` (camelCase), lança erro quando a consulta falha (aciona o `error.tsx`) e devolve `null` para IDs inexistentes ou mal formados (aciona o 404).

## Decisões de design

- **Paleta:** mantém o estilo "editorial técnico" do Marco 1 (azul-marinho, ciano como sinal de estado, âmbar e vermelho para status), agora em tokens semânticos (`bg`, `panel`, `ink`, `muted`, `line`, `accent`, `warn`, `danger`). O JSX não usa cores literais nem espaçamentos arbitrários.
- **Espaçamento:** também tokenizado em `@theme` (`--spacing-gutter`, `--spacing-section`, `--spacing-card`), consumido por utilitários como `px-gutter`, `py-section` e `p-card`. A escala padrão do Tailwind continua valendo para os demais ajustes.
- **Tema:** claro e escuro, alternável via `data-theme` no `<html>`. A escolha fica no `localStorage`; sem escolha salva, segue a preferência do sistema. O script anti-FOUC aplica o tema antes da primeira pintura. As cores do tema claro foram ajustadas para contraste AA.
- **Acessibilidade:** todo elemento interativo tem `focus-visible` com contorno na cor de destaque; estados de carregamento e erro usam `role="status"` e `role="alert"`; animações respeitam `prefers-reduced-motion`.
- **Breakpoints:** 1 coluna no mobile (375 px), 2 a partir de `sm` (640 px) e 3 a partir de `lg` (1024 px); espaçamentos laterais crescem em `sm` e `lg`. Verificado em 375, 768 e 1280 px sem rolagem horizontal.

## Limitações conhecidas

Dados fictícios, sem autenticação, sem RLS, operações apenas de leitura — apenas para fins didáticos. Os dados do seed ficam visíveis publicamente. O `TextField` já está pronto, mas só será usado nos formulários dos próximos marcos.
