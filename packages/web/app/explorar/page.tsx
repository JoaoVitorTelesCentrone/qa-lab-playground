import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FolderGit2, Search, Wrench } from "lucide-react";
import { exploreKinds, getExploreItems, kindNames, searchExplore, type ExploreKind } from "@/lib/explore";
import { studyPaths } from "@/lib/study-paths";
import { LinkedInCta } from "@/components/authority/linkedin-cta";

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

  return <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
    <header className="border-b border-border pb-10">
      <p className="text-sm font-semibold text-brand-accent">Acervo QA Lab</p>
      <h1 className="font-display mt-3 max-w-4xl text-5xl uppercase leading-[0.95] sm:text-7xl">Encontre. Leia. Questione. Aplique.</h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">Um ponto de partida para estudar qualidade de software. Pesquise o acervo e abra cada material com uma pergunta de análise em mente.</p>
      <form action="/explorar" role="search" className="mt-8 flex max-w-3xl flex-col gap-2 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Buscar no acervo</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input type="search" name="q" defaultValue={query} placeholder="Busque por tema, ferramenta ou problema" maxLength={120} className="min-h-12 w-full border border-border bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
        </label>
        {kind && <input type="hidden" name="tipo" value={kind} />}
        <button type="submit" className="min-h-12 bg-brand-accent px-7 font-semibold text-[#101715] hover:bg-brand-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Buscar</button>
      </form>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-brand-accent">
        <Link href="/explorar/comparar" className="inline-flex min-h-11 items-center hover:underline">Comparar ferramentas</Link>
        <Link href="/explorar/caderno" className="inline-flex min-h-11 items-center hover:underline">Abrir meu caderno</Link>
        <Link href="/explorar/projetos/analisar" className="inline-flex min-h-11 items-center hover:underline">Analisar um projeto</Link>
      </div>
    </header>

    <section aria-labelledby="method-title" className="grid gap-6 border-b border-border py-9 lg:grid-cols-[15rem_1fr]">
      <h2 id="method-title" className="text-lg font-semibold">Como usar o acervo</h2>
      <ol className="grid gap-4 text-sm leading-6 text-muted-foreground sm:grid-cols-3">
        <li><strong className="block text-foreground">1. Escolha uma questão</strong>Busque algo que precisa entender ou decidir no seu projeto.</li>
        <li><strong className="block text-foreground">2. Compare fontes</strong>Leia um artigo, confira uma referência e examine a ferramenta relacionada.</li>
        <li><strong className="block text-foreground">3. Registre a aplicação</strong>Anote a hipótese, o teste que faria e a evidência necessária.</li>
      </ol>
    </section>

    <section id="percursos" aria-labelledby="paths-title" className="scroll-mt-24 border-b border-border py-10">
      <div className="max-w-2xl"><h2 id="paths-title" className="text-2xl font-semibold">Percursos de estudo</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Sequências curtas que conectam leitura, referência, ferramenta e uma atividade de análise.</p></div>
      <ul className="mt-6 grid gap-3 md:grid-cols-3">{studyPaths.map((path) => <li key={path.slug}>
        <Link href={`/explorar/percursos/${path.slug}`} className="group flex h-full flex-col border border-border bg-card p-5 hover:border-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <span className="text-xs font-semibold text-brand-accent">{path.level} · {path.steps.length} etapas</span>
          <strong className="mt-3 text-lg leading-snug group-hover:text-brand-accent">{path.title}</strong>
          <span className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{path.summary}</span>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent">Abrir percurso <ArrowRight className="size-4" aria-hidden="true" /></span>
        </Link>
      </li>)}</ul>
    </section>

    <section id="resultados" aria-labelledby="results-title" className="scroll-mt-24 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h2 id="results-title" className="text-2xl font-semibold">{query ? `Resultados para “${query}”` : "Explore por tipo de material"}</h2><p className="mt-1 text-sm text-muted-foreground">{results.length} {results.length === 1 ? "material encontrado" : "materiais encontrados"}{!query && !kind ? " · seleção inicial abaixo" : ""}</p></div>
        {(query || kind) && <Link href="/explorar#resultados" className="text-sm font-semibold text-brand-accent hover:underline">Limpar filtros</Link>}
      </div>
      <nav aria-label="Filtrar por tipo" className="mt-6 flex flex-wrap gap-2">
        <Link href={filterHref(query)} aria-current={!kind ? "page" : undefined} className={`inline-flex min-h-11 items-center border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${!kind ? "border-brand-accent bg-brand-accent/10 text-brand-accent" : "border-border text-muted-foreground hover:text-foreground"}`}>Tudo <span className="ml-2 text-xs opacity-70">{items.length}</span></Link>
        {exploreKinds.map((value) => <Link key={value} href={filterHref(query, value)} aria-current={kind === value ? "page" : undefined} className={`inline-flex min-h-11 items-center border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${kind === value ? "border-brand-accent bg-brand-accent/10 text-brand-accent" : "border-border text-muted-foreground hover:text-foreground"}`}>{kindNames[value]} <span className="ml-2 text-xs opacity-70">{counts[value]}</span></Link>)}
      </nav>

      {visible.length ? <ul className="mt-7 divide-y divide-border border-y border-border">{visible.map((item) => {
        const Icon = icons[item.kind];
        const external = /^https?:\/\//.test(item.href);
        const body = <><span className="flex items-start gap-4"><Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-accent" /><span className="min-w-0"><span className="text-xs font-semibold text-brand-accent">{kindNames[item.kind].slice(0, -1)} · {item.context}</span><strong className="mt-1 block text-lg leading-snug text-foreground group-hover:text-brand-accent">{item.title}</strong><span className="mt-2 block max-w-3xl text-sm leading-6 text-muted-foreground">{item.description}</span><span className="mt-3 block text-sm font-medium text-foreground">Para analisar: {item.question}</span></span></span><ArrowRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground group-hover:text-brand-accent" /></>;
        return <li key={item.id} className="py-6">
          {external ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="group flex gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{body}<span className="sr-only">(abre em nova aba)</span></a> : <Link href={item.href} className="group flex gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{body}</Link>}
          <Link href={`/explorar/analisar?item=${encodeURIComponent(item.id)}`} className="ml-9 mt-4 inline-flex min-h-11 items-center border border-brand-accent/50 px-4 text-sm font-semibold text-brand-accent hover:bg-brand-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Registrar análise</Link>
        </li>;
      })}</ul> : <div className="mt-7 border border-border bg-card p-8"><h3 className="text-lg font-semibold">Nenhum material encontrado</h3><p className="mt-2 text-sm text-muted-foreground">Tente um termo mais amplo ou escolha outro tipo de material.</p></div>}
      {!query && !kind && <div className="mt-7 flex flex-wrap gap-4 text-sm font-semibold text-brand-accent"><Link href="/biblioteca">Abrir biblioteca completa</Link><Link href="/ferramentas">Ver todos os guias</Link><Link href="/blog">Ler todos os artigos</Link></div>}
    </section>
    <div className="mt-14"><LinkedInCta /></div>
  </main>;
}
