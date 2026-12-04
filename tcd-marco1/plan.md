# Plano — Marco 1

## Abordagem
Construir um protótipo Next.js autocontido, derivando todas as camadas a partir de um modelo de domínio centrado em Student. Diagramas Mermaid serão a fonte editável dos PNGs exigidos. O TypeScript usará tipos literais e timestamps ISO 8601; a camada mock usará dados sintéticos e latência; a interface implementará os quatro estados pedidos.

## Estrutura
`public/` contém PNGs e manifesto de rotas; `src/types` contém o domínio; `src/lib/data` contém dados e consultas; `src/components/students` contém apresentação; `src/app` contém rotas e estilos.

## Design
- **Editorial técnico (0,07):** painel escuro, tipografia grande, ciano operacional e cartões com bordas finas.
- **Dashboard escolar claro (0,06):** branco, azul institucional e tabelas compactas.
- **Caderno documental (0,05):** papel, serifas e anotações marginais.

Escolha: **Editorial técnico**. A interface usa contraste alto, hierarquia tipográfica marcada, cartões densos e ciano como sinal de estado. O layout é assimétrico na abertura e responsivo na listagem. A interação é discreta: hover eleva cartões sem alterar o conteúdo; mensagens de estado têm papéis ARIA.
