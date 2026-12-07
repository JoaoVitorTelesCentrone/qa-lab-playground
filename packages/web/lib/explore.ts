import { createTranslator } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/shared";
import { getLocalizedPosts } from "@/lib/blog/all-posts";
import { projects } from "@/lib/authority/content";
import { getLibraryEntries, topicLabel } from "@/lib/reference-library";
import { toolGuideCategories, toolGuides } from "@/lib/tool-guides";

export const exploreKinds = ["artigo", "referencia", "ferramenta", "projeto"] as const;
export type ExploreKind = (typeof exploreKinds)[number];

export type ExploreItem = {
  id: string;
  kind: ExploreKind;
  title: string;
  description: string;
  href: string;
  context: string;
  question: string;
  terms: string[];
};

export const kindNames: Record<ExploreKind, string> = {
  artigo: "Artigos",
  referencia: "Referências",
  ferramenta: "Ferramentas",
  projeto: "Projetos",
};

export function getExploreItems(locale: Locale = "pt"): ExploreItem[] {
  const t = createTranslator(locale);
  const items: ExploreItem[] = [
    ...getLocalizedPosts(locale).map((post) => ({
      id: `artigo:${post.slug}`,
      kind: "artigo" as const,
      title: post.titulo,
      description: post.resumo,
      href: `/blog/${post.slug}`,
      context: `${post.tempoLeitura} min de leitura`,
      question: "Qual decisão de teste esta leitura ajuda a tomar?",
      terms: post.tags,
    })),
    ...getLibraryEntries().map((entry) => ({
      id: `referencia:${entry.id}`,
      kind: "referencia" as const,
      title: entry.title,
      description: entry.summary,
      href: entry.href,
      context: `${entry.authors} · ${entry.year}`,
      question: "Que evidência sustenta a conclusão e em que contexto ela se aplica?",
      terms: [...entry.topics.map(topicLabel), entry.kind, entry.venue],
    })),
    ...toolGuides.map((guide) => ({
      id: `ferramenta:${guide.slug}`,
      kind: "ferramenta" as const,
      title: guide.name,
      description: guide.tagline,
      href: `/ferramentas/${guide.slug}`,
      context: toolGuideCategories[guide.category].title,
      question: "Qual problema esta ferramenta resolve e quando vale adotá-la?",
      terms: [guide.summary, ...guide.qaFocus, guide.category],
    })),
    ...projects.map((project) => ({
      id: `projeto:${project.slug}`,
      kind: "projeto" as const,
      title: project.name,
      description: project.description,
      href: project.demo && project.demo !== "/" ? project.demo : project.github ?? "/sobre",
      context: project.stack.join(" · ") || "Projeto de QA",
      question: "Que problema o projeto resolve e como sua qualidade pode ser verificada?",
      terms: [project.tagline, ...project.stack],
    })),
  ];
  return items.map((item) => ({ ...item, title: t(item.title), description: t(item.description), context: t(item.context), question: t(item.question), terms: [...item.terms, ...item.terms.map((term) => t(term)), item.title, item.description, item.context] }));
}

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function searchExplore(items: ExploreItem[], query: string, kind?: ExploreKind): ExploreItem[] {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return items
    .filter((item) => !kind || item.kind === kind)
    .map((item, index) => {
      const title = normalize(item.title);
      const haystack = normalize([item.description, item.context, ...item.terms].join(" "));
      const matches = words.every((word) => title.includes(word) || haystack.includes(word));
      const score = words.reduce((total, word) => total + (title.includes(word) ? 3 : 0) + (haystack.includes(word) ? 1 : 0), 0);
      return { item, index, matches, score };
    })
    .filter(({ matches }) => matches)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ item }) => item);
}
