import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowRight, Search, X } from "lucide-react";
import { Byline } from "@/components/authority/byline";
import { EntryRow, KindBadge, focusRing, kindStyle } from "@/components/biblioteca/library-ui";
import { PageHero, SectionHeading, container } from "@/components/site/page-kit";
import { researchSources } from "@/lib/research-library";
import {
  filterLibrary,
  getEssentialReferences,
  getLibraryEntries,
  getLibraryStats,
  isLibraryKind,
  isLibraryLevel,
  isLibrarySort,
  isLibraryTopic,
  levelLabel,
  libraryKinds,
  libraryLevels,
  librarySorts,
  libraryTopics,
  pathReferences,
  readingPaths,
  topicLabel,
  type LibraryFilters,
  type ReferenceLevel,
  type ReferenceTopic,
} from "@/lib/reference-library";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE = 12;
const LOAD_MORE_STEP = 24;

type SearchParams = Record<"q" | "tipo" | "tema" | "nivel" | "acesso" | "ordem" | "visiveis", string | string[] | undefined>;

const orEmpty = (value: string) => value === "todos" ? "" : value;
const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

type ParsedFilters = Required<LibraryFilters> & { visible: number };

function parseFilters(params: Partial<SearchParams>, total: number): ParsedFilters {
  const tipo = first(params.tipo);
  const tema = first(params.tema);
  const nivel = first(params.nivel);
  const ordem = first(params.ordem);
  const visible = Number.parseInt(first(params.visiveis) ?? "", 10);
  return {
    q: (first(params.q) ?? "").trim().slice(0, 120),
    tipo: isLibraryKind(tipo) ? tipo : "todos",
    tema: isLibraryTopic(tema) ? tema : "todos",
    nivel: isLibraryLevel(nivel) ? nivel : "todos",
    acesso: first(params.acesso) === "aberto" ? "aberto" : "todos",
    ordem: isLibrarySort(ordem) ? ordem : "relevancia",
    visible: Number.isFinite(visible) ? Math.min(Math.max(visible, INITIAL_VISIBLE), total) : INITIAL_VISIBLE,
  };
}

function libraryHref(filters: Partial<ParsedFilters>) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.tipo && filters.tipo !== "todos") params.set("tipo", filters.tipo);
  if (filters.tema && filters.tema !== "todos") params.set("tema", filters.tema);
  if (filters.nivel && filters.nivel !== "todos") params.set("nivel", filters.nivel);
  if (filters.acesso === "aberto") params.set("acesso", "aberto");
  if (filters.ordem && filters.ordem !== "relevancia") params.set("ordem", filters.ordem);
  if (filters.visible && filters.visible > INITIAL_VISIBLE) params.set("visiveis", String(filters.visible));
  const query = params.toString();
  return `/biblioteca${query ? `?${query}` : ""}#acervo`;
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<Partial<SearchParams>> }): Promise<Metadata> {
  const params = await searchParams;
  // Filtros geram combinações demais para indexar: canonical na biblioteca inteira.
  const hasFilters = Object.values(params).some((value) => first(value));
  return translateMetadata({
    title: "Biblioteca de QA",
    description: "Livros, artigos fundamentais, normas, guias abertos e pesquisa recente sobre qualidade de software e testes, com trilhas de leitura e citações prontas.",
    alternates: { canonical: "/biblioteca" },
    ...(hasFilters ? { robots: { index: false, follow: true } } : {}),
  }, await getT());
}

const fieldClass = "min-h-11 w-full border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** `value` vazio seleciona a opção "todos" (`allLabel`), que não vai para a URL. */
async function FilterSelect({ id, name, label, value, allLabel, options }: { id: string; name: string; label: string; value: string; allLabel?: string; options: { id: string; label: string; count?: number }[] }) {
  const t = await getT();
  return <label htmlFor={id} className="grid gap-1.5 text-sm font-medium text-foreground">
    {t(label)}
    <select id={id} name={name} defaultValue={value} className={fieldClass}>
      {allLabel && <option value="">{t(allLabel)}</option>}
      {options.map((option) => <option key={option.id} value={option.id}>{t(option.label)}{t(option.count !== undefined ? message(t, " ({0})", option.count) : "")}</option>)}
    </select>
  </label>;
}

