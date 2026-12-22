"use client";
import { useT } from "@/components/i18n/language-provider";
import { message } from "@/lib/i18n/translate";


import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog-posts";
import { BlogEventCapture } from "@/components/blog/blog-event";
import { formatShortDate } from "@/lib/format-date";
import { LABS_ENABLED } from "@/lib/product/features";
import { displayTitle } from "@/components/site/page-kit";

export type BlogIndexArticle = Pick<BlogPost, "slug" | "titulo" | "resumo" | "tempoLeitura" | "tags" | "editorial" | "publishedAt">;
export type BlogIndexSeries = {
  id: string;
  title: string;
  href?: string;
  color: string;
  articles: BlogIndexArticle[];
};
export type BlogIndexSection = {
  id: string;
  title: string;
  description: string;
  series: BlogIndexSeries[];
};

type Props = {
  sections: BlogIndexSection[];
  featured: BlogIndexArticle;
};

const FILTERS_MIN_ARTICLES = 12;

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

export function BlogIndex({ sections, featured }: Props) {
  const t = useT();
  const [query, setQuery] = useState("");
  const normalizedQuery = normalize(query.trim());
  const filtered = useMemo(() => sections.map((section) => ({
    ...section,
    series: section.series.map((series) => ({
      ...series,
      articles: series.articles.filter((article) => {
        if (!normalizedQuery) return true;
        const content = normalize([
          article.titulo,
          article.resumo,
          series.title,
          section.title,
          ...article.tags,
        ].join(" "));
        return content.includes(normalizedQuery);
      }),
    })).filter((series) => series.articles.length > 0),
  })).filter((section) => section.series.length > 0), [sections, normalizedQuery]);
  const resultCount = filtered.reduce((total, section) => total + section.series.reduce((sum, series) => sum + series.articles.length, 0), 0);

  // Índice por tema e busca só fazem sentido com uma biblioteca grande; com
  // poucos artigos (lançamento enxuto) são ruído.
  const totalArticles = sections.reduce((total, section) => total + section.series.reduce((sum, series) => sum + series.articles.length, 0), 0);
  const showFilters = totalArticles > FILTERS_MIN_ARTICLES;
  return (
    <div>
      <header className="qa-editorial-home-hero qa-bloco qa-bloco-sangra">
        <div>
          <h1 className={displayTitle}>{t("Aprenda QA investigando situações reais")}</h1>
          <p>{t(LABS_ENABLED ? "Este caderno transforma perguntas de qualidade em exemplos, passos de investigação e práticas que você pode levar para o QA Lab." : "Este caderno transforma perguntas de qualidade em exemplos, passos de investigação e práticas que você pode aplicar no seu trabalho.")}</p>
          <Link href={`/blog/${featured.slug}`} className="qa-editorial-start">
            {t("Começar por: ")}{t(featured.titulo)}<ArrowDown className="size-4" aria-hidden="true" />
          </Link>
        </div>
        {LABS_ENABLED && <article className="qa-editorial-featured" aria-label={t("Prática gratuita do QA Lab")}>
          <span>{t("Depois da leitura")}</span>
          <strong>{t("Investigue o primeiro caso gratuito.")}</strong>
          <small>{t("Leve uma pergunta para o BrotoSpace, observe o resultado e registre a evidência.")}</small>
          <BlogEventCapture className="qa-editorial-featured-event" event="practice_cta_click" slug={featured.slug}><Link href={`/labs/101?fromBlog=${featured.slug}`} className="qa-editorial-featured-action">{t("Abrir o Lab 01 ")}<ArrowRight className="size-4" aria-hidden="true" /></Link></BlogEventCapture>
        </article>}
      </header>

      {showFilters && <nav className="qa-editorial-index" aria-label={t("Temas do blog")}>
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            <span>{String(section.series.reduce((sum, series) => sum + series.articles.length, 0)).padStart(2, "0")}</span>
            {t(section.title)}
          </a>
        ))}
      </nav>}

      {showFilters && <div className="qa-editorial-search">
        <label htmlFor="blog-search">{t("Encontre um assunto")}</label>
        <div className="qa-editorial-search-control">
          <Search className="size-4" aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Ex.: API, risco ou bug report")}
            autoComplete="off"
          />
          <span aria-live="polite" aria-atomic="true">{resultCount} {t(resultCount === 1 ? "artigo" : "artigos")}</span>
        </div>
      </div>}

      {filtered.length === 0 ? (
        <p className="qa-editorial-empty" role="status">{t("Nenhum artigo encontrado. Tente outro tema, ferramenta ou título.")}</p>
      ) : filtered.map((section) => (
        <section key={section.id} id={section.id} className="qa-editorial-section" aria-labelledby={`${section.id}-title`}>
          <header className="qa-editorial-section-heading">
            <h2 id={`${section.id}-title`}>{t(section.title)}</h2>
            <p>{t(section.description)}</p>
          </header>
          {section.series.map((series) => (
            <section key={series.id} className="qa-editorial-track" aria-labelledby={`${series.id}-title`} style={{ "--essay-accent": series.color } as CSSProperties}>
              <div className="qa-editorial-track-heading">
                <h3 id={`${series.id}-title`}>{t(series.title)}</h3>
                {series.href && <Link href={series.href}>{t("Abrir trilha ")}<ArrowRight className="size-3.5" aria-hidden="true" /></Link>}
              </div>
              <div className="qa-editorial-story-grid">
                {series.articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="qa-editorial-story-card"
                    data-composition={article.editorial?.composition ?? "field"}
                  >
                    <span className="qa-editorial-story-card-top">
                      <span>{t(article.editorial?.number ? (series.articles.length === 3 ? message(t, "Parte {0} de 3", t(article.editorial.number)) : message(t, "Parte {0}", t(article.editorial.number))) : "Artigo do blog")}</span>
                      <span>{t(article.publishedAt ? message(t, "{0} · ", t(formatShortDate(article.publishedAt, t.locale))) : "")}{article.tempoLeitura} {t(" min")}</span>
                    </span>
                    <strong>{t(article.titulo)}</strong>
                    <span className="qa-editorial-story-summary">{t(article.resumo)}</span>
                    <span className="qa-editorial-story-action">{t("Ler artigo ")}<ArrowRight className="size-4" aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </section>
      ))}
    </div>
  );
}
