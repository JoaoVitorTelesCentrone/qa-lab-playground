import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, FolderGit2, NotebookPen, Search, Wrench } from "lucide-react";
import { exploreKinds, getExploreItems, kindNames, searchExplore, type ExploreKind } from "@/lib/explore";
import { studyPaths } from "@/lib/study-paths";
import { LinkedInCta } from "@/components/authority/linkedin-cta";
import { ArrowLink, PageHero, SectionHeading, container, focusRing } from "@/components/site/page-kit";
import { cn } from "@/lib/utils";

type SearchParams = Promise<{ q?: string | string[]; tipo?: string | string[] }>;
const first = (value?: string | string[]) => Array.isArray(value) ? value[0] : value;
const icons = { artigo: BookOpen, referencia: BookOpen, ferramenta: Wrench, projeto: FolderGit2 };
const isKind = (value?: string): value is ExploreKind => exploreKinds.some((kind) => kind === value);

export const metadata: Metadata = {
  title: "Explorar QA",
  description: "Encontre artigos, referências, ferramentas e projetos de QA em um só lugar e use perguntas para orientar sua análise.",
  alternates: { canonical: "/explorar" },
};

function filterHref(query: string, kind?: ExploreKind) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (kind) params.set("tipo", kind);
  const search = params.toString();
  return `/explorar${search ? `?${search}` : ""}#resultados`;
}

