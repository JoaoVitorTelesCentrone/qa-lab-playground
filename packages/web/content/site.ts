/**
 * Quem está por trás do QA Lab. Este é um arquivo de conteúdo: edite à vontade.
 * Byline, /sobre, schema.org Person, OG images e o botão de compartilhar leem daqui.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://qa-lab-playground-web.vercel.app").replace(/\/$/, "");

export const author = {
  name: "João Centrone",
  title: "Engenheiro de Automação de QA",
  /** Usado na byline: "Feito por João Centrone". */
  shortBio: "Engenheiro de Automação de QA. Escrevo sobre qualidade de software e construo ferramentas práticas.",
  /**
   * TODO(João): trocar pelo arquivo real (ex.: /author/joao-centrone.jpg, quadrado,
   * pelo menos 400×400). Enquanto isso, um monograma em SVG.
   */
  photo: "/author/joao-centrone.svg",
  links: {
    linkedin: "https://www.linkedin.com/in/joao-centrone",
    /** TODO(João): confirmar o usuário do GitHub. */
    github: "https://github.com/JoaoVitorTelesCentrone",
  },
  /**
   * TODO(João): colocar o PDF em public/cv/ e apontar aqui (ex.: "/cv/joao-centrone-cv.pdf").
   * Enquanto for null, o botão de baixar CV não aparece.
   */
  cv: null as string | null,
  /** Conteúdo da página /sobre. A trajetória é a do projeto, não uma lista de empregos. */
  about: {
    intro: "Meu trabalho é transformar qualidade de software em algo que se possa ver: um bug reproduzível, uma evidência anexada, uma decisão de teste explicada.",
    story: "O QA Lab começou como um lugar para praticar o que falta em muitos tutoriais: sistemas com defeitos de verdade, um modo correto para comparar e um relatório que registra o que foi encontrado. A partir daí, o projeto cresceu em três frentes.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Bun", "Playwright"],
    stackNote: "Tecnologias com que mantenho o QA Lab Playground, o produto, os testes e o conteúdo deste site.",
    contactNote: "Para conversar sobre QA, automação ou o QA Lab, me encontre no LinkedIn. O código do projeto está no GitHub.",
  },
  /** Página com a bio completa. */
  aboutHref: "/sobre",
} as const;

export type Author = typeof author;

/** O projeto como organização: publisher do blog e o link "LinkedIn" do rodapé. */
export const qaLab = {
  name: "QA Lab",
  linkedin: "https://www.linkedin.com/company/qa-lab-oficial/",
} as const;

/** Uma pessoa do projeto, como aparece na /sobre e na byline. */
export type ProjectAuthor = {
  name: string;
  title: string;
  photo: string;
  linkedin: string;
  github: string | null;
  /** Quando for null, o card da /sobre mostra só nome, cargo e links. */
  shortBio: string | null;
};

/** Coautores do projeto, além do `author`. */
export const coAuthors: readonly ProjectAuthor[] = [
  {
    name: "Gustavo Alves",
    title: "Coautor do QA Lab",
    /**
     * TODO(Gustavo): trocar pela foto real (ex.: /author/gustavo-alves.jpg, quadrada,
     * pelo menos 400×400). Enquanto isso, um monograma em SVG.
     */
    photo: "/author/gustavo-alves.svg",
    linkedin: "https://www.linkedin.com/in/gustavo-alves-83b621243/",
    /** TODO(Gustavo): colocar o GitHub, se quiser aparecer na /sobre. */
    github: null,
    /** TODO(Gustavo): 1 ou 2 frases sobre o trabalho dele. */
    shortBio: null,
  },
];

const allAuthors: readonly ProjectAuthor[] = [
  { name: author.name, title: "Coautor do QA Lab", photo: author.photo, linkedin: author.links.linkedin, github: author.links.github, shortBio: author.shortBio },
  ...coAuthors,
];

/**
 * Todos os autores do projeto, em pé de igualdade: mesmo título, e bio e GitHub
 * só aparecem quando todos tiverem os seus preenchidos.
 */
export const projectAuthors: readonly ProjectAuthor[] = allAuthors.map((person) => ({
  ...person,
  shortBio: allAuthors.every((other) => other.shortBio) ? person.shortBio : null,
  github: allAuthors.every((other) => other.github) ? person.github : null,
}));

/** Texto de abertura da /sobre, que fala pelos dois. */
export const projectAbout = {
  intro: "A gente quer transformar qualidade de software em algo que se possa ver: um bug reproduzível, uma evidência anexada, uma decisão de teste explicada.",
} as const;

/** Coautores como schema.org Person, para somar ao `author` no JSON-LD. */
export const coAuthorsJsonLd = coAuthors.map((person) => ({ "@type": "Person", name: person.name, sameAs: [person.linkedin, ...(person.github ? [person.github] : [])] }));

/** O QA Lab como schema.org Organization (publisher). */
export const qaLabJsonLd = { "@type": "Organization", name: qaLab.name, url: SITE_URL, sameAs: [qaLab.linkedin] };

/** "João Centrone e Gustavo Alves". */
export const authorNames = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" }).format(projectAuthors.map((a) => a.name));
