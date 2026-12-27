import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, FolderGit2, NotebookPen, Wrench } from "lucide-react";
import { exploreKinds, getExploreItems, kindNames, searchExplore, type ExploreKind } from "@/lib/explore";
import { studyPaths } from "@/lib/study-paths";
import { LinkedInCta } from "@/components/authority/linkedin-cta";
import { ArrowLink, container, focusRing } from "@/components/site/page-kit";
import { cn } from "@/lib/utils";
import { Abertura, TituloSecao } from "@/components/site/abertura";

type SearchParams = Promise<{ q?: string | string[]; tipo?: string | string[] }>;
const first = (value?: string | string[]) => Array.isArray(value) ? value[0] : value;
const icons = { artigo: BookOpen, referencia: BookOpen, ferramenta: Wrench, projeto: FolderGit2 };
const CORES = ["bg-[#F2A93B]", "bg-[#B7C4A1]", "bg-[#EEF0E4]"];
const isKind = (value?: string): value is ExploreKind => exploreKinds.some((kind) => kind === value);

const baseMetadata: Metadata = {
  title: "Explorar QA",
  description: "Encontre artigos, referências e ferramentas de QA em um só lugar e use perguntas para orientar sua análise.",
  alternates: { canonical: "/explorar" },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

function filterHref(query: string, kind?: ExploreKind) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (kind) params.set("tipo", kind);
  const search = params.toString();
  return `/explorar${search ? `?${search}` : ""}#resultados`;
}