export default async function ExplorarPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = (first(params.q) ?? "").trim().slice(0, 120);
  const kind = isKind(first(params.tipo)) ? first(params.tipo) as ExploreKind : undefined;
  const items = getExploreItems();
  const results = searchExplore(items, query, kind);
  const visible = query || kind ? results : exploreKinds.flatMap((value) => results.filter((item) => item.kind === value).slice(0, 6));
  const counts = Object.fromEntries(exploreKinds.map((key) => [key, items.filter((item) => item.kind === key).length])) as Record<ExploreKind, number>;

  return <main className={cn(container, "pb-16 sm:pb-24")}>
    <PageHero title="Encontre. Leia. Questione. Aplique." lead={`Busque em ${items.length} materiais do QA Lab: artigos, referências, guias de ferramentas e projetos. Abra cada um com uma pergunta de análise em mente.`}>
      <form action="/explorar" role="search" className="mt-8 flex max-w-3xl flex-col gap-2 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Buscar no acervo</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input type="search" name="q" defaultValue={query} placeholder="Busque por tema, ferramenta ou problema" maxLength={120} className="min-h-12 w-full rounded-md border border-border bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
        </label>
        {kind && <input type="hidden" name="tipo" value={kind} />}
        <button type="submit" className="min-h-12 rounded-md bg-brand-accent px-7 font-semibold text-[#101715] hover:bg-brand-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Buscar</button>
      </form>
      <div className="mt-5 flex flex-wrap gap-x-6">
        <ArrowLink href="/explorar/comparar">Comparar ferramentas</ArrowLink>
        <ArrowLink href="/explorar/caderno">Abrir meu caderno</ArrowLink>
        <ArrowLink href="/explorar/projetos/analisar">Analisar um projeto</ArrowLink>
      </div>
    </PageHero>

    <section aria-labelledby="method-title" className="grid gap-6 border-b border-border py-10 lg:grid-cols-[15rem_1fr]">
      <h2 id="method-title" className="text-lg font-semibold">Como usar o acervo</h2>
      <ol className="grid gap-6 text-sm leading-6 text-muted-foreground sm:grid-cols-3">
        {[
          ["Escolha uma questão", "Busque algo que precisa entender ou decidir no seu projeto."],
          ["Compare fontes", "Leia um artigo, confira uma referência e examine a ferramenta relacionada."],
          ["Registre a aplicação", "Anote a hipótese, o teste que faria e a evidência necessária."],
        ].map(([title, text], index) => <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2">
          <span className="font-display text-3xl leading-none text-brand-accent">{index + 1}</span>
          <span><strong className="block text-base text-foreground">{title}</strong>{text}</span>
        </li>)}
      </ol>
    </section>

    <section id="percursos" aria-labelledby="paths-title" className="scroll-mt-24 border-b border-border py-14">
      <SectionHeading id="paths-title" title="Percursos de estudo" description="Sequências curtas que conectam leitura, referência, ferramenta e uma atividade de análise." />
      <ul className="mt-6 grid gap-3 md:grid-cols-3">{studyPaths.map((path) => <li key={path.slug}>
        <Link href={`/explorar/percursos/${path.slug}`} className={cn("group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/[0.04]", focusRing)}>
          <span className="text-xs font-semibold text-brand-accent">{path.level} · {path.steps.length} etapas</span>
          <strong className="mt-3 text-lg leading-snug group-hover:text-brand-accent">{path.title}</strong>
          <span className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{path.summary}</span>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent">Abrir percurso <ArrowRight className="size-4" aria-hidden="true" /></span>
        </Link>
      </li>)}</ul>
    </section>

    <section id="resultados" aria-labelledby="results-title" className="scroll-mt-24 pt-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading id="results-title" title={query ? `Resultados para “${query}”` : "Explore por tipo de material"} description={`${results.length} ${results.length === 1 ? "material encontrado" : "materiais encontrados"}${!query && !kind ? " · uma seleção de cada tipo abaixo" : ""}`} />
        {(query || kind) && <Link href="/explorar#resultados" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">Limpar filtros</Link>}
      </div>
      <nav aria-label="Filtrar por tipo" className="mt-6 flex flex-wrap gap-2">
        <Link href={filterHref(query)} aria-current={!kind ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${!kind ? "border-brand-accent bg-brand-accent/10 text-brand-accent" : "border-border text-muted-foreground hover:text-foreground"}`}>Tudo <span className="ml-2 text-xs opacity-70">{items.length}</span></Link>
        {exploreKinds.map((value) => <Link key={value} href={filterHref(query, value)} aria-current={kind === value ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${kind === value ? "border-brand-accent bg-brand-accent/10 text-brand-accent" : "border-border text-muted-foreground hover:text-foreground"}`}>{kindNames[value]} <span className="ml-2 text-xs opacity-70">{counts[value]}</span></Link>)}
      </nav>

      {visible.length ? <ul className="mt-7 divide-y divide-border border-y border-border">{visible.map((item) => {
        const Icon = icons[item.kind];
        const external = /^https?:\/\//.test(item.href);
        const Arrow = external ? ArrowUpRight : ArrowRight;
        const body = <>
          <Icon aria-hidden="true" className="mt-1 size-5 text-brand-accent" />
          <span className="min-w-0">
            <span className="block text-xs font-medium text-muted-foreground"><span className="font-semibold text-brand-accent">{kindNames[item.kind].slice(0, -1)}</span> · {item.context}</span>
            <strong className="mt-1 block text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-accent">{item.title}</strong>
            <span className="mt-1.5 block max-w-3xl text-sm leading-6 text-muted-foreground">{item.description}</span>
          </span>
          <Arrow aria-hidden="true" className="mt-1 size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-brand-accent" />
        </>;
        const linkClass = cn("group grid grid-cols-[1.25rem_minmax(0,1fr)_1.25rem] items-start gap-4", focusRing);
        return <li key={item.id} className="py-6">
          {external ? <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{body}<span className="sr-only">(abre em nova aba)</span></a> : <Link href={item.href} className={linkClass}>{body}</Link>}
          <div className="ml-9 mt-3 flex max-w-3xl flex-col gap-1 rounded-md bg-muted/40 px-3 py-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-muted-foreground"><span className="font-medium text-foreground">Para analisar:</span> {item.question}</span>
            <Link href={`/explorar/analisar?item=${encodeURIComponent(item.id)}`} className={cn("inline-flex min-h-10 shrink-0 items-center gap-1.5 font-semibold text-brand-accent hover:underline", focusRing)}><NotebookPen className="size-4" aria-hidden="true" />Registrar análise</Link>
          </div>
        </li>;
      })}</ul> : <div className="mt-7 rounded-lg border border-border bg-card p-8"><h3 className="text-lg font-semibold">Nenhum material encontrado</h3><p className="mt-2 text-sm text-muted-foreground">Tente um termo mais amplo ou escolha outro tipo de material.</p></div>}
      {!query && !kind && <div className="mt-6 flex flex-wrap gap-x-6"><ArrowLink href="/biblioteca">Abrir a biblioteca completa</ArrowLink><ArrowLink href="/ferramentas">Ver todos os guias</ArrowLink><ArrowLink href="/blog">Ler todos os artigos</ArrowLink></div>}
    </section>
    <div className="mt-20"><LinkedInCta /></div>
  </main>;
}
