# Posts do LinkedIn — lançamento do QA Lab (dezembro de 2026)

> Material histórico. Parte dos artigos citados abaixo foi retirada do blog. Para divulgar a versão atual do projeto, use a [nova campanha com 15 temas em português e inglês](../assets/social/qa-lab-three-faces-2027/README.md), com links atuais e peças prontas.

Dez posts do planejamento inicial de divulgação do site.

## Como usar

- **Ritmo sugerido:** 3 posts por semana (terça, quinta e sábado de manhã), por quase quatro semanas. A ordem abaixo já alterna apresentação, artigo, biblioteca e ferramentas.
- **Links:** todos levam `utm_source=linkedin`, então dá para ver no Vercel Analytics quantas visitas cada post trouxe. O `utm_content` muda por post.
- **Domínio:** os links usam `qa-lab-playground-web.vercel.app`. Se você trocar para um domínio próprio, troque antes de postar.
- **Link no primeiro comentário:** muita gente acredita que link no corpo do post diminui o alcance. Se quiser testar, publique sem o link e cole no primeiro comentário. O texto funciona dos dois jeitos.
- **Gustavo:** marque o Gustavo Alves no post 1 (digite @ e o nome no LinkedIn).
- **Página da empresa:** vale repostar cada um pela página do QA Lab.

## Imagens e carrosséis

Ficam em `docs/linkedin-lancamento-2026-12/`. São três estilos, alternados para o feed não ficar repetido:

| Post | Formato | Estilo | Arquivo |
| --- | --- | --- | --- |
| 1 | Imagem | Noite (escuro) | `01-lancamento.png` |
| 2 | Imagem | Verde | `02-gargalo-do-teste.png` |
| 3 | Carrossel, 7 slides | Papel (caderno claro) | `03-16-leituras.pdf` |
| 4 | Carrossel, 8 slides | Noite | `04-bug-report.pdf` |
| 5 | Carrossel, 7 slides | Verde | `05-ferramentas.pdf` |
| 6 | Imagem | Papel | `06-antes-de-testar.png` |
| 7 | Imagem | Noite | `07-cobertura.png` |
| 8 | Carrossel, 7 slides | Papel | `08-bugs-intermitentes.pdf` |
| 9 | Imagem | Verde | `09-plano-de-testes.png` |
| 10 | Imagem | Noite | `10-ia-e-testes.png` |

**Como postar um carrossel:** no LinkedIn, crie o post, clique em "Adicionar documento" e envie o PDF. O LinkedIn pede um título para o documento: use o título do slide de capa. Os slides soltos em PNG ficam na pasta de cada carrossel, caso queira usar em outra rede.

**Para mudar texto ou domínio:** edite `gerar-imagens.js` na mesma pasta e rode `node gerar-imagens.js <pasta-de-saida>`.

---

## Post 1 — Lançamento

Passei os últimos meses montando um lugar para estudar QA com base em evidência, não em opinião solta.

Hoje ele está no ar: o QA Lab.

O que tem lá:

→ Artigos curtos e práticos sobre testes, investigação de bugs e as decisões que tornam um produto confiável.
→ 45 guias de ferramentas do mercado de QA, cada um com documentação oficial, cursos gratuitos e vídeos selecionados.
→ Uma biblioteca com 103 referências, entre livros, artigos fundamentais, normas e pesquisa recente, organizadas em trilhas de leitura.

Tudo aberto, sem cadastro.

Fiz o projeto junto com o Gustavo Alves, que é coautor de tudo isso.

Se você trabalha com qualidade de software, está entrando na área ou só tem curiosidade, dá uma olhada e me conta o que sentiu falta.

https://qa-lab-playground-web.vercel.app/?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post01

#QA #QualidadeDeSoftware #TestesDeSoftware #QualityAssurance

---

## Post 2 — O gargalo do teste

14 dias de desenvolvimento. 1 dia para o QA.

Se o seu time vive esse ciclo, o problema não é agenda.

No último dia, quem testa recebe uma mudança grande, ainda está entendendo o que mudou e já precisa dizer se dá para entregar. Na prática, é um mini-waterfall dentro de um time que diz trabalhar em sprints: alguém define, alguém desenvolve e só no fim outra pessoa tenta descobrir se o resultado atende ao combinado.

Trazer qualidade para o começo não é fazer QA aprovar cada linha de código. É dividir a responsabilidade:

→ Produto explicita o comportamento esperado.
→ Desenvolvimento integra mudanças menores e roda as checagens relevantes.
→ QA ajuda a fazer as perguntas certas já no refinamento.

Um jeito pequeno de começar: no próximo refinamento, escolha um fluxo e pergunte "o que pode falhar aqui, e como a gente perceberia?".

