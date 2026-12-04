# TCDs — Sistema de Avaliação Atitudinal

Trabalho de Conclusão de Disciplina (TCD) construído em marcos evolutivos. O tema é um
**sistema de avaliação atitudinal de estudantes**: um professor observa comportamentos e
registra notas de 1 a 5 por categoria, e a aplicação permite consultar estudantes e suas
avaliações.

O repositório reúne os dois marcos entregues, cada um em sua pasta, do modelo de domínio
até a aplicação publicada lendo um banco PostgreSQL real.

## Marcos

| Marco | Tema | O que entrega | Pasta |
| --- | --- | --- | --- |
| **1** | Modelo de Domínio e Interface Mock | UML, DER, tipos TypeScript, dados fictícios e interface somente leitura | [`tcd-marco1/`](tcd-marco1/) |
| **2** | Componentes, Banco e Visualização | PostgreSQL (Supabase), Server Components, tema claro/escuro e deploy | [`tcd-marco2/`](tcd-marco2/) |

### Marco 2 em produção

<https://tcd-marco2.netlify.app>

![Listagem de estudantes em produção](tcd-marco2/docs/screenshot-listagem.png)

## Integrantes

- Bernardo Pinho de Paula
- Daniel Alves Cruz
- Luiz Felipe Silveira Tomaz
- Pablo Zafirelli Soares

## Stack

- **Front-end:** Next.js (App Router), React, TypeScript, Tailwind CSS 4, CVA
- **Banco de dados:** PostgreSQL via Supabase (`@supabase/ssr`)
- **Deploy:** Netlify
- **Modelagem:** Mermaid (UML e DER)

## Como executar

Cada marco é um projeto Next.js independente. Entre na pasta correspondente antes de rodar.

### Marco 1 — dados mock

```bash
cd tcd-marco1
npm install
npm run dev
```

Abra <http://localhost:3000/lab/students>.

### Marco 2 — banco real (Supabase local)

Pré-requisitos: Node.js 24, npm e Docker em execução.

```bash
cd tcd-marco2
npm install
cp .env.example .env.local      # valores padrão apontam para o Supabase local
npx supabase start              # sobe PostgreSQL + Studio; copie a Publishable key
npx supabase db reset           # aplica a migração e executa o seed
npm run dev
```

Abra <http://localhost:3000>. O Studio fica em <http://localhost:54323>.

## Estrutura do repositório

```text
TCDs/
├─ Avaliação Atitudinal_ Componentes, Banco e Visualização.pdf
├─ Avaliação Atitudinal_ Modelo de Domínio e Interface Mock.pdf
├─ tcd-marco1/     # modelo de domínio + interface mock
└─ tcd-marco2/     # banco, componentes e visualização
```

Cada pasta tem o próprio `README.md` com o detalhamento de decisões de modelagem, design e
estrutura de arquivos.

## Documentação da disciplina

Os enunciados das avaliações estão na raiz do repositório:

- [Modelo de Domínio e Interface Mock (PDF)](<Avaliação Atitudinal_ Modelo de Domínio e Interface Mock.pdf>)
- [Componentes, Banco e Visualização (PDF)](<Avaliação Atitudinal_ Componentes, Banco e Visualização.pdf>)

## Limitações

Projeto didático. Os dados são fictícios, não há autenticação nem RLS e o escopo atual é
somente leitura (listagem e detalhe de estudantes). Operações de escrita, autenticação e
políticas de acesso ficam para os próximos marcos.