export default async function ExplorarPage({ searchParams }: { searchParams: SearchParams }) {
  const t = await getT();
  const params = await searchParams;
  const query = (first(params.q) ?? "").trim().slice(0, 120);
  const kind = isKind(first(params.tipo)) ? first(params.tipo) as ExploreKind : undefined;
  const items = getExploreItems(t.locale);
  const results = searchExplore(items, query, kind);
  const kinds = exploreKinds.filter((value) => items.some((item) => item.kind === value));
  const visible = query || kind ? results : kinds.flatMap((value) => results.filter((item) => item.kind === value).slice(0, 6));
  const counts = Object.fromEntries(exploreKinds.map((key) => [key, items.filter((item) => item.kind === key).length])) as Record<ExploreKind, number>;

  return <main className="pb-16 sm:pb-24">
    <Abertura titulo={t("Encontre. Leia. Questione. Aplique.")} cartao={<section aria-labelledby="method-title">
      <h2 id="method-title">{t("Como usar o acervo")}</h2>
      <ol>{[
        ["Escolha uma questão", "Busque algo que precisa entender ou decidir no seu projeto."],
        ["Compare fontes", "Leia um artigo, confira uma referência e examine a ferramenta relacionada."],
        ["Registre a aplicação", "Anote a hipótese, o teste que faria e a evidência necessária."],
      ].map(([title, text], index) => <li key={title} className="pg-passo">
        <span className="fe-ordem" aria-hidden="true">{index + 1}</span>
        <span><span className="fe-nome">{t(title)}</span><span className="fe-meta">{t(text)}</span></span>
      </li>)}</ol>
    </section>}>
      <p>{message(t, "Busque em {0} materiais do QA Lab: artigos, referências e guias de ferramentas. Abra cada um com uma pergunta de análise em mente.", items.length)}</p>
      <form action="/explorar" role="search" className="pg-busca">
        <label>
          <span className="sr-only">{t("Buscar no acervo")}</span>
          <input type="search" name="q" defaultValue={query} placeholder={t("Busque por tema, ferramenta ou problema")} maxLength={120} />
        </label>
        {kind && <input type="hidden" name="tipo" value={kind} />}
        <button type="submit" className="botao">{t("Buscar")}</button>
      </form>
      <div className="pg-atalhos">
        <Link href="/explorar/comparar">{t("Comparar ferramentas")}</Link>
        <Link href="/explorar/caderno">{t("Abrir meu caderno")}</Link>
        <Link href="/explorar/projetos/analisar">{t("Analisar um projeto")}</Link>
      </div>
    </Abertura>

    <div className={container}>
    <section id="percursos" aria-labelledby="paths-title" className="scroll-mt-24">
      <TituloSecao id="paths-title" titulo={t("Percursos de estudo")} texto={t("Sequências curtas que conectam leitura, referência, ferramenta e uma atividade de análise.")} />
      <ul className="grid gap-4 md:grid-cols-3">{studyPaths.map((path, index) => <li key={path.slug}>
        <Link href={`/explorar/percursos/${path.slug}`} className={cn("pg-cartaz", CORES[index % CORES.length], focusRing)}>
          <span className="text-sm font-bold">{t(path.level)} · {path.steps.length} {t(" etapas")}</span>
          <strong>{t(path.title)}</strong>
          <span className="flex-1 text-sm font-semibold leading-6">{t(path.summary)}</span>
          <span className="inline-flex items-center gap-1 font-bold">{t("Abrir percurso ")}<ArrowRight className="size-4" aria-hidden="true" /></span>
        </Link>
      </li>)}</ul>
    </section>

    <section id="resultados" aria-labelledby="results-title" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <TituloSecao id="results-title" titulo={t(query ? message(t, "Resultados para “{0}”", query) : "Explore por tipo de material")} texto={message(t, "{0} {1}{2}", results.length, t(results.length === 1 ? "material encontrado" : "materiais encontrados"), t(!query && !kind ? " · uma seleção de cada tipo abaixo" : ""))} />
        {(query || kind) && <Link href="/explorar#resultados" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">{t("Limpar filtros")}</Link>}
      </div>
      <nav aria-label={t("Filtrar por tipo")} className="mt-6 flex flex-wrap gap-2">
        <Link href={filterHref(query)} aria-current={!kind ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${!kind ? "border-brand-accent bg-brand-accent/10 text-brand-accent" : "border-border text-muted-foreground hover:text-foreground"}`}>{t("Tudo ")}<span className="ml-2 text-xs opacity-70">{items.length}</span></Link>
        {kinds.map((value) => <Link key={value} href={filterHref(query, value)} aria-current={kind === value ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${kind === value ? "border-brand-accent bg-brand-accent/10 text-brand-accent" : "border-border text-muted-foreground hover:text-foreground"}`}>{t(kindNames[value])} <span className="ml-2 text-xs opacity-70">{t(counts[value])}</span></Link>)}
      </nav>

      {visible.length ? <ul className="mt-7 divide-y divide-border border-y border-border">{visible.map((item) => {
        const Icon = icons[item.kind];
        const external = /^https?:\/\//.test(item.href);
        const Arrow = external ? ArrowUpRight : ArrowRight;
        const body = <>
          <Icon aria-hidden="true" className="mt-1 size-5 text-brand-accent" />
          <span className="min-w-0">
            <span className="block text-xs font-medium text-muted-foreground"><span className="font-semibold text-brand-accent">{t(kindNames[item.kind].slice(0, -1))}</span> · {t(item.context)}</span>
            <strong className="mt-1 block font-display text-2xl font-normal uppercase leading-tight text-foreground transition-colors group-hover:text-brand-accent">{t(item.title)}</strong>
            <span className="mt-1.5 block max-w-3xl text-sm leading-6 text-muted-foreground">{t(item.description)}</span>
          </span>
          <Arrow aria-hidden="true" className="mt-1 size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-brand-accent" />
        </>;
        const linkClass = cn("group grid grid-cols-[1.25rem_minmax(0,1fr)_1.25rem] items-start gap-4", focusRing);
        return <li key={item.id} className="py-6">
          {external ? <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{body}<span className="sr-only">{t("(abre em nova aba)")}</span></a> : <Link href={item.href} className={linkClass}>{body}</Link>}
          <div className="ml-9 mt-3 flex max-w-3xl flex-col gap-1 rounded-md bg-muted/40 px-3 py-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-muted-foreground"><span className="font-medium text-foreground">{t("Para analisar:")}</span> {item.question}</span>
            <Link href={`/explorar/analisar?item=${encodeURIComponent(item.id)}`} className={cn("inline-flex min-h-10 shrink-0 items-center gap-1.5 font-semibold text-brand-accent hover:underline", focusRing)}><NotebookPen className="size-4" aria-hidden="true" />{t("Registrar análise")}</Link>
          </div>
        </li>;
      })}</ul> : <div className="mt-7 rounded-lg border border-border bg-card p-8"><h3 className="text-lg font-semibold">{t("Nenhum material encontrado")}</h3><p className="mt-2 text-sm text-muted-foreground">{t("Tente um termo mais amplo ou escolha outro tipo de material.")}</p></div>}
      {!query && !kind && <div className="mt-6 flex flex-wrap gap-x-6"><ArrowLink href="/biblioteca">{t("Abrir a biblioteca completa")}</ArrowLink><ArrowLink href="/ferramentas">{t("Ver todos os guias")}</ArrowLink><ArrowLink href="/blog">{t("Ler todos os artigos")}</ArrowLink></div>}
    </section>
    <div className="mt-20"><LinkedInCta /></div>
    </div>
  </main>;
}
