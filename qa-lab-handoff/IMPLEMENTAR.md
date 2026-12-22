# Blog do QA Lab: o que implementar

Você vai portar este design para o projeto em que está rodando. Antes de escrever código, olhe a estrutura do projeto e siga a stack, as pastas e as convenções que já existem. Se o projeto estiver vazio, use Next.js (App Router) com TypeScript.

## Ordem de leitura

1. `prints/`: como cada página deve ficar. É a verdade visual. Páginas compridas vêm em partes numeradas de cima para baixo.
2. `DESIGN.md`: as regras de cor, letra, movimento e voz.
3. `referencia/*.html`: a marcação, os textos, os tamanhos e a lógica exatos de cada página.
4. `src/`: `qa-lab.css` (tokens, fontes e classes base) e `Grito.tsx` (o título que estica até a largura), prontos para copiar.
5. `public/`: ícones, texturas e fontes, para copiar para o `public/` do projeto.

## Como ler os arquivos de referência

Eles vêm de uma ferramenta de design e não rodam sozinhos. Leia como especificação e reescreva em React; não copie o formato.

- `{{ nome }}` é um valor devolvido por `renderVals()`, no fim do arquivo.
- `<sc-if value>` é uma condição e `<sc-for list as>` é um `map`.
- `class Component extends DCLogic` é o estado e a lógica. Converta para hooks.
- Os `font-size: calc(var(--w) * N)` dos títulos são o que o `Grito` já calcula. Use o componente e dê a largura pelo container.
- O layout usa container queries (`@container`) e `cqw`. Pode manter ou trocar por media queries.
- `icones/x.svg` e `texturas/x.svg` viram `/icones/x.svg` e `/texturas/x.svg`.

## Rotas

| Rota | Referência | Prints |
| --- | --- | --- |
| `/` | `Main.html` | `home-*`, `toast-*` |
| `/artigos` | `Artigos.html` | `artigos-*` |
| `/artigos/[slug]` | `Artigo.html` | `artigo-*` |
| `/projetos` | `Projetos.html` | `projetos-*` |
| `/newsletter` | `Newsletter.html` | `newsletter-*` |
| 404 | `Erro404.html` | `404-*` |

Os links `Main.dc.html`, `Artigos.dc.html` e parecidos apontam para essas rotas. Se o projeto já usa `/` para outra coisa, coloque o blog em `/blog` e ajuste os links.

## Componentes para extrair

`Grito`, `Fita`, `Cabecalho`, `Rodape`, `Newsletter`, `CartazArtigo`, `BlocoProjeto`, `BotaoSexta` com o toast, `CapaArtigo`, `Comparacao`, `TesteDeLimite`, `Citacao`, `BlocoCodigo`, `ProgressoLeitura`, `BarraLeitura` com os painéis de índice e texto.

## Comportamentos que não podem se perder

**Botão da sexta (home).** Afunda ao apertar. O clique abre o toast, que cresce, treme uma vez e mostra “Pior que isso só QA que tem medo de testar em produção”. No computador cobre a abertura inteira; no celular, o bloco do botão. Fecha em “Tá, confesso” ou com Esc. O foco vai para o botão de fechar e volta para o da sexta.

**Leitura do artigo.** O besouro anda na régua do topo conforme a pessoa lê, e o texto ao lado conta os minutos que faltam. No celular, a barra de baixo some ao descer e volta ao subir. O índice marca o que já foi lido. São quatro tamanhos de letra e três fundos (escuro, papel e sálvia); guarde a escolha no `localStorage`. No projeto real a página rola normalmente: troque o container com rolagem própria por rolagem da janela e use `position: sticky` e `fixed`.

**Teste de limite.** Tocar em 18 treme o bloco e mostra “Quebrou”. O 17 e o 19 passam.

**Filtro de artigos.** Guarde o tema na URL (`?tema=`), para dar para compartilhar.

**Acessibilidade.** Com `prefers-reduced-motion`, nada anima. Tudo funciona no teclado. Painéis e toast prendem e devolvem o foco. Os títulos ficam em caixa normal no HTML; as maiúsculas vêm do CSS.

## Conteúdo

Coloque os artigos em MDX, salvo se o projeto já tiver outro jeito. Campos: `titulo`, `linhas` (as linhas do grito), `faixa`, `autor`, `tema`, `minutos`, `icone`, `data` e `slug`. O artigo “18 anos entra ou não entra?” está completo na referência. Os outros seis são só título: crie como rascunho e não publique.

## Ainda falta decidir

Não invente resposta para estes pontos. Deixe a interface pronta, marque com `TODO` e liste no final:

- Para onde vai o e-mail da newsletter e quem envia.
- Os links do BIST, do Qualoop, do LinkedIn e do YouTube.
- Se Salvar guarda só no navegador ou exige login.
- Os textos das listas de cada projeto e a promessa da newsletter, que ainda precisam de aprovação.
- “Me avisa quando abrir”, do Playground, leva para a newsletter por enquanto.

## Ordem sugerida

1. Tokens, fontes, `Grito`, cabeçalho e rodapé.
2. Home com o botão da sexta.
3. Artigo.
4. Artigos, projetos, newsletter e 404.
5. Testes de ponta a ponta com a ferramenta que o projeto já usa; se não houver, Cypress. Cubra o toast, o filtro, o teste do 18, o índice, o tamanho do texto e a newsletter com e-mail inválido.

A cada página, compare com os prints em 390px e em 1280px antes de seguir. Não pode haver rolagem lateral em nenhuma largura a partir de 320px.
