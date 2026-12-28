/**
 * Página de pré-lançamento da mentoria (/mentoria com FEATURE_MENTORSHIP desligada).
 * Arquivo de conteúdo: edite à vontade. Os textos em inglês ficam em content/i18n/en.json.
 *
 * Não coloque aqui preço, data, vagas ou duração antes de estarem decididos.
 */
export const mentoria = {
  title: "Ferramenta se aprende. O que diferencia é você.",
  intro: "Uma mentoria de QA sobre a parte pessoal do trabalho: comunicar um risco, discordar sem brigar, defender uma decisão e mostrar o seu valor.",
  situations: [
    {
      title: "“Isso não é bug”",
      scene: "O dev fecha o seu ticket. A regra foi combinada na reunião, mas ninguém escreveu, e a sprint termina hoje.",
      question: "Como você segue sem virar disputa e sem deixar o risco passar?",
    },
    {
      title: "“Dá para subir assim?”",
      scene: "A versão corrige um erro grave, mas você achou outro. A liderança quer uma resposta agora.",
      question: "O que você recomenda, e como explica o risco que sobra?",
    },
    {
      title: "“Aconteceu uma vez só”",
      scene: "Você viu uma falha séria, tentou de novo e ela sumiu. A review é amanhã cedo.",
      question: "O que você conta ao time sem exagerar e sem se calar?",
    },
  ],
  topics: [
    { title: "Comunicação", text: "Falar de risco para dev, produto e liderança de um jeito que cada um entenda." },
    { title: "Conflito e colaboração", text: "Discordar com evidência, ouvir o outro lado e manter a relação de trabalho." },
    { title: "Decisão e autonomia", text: "Recomendar um caminho com o que se sabe hoje e assumir o que ainda é dúvida." },
    { title: "Carreira e presença", text: "Contar o que você faz em entrevistas, em conversas de feedback e no dia a dia." },
  ],
  faq: [
    { q: "Vou aprender ferramentas de automação?", a: "Esse não é o foco. Os guias de ferramentas do QA Lab são abertos e gratuitos. Na mentoria, a técnica entra como contexto para as conversas e decisões." },
    { q: "Quando começa e quanto custa?", a: "Ainda estamos definindo. Quem está na lista recebe data, formato e valor antes de decidir qualquer coisa." },
    { q: "Entrar na lista me compromete?", a: "Não. É gratuito, não reserva vaga e você pode pedir para sair quando quiser." },
    { q: "A mentoria garante uma vaga de emprego?", a: "Não, e desconfie de quem garante. O que trabalhamos é como você se comunica, decide e se apresenta." },
  ],
} as const;
