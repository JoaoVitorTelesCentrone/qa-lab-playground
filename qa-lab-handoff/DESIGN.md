# QA Lab: regras de design

Tudo que sai com o nome QA Lab parte daqui: blog, Playground, LinkedIn e vídeos. A ideia que segura o resto é **um laboratório de verdade, com um bug solto dentro, e alguém gritando que achou**. Superfícies escuras, blocos de cor chapada, letra gigante e um besouro que toma a tela quando algo quebra.

## O volume

O QA Lab grita nos títulos e fala baixo no texto. O contraste entre os dois é a marca.

- **Grita:** capa, título de seção, citação, número de teste, bug achado. Letra de ponta a ponta, maiúscula, cor chapada até a borda.
- **Fala baixo:** parágrafo, formulário, legenda, menu. `corpo` em 18 ou 19px, fundo liso, sem textura.
- Entre dois gritos vem sempre um trecho calmo. Dois cartazes colados viram barulho.
- Um elemento manda em cada tela do celular: ou a letra, ou o besouro, ou o número.
- Na dúvida entre maior e mais enfeitado, faça maior.

## Voz

Educativa e direta, de quem está dentro da sprint. Sem guru, sem jargão corporativo, sem motivação.

- A frase da marca: “Ferramenta qualquer um aprende. QA que pensa criticamente é raro.”
- Comece por uma cena que o QA reconhece: “Com 25, passou. Com 10, barrou. Subiu para produção.”
- Título conta a situação: “Sobrou um dia para testar. O que você corta?”, não “Priorização de testes”.
- Grito é curto: até doze palavras. Quem grita é o tamanho, não a exclamação. Só o “Achou!” tem ponto de exclamação.
- Trate o leitor por “você”. O QA Lab fala “a gente”.
- Todo dado publicado leva fonte. Sem fonte, fica de fora.
- Sem emoji.

## Cor

O sistema tem um tema só, o escuro. A cor entra em bloco inteiro, de borda a borda, nunca em detalhe.

- Página em `fundo`. Alterne seções com `fundo-elevado`.
- Texto em `tinta`; apoio em `tinta-suave`.
- **`bug` é o bug, e pode tomar a tela.** Capa que fala dele, desafio com erro, valor que quebrou. Onde não há bug, não há âmbar, fora o besouro e os ícones.
- `salvia` é a marca e o lado certo: citação, regra, newsletter, filtro ativo.
- `salvia-escura` é cartão principal. `papel` é o golpe claro: botão, campo, uma virada na história.
- Sobre `salvia`, `salvia-escura`, `papel` e `bug`, texto sempre em `tinta-escura`.
- Um erro nunca depende só da cor: leva o besouro, a palavra “Quebrou” e o que era esperado.
- Sem gradiente, sem sombra projetada, sem brilho.

## Tipografia

- Anton (`titulo`) em tudo que grita: títulos, citação, números, botões e faixas. Peso 400, maiúsculas, entrelinha de .95 nos cartazes.
- Título grande usa sempre o `Grito`, que estica cada linha até a largura. A linha mais curta fica a maior: quebre pelo sentido e deixe nela a palavra que importa.
- Escreva em caixa normal e deixe o estilo pôr as maiúsculas.
- Plus Jakarta Sans (`texto`) em todo o resto, sempre em caixa normal. Artigo em `corpo`, com `coluna-texto` de largura máxima.
- JetBrains Mono (`codigo`) só em código.
- Não pinte uma palavra solta do título. O título inteiro já é o destaque.

## Forma e espaço

- Raio único: `raio-1` em controles e cartões. Bloco de cor é reto, `raio-0`.
- No celular, bloco de cor sangra até as bordas da tela. Texto respeita 20px de margem.
- A única coisa torta é a `Fita`, a 4 graus, e o besouro, a uns 24.
- Ilustração grande sai cortada pela borda. Nunca cubra letra com ela.
- Lista de artigos é linha com divisória, não grade de cartões.
- Nada que se toca é menor que `alvo`.
- O foco é um anel de 3px em `foco` com outro de 3px em `tinta-escura` por fora.

## Movimento

Só em resposta a um toque. O bug treme uma vez (450ms) e o besouro entra carimbado (280ms). Nada entra deslizando e nada fica em laço. Com movimento reduzido ligado, tudo aparece parado.

## Ícones e ilustrações

Desenhos próprios, em `public/icones`. Todos são instrumentos de laboratório contando a história do conteúdo: o seletor quebrado é um tubo partido, quem ficou de fora do refinamento é o besouro fora da placa.

O besouro escala à vontade: 34px andando na régua, 700px tomando a capa.

Para desenhar um novo:

1. Escolha um instrumento que conte a situação, não o tema genérico.
2. Grade de 96 × 96, formas chapadas, sem contorno.
3. Corpo em `tinta`, detalhes em `salvia` e `salvia-escura`.
4. Sombra pontilhada em `tinta-escura`, mais densa à direita.
5. Um único elemento em `bug`: onde está o problema.

Sem pessoas, mascotes com rosto, emoji ou ícones de biblioteca misturados.

## Texturas

Uma por seção, nunca atrás de texto pequeno.

- Pontilhado escuro: blocos em `bug` e citação, denso embaixo.
- Pontilhado de gravura: áreas em `salvia` com formulário.
- Papel milimetrado: moldura de ilustração.
- Curvas de cultura: seção larga de projetos.
- Régua: uma passagem importante por página.

## Onde aplicar

- **Artigo:** `ProgressoLeitura` no topo, `CapaArtigo`, texto calmo, um `Grito` por seção, um `TesteDeLimite` ou `Comparacao`, uma `Citacao` e a `Newsletter`.
- **Post e carrossel do LinkedIn:** um `Grito` por slide, de borda a borda. Primeiro slide em `bug` com o besouro cortado; o erro aparece em `Comparacao`; o último é a `Citacao`.
- **Capa de vídeo:** `bug`, até quatro palavras em `Grito` à esquerda, besouro ou ilustração cortada à direita e uma `Fita`.
- **Playground:** `Campo`, `Botao` e `Achado` nos labs. O `Achado` só aparece depois que a pessoa encontra o bug.