export default async function BibliotecaPage({ searchParams }: { searchParams: Promise<Partial<SearchParams>> }) {
  const t = await getT();
  const params = await searchParams;
  const entries = getLibraryEntries();
  const stats = getLibraryStats(entries);
  const filters = parseFilters(params, entries.length);
  const { visible, ...criteria } = filters;

  const filtered = filterLibrary(entries, criteria);
  const shown = filtered.slice(0, visible);
  const hasFilters = Boolean(criteria.q) || criteria.tipo !== "todos" || criteria.tema !== "todos" || criteria.nivel !== "todos" || criteria.acesso !== "todos";
  const essentials = getEssentialReferences();
  const essentialEntries = essentials.map((ref) => entries.find((entry) => entry.id === ref.slug)!).filter(Boolean);

  const topicOptions = libraryTopics
    .map((topic) => ({ ...topic, count: entries.filter((entry) => entry.topics.includes(topic.id)).length }))
    .filter((topic) => topic.count > 0);
  const kindOptions = libraryKinds.map((kind) => ({ id: kind.id, label: kind.plural, count: stats.byKind[kind.id] }));

  const count = filtered.length === 1 ? t("1 referência") : message(t, "{0} referências", filtered.length);
  const details = [
    criteria.q ? message(t, "para “{0}”", criteria.q) : "",
    criteria.tipo !== "todos" ? message(t, "em {0}", t(libraryKinds.find((kind) => kind.id === criteria.tipo)?.plural ?? "").toLowerCase()) : "",
    criteria.tema !== "todos" ? message(t, "sobre {0}", t(topicLabel(criteria.tema as ReferenceTopic)).toLowerCase()) : "",
    criteria.nivel !== "todos" ? message(t, "de nível {0}", t(levelLabel(criteria.nivel as ReferenceLevel)).toLowerCase()) : "",
    criteria.acesso === "aberto" ? t("com acesso aberto") : "",
  ].filter(Boolean).join(" ");
  const resultLabel = filtered.length === 0
    ? t("Nenhuma referência encontrada")
    : hasFilters ? `${count} ${t(filtered.length === 1 ? "encontrada" : "encontradas")}` : message(t, "{0} no acervo", count);

  return <main className={cn(container, "pb-16 sm:pb-24")}>
    {/* ── Abertura ── */}
    <PageHero
      title={t("O que ler para testar melhor")}
      lead={t("Livros, artigos fundamentais, normas, guias abertos e pesquisa recente sobre qualidade de software, do clássico ao que saiu este mês. Cada referência curada tem resumo, ideias principais, como aplicar no trabalho e citação pronta em ABNT, APA e BibTeX.")}
    >
      <Byline label={t("Curadoria de")} className="mt-6" />

      <form action="/biblioteca#acervo" method="get" role="search" aria-label={t("Buscar na biblioteca")} className="mt-7 flex max-w-2xl gap-2">
        <label htmlFor="library-hero-q" className="sr-only">{t("Buscar na biblioteca")}</label>
        <span className="relative block flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input id="library-hero-q" name="q" type="search" placeholder={t("Ex.: testes instáveis, cobertura, acessibilidade")} autoComplete="off" className={cn(fieldClass, "min-h-12 pl-9")} />
        </span>
        <button type="submit" className={cn("inline-flex min-h-12 items-center justify-center rounded-md bg-brand-accent px-5 text-sm font-bold text-background transition-colors hover:bg-brand-accent/90", focusRing)}>{t("Buscar")}</button>
      </form>

      <nav aria-label={t("Estantes")} className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {libraryKinds.map((kind) => {
          const style = kindStyle[kind.id];
          return <Link key={kind.id} href={libraryHref({ tipo: kind.id })} className={cn("group rounded-lg border border-border bg-card p-4 transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/[0.04]", focusRing)}>
            <span className={cn("flex items-center gap-2 font-display text-4xl leading-none tabular-nums", style.text)}><style.icon className="size-5" aria-hidden="true" />{t(stats.byKind[kind.id])}</span>
            <span className="mt-1 block text-sm font-semibold">{t(kind.plural)}</span>
            <span className="mt-1 hidden text-xs leading-5 text-muted-foreground sm:block">{t(kind.description)}</span>
          </Link>;
        })}
      </nav>
    </PageHero>

    {/* ── Trilhas ── */}
    <section aria-labelledby="trilhas-title" className="mt-14">
      <SectionHeading id="trilhas-title" title={t("Trilhas de leitura")} description={t("Por onde começar: sequências curtas, em ordem, com o motivo de cada leitura estar naquele lugar.")} />
      <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2 lg:grid-cols-3">
        {readingPaths.map((path) => {
          const steps = pathReferences(path);
          return <li key={path.slug}>
            <Link href={`/biblioteca/trilhas/${path.slug}`} className={cn("group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/[0.04]", focusRing)}>
              <span className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-semibold text-brand-accent">{t(levelLabel(path.level))}</span>
                <span>{steps.length} {t(" leituras")}</span>
              </span>
              <span className="mt-3 text-lg font-semibold leading-snug group-hover:text-brand-accent">{t(path.title)}</span>
              <span className="mt-1 text-sm leading-6 text-muted-foreground">{t(path.audience)}</span>
              <ol className="mt-4 space-y-1 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
                {steps.slice(0, 3).map((step, index) => <li key={step.ref} className="truncate"><span className="tabular-nums">{index + 1}.</span> {t(step.reference.title)}</li>)}
                {steps.length > 3 && <li>{t("e mais ")}{t(steps.length - 3)}</li>}
              </ol>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-accent">{t("Ver trilha ")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </Link>
          </li>;
        })}
      </ul>
    </section>

    {/* ── Essenciais ── */}
    <section aria-labelledby="essenciais-title" className="mt-20">
      <SectionHeading id="essenciais-title" title={t("Os essenciais")} description={message(t, "Se der para ler só {0} coisas sobre qualidade de software, comece por estas.", essentialEntries.length)} />
      <ol className="mt-6 grid border-t border-border md:grid-cols-2 md:gap-x-10">
        {essentialEntries.map((entry, index) => <li key={entry.id} className="border-b border-border">
          <Link href={entry.href} className={cn("group grid min-h-16 grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-3 py-4", focusRing)}>
            <span className="font-display pt-0.5 text-xl leading-none text-muted-foreground tabular-nums group-hover:text-brand-accent">{index + 1}</span>
            <span className="min-w-0">
              <span className="block font-semibold leading-snug transition-colors group-hover:text-brand-accent">{t(entry.title)}</span>
              <span className="mt-1 block truncate text-sm text-muted-foreground">{t([entry.authors, entry.year].filter(Boolean).join(" · "))}</span>
            </span>
            <KindBadge kind={entry.kind} className="mt-0.5" />
          </Link>
        </li>)}
      </ol>
    </section>

    {/* ── Acervo ── */}
    <section id="acervo" aria-labelledby="acervo-title" className="mt-20 scroll-mt-24">
      <SectionHeading id="acervo-title" title={message(t, "Explore as {0} referências", stats.total)} description={t("Busque por título, autoria, tema ou DOI, em português ou inglês. Combine com tipo, tema e nível.")} />

      <form
        key={JSON.stringify(criteria)}
        action="/biblioteca#acervo"
        method="get"
        role="search"
        aria-label={t("Filtrar o acervo")}
        className="mt-6 grid gap-3 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-6 lg:items-end"
      >
        <label htmlFor="library-q" className="grid gap-1.5 text-sm font-medium text-foreground sm:col-span-2 lg:col-span-2">
          {t("Buscar no acervo")}<span className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input id="library-q" name="q" type="search" defaultValue={criteria.q} placeholder={t("Título, autoria, tema ou DOI")} autoComplete="off" className={cn(fieldClass, "pl-9")} />
          </span>
        </label>
        <FilterSelect id="library-kind" name="tipo" label={t("Tipo")} value={orEmpty(criteria.tipo)} allLabel={t("Todos os tipos")} options={kindOptions} />
        <FilterSelect id="library-topic" name="tema" label={t("Tema")} value={orEmpty(criteria.tema)} allLabel={t("Todos os temas")} options={topicOptions} />
        <FilterSelect id="library-level" name="nivel" label={t("Nível")} value={orEmpty(criteria.nivel)} allLabel={t("Todos os níveis")} options={[...libraryLevels]} />
        <FilterSelect id="library-sort" name="ordem" label={t("Ordenar")} value={criteria.ordem === "relevancia" ? "" : criteria.ordem} options={librarySorts.map((sort) => ({ ...sort, id: sort.id === "relevancia" ? "" : sort.id }))} />
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2 lg:col-span-6">
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
            <input type="checkbox" name="acesso" value="aberto" defaultChecked={criteria.acesso === "aberto"} className="size-4 accent-[var(--brand-accent)]" />
            {t("Só acesso aberto")}</label>
          <div className="flex gap-2">
            {hasFilters && <Link href="/biblioteca#acervo" className={cn("inline-flex min-h-11 items-center justify-center gap-1.5 border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-brand-accent/50 hover:text-foreground", focusRing)}>
              <X className="size-4" aria-hidden="true" />{t("Limpar")}</Link>}
            <button type="submit" className={cn("inline-flex min-h-11 items-center justify-center bg-brand-accent px-6 text-sm font-bold text-background transition-colors hover:bg-brand-accent/90", focusRing)}>{t("Filtrar")}</button>
          </div>
        </div>
      </form>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <p data-testid="library-count" role="status" className="text-sm leading-6 text-muted-foreground">{t(resultLabel)}{t(details ? message(t, " {0}", t(details)) : "")}.</p>
        <span className="text-xs text-muted-foreground tabular-nums">{t("Mostrando ")}{shown.length} {t(" de ")}{filtered.length}</span>
      </div>

      {shown.length > 0
        ? <ul className="mt-5 grid gap-3">{shown.map((entry) => <li key={entry.id}><EntryRow entry={entry} /></li>)}</ul>
        : <div className="mt-8 border border-dashed border-border bg-card p-8 text-center">
          <p className="text-lg font-semibold text-foreground">{t("Nenhuma referência encontrada.")}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t("Tente outro termo ou tire um dos filtros.")}</p>
          <Link href="/biblioteca#acervo" className={cn("mt-5 inline-flex min-h-11 items-center justify-center border border-brand-accent/50 px-4 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent hover:text-background", focusRing)}>{t("Limpar filtros")}</Link>
        </div>}

      {shown.length < filtered.length && <div className="mt-8 flex flex-col items-center gap-2">
        <Link href={libraryHref({ ...filters, visible: Math.min(visible + LOAD_MORE_STEP, filtered.length) })} className={cn("inline-flex min-h-12 items-center justify-center gap-2 border border-brand-accent/50 px-6 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent hover:text-background", focusRing)}>
          {t("Carregar mais ")}<ArrowDown className="size-4" aria-hidden="true" />
        </Link>
        <p className="text-xs text-muted-foreground">{t("Mais ")}{t(Math.min(LOAD_MORE_STEP, filtered.length - shown.length))} {t(" referências")}</p>
      </div>}
    </section>

    {/* ── Método ── */}
    <section aria-labelledby="metodo-title" className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-2">
      <div>
        <h2 id="metodo-title" className="text-lg font-semibold">{t("Como a biblioteca é montada")}</h2>
        <div className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
          <p>
            <strong className="text-foreground">{t("Acervo curado (")}{stats.curated} {t(" referências).")}</strong> {t(" Livros, artigos, normas e guias escolhidos à mão. Os DOIs foram conferidos no Crossref e os links testados em ")}{t(new Date(message(t, "{0}T12:00:00Z", stats.checkedAt)).toLocaleDateString(t.tag))}{t(". Os resumos descrevem o que a obra diz; quando há ressalva sobre o método ou o contexto, ela aparece na página.")}</p>
          <p>
            <strong className="text-foreground">{t("Pesquisa recente (")}{t(stats.byKind.pesquisa)} {t(" trabalhos).")}</strong> {t(" Monitorada automaticamente nas bases abaixo e revisada um a um antes de entrar. Última atualização em ")}{t(new Date(stats.researchUpdatedAt).toLocaleDateString(t.tag))}{t(". Estar aqui indica relação direta com qualidade de software, não atesta revisão por pares.")}</p>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold">{t("Bases monitoradas")}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {researchSources.filter((source) => source.url.startsWith("http")).map((source) => <li key={source.name}>
            <a href={source.url} target="_blank" rel="noopener noreferrer" title={t(source.description)} className={cn("inline-flex border border-border px-3 py-1.5 text-sm transition-colors hover:border-brand-accent/60 hover:text-brand-accent", focusRing)}>{t(source.name)}</a>
          </li>)}
        </ul>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {t("Legenda: ")}{libraryKinds.map((kind) => <KindBadge key={kind.id} kind={kind.id} />)}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">{t("Sentiu falta de uma referência? Fale com a gente pelo ")}<Link href="/sobre" className="underline underline-offset-4 hover:text-foreground">{t("Sobre")}</Link>.</p>
      </div>
    </section>
  </main>;
}

