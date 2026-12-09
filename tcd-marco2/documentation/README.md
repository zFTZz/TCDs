# Pesquisa e Conclusões

O Marco 2 deixou de usar dados em memória e passou a ler do Supabase, sem mexer no visual entregue no Marco 1. A pesquisa se concentrou em três frentes: montar o design system sem duplicar regras de tema, modelar o banco com as restrições que o DER já indicava e publicar o conjunto (Next.js + Supabase) fora do ambiente local.

No design system, mantive a paleta "editorial técnico" do Marco 1 e transformei cada cor em variável de CSS com nome semântico (`--bg`, `--panel`, `--ink`, `--muted`, `--line`, `--accent`, `--warn`, `--danger`). O Tailwind 4 lê essas variáveis por `@theme inline`, então o JSX usa apenas utilitários como `bg-panel` e `text-muted`; não há cor hexadecimal nos componentes. O tema claro e o escuro trocam somente o bloco de variáveis sob `[data-theme]`, sem duplicar utilitários. O mesmo vale para espaçamento (`--spacing-gutter`, `--spacing-section`, `--spacing-card`), tipografia (`--text-display` com `clamp`) e raios (`--radius-control`, `--radius-card`). A consequência prática é que ajustar contraste ou espaçamento é editar um token, não caçar valores espalhados pelo código.

Na acessibilidade, verifiquei os requisitos da WCAG 2.2 com um script que calcula a razão de contraste de cada par de cores nos dois temas. O texto padrão precisa de 4,5:1 e componentes de interface, 3:1 (1.4.11). Todos os pares passaram; o menor ficou em 5,05:1. Os selos de status ("Ativo", "Inativo", "Transferido") nunca dependem só da cor: cada um tem o rótulo textual, então quem não distingue as cores lê a mesma informação. O foco visível é um contorno de 2 px na cor de destaque, com 2 px de afastamento. Os alvos de toque têm no mínimo 36 px de altura, acima do mínimo de 24 px da AA. As transições do cartão são desligadas quando o sistema pede `prefers-reduced-motion`.

No banco, o DER do Marco 1 já modelava a turma como entidade própria, então `classrooms` virou tabela e `students.classroom_id` virou chave estrangeira com `ON DELETE RESTRICT`: apagar uma turma não apaga estudantes. Usei `UUID` gerado por `gen_random_uuid()`, com `pgcrypto` habilitado explicitamente, `UNIQUE` na matrícula, `CHECK` de formato (`AAAA-NNNN`), `CHECK` de comprimento no nome e `CHECK` de status limitado a `active`, `inactive` e `transferred` — o mesmo conjunto da união literal do TypeScript. Índices em `classroom_id` e `name` cobrem a junção com turmas e a ordenação da listagem. O seed cria 3 turmas e 15 estudantes, cobrindo os três status.

# Desafios e Soluções

## As principais dificuldades foram:

O primeiro problema foi o status do 404 no detalhe. A página personalizada aparecia corretamente para um UUID inexistente, mas a resposta vinha com HTTP 200. A causa era o `loading.tsx` na pasta `students/`: ele envolve a rota inteira em um limite de Suspense, o shell é enviado antes e o `notFound()` acaba resolvendo depois que os cabeçalhos já foram enviados. Movi a listagem para um route group, `students/(list)/`, e deixei o `loading.tsx` lá dentro. O esqueleto de carregamento continua igual na listagem, e o detalhe agora renderiza por completo antes de responder — o UUID inexistente devolve 404 de verdade, e um UUID malformado também.

O segundo foi permissão de escrita no banco. O README afirmava `GRANT SELECT` para `anon`, mas o Supabase concede `ALL` por padrão nas tabelas do schema `public`, inclusive para `anon` e `authenticated`. Como a chave publishable é pública, qualquer pessoa poderia apagar os registros pela API. A correção não foi um ajuste manual no painel: criei a migração `20261206120000_restrict_public_grants.sql`, que revoga `INSERT`, `UPDATE`, `DELETE` e `TRUNCATE` dos dois papéis e devolve apenas `SELECT`. Testei com a própria chave publishable: leitura responde 200 e `DELETE`/`INSERT` respondem 401 com `42501 permission denied`.

