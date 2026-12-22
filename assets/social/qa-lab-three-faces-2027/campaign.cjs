// Fonte editorial da campanha. Legendas e slides completos nos dois idiomas.
module.exports = [
  {
    id: 1, slug: "conheca-o-qa-lab", theme: "night", path: "/", layout: "launch",
    pt: {
      title: "Um lugar para estudar QA com critério.",
      caption: `Construí o QA Lab para reunir coisas que ajudam a pensar melhor sobre qualidade de software.

O projeto tem um blog, guias de ferramentas, uma biblioteca de referências e percursos de estudo. Tudo conectado por uma pergunta: como essa leitura ajuda no trabalho de quem cuida da qualidade?

Você pode começar por um problema, encontrar uma ferramenta relacionada e consultar uma referência. Se quiser organizar o raciocínio, há um caderno para registrar perguntas, evidências e próximos passos.

O projeto é feito por mim e pelo Gustavo Alves. O artigo que abre o blog, “As três faces de QA: o que esperar de 2027”, é um texto meu sobre verificação humana, visão de produto e engenharia de qualidade.

O site público está disponível em português e inglês, sem exigir cadastro para consultar o conteúdo.

Conheça o QA Lab:`,
      tags: ["QA", "QualidadeDeSoftware", "TestesDeSoftware"],
      slides: [{ eyebrow: "CONHEÇA O PROJETO", title: "Estudar QA\ncom critério.", highlight: "com critério.", body: "Perguntas melhores. Referências para consultar. Ideias para aplicar.", items: ["Blog", "Ferramentas", "Biblioteca"], cta: "Explore o QA Lab" }],
    },
    en: {
      title: "A place to study QA with purpose.",
      caption: `I built QA Lab to bring together resources that help us think more carefully about software quality.

The project includes a blog, tool guides, a reference library and study paths. They share a question: how can this material help someone working on quality?

Start with a problem, find a related tool and consult a reference. There is also a notebook for recording questions, evidence and next steps.

Gustavo Alves and I work on the project together. The article introducing the blog, “The Three Faces of QA: What to Expect in 2027,” is my perspective on human verification, product thinking and quality engineering.

The public site is available in Portuguese and English. You can browse the resources without creating an account.

Explore QA Lab:`,
      tags: ["QA", "SoftwareQuality", "SoftwareTesting"],
      slides: [{ eyebrow: "MEET THE PROJECT", title: "Study QA\nwith purpose.", highlight: "with purpose.", body: "Better questions. References to consult. Ideas to apply.", items: ["Blog", "Tools", "Library"], cta: "Explore QA Lab" }],
    },
  },
  {
    id: 2, slug: "meu-artigo-qa-2027", theme: "paper", path: "/blog/the-three-faces-of-qa-2027", carousel: true,
    pt: {
      title: "As três faces de QA: o que esperar de 2027",
      caption: `O que acontece com QA quando implementar software fica cada vez mais fácil?

Essa pergunta deu origem ao meu artigo “As três faces de QA: o que esperar de 2027”.

Minha hipótese é que a capacidade de conectar três dimensões ganhará importância: investigar o produto, entender o negócio e construir soluções técnicas para problemas de qualidade.

O texto passa pelo ciclo de desenvolvimento com IA, pelo risco de agentes herdarem uma premissa errada e pelo valor da verificação independente.

Também faço uma distinção: a necessidade de qualidade pode aumentar sem que todas as empresas contratem mais pessoas com o título de QA. A transformação envolve responsabilidades e competências, e o mercado pode evoluir de formas diferentes.

É uma previsão que proponho discutir e observar ao longo de 2027.

Publiquei o artigo completo no blog do QA Lab, em português e inglês, com minha assinatura.

Leia e conheça a hipótese:`,
      tags: ["QA", "InteligenciaArtificial", "EngenhariaDeQualidade"],
      slides: [
        { eyebrow: "NOVO TEXTO · JOÃO CENTRONE", title: "As três\nfaces de QA.", highlight: "faces de QA.", body: "O que esperar de 2027? Uma hipótese sobre a evolução do trabalho de qualidade.", layout: "cover" },
        { eyebrow: "01 / O CONTEXTO", title: "Construir ficou\nmais acessível.", body: "Gerar uma aplicação exige cada vez menos barreiras. Entender seus riscos continua sendo uma tarefa importante.", layout: "statement" },
        { eyebrow: "02 / A PERGUNTA", title: "Quem questiona\na premissa?", body: "Quando requisitos, código e testes partem da mesma interpretação, uma regra mal entendida pode atravessar o processo.", layout: "statement" },
        { eyebrow: "03 / A HIPÓTESE", title: "Três dimensões\nconectadas.", items: ["Investigar como quem testa", "Pensar como quem analisa o negócio", "Construir como quem desenvolve"], layout: "list" },
        { eyebrow: "04 / LEIA NO BLOG", title: "Como QA pode\nevoluir em 2027?", body: "Verificação humana, visão de produto e engenharia de qualidade na era da IA.", cta: "Leia o artigo completo", layout: "closing" },
      ],
    },
    en: {
      title: "The Three Faces of QA: What to Expect in 2027",
      caption: `What happens to QA when implementing software becomes increasingly accessible?

That question led me to write “The Three Faces of QA: What to Expect in 2027.”

My hypothesis is that connecting three dimensions will become increasingly valuable: investigating the product, understanding the business and building technical solutions to quality problems.

The article examines an AI-assisted development lifecycle, the risk of agents inheriting an incorrect assumption and the value of independent verification.

I also make a distinction: a growing need for quality does not mean every company will hire more people with QA in their job title. Responsibilities and skills may change, and different markets may evolve differently.

This is a forecast I want to discuss and observe throughout 2027.

The complete article is on the QA Lab blog, in English and Portuguese, under my name.

Read the article and explore the hypothesis:`,
      tags: ["QA", "ArtificialIntelligence", "QualityEngineering"],
      slides: [
        { eyebrow: "NEW ARTICLE · JOÃO CENTRONE", title: "The three\nfaces of QA.", highlight: "faces of QA.", body: "What should we expect in 2027? A hypothesis about the evolution of quality work.", layout: "cover" },
        { eyebrow: "01 / THE CONTEXT", title: "Building software\nis more accessible.", body: "Generating an application faces fewer barriers. Understanding its risks remains important.", layout: "statement" },
        { eyebrow: "02 / THE QUESTION", title: "Who questions\nthe assumption?", body: "When requirements, code and tests share one interpretation, a misunderstood rule can travel through the process.", layout: "statement" },
        { eyebrow: "03 / THE HYPOTHESIS", title: "Three connected\ndimensions.", items: ["Investigate like a tester", "Think like a business analyst", "Build like a developer"], layout: "list" },
        { eyebrow: "04 / ON THE BLOG", title: "How might QA\nevolve in 2027?", body: "Human verification, product thinking and quality engineering in the AI era.", cta: "Read the full article", layout: "closing" },
      ],
    },
  },
  {
    id: 3, slug: "tres-faces-uma-visao", theme: "forest", path: "/blog/the-three-faces-of-qa-2027", carousel: true,
    pt: {
      title: "Testar, entender o negócio e construir soluções",
      caption: `Uma pergunta acompanha cada uma das três faces que proponho para QA.

Quem testa: o produto realmente funciona como deveria?

Quem olha para produto e negócio: estamos construindo a coisa certa?

Quem atua como QADev: como podemos usar engenharia para melhorar a qualidade?

São perspectivas que podem aparecer na mesma conversa. Uma dúvida sobre o limite de transferência de um banco pode exigir entendimento da regra, investigação do comportamento e uma ferramenta que ajude a verificar os dados.

Isso não exige que toda pessoa de QA domine tudo ou que as especializações desapareçam. O equilíbrio depende do produto, do time e dos riscos.

O valor que vejo está na capacidade de conectar essas perspectivas e ajudar a equipe a tomar decisões melhores.

Desenvolvi essa hipótese no meu artigo do QA Lab.

Conheça as três faces:`,
      tags: ["QA", "QADev", "QualidadeDeSoftware"],
      slides: [
        { eyebrow: "AS TRÊS FACES DE QA", title: "Testar. Entender.\nConstruir.", body: "Três perspectivas para orientar o trabalho de qualidade.", layout: "framework", items: ["Quem testa", "Produto e negócio", "QADev"] },
        { eyebrow: "A PRIMEIRA FACE", title: "O produto funciona\ncomo deveria?", body: "Investigar, explorar e questionar comportamentos que os critérios talvez não tenham previsto.", layout: "statement" },
        { eyebrow: "A SEGUNDA FACE", title: "Estamos construindo\na coisa certa?", body: "Entender o problema de negócio e discutir as premissas por trás dos requisitos.", layout: "statement" },
        { eyebrow: "A TERCEIRA FACE", title: "Como construir\nmais qualidade?", body: "Criar ferramentas, integrações e soluções técnicas que ajudem o time a verificar e decidir.", layout: "statement" },
        { eyebrow: "UMA HIPÓTESE PARA 2027", title: "Uma visão\nde qualidade.", body: "O equilíbrio entre as três faces depende do contexto. A conexão entre elas é o centro da proposta.", cta: "Conheça o artigo", layout: "closing" },
      ],
    },
    en: {
      title: "Testing, business understanding and engineering",
      caption: `Each of the three QA faces I propose starts with a question.

The tester: does the product actually work as it should?

Product and business analysis: are we building the right thing?

The QADev: how can we use engineering to improve quality?

These perspectives can meet in one conversation. A question about a bank's transfer limit may require understanding the rule, investigating behavior and building a tool to verify the data.

This does not require every QA professional to master every skill or suggest that specializations will disappear. The balance depends on the product, team and risks.

The value I see is in connecting these perspectives and helping the team make better decisions.

I develop this hypothesis in my QA Lab article.

Explore the three faces:`,
      tags: ["QA", "QADev", "SoftwareQuality"],
      slides: [
        { eyebrow: "THE THREE FACES OF QA", title: "Test. Understand.\nBuild.", body: "Three perspectives to guide quality work.", layout: "framework", items: ["The tester", "Product and business", "QADev"] },
        { eyebrow: "THE FIRST FACE", title: "Does the product\nwork as it should?", body: "Investigate, explore and question behavior the acceptance criteria may not have anticipated.", layout: "statement" },
        { eyebrow: "THE SECOND FACE", title: "Are we building\nthe right thing?", body: "Understand the business problem and discuss the assumptions behind requirements.", layout: "statement" },
        { eyebrow: "THE THIRD FACE", title: "How can we engineer\nbetter quality?", body: "Build tools, integrations and technical solutions that help teams verify and decide.", layout: "statement" },
        { eyebrow: "A HYPOTHESIS FOR 2027", title: "One quality\nvision.", body: "The balance depends on context. Connecting the three perspectives is the heart of the proposal.", cta: "Explore the article", layout: "closing" },
      ],
    },
  },
  {
    id: 4, slug: "premissa-compartilhada", theme: "night", path: "/blog/the-three-faces-of-qa-2027", carousel: true,
    pt: {
      title: "Uma premissa errada pode passar por todos os agentes",
      caption: `Imagine este requisito: bloquear transferências quando o limite diário do cliente for ultrapassado.

A IA interpreta “limite diário” como um limite por transação. Gera os critérios de aceite com essa interpretação. Outro agente implementa. Outro cria os testes. A revisão não encontra o problema.

Cada transferência isolada passa na validação. A soma das transferências do dia fica fora da verificação.

Esse exemplo hipotético está no meu artigo sobre as três faces de QA. Ele ilustra um risco: agentes diferentes podem herdar a mesma premissa da especificação inicial.

A independência de verificação precisa alcançar a regra de negócio. Podemos começar pedindo exemplos concretos: duas transferências permitidas individualmente deveriam ser bloqueadas quando somadas?

IA pode participar desse trabalho. O time ainda precisa definir como questionar as premissas e qual evidência sustenta a decisão.

Leia o exemplo e a discussão completa:`,
      tags: ["QA", "InteligenciaArtificial", "Requisitos"],
      slides: [
        { eyebrow: "EXEMPLO HIPOTÉTICO DO ARTIGO", title: "Os testes passaram.\nA regra estava errada.", highlight: "A regra estava errada.", body: "Uma interpretação equivocada pode atravessar requisitos, código, testes e revisão.", layout: "cover" },
        { eyebrow: "01 / O REQUISITO", title: "Limite diário\nde transferência.", body: "A regra considera o total acumulado pelo cliente ao longo do dia.", layout: "statement" },
        { eyebrow: "02 / A INTERPRETAÇÃO", title: "O agente verifica\ncada transação.", body: "A implementação e os testes herdam o limite por operação. O valor acumulado não entra nos cenários.", layout: "statement" },
        { eyebrow: "03 / A VERIFICAÇÃO INDEPENDENTE", title: "E quando as\ntransferências somam?", body: "Um exemplo de negócio pode revelar o que os testes derivados da mesma premissa deixaram de perguntar.", layout: "statement" },
        { eyebrow: "04 / AS TRÊS FACES DE QA", title: "Questione a regra\nantes de confirmá-la.", body: "No artigo, discuto o papel da verificação humana em um ciclo de desenvolvimento com IA.", cta: "Leia a discussão", layout: "closing" },
      ],
    },
    en: {
      title: "An incorrect assumption can pass through every agent",
      caption: `Imagine this requirement: block transfers when a customer's daily limit is exceeded.

AI interprets “daily limit” as a limit per transaction. It generates acceptance criteria from that interpretation. Another agent implements it. Another writes the tests. The review misses the issue.

Each individual transfer passes validation. The sum of the day's transfers is never checked.

This hypothetical example appears in my article on the three faces of QA. It illustrates a risk: different agents can inherit the same assumption from the initial specification.

Independent verification needs to reach the business rule. We can start with concrete examples: should two individually allowed transfers be blocked when their total exceeds the daily limit?

AI can assist with this work. The team still needs to establish how assumptions will be questioned and what evidence supports the decision.

Read the example and the full discussion:`,
      tags: ["QA", "ArtificialIntelligence", "Requirements"],
      slides: [
        { eyebrow: "HYPOTHETICAL ARTICLE EXAMPLE", title: "The tests passed.\nThe rule was wrong.", highlight: "The rule was wrong.", body: "A mistaken interpretation can travel through requirements, code, tests and review.", layout: "cover" },
        { eyebrow: "01 / THE REQUIREMENT", title: "A daily\ntransfer limit.", body: "The rule considers the customer's cumulative total throughout the day.", layout: "statement" },
        { eyebrow: "02 / THE INTERPRETATION", title: "The agent checks\neach transaction.", body: "Implementation and tests inherit a per-operation limit. The cumulative amount never enters the scenarios.", layout: "statement" },
        { eyebrow: "03 / INDEPENDENT VERIFICATION", title: "What happens when\nthe transfers add up?", body: "A business example can reveal what tests derived from the same assumption never questioned.", layout: "statement" },
        { eyebrow: "04 / THE THREE FACES OF QA", title: "Question the rule\nbefore confirming it.", body: "In the article, I discuss human verification in an AI-assisted development lifecycle.", cta: "Read the discussion", layout: "closing" },
      ],
    },
  },
  {
    id: 5, slug: "lacuna-de-verificacao", theme: "paper", path: "/blog/the-three-faces-of-qa-2027", layout: "gap",
    pt: {
      title: "Quem verifica tudo isso?",
      caption: `Gerar uma aplicação é uma etapa. Construir confiança no que ela faz exige outras.

Precisamos entender a regra, investigar os riscos, observar o comportamento e decidir se a evidência é suficiente para entregar.

No meu artigo sobre QA em 2027, uso a expressão “lacuna de verificação” para descrever uma possibilidade: a capacidade de produzir software crescer mais rápido que a capacidade de entendê-lo e validá-lo.

É um conceito que proponho para a discussão. O desenho deste post não representa uma medição nem uma previsão numérica.

A pergunta prática para o time é: o que precisa mudar na nossa forma de verificar quando passamos a construir mais rápido?

Talvez seja necessário esclarecer melhor as regras, criar ferramentas de investigação ou reservar tempo para explorar comportamentos inesperados. A resposta depende do contexto.

Desenvolvi essa ideia no artigo completo:`,
      tags: ["QA", "EngenhariaDeSoftware", "InteligenciaArtificial"],
      slides: [{ eyebrow: "UMA IDEIA DO ARTIGO", title: "Quem verifica\ntudo isso?", body: "E se a capacidade de construir crescer mais rápido que a capacidade de validar?", items: ["Produzir software", "Entender e verificar"], note: "Ilustração conceitual. Não representa dados medidos.", cta: "Conheça a hipótese" }],
    },
    en: {
      title: "Who verifies all of this?",
      caption: `Generating an application is one step. Building confidence in its behavior takes additional work.

We need to understand the rule, investigate risks, observe behavior and decide whether the evidence is sufficient for release.

In my article on QA in 2027, I use “verification gap” to describe a possibility: software production capacity growing faster than our ability to understand and validate it.

This is a concept I propose for discussion. The illustration in this post is not measured data or a numerical forecast.

The practical question for a team is: what needs to change in verification when we start building faster?

We may need clearer rules, better investigation tools or time to explore unexpected behavior. The answer depends on context.

I develop the idea in the full article:`,
      tags: ["QA", "SoftwareEngineering", "ArtificialIntelligence"],
      slides: [{ eyebrow: "AN IDEA FROM THE ARTICLE", title: "Who verifies\nall of this?", body: "What if our capacity to build grows faster than our capacity to validate?", items: ["Produce software", "Understand and verify"], note: "Conceptual illustration. Not measured data.", cta: "Explore the hypothesis" }],
    },
  },
  {
    id: 6, slug: "teste-exploratorio", theme: "forest", path: "/blog/the-three-faces-of-qa-2027", layout: "question",
    pt: {
      title: "Qual foi a última premissa que você questionou?",
      caption: `Quando exploro uma aplicação, tento perceber o que estou aprendendo durante a própria investigação.

Uma ação muda o estado da tela. Esse estado sugere outro cenário. O novo cenário revela uma dúvida sobre a regra. A sessão segue por um caminho que eu não teria escrito inteiro antes de começar.

Essa capacidade de adaptar a investigação é uma das razões pelas quais destaco o teste exploratório no meu artigo sobre as três faces de QA.

IA pode sugerir variações e ajudar a organizar cenários. Quem testa precisa avaliar quais perguntas importam para aquele produto, naquele contexto.

Um exercício para a próxima sessão: escolha uma regra e varie os dados, a sequência das ações e o momento em que elas acontecem. Registre o que cada variação ensinou.

O resultado pode ser um defeito, uma dúvida de negócio ou uma decisão mais bem sustentada.

Leia essa perspectiva no artigo:`,
      tags: ["QA", "TesteExploratorio", "QualidadeDeSoftware"],
      slides: [{ eyebrow: "A FACE DE QUEM TESTA", title: "Qual premissa\nvocê questionou\nhoje?", highlight: "você questionou", body: "Explorar é aprender e adaptar a investigação ao que aparece.", items: ["Dados", "Sequências", "Contexto"], cta: "Leia a perspectiva no blog" }],
    },
    en: {
      title: "What assumption did you last question?",
      caption: `When I explore an application, I pay attention to what I learn during the investigation itself.

An action changes the screen's state. That state suggests another scenario. The new scenario reveals a question about the rule. The session follows a path I could not have fully scripted beforehand.

This ability to adapt an investigation is one reason I highlight exploratory testing in my article on the three faces of QA.

AI can suggest variations and help organize scenarios. The tester still needs to assess which questions matter for that product in that context.

Try this in your next session: choose a rule and vary the data, action sequence and timing. Record what each variation taught you.

The result might be a defect, a business question or a decision supported by better evidence.

Read this perspective in the article:`,
      tags: ["QA", "ExploratoryTesting", "SoftwareQuality"],
      slides: [{ eyebrow: "THE TESTER'S PERSPECTIVE", title: "What assumption\ndid you question\ntoday?", highlight: "did you question", body: "Exploration means learning and adapting the investigation to what you discover.", items: ["Data", "Sequences", "Context"], cta: "Read the perspective on the blog" }],
    },
  },
  {
    id: 7, slug: "decisoes-de-qualidade", theme: "night", path: "/blog/the-three-faces-of-qa-2027", layout: "decision",
    pt: {
      title: "Que decisão de qualidade você ajudou a tomar?",
      caption: `Uma forma de olhar para o próprio trabalho de QA é perguntar: que decisão eu ajudei o time a tomar?

Pode ter sido esclarecer um limite antes da implementação, investigar uma falha que aparecia em uma condição específica ou mostrar que ainda faltava evidência para liberar uma mudança.

As ferramentas participam dessas decisões. O valor do trabalho também depende de saber qual risco investigar, como mostrar o que foi observado e como comunicar as limitações.

No meu artigo sobre 2027, defendo a importância de conectar pensamento crítico, entendimento de negócio e capacidade técnica.

Para revisar uma entrega recente, experimente registrar três coisas: o risco que você considerou, a evidência que encontrou e a decisão que essa informação apoiou.

Esse registro pode ajudar a explicar sua contribuição para a qualidade.

A discussão completa está no blog do QA Lab:`,
      tags: ["QA", "EngenhariaDeQualidade", "CarreiraEmTecnologia"],
      slides: [{ eyebrow: "QUALIDADE COMO TRABALHO DE DECISÃO", title: "Que decisão\nvocê ajudou\no time a tomar?", body: "Uma pergunta para tornar sua contribuição visível.", items: ["Risco considerado", "Evidência encontrada", "Decisão apoiada"], cta: "Leia a reflexão no blog" }],
    },
    en: {
      title: "Which quality decision did you help the team make?",
      caption: `One way to reflect on QA work is to ask: which decision did I help the team make?

Perhaps you clarified a limit before implementation, investigated a failure under specific conditions or showed that more evidence was needed before releasing a change.

Tools contribute to those decisions. The work also depends on identifying meaningful risks, showing what was observed and communicating limitations.

In my article about 2027, I discuss connecting critical thinking, business understanding and technical capability.

To review a recent delivery, record three things: the risk you considered, the evidence you found and the decision that information supported.

That record can help explain your contribution to quality.

The full discussion is on the QA Lab blog:`,
      tags: ["QA", "QualityEngineering", "TechCareers"],
      slides: [{ eyebrow: "QUALITY WORK SUPPORTS DECISIONS", title: "Which decision\ndid you help\nthe team make?", body: "A question that makes your contribution visible.", items: ["Risk considered", "Evidence found", "Decision supported"], cta: "Read the reflection on the blog" }],
    },
  },
  {
    id: 8, slug: "qadev-na-pratica", theme: "paper", path: "/blog/the-three-faces-of-qa-2027", carousel: true,
    pt: {
      title: "QADev: desenvolver soluções para problemas de qualidade",
      caption: `No meu artigo, chamo de QADev a dimensão de QA que usa desenvolvimento de software para resolver problemas de qualidade.

Ela pode aparecer em uma ferramenta que valida dados de teste, em uma API para preparar ambientes ou em uma integração que facilita investigar falhas de produção.

Automações de teste fazem parte desse repertório. Também há trabalho técnico em tornar o sistema mais observável, reduzir o esforço para reproduzir um defeito ou melhorar a informação que chega ao time.

Um jeito de encontrar uma oportunidade é observar uma dificuldade recorrente: onde a equipe perde contexto, repete trabalho ou demora para verificar uma hipótese?

A partir daí, vale construir uma solução pequena e avaliar se ela melhora a investigação ou a decisão.

Essa é uma das três faces que proponho para discutir a evolução de QA.

Leia o artigo completo:`,
      tags: ["QADev", "QA", "EngenhariaDeQualidade"],
      slides: [
        { eyebrow: "A TERCEIRA FACE DE QA", title: "QADev:\nconstruir para\nmelhorar a qualidade.", highlight: "QADev:", layout: "cover", body: "Ideias de soluções técnicas que ajudam a verificar e investigar." },
        { eyebrow: "01 / DADOS DE TESTE", title: "Preparar dados\ncom confiança.", body: "Criar uma ferramenta que valida a massa e facilita reproduzir as condições do teste.", layout: "statement" },
        { eyebrow: "02 / AMBIENTES", title: "Tornar o cenário\nreproduzível.", body: "Construir uma API ou integração para preparar o ambiente necessário à investigação.", layout: "statement" },
        { eyebrow: "03 / INVESTIGAÇÃO", title: "Reunir os sinais\nde uma falha.", body: "Conectar logs, dados e contexto para que a equipe consiga testar suas hipóteses.", layout: "statement" },
        { eyebrow: "04 / COMECE PELO PROBLEMA", title: "Qual dificuldade\nvocê pode reduzir?", body: "No artigo, conecto essa capacidade técnica à visão de negócio e à investigação do produto.", cta: "Conheça a proposta de QADev", layout: "closing" },
      ],
    },
    en: {
      title: "QADev: building solutions to quality problems",
      caption: `In my article, I use QADev to describe the dimension of QA that applies software development to quality problems.

It might take the form of a test-data validator, an API for preparing environments or an integration that helps investigate production failures.

Test automation belongs in this toolkit. Technical quality work can also improve observability, reduce the effort needed to reproduce a defect or improve the information available to the team.

Look for a recurring difficulty: where does the team lose context, repeat work or struggle to verify a hypothesis?

From there, build a small solution and assess whether it improves investigation or decision-making.

This is one of the three faces I propose for discussing the evolution of QA.

Read the full article:`,
      tags: ["QADev", "QA", "QualityEngineering"],
      slides: [
        { eyebrow: "THE THIRD FACE OF QA", title: "QADev:\nbuilding for\nbetter quality.", highlight: "QADev:", layout: "cover", body: "Technical solutions that support verification and investigation." },
        { eyebrow: "01 / TEST DATA", title: "Prepare data\nwith confidence.", body: "Build a tool that validates test data and makes test conditions easier to reproduce.", layout: "statement" },
        { eyebrow: "02 / ENVIRONMENTS", title: "Make the scenario\nreproducible.", body: "Build an API or integration that prepares the environment needed for investigation.", layout: "statement" },
        { eyebrow: "03 / INVESTIGATION", title: "Connect the signals\nbehind a failure.", body: "Bring together logs, data and context so the team can test its hypotheses.", layout: "statement" },
        { eyebrow: "04 / START WITH THE PROBLEM", title: "Which difficulty\ncould you reduce?", body: "The article connects this technical capability with business understanding and product investigation.", cta: "Explore the QADev proposal", layout: "closing" },
      ],
    },
  },
  {
    id: 9, slug: "entender-a-regra", theme: "forest", path: "/blog/the-three-faces-of-qa-2027", layout: "rule",
    pt: {
      title: "A qualidade começa no entendimento da regra",
      caption: `“O cliente não pode ultrapassar o limite.”

Antes de escolher os casos de teste, algumas perguntas precisam entrar na conversa.

Limite por operação ou acumulado? Em qual período? O que acontece quando uma operação é cancelada? Quem confirma o comportamento esperado?

Essas perguntas influenciam requisitos, implementação e testes. Uma resposta presumida em silêncio pode se espalhar por todos os artefatos.

É por isso que incluo análise de produto e negócio entre as três faces de QA.

A pessoa de QA pode contribuir trazendo exemplos, discutindo ambiguidades e relacionando uma regra ao problema que o usuário precisa resolver.

No artigo, uso um exemplo bancário hipotético para mostrar o que acontece quando uma interpretação equivocada é herdada por diferentes agentes de IA.

Leia a discussão completa:`,
      tags: ["QA", "Requisitos", "AnaliseDeNegocios"],
      slides: [{ eyebrow: "PRODUTO E ANÁLISE DE NEGÓCIO", title: "A qualidade começa\nno entendimento\nda regra.", body: "“Limite” por transação ou acumulado no dia?", items: ["Esclareça o período", "Peça exemplos", "Confirme a expectativa"], cta: "Veja o exemplo no artigo" }],
    },
    en: {
      title: "Quality starts with understanding the rule",
      caption: `“The customer must not exceed the limit.”

Before selecting test cases, some questions need to enter the conversation.

Is the limit per operation or cumulative? Over which period? What happens when an operation is canceled? Who confirms the expected behavior?

These questions shape requirements, implementation and testing. A silently assumed answer can spread across every artifact.

That is why I include product and business analysis among the three faces of QA.

QA professionals can contribute examples, discuss ambiguity and connect a rule to the problem the user needs to solve.

In the article, I use a hypothetical banking example to show what happens when different AI agents inherit the same mistaken interpretation.

Read the full discussion:`,
      tags: ["QA", "Requirements", "BusinessAnalysis"],
      slides: [{ eyebrow: "PRODUCT AND BUSINESS ANALYSIS", title: "Quality starts\nwith understanding\nthe rule.", body: "A limit per transfer, or a cumulative daily limit?", items: ["Clarify the period", "Ask for examples", "Confirm expectations"], cta: "See the example in the article" }],
    },
  },
  {
    id: 10, slug: "ferramentas-com-proposito", theme: "night", path: "/ferramentas", layout: "tools",
    pt: {
      title: "Antes da ferramenta, o problema",
      caption: `“Qual ferramenta eu estudo agora?”

Eu começaria identificando uma tarefa que quero conseguir realizar.

Investigar uma requisição? Automatizar um fluxo de interface? Consultar os dados que sustentam um resultado? Entender o comportamento de uma API sob carga?

Essas perguntas ajudam a escolher um ponto de partida para estudar.

O QA Lab reúne 45 guias de ferramentas, organizados por área. Cada guia traz uma introdução, tópicos para estudar, documentação oficial e materiais selecionados.

Você pode abrir Playwright para estudar automação web, Postman para explorar APIs ou SQL para conferir dados. São exemplos de caminhos; a escolha depende do problema e do contexto do time.

A ideia é sair de uma lista de nomes para uma pergunta de trabalho que você consiga investigar.

Explore os guias de ferramentas:`,
      tags: ["QA", "FerramentasDeQA", "AutomacaoDeTestes"],
      slides: [{ eyebrow: "45 GUIAS DE FERRAMENTAS", title: "Antes da ferramenta,\no problema.", highlight: "o problema.", body: "Escolha uma pergunta de trabalho para orientar o estudo.", items: ["Interface → Playwright", "API → Postman", "Dados → SQL"], note: "Exemplos de caminhos de estudo.", cta: "Explore os guias" }],
    },
    en: {
      title: "Start with the problem before the tool",
      caption: `“Which tool should I learn next?”

I would start by identifying a task I want to be able to perform.

Investigate a request? Automate a UI flow? Query the data behind a result? Understand an API's behavior under load?

Those questions help establish a starting point for study.

QA Lab brings together 45 tool guides, organized by area. Each guide includes an introduction, study topics, official documentation and selected resources.

You can explore Playwright for web automation, Postman for API investigation or SQL for data checks. These are examples of learning paths; the choice depends on the problem and the team's context.

The goal is to move from a list of names to a work-related question you can investigate.

Explore the tool guides:`,
      tags: ["QA", "QATools", "TestAutomation"],
      slides: [{ eyebrow: "45 TOOL GUIDES", title: "Start with\nthe problem.", highlight: "the problem.", body: "Choose a work-related question to guide your learning.", items: ["UI → Playwright", "API → Postman", "Data → SQL"], note: "Examples of study directions.", cta: "Explore the guides" }],
    },
  },
  {
    id: 11, slug: "biblioteca-com-evidencias", theme: "paper", path: "/biblioteca", carousel: true,
    pt: {
      title: "O que sustenta essa decisão de qualidade?",
      caption: `Uma referência pode ampliar uma discussão de qualidade quando entendemos o que ela diz e em qual contexto se aplica.

A biblioteca do QA Lab reúne livros, artigos, normas, guias e pesquisa recente sobre qualidade de software.

As referências curadas têm resumo, ideias principais, sugestões de aplicação e ressalvas. Também há citações em ABNT, APA e BibTeX para ajudar a localizar e registrar a fonte.

Você pode pesquisar por tema e seguir trilhas de leitura. Há caminhos para quem está entrando em QA, para quem quer estudar automação e para quem precisa discutir métricas ou o uso de IA nos testes.

Uma prática que proponho: escolha uma decisão do seu trabalho e procure uma referência que ajude a examiná-la. Depois registre o que é aplicável ao seu contexto e o que permanece em aberto.

Conheça a biblioteca:`,
      tags: ["QA", "QualidadeDeSoftware", "EstudoEmTecnologia"],
      slides: [
        { eyebrow: "A BIBLIOTECA DO QA LAB", title: "O que sustenta\nessa decisão?", highlight: "essa decisão?", body: "Referências para estudar qualidade de software e examinar suas escolhas.", layout: "cover" },
        { eyebrow: "01 / ENCONTRE UMA FONTE", title: "Livros, artigos,\nnormas e guias.", body: "Busque pelo tema que você precisa entender e veja como ele é tratado em diferentes tipos de fonte.", layout: "statement" },
        { eyebrow: "02 / ENTENDA O CONTEXTO", title: "Leia a ideia.\nObserve os limites.", body: "As referências curadas incluem resumo, ideias principais, aplicação e ressalvas.", layout: "statement" },
        { eyebrow: "03 / REGISTRE A REFERÊNCIA", title: "Volte à fonte\nquando precisar.", body: "Citações em ABNT, APA e BibTeX ajudam a registrar a obra e localizar sua origem.", layout: "citation", items: ["ABNT", "APA", "BibTeX"] },
        { eyebrow: "04 / CONTINUE O ESTUDO", title: "Encontre uma trilha\npara sua pergunta.", body: "Comece pelos fundamentos, aprofunde automação ou examine métricas e IA nos testes.", cta: "Explore a biblioteca", layout: "closing" },
      ],
    },
    en: {
      title: "What supports that quality decision?",
      caption: `A reference can broaden a quality discussion when we understand what it says and the context in which it applies.

The QA Lab library brings together books, papers, standards, guides and recent software quality research.

Curated references include summaries, key ideas, practical applications and caveats. ABNT, APA and BibTeX citations help you record and locate the source.

Search by topic or follow a reading path. There are paths for people entering QA, studying automation, discussing metrics or examining AI in testing.

Try this: choose a decision from your work and find a reference that helps you examine it. Then record what applies to your context and what remains uncertain.

Explore the library:`,
      tags: ["QA", "SoftwareQuality", "ContinuousLearning"],
      slides: [
        { eyebrow: "THE QA LAB LIBRARY", title: "What supports\nthat decision?", highlight: "that decision?", body: "References for studying software quality and examining your choices.", layout: "cover" },
        { eyebrow: "01 / FIND A SOURCE", title: "Books, papers,\nstandards and guides.", body: "Search for a topic you need to understand and examine how different sources address it.", layout: "statement" },
        { eyebrow: "02 / UNDERSTAND THE CONTEXT", title: "Read the idea.\nConsider its limits.", body: "Curated references include summaries, key ideas, applications and caveats.", layout: "statement" },
        { eyebrow: "03 / RECORD THE REFERENCE", title: "Return to the source\nwhen you need it.", body: "ABNT, APA and BibTeX citations help you record a work and locate its origin.", layout: "citation", items: ["ABNT", "APA", "BibTeX"] },
        { eyebrow: "04 / KEEP STUDYING", title: "Find a reading path\nfor your question.", body: "Start with foundations, explore automation or examine metrics and AI in testing.", cta: "Explore the library", layout: "closing" },
      ],
    },
  },
  {
    id: 12, slug: "comparar-ferramentas", theme: "forest", path: "/explorar/comparar", layout: "compare",
    pt: {
      title: "Compare ferramentas a partir de um problema real",
      caption: `Comparar ferramentas fica mais útil quando existe uma tarefa concreta para orientar a conversa.

O comparador do QA Lab permite colocar duas ou três ferramentas lado a lado usando as informações dos guias: área de uso, proposta, tópicos de estudo, documentação e materiais disponíveis.

Ele ajuda a organizar a investigação. A quantidade de links ou vídeos no guia representa o material de estudo reunido no acervo; não é uma nota de qualidade da ferramenta.

Depois de consultar o quadro, escolha uma tarefa pequena e tente realizá-la com as candidatas. Registre o que conseguiu verificar, as limitações encontradas e o que precisaria estudar antes de adotar uma delas.

Uma comparação pode terminar com uma escolha ou com uma pergunta melhor para o time.

Abra o comparador:`,
      tags: ["QA", "FerramentasDeQA", "TestesDeSoftware"],
      slides: [{ eyebrow: "O COMPARADOR DO QA LAB", title: "Compare a partir\ndo seu problema.", body: "Organize o que precisa entender antes de experimentar uma ferramenta.", items: ["Foco de uso", "O que estudar", "Documentação"], cta: "Abra o comparador" }],
    },
    en: {
      title: "Compare tools around a real problem",
      caption: `Tool comparisons become more useful when a concrete task guides the conversation.

The QA Lab comparison page places two or three tools side by side using information from their guides: area of use, purpose, study topics, documentation and available resources.

It helps organize investigation. The number of links or videos reflects study material in the collection; it is not a tool quality score.

After reviewing the table, choose a small task and try it with the candidates. Record what you could verify, the limitations you encountered and what you would need to learn before adopting a tool.

A comparison may produce a choice or a better question for the team.

Open the comparison page:`,
      tags: ["QA", "QATools", "SoftwareTesting"],
      slides: [{ eyebrow: "QA LAB TOOL COMPARISON", title: "Compare around\nyour problem.", body: "Organize what you need to understand before trying a tool.", items: ["Area of use", "What to study", "Documentation"], cta: "Open the comparison" }],
    },
  },
  {
    id: 13, slug: "caderno-de-estudo", theme: "night", path: "/explorar/caderno", layout: "notebook",
    pt: {
      title: "Leu? Registre o que vai fazer com isso",
      caption: `Depois de ler um material de QA, tento responder: o que eu faria diferente no meu projeto a partir dessa ideia?

O caderno do QA Lab foi pensado para organizar essa passagem entre leitura e aplicação.

Você pode abrir um material pelo acervo e registrar uma pergunta de análise, a evidência ou fonte, uma aplicação no projeto e o próximo passo. Também pode retomar os percursos de estudo e criar uma ficha para avaliar um projeto.

As notas ficam salvas no navegador. A exportação em Markdown permite guardar uma cópia ou compartilhar seu raciocínio.

Para começar, escolha uma leitura e escreva uma pergunta específica. Depois anote o que ainda precisaria observar para responder com segurança.

O objetivo é dar continuidade ao estudo com uma ação que você consiga explicar.

Abra seu caderno:`,
      tags: ["QA", "AprendizadoContinuo", "QualidadeDeSoftware"],
      slides: [{ eyebrow: "SEU CADERNO NO QA LAB", title: "Leu?\nO que você vai\nfazer com isso?", highlight: "fazer com isso?", body: "Transforme a leitura em uma investigação que você consegue retomar.", items: ["Pergunta", "Evidência", "Aplicação", "Próximo passo"], note: "Notas neste navegador. Exportação em Markdown.", cta: "Abra seu caderno" }],
    },
    en: {
      title: "You read it. What will you do with it?",
      caption: `After reading QA material, I try to answer: what would I do differently in my project because of this idea?

The QA Lab notebook helps organize that move from reading to application.

Open a resource from the collection and record an analysis question, evidence or source, a project application and a next step. You can also return to study paths or create a project assessment worksheet.

Notes are saved in your browser. Markdown export lets you keep a copy or share your reasoning.

To begin, choose a reading and write one specific question. Then record what you would still need to observe to answer it confidently.

The goal is to continue studying through an action you can explain.

Open your notebook:`,
      tags: ["QA", "ContinuousLearning", "SoftwareQuality"],
      slides: [{ eyebrow: "YOUR QA LAB NOTEBOOK", title: "You read it.\nWhat will you\ndo with it?", highlight: "do with it?", body: "Turn a reading into an investigation you can return to.", items: ["Question", "Evidence", "Application", "Next step"], note: "Notes stay in this browser. Markdown export available.", cta: "Open your notebook" }],
    },
  },
  {
    id: 14, slug: "qa-lab-bilingue", theme: "paper", path: "/", layout: "languages",
    pt: {
      title: "QA Lab em português e inglês",
      caption: `O site público do QA Lab agora tem versões em português e inglês.

O seletor fica no cabeçalho, inclusive no celular. Você escolhe o idioma e a preferência é mantida ao navegar.

A mudança inclui o blog, o artigo completo, os guias de ferramentas, a biblioteca e as páginas para explorar o acervo e registrar análises.

Os títulos originais de obras e os nomes de ferramentas são preservados. Vídeos e páginas externas continuam no idioma indicado pela fonte.

Para mim, essa versão amplia as formas de compartilhar o projeto e a discussão do artigo “As três faces de QA: o que esperar de 2027”.

Se você estuda em português e trabalha em um time que usa inglês, pode escolher a versão que faz mais sentido para a leitura.

Conheça o site e escolha seu idioma:`,
      tags: ["QA", "SoftwareQuality", "QualidadeDeSoftware"],
      slides: [{ eyebrow: "QA LAB EM DOIS IDIOMAS", title: "Português\ne English.", highlight: "English.", body: "Escolha o idioma para explorar o blog, os guias e a biblioteca.", items: ["Português", "English"], cta: "Conheça o site bilíngue" }],
    },
    en: {
      title: "QA Lab in English and Portuguese",
      caption: `The public QA Lab site is now available in English and Portuguese.

The language selector is in the header, including on mobile. Choose a language and your preference stays with you as you navigate.

The update includes the blog, the complete article, tool guides, the library and pages for exploring resources and recording analyses.

Original publication titles and tool names are preserved. External videos and pages remain in the language identified by their source.

For me, this makes it easier to share the project and the discussion in “The Three Faces of QA: What to Expect in 2027.”

If you study in Portuguese and work with an English-speaking team, you can choose the version that fits your reading.

Explore the site and choose your language:`,
      tags: ["QA", "SoftwareQuality", "SoftwareTesting"],
      slides: [{ eyebrow: "QA LAB IN TWO LANGUAGES", title: "English\nand Português.", highlight: "Português.", body: "Choose a language to explore the blog, tool guides and library.", items: ["English", "Português"], cta: "Explore the bilingual site" }],
    },
  },
  {
    id: 15, slug: "convite-para-discutir", theme: "forest", path: "/blog/the-three-faces-of-qa-2027", layout: "quote",
    pt: {
      title: "Três faces. Um propósito: qualidade",
      caption: `Três faces. Um propósito: qualidade.

Essa frase resume a hipótese que desenvolvi para discutir o futuro de QA: profissionais capazes de conectar investigação, entendimento do negócio e construção de soluções técnicas podem ter uma contribuição importante em processos com mais IA.

O equilíbrio entre essas dimensões varia. Produtos, riscos e organizações diferentes pedem combinações diferentes.

Também quero observar o que acontecerá no mercado em 2027. A previsão pode ser confirmada, questionada ou revelar uma transformação mais complexa do que imagino.

O artigo está no blog do QA Lab, com o raciocínio completo e um exemplo de requisito mal entendido que passa pelos testes.

Ao ler, pense na dimensão que mais aparece no seu trabalho hoje e naquela que você quer desenvolver. Sua experiência pode ajudar a discutir os limites da proposta.

Leia o texto e participe da conversa:`,
      tags: ["QA", "QADev", "EngenhariaDeQualidade"],
      slides: [{ eyebrow: "UMA HIPÓTESE DE JOÃO CENTRONE", title: "Três faces.\nUm propósito:\nqualidade.", highlight: "qualidade.", body: "Qual dimensão você quer desenvolver em 2027?", items: ["Investigar", "Entender", "Construir"], cta: "Leia e participe da conversa" }],
    },
    en: {
      title: "Three faces. One purpose: quality",
      caption: `Three faces. One purpose: quality.

That phrase summarizes my hypothesis about QA's future: professionals who connect investigation, business understanding and technical problem-solving may make an important contribution to increasingly AI-assisted processes.

The balance varies. Different products, risks and organizations call for different combinations.

I also want to observe what happens in the 2027 job market. The forecast may be supported, challenged or reveal a more complex transformation than I expect.

The full argument is on the QA Lab blog, including an example of a misunderstood requirement that passes its generated tests.

As you read, consider which dimension appears most in your work today and which one you want to develop. Your experience can help explore the proposal's limits.

Read the article and join the conversation:`,
      tags: ["QA", "QADev", "QualityEngineering"],
      slides: [{ eyebrow: "A HYPOTHESIS BY JOÃO CENTRONE", title: "Three faces.\nOne purpose:\nquality.", highlight: "quality.", body: "Which dimension do you want to develop in 2027?", items: ["Investigate", "Understand", "Build"], cta: "Read and join the conversation" }],
    },
  },
];
