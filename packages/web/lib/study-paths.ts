import { getExploreItems, type ExploreItem } from "@/lib/explore";

export type StudyStep = {
  itemId: string;
  reason: string;
  activity: string;
};

export type StudyPath = {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  level: "Iniciante" | "Intermediário";
  steps: StudyStep[];
};

/** Percursos que misturam leitura, referência, ferramenta e análise de projeto. */
export const studyPaths: StudyPath[] = [
  {
    slug: "fundamentos-e-risco",
    title: "Do requisito ao risco",
    summary: "Aprenda a formular perguntas de teste antes de escolher casos ou ferramentas.",
    outcome: "Uma lista curta de riscos, casos de teste e evidências esperadas para um fluxo.",
    level: "Iniciante",
    steps: [
      { itemId: "artigo:qa-antes-de-executar-testes", reason: "Comece pelo problema e pelas perguntas que antecedem a execução.", activity: "Escolha um fluxo e escreva três riscos que podem afetar o usuário." },
      { itemId: "referencia:the-art-of-software-testing", reason: "Use uma referência clássica para examinar como os casos podem revelar defeitos.", activity: "Identifique uma partição de equivalência e um valor limite no fluxo escolhido." },
      { itemId: "artigo:da-regra-ao-caso-de-teste", reason: "Transforme uma regra do produto em situações verificáveis.", activity: "Escreva dois casos de teste com resultado esperado claro." },
      { itemId: "projeto:qa-lab-playground", reason: "Observe um projeto de prática e relacione as perguntas aos sistemas disponíveis.", activity: "Descreva qual evidência confirmaria um defeito em um dos sistemas do projeto." },
    ],
  },
  {
    slug: "investigar-e-relatar",
    title: "Investigar e relatar um defeito",
    summary: "Saia de um comportamento suspeito com uma hipótese, evidência e relato reproduzível.",
    outcome: "Um relatório de bug que outra pessoa consegue reproduzir e avaliar.",
    level: "Iniciante",
    steps: [
      { itemId: "artigo:bug-report-reproduzivel", reason: "Veja quais informações tornam um relato acionável.", activity: "Escreva os passos mínimos para reproduzir um defeito conhecido ou hipotético." },
      { itemId: "artigo:investigando-bugs-intermitentes", reason: "Investigue a variação antes de concluir que um resultado é aleatório.", activity: "Liste dados, ambiente e tempo que podem alterar o resultado." },
      { itemId: "ferramenta:devtools", reason: "Aprenda a coletar sinais do navegador que ajudam a confirmar a hipótese.", activity: "Escolha uma informação de rede, console ou armazenamento que você anexaria ao relato." },
      { itemId: "artigo:evidencia-util-em-bug-report", reason: "Finalize com evidências que mostrem o observado sem esconder o contexto.", activity: "Revise o relato: esperado, observado, ambiente e evidência estão distinguíveis?" },
    ],
  },
  {
    slug: "automacao-confiavel",
    title: "Automação em que o time confia",
    summary: "Compare camadas de teste, escolha uma ferramenta e trate a instabilidade como um problema investigável.",
    outcome: "Uma proposta enxuta de automação com escopo, ferramenta e critério de confiabilidade.",
    level: "Intermediário",
    steps: [
      { itemId: "referencia:the-practical-test-pyramid", reason: "Decida em qual camada cada verificação oferece o melhor sinal.", activity: "Separe três comportamentos entre teste de unidade, integração e interface." },
      { itemId: "ferramenta:playwright", reason: "Examine os recursos de execução e investigação da ferramenta.", activity: "Escolha um fluxo E2E e defina qual resultado observável provaria que ele funciona." },
      { itemId: "referencia:eradicating-non-determinism-in-tests", reason: "Reconheça causas comuns de testes instáveis antes de aumentar a suíte.", activity: "Liste duas fontes de instabilidade e como isolá-las no fluxo escolhido." },
      { itemId: "ferramenta:github-actions", reason: "Conecte a suíte a uma rotina de feedback para o time.", activity: "Defina quando rodar o teste e qual falha deve bloquear a entrega." },
    ],
  },
];

export function findStudyPath(slug: string) {
  return studyPaths.find((path) => path.slug === slug);
}

export function resolveStudySteps(path: StudyPath, items: ExploreItem[] = getExploreItems()) {
  const byId = new Map(items.map((item) => [item.id, item]));
  return path.steps.map((step) => ({ ...step, item: byId.get(step.itemId) }));
}
