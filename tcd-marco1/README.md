# Marco 1 — Sistema de Avaliação Atitudinal

Implementação dos artefatos de **Modelo de Domínio e Interface Mock**. O projeto é um protótipo Next.js que parte do estudante e deriva o UML, o ER, os tipos TypeScript, os dados fictícios, a camada de consultas e a interface.

## Integrantes da equipe

- Equipe fictícia para fins de entrega: **Núcleo Atitude**.

## Executar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000/lab/students`. Para validar os tipos, execute `npm run typecheck`; para validar o build, execute `npm run build`.

## Artefatos

- `public/uml.png`: diagrama de classes agnóstico de tecnologia.
- `public/der.png`: diagrama entidade-relacionamento voltado a PostgreSQL.
- `src/types/domain.ts`: fonte da verdade TypeScript, com uniões literais e `ActionResult<T>`.
- `src/lib/data/students.ts`: oito estudantes sintéticos, cobrindo os três status.
- `src/lib/data/index.ts`: `listStudents` e `getStudent`, com atraso de 650 ms e cópia dos dados.
- `src/components/students/student-card.tsx`: unidade de apresentação sem busca nem estado próprio.
- `src/app/lab/students/page.tsx`: página com estados de carregamento, erro, vazio e sucesso.

## Decisões de modelagem

`Student` pertence a exatamente uma `Classroom`; uma turma pode conter zero ou muitos estudantes. `AttitudinalEvaluation` é o registro da combinação estudante–professor–categoria em uma data observada, com nota inteira de 1 a 5. No ER, as tabelas usam UUID como chave primária, `TIMESTAMPTZ` para instantes, `UNIQUE` para matrícula/e-mail/nome de categoria e índices para `student_id`, `observed_at` e `classroom_id`. FKs de composição usam `ON DELETE CASCADE` na implementação SQL futura.

## Limitações e próximos passos

Este marco usa dados mock e não persiste avaliações. As etapas seguintes podem substituir a camada de leitura por Server Actions/Supabase, aplicar CHECKs no banco, autenticação, RLS e fluxo de publicação.

Os PNGs foram gerados a partir de `uml.mmd` e `der.mmd` com Mermaid CLI, mantendo as fontes para revisão.
