# Pesquisa e Aprendizado

O layout seguiu o portfólio de exemplo do Marco 1: tipografia editorial, cartões de borda fina e um único acento de cor. O que precisei estudar além da aula foi como levar esse visual para o Tailwind 4 sem duplicar regra de tema. Descobri que o `@theme` gera utilitários a partir de variáveis CSS e que `@theme inline` é o modo certo quando o valor é uma variável que muda em tempo de execução. Com isso, cada cor virou um token (`--bg`, `--panel`, `--ink`, `--accent`) e o JSX usa só `bg-panel`, `text-muted`. O tema claro e o escuro trocam apenas o bloco `[data-theme]`.

Também estudei `clamp()` para o título: `clamp(2.5rem, 7vw, 4.5rem)` mantém o texto grande no desktop e legível no celular sem media query. Para o espaçamento, usei o namespace `--spacing-*` do Tailwind (`--spacing-gutter`, `--spacing-card`), o que permitiu `px-gutter` e `p-card` no lugar de valores soltos. E fui atrás da fórmula de luminância relativa da WCAG para conferir contraste par por par, porque no olho eu errava o verde do tema claro.

# Desafios e Soluções

A primeira dificuldade foi o tema piscando. O HTML pintava claro e só depois o JavaScript aplicava o escuro. Resolvi com um script síncrono no `<head>`, antes da primeira pintura, que lê o `localStorage`, cai para `prefers-color-scheme` quando não há escolha salva e escreve `data-theme` no `<html>`. O React recebeu `suppressHydrationWarning` nesse elemento.

A segunda foi contraste. As cores do Marco 1 foram escolhidas para fundo escuro. No tema claro, o verde de destaque e os tons de aviso e perigo ficaram abaixo de 4,5:1. Troquei os valores e conferi todos os pares com um script. O menor ficou em 5,05:1.

A terceira apareceu no celular. Numa captura de 375 px, os cartões pareciam encostar na borda direita. Antes de mexer no CSS, medi `scrollWidth` e `clientWidth` no navegador em 375, 768 e 1280 px. Os valores eram iguais e nenhum elemento passava da largura, então o problema era a captura, não o layout. O grid ficou `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, com padding por breakpoint.

A quarta foi manter o visual intacto ao trocar os dados em memória pelo Supabase. Cada alteração era comparada com a tela anterior. No caminho, precisei entender por que um UUID inexistente respondia 200: era o `loading.tsx` envolvendo a rota em streaming. Movi a listagem para um route group, o esqueleto continua na listagem e o detalhe passou a responder 404.

# Destaques da Implementação

Considero pontos fortes o HTML semântico (`header`, `main`, `ul`/`li` na listagem, `article` com `dl`/`dt`/`dd` no detalhe), a folha de estilos em três camadas (variáveis, mapeamento para o Tailwind e base) e a responsividade verificada por medição, não por impressão. Na acessibilidade, todos os pares de cores passam em AA, o foco visível tem 2 px de contorno, o status aparece como rótulo além da cor, carregamento e erro são anunciados com `role="status"` e `role="alert"`, e as transições param com `prefers-reduced-motion`. A interface continua parecendo a do Marco 1, mas agora lê 15 estudantes reais do banco.
