# QA Lab — 15 temas em português e inglês

Campanha para divulgar o projeto, o blog e o artigo **“As três faces de QA: o que esperar de 2027”**, de **João Centrone**.

**15 posts em português + 15 versões em inglês.** Cada versão tem legenda pronta, arte, texto alternativo e link identificado por UTM.

## Abra primeiro

- [Galeria com todas as peças e legendas](index.html)
- [Todas as legendas em português](LEGENDAS-PT.md)
- [All 15 English captions](CAPTIONS-EN.md)
- [Visão geral das capas em português](previa-pt.png)
- [All covers in English](preview-en.png)
- [Calendário em CSV](calendario.csv)

## O que está pronto

| Entrega | Quantidade |
| --- | ---: |
| Temas editoriais | 15 |
| Legendas prontas, contando os dois idiomas | 30 |
| Posts de imagem, contando os dois idiomas | 20 |
| Carrosséis em PDF, contando os dois idiomas | 10 |
| Páginas dos carrosséis | 50 |
| PNGs no total, incluindo páginas de carrossel | 70 |
| HTMLs editáveis das peças | 30 |

As artes têm **1080 × 1350 px**, proporção 4:5. Cada carrossel tem **cinco páginas**. As capas e páginas também estão disponíveis individualmente em PNG.

## Temas e ordem sugerida

Uma opção de organização é publicar três temas por semana durante cinco semanas. A tabela é uma sequência editorial, sem horários ou resultados de alcance prometidos. Escolha o idioma adequado para cada público; as versões têm a mesma proposta, com adaptação de linguagem.

| Semana | Post | Tema | Formato | Destino |
| --- | ---: | --- | --- | --- |
| 1 | 01 | Conheça o QA Lab | Imagem | Home |
| 1 | 02 | Apresentação do artigo de João Centrone | Carrossel | Artigo |
| 1 | 03 | As três faces: testar, entender e construir | Carrossel | Artigo |
| 2 | 04 | Uma premissa errada entre agentes de IA | Carrossel | Artigo |
| 2 | 05 | A lacuna de verificação | Imagem | Artigo |
| 2 | 06 | Teste exploratório e questionamento de premissas | Imagem | Artigo |
| 3 | 07 | Decisões de qualidade e contribuição de QA | Imagem | Artigo |
| 3 | 08 | QADev e soluções técnicas de qualidade | Carrossel | Artigo |
| 3 | 09 | Entendimento de produto e regra de negócio | Imagem | Artigo |
| 4 | 10 | Guias de ferramentas e estudo com propósito | Imagem | Ferramentas |
| 4 | 11 | Biblioteca, contexto e referências | Carrossel | Biblioteca |
| 4 | 12 | Comparador de ferramentas | Imagem | Comparador |
| 5 | 13 | Caderno, análise e aplicação do estudo | Imagem | Caderno |
| 5 | 14 | Site em português e inglês | Imagem | Home |
| 5 | 15 | Três faces. Um propósito: qualidade | Imagem | Artigo |

## Como publicar

1. Abra a pasta do tema e escolha `pt` ou `en`.
2. Copie o conteúdo de `legenda.txt` para o LinkedIn. O arquivo já inclui CTA, link e hashtags.
3. Para um post de imagem, envie `slide-01.png`.
4. Para um carrossel, use a opção de adicionar documento e envie `carrossel.pdf`. Use o título da capa como título do documento. A galeria também mostra o título completo.
5. Use `alt-text.txt` para descrever a imagem quando a interface permitir. Os carrosséis também usam texto real no PDF e exportação com marcação de acessibilidade.

`primeiro-comentario.txt` é uma alternativa pronta para colocar o link em um comentário. Se escolher essa opção, retire o mesmo link da legenda. As duas opções estão disponíveis por organização; não há promessa de diferença de alcance.

As artes são assinadas por João Centrone. As legendas distinguem o artigo autoral do projeto QA Lab, que é desenvolvido com Gustavo Alves. As previsões sobre 2027 são apresentadas como hipóteses. O diagrama de verificação é conceitual e está identificado dessa forma na própria imagem.

## Organização de cada versão

```text
02-meu-artigo-qa-2027/
  pt/
    legenda.txt
    primeiro-comentario.txt
    alt-text.txt
    arte.html
    slide-01.png
    slide-02.png
    slide-03.png
    slide-04.png
    slide-05.png
    carrossel.pdf
  en/
    ...
```

## Links e identificação

O domínio usado é `qa-lab-playground-web.vercel.app`. Os links do artigo em inglês apontam para sua versão `/en`. Os outros destinos usam o seletor de idioma do próprio site.

Cada post usa `utm_source=linkedin`, `utm_medium=organic_social`, `utm_campaign=qa_lab_three_faces_2027` e um `utm_content` exclusivo por tema e idioma. Esses parâmetros identificam os links; a disponibilidade dos relatórios depende da configuração de análise do site.

## Editar e gerar novamente

Os textos estão em `campaign.cjs`, o desenho em `styles.css` e a geração em `render.cjs`. As fontes usadas são as mesmas da interface atual, Anton e Plus Jakarta Sans. O arquivo `fonts.css` incorpora os arquivos já disponíveis no projeto para renderizar as artes sem depender de uma conexão com um serviço de fontes.

A partir da raiz do repositório:

```powershell
node assets/social/qa-lab-three-faces-2027/render.cjs
node assets/social/qa-lab-three-faces-2027/review.cjs
```

O primeiro comando gera PNGs, PDFs, legendas e galeria e verifica dimensões, carregamento das fontes e transbordamento de texto. O segundo valida os arquivos, as páginas dos PDFs e os links, e gera as prévias e o calendário. Os resultados ficam em `validation.json` e `review.json`.

O material de lançamento anterior, em `docs/linkedin-lancamento-2026-12`, é histórico. Esta campanha usa os destinos atuais e substitui aquele pacote para as novas publicações.