QA continua testando. Só deixa de ser a última barreira.

Escrevi mais sobre isso aqui:
https://qa-lab-playground-web.vercel.app/blog/gargalo-do-teste-qa-de-bombeiro-a-parceiro-estrategico?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post02

#QA #ShiftLeft #Agilidade #QualidadeDeSoftware

---

## Post 3 — As 16 leituras essenciais

Se desse para ler só 16 coisas sobre qualidade de software, por onde começar?

Montamos essa lista na biblioteca do QA Lab. Alguns dos que estão lá:

📘 Lessons Learned in Software Testing, de Kaner, Bach e Pettichord: lições de uma página sobre o trabalho real de quem testa.
📘 The Art of Software Testing, de Myers: o clássico que definiu testar como procurar defeitos, não provar que o software funciona.
📘 Explore It!, de Elisabeth Hendrickson: o guia mais prático de teste exploratório.
📘 Accelerate, de Forsgren, Humble e Kim: a pesquisa que ligou práticas de entrega a resultado.
📄 Coverage Is Not Strongly Correlated with Test Suite Effectiveness: um artigo que vale ler antes de colocar meta de cobertura no time.

Além dos essenciais, a biblioteca tem 7 trilhas de leitura em ordem, do iniciante ("Primeiros passos em QA") ao avançado ("Raízes da disciplina"), com o motivo de cada leitura estar naquele lugar.

Qual livro de QA mudou a forma como você trabalha? Quero saber se falta algum.

https://qa-lab-playground-web.vercel.app/biblioteca?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post03

#QA #TestesDeSoftware #Livros #QualidadeDeSoftware

---

## Post 4 — Bug report reproduzível

"Carrinho quebra."

Todo mundo já recebeu (ou escreveu) um bug report assim.

Compare com: "Total do carrinho ignora o desconto depois de alterar a quantidade de 1 para 2."

A segunda frase diz a condição e o efeito. Com os dados do item, o cupom e o ambiente, outra pessoa consegue testar a hipótese sem te chamar no chat.

O que eu sigo:

1. Título específico, começando pelo efeito no usuário ou no negócio.
2. Pré-condições e os menores passos que reproduzem o problema.
3. Resultado atual, resultado esperado e evidência, separados.
4. Antes de enviar, repetir os próprios passos do zero.

E uma ressalva importante: se o comportamento esperado ainda não foi combinado, registre como dúvida, não como defeito confirmado.

O artigo completo, com um exercício no final:
https://qa-lab-playground-web.vercel.app/blog/bug-report-reproduzivel?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post04

#QA #BugReport #TestesDeSoftware #QualidadeDeSoftware

---

## Post 5 — Cinco ferramentas para estudar primeiro

Quem está entrando em QA costuma travar na mesma pergunta: qual ferramenta eu estudo primeiro?

Se eu fosse começar hoje, estudaria nesta ordem:

1. Playwright: testes E2E em Chromium, Firefox e WebKit com uma API só.
2. Postman: cliente de API com coleções, variáveis e testes.
3. Git: commits, branches e pull requests. Todo time usa.
4. SQL: para preparar massa de teste e confirmar no banco o que a tela mostra.
5. k6: testes de carga escritos em JavaScript.

Para cada uma dessas, e para outras 40, montamos um guia de estudo no QA Lab: documentação oficial, cursos gratuitos e vídeos selecionados. São 11 categorias, de automação web e APIs até observabilidade, acessibilidade e CI/CD.

Você mudaria alguma dessa lista? Qual ferramenta colocaria no lugar?

https://qa-lab-playground-web.vercel.app/ferramentas?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post05

#QA #Playwright #AutomacaoDeTestes #CarreiraEmTecnologia

---

## Post 6 — Antes de executar o primeiro teste

Abrir o sistema e procurar erro é só uma parte do trabalho de QA.

Antes da primeira execução, eu tento responder três perguntas:

→ Para quem essa funcionalidade existe?
→ Qual comportamento foi prometido?
→ Que consequência uma falha teria?

Parece óbvio, mas muda o que você testa. Validar que o botão "salvar" responde não diz se a pessoa consegue reencontrar o que salvou depois.

Uma prática que ajuda: reescreva a regra como resultado esperado, em linguagem de usuário. Se a frase permitir mais de uma interpretação, marque a dúvida e leve para o time. Não escolha uma interpretação em silêncio.

Uma lista enorme de casos não compensa uma regra mal entendida.

https://qa-lab-playground-web.vercel.app/blog/qa-antes-de-executar-testes?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post06

#QA #TestesDeSoftware #Requisitos #QualidadeDeSoftware

---

## Post 7 — Cobertura não é eficácia