O terceiro foi o histórico de migração. A migração inicial tinha sido aplicada pela API de gerenciamento, então a tabela `supabase_migrations.schema_migrations` não existia. O banco estava certo, mas um `supabase db push` futuro tentaria reaplicar a migração e falharia. Recriei a tabela no formato que a CLI espera (`version`, `name`, `statements`) e registrei as duas migrações com seus statements reais.

O quarto foi o tema piscando no carregamento. Se o tema só fosse aplicado depois da hidratação, o usuário veria um flash claro antes do escuro (ou o contrário). A solução foi um script síncrono no `<head>`, antes da primeira pintura: ele lê `localStorage`, cai para `prefers-color-scheme` quando não há escolha salva e escreve `data-theme` no `<html>`. O React usa `suppressHydrationWarning` nesse elemento para não reclamar da diferença.

O quinto foi um falso positivo de overflow horizontal. Em uma captura de tela de 375 px, os cartões pareciam encostar na borda direita. Medi os pixels e a suspeita se confirmou na imagem, mas ao medir `scrollWidth` e `clientWidth` no navegador via DevTools Protocol, nos três breakpoints (375, 768 e 1280 px), os valores eram idênticos e nenhum elemento ultrapassava o `clientWidth`. Era artefato da captura, não do layout.

O sexto foi contraste no tema claro. As cores do Marco 1 tinham sido escolhidas para o fundo escuro. Ao criar o tema claro, ajustei o verde de destaque e os tons de aviso e perigo até todos os pares passarem em AA, e registrei a verificação no próprio README do projeto.

### Elementos chave da Implementação

#### HTML semântico:

`<header>` com marca e alternador de tema, `<main>` como região principal, listagem em `<ul>`/`<li>` com um `<a>` por cartão, detalhe em `<article>` com `<dl>`, `<dt>` e `<dd>`, títulos `h1`/`h2` na ordem correta e link de retorno como `<Link>`. O contador de registros é ligado ao bloco por `aria-labelledby`. O carregamento usa `role="status"` com `aria-busy="true"` e um texto `sr-only`; o erro usa `role="alert"`. Nada é clicável por `div` com `onClick`.

#### Folhas de Estilo:

Um único `globals.css` com o import do Tailwind 4, as variáveis dos dois temas, o mapeamento para utilitários em `@theme inline`, os tokens de tipografia, espaçamento e raio em `@theme` e uma camada `base` para `body` e foco. As classes dos componentes vêm de CVA (`buttonVariants`, variantes de selo), combinadas com `cn()` (clsx + tailwind-merge), então não há conflito de classes nem string gigante solta no JSX.

#### Acessibilidade:

Contraste verificado por script nos dois temas, com o menor par em 5,05:1; estado indicado por rótulo além da cor; foco visível de 2 px em todos os elementos interativos; `prefers-reduced-motion` respeitado nas transições; alvos de toque com pelo menos 36 px; textos de carregamento e erro anunciados por leitores de tela; `lang="pt-BR"` e `color-scheme` corretos em cada tema.

#### Persistência de Dados:

Duas tabelas (`classrooms` e `students`) com `UUID`, `CHECK`s, `UNIQUE` e FK restritiva; seed de 3 turmas e 15 estudantes. A camada `src/lib/data` mantém as assinaturas do Marco 1 (`listStudents`, `getStudent`), converte snake_case para camelCase, lança erro quando a consulta falha (aciona o `error.tsx`, que tem botão de nova tentativa via `reset`) e devolve `null` para IDs inexistentes ou malformados (aciona o `notFound()`). A leitura acontece em Server Components com a chave publishable; o cliente de navegador já existe para os próximos marcos. RLS fica para o Capítulo 11, junto com a autenticação; neste marco o acesso público é somente leitura, garantido pela migração de grants.

#### Implantação:

A publicação é na Vercel, via CLI (`npx vercel deploy --prod`), com `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` cadastradas em Production, Preview e Development. O build é o `npm run build` padrão do Next.js 16 (App Router). O banco remoto é o projeto `tcd-marco2` no Supabase; as migrações vão por `supabase db push` e o seed é aplicado à parte, pelo SQL Editor, porque o `db push` não executa seeds. A URL pública é <https://tcd-marco2.vercel.app>, e as chaves ficam só nas variáveis de ambiente e no `.env.local` (não versionado).