"Precisamos de 80% de cobertura."

Já ouvi essa meta em vários times. Mas cobertura mede o que foi executado, não o que foi verificado.

Em 2014, Laura Inozemtseva e Reid Holmes publicaram um estudo com um título direto: "Coverage Is Not Strongly Correlated with Test Suite Effectiveness". Quando eles controlavam o tamanho da suíte, a relação entre cobertura e a capacidade de pegar defeitos ficava entre baixa e moderada.

Isso não quer dizer que cobertura é inútil. Ela é ótima para mostrar o que nenhum teste toca. O problema é transformá-la em meta, porque aí o número sobe sem que a suíte melhore.

Esse artigo está na trilha "Medir qualidade sem se enganar" da biblioteca do QA Lab, junto com o texto do Martin Fowler sobre cobertura, a ISO 25010 e o Accelerate. Sete leituras para quem precisa reportar qualidade ou propor métricas.

https://qa-lab-playground-web.vercel.app/biblioteca/trilhas/medir-qualidade-sem-se-enganar?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post07

#QA #MetricasDeQualidade #TestesDeSoftware #EngenhariaDeSoftware

---

## Post 8 — Bugs intermitentes

Uma falha que aparece uma vez em cada dez tentativas continua sendo uma falha.

Marcar "não reproduzível" cedo demais faz o time perder pistas. Afirmar certeza sem dados também atrapalha.

Quando o bug não se repete sempre, o contexto vira a principal evidência:

1. Registre quantas vezes falhou e em quantas tentativas. Não invente uma taxa.
2. Mude uma variável por vez: dados, ordem das ações, navegador, rede ou sessão.
3. Anexe logs e horários que permitam cruzar o que a tela mostrou com o que o servidor recebeu.

Um exemplo: o botão de salvar às vezes não persiste a edição. Se a falha só acontece depois de renovar o login, essa condição vale mais do que dez capturas de tela iguais.

E um vídeo longo prova que algo aconteceu, mas não explica em que condição acontece.

https://qa-lab-playground-web.vercel.app/blog/investigando-bugs-intermitentes?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post08

#QA #Debugging #TestesDeSoftware #QualidadeDeSoftware

---

## Post 9 — Plano de testes sem burocracia

"Testar tudo" não é escopo.

Um plano de testes serve para combinar três coisas: o que vai ser investigado, por que aquilo importa e que risco continua aberto. Ele não precisa virar um documento de 20 páginas antes de o time começar.

O meu cabe em uma página:

→ Objetivo da rodada e a mudança que está sendo avaliada.
→ Os riscos mais relevantes e os fluxos que precisam funcionar.
→ Dados, ambientes e dependências que podem limitar o teste.
→ O que fica fora do escopo, escrito, não subentendido.
→ Que evidência vai mostrar que terminamos.

E quando o prazo ou a mudança mudar, o plano muda junto, e o risco que sobrou é comunicado. Senão a decisão de entrega fica apoiada numa falsa sensação de cobertura.

https://qa-lab-playground-web.vercel.app/blog/primeiro-plano-de-testes-enxuto?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post09

#QA #PlanoDeTestes #TestesDeSoftware #QualidadeDeSoftware

---

## Post 10 — IA e testes, com os pés no chão

Todo time está perguntando se dá para usar IA para escrever testes.

Antes de responder com base em demo de ferramenta, vale olhar o que a pesquisa já mediu.

Montamos uma trilha curta na biblioteca do QA Lab, "IA e testes, com os pés no chão", para quem vai adotar ou avaliar IA no trabalho de teste:

→ Um levantamento amplo sobre testes de software com LLMs.
→ Uma avaliação empírica de LLMs gerando testes de unidade.
→ O relato da Meta sobre melhorar testes de unidade com LLMs dentro da empresa.
→ Metamorphic Testing, que ajuda a testar sistemas sem resposta exata, como os de IA.
→ E o relatório DORA 2024, que mediu o efeito da IA na entrega em times reais.

A minha leitura até agora: IA ajuda a produzir testes mais rápido, mas a pergunta de sempre continua de pé. Esse teste pega um defeito que importa?

Você já usa IA nos testes do seu time? Como está sendo?

https://qa-lab-playground-web.vercel.app/biblioteca/trilhas/ia-e-testes?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=post10

#QA #InteligenciaArtificial #TestesDeSoftware #LLM

---

## Reserva

Se algum post render conversa e você quiser um extra no mesmo tema, o artigo "Evidências úteis sem excesso de capturas de tela" ainda não foi usado:
https://qa-lab-playground-web.vercel.app/blog/evidencia-util-em-bug-report?utm_source=linkedin&utm_medium=social&utm_campaign=lancamento&utm_content=reserva01
