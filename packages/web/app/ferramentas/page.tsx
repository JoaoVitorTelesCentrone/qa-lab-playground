import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import Link from "next/link";
import { ArrowUpRight, Bug, Code2, FileCode2, FolderKanban, ListChecks, SearchCode, Sparkles, TestTube2, WandSparkles } from "lucide-react";
import { toolGuideCategories, toolGuides, type ToolGuideCategory } from "@/lib/tool-guides";
import { FeaturedList } from "@/components/pesquisa/featured-list";
import { ACCOUNTS_ENABLED, LABS_ENABLED } from "@/lib/product/features";
import { ArrowLink, PageHero, SectionHeading, container } from "@/components/site/page-kit";
import { cn } from "@/lib/utils";

const baseMetadata = {
  title: "Ferramentas de QA",
  description: "Guias de estudo das ferramentas de QA: documentação oficial, cursos gratuitos e vídeos selecionados.",
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

const featured = [
  { href: "/lab/bdd", title: "Gerador de BDD", description: "Escreva cenários Gherkin e exporte o resultado.", icon: FileCode2, access: "Aberto para praticar" },
  { href: "/boards", title: "Board de testes", description: "Explore um board de exemplo.", icon: FolderKanban, access: "Demo pública" },
] as const;

const available = [
  { href: "/api-playground", title: "API Playground", description: "Teste endpoints e compare respostas.", icon: Code2 },
  { href: "/test-suite", title: "Test Suite", description: "Organize specs, fixtures e casos.", icon: TestTube2 },
  ...(ACCOUNTS_ENABLED ? [{ href: "/lab/studio", title: "Test Design Studio", description: "Estruture riscos, cobertura e casos.", icon: Sparkles }] : []),
  { href: "/lab/refinamento", title: "Refinamento", description: "Melhore PBIs e bugs mal escritos.", icon: WandSparkles },
  { href: "/lab/criterios", title: "Critérios de aceite", description: "Transforme demandas em critérios testáveis.", icon: ListChecks },
  { href: "/lab/triagem", title: "Triagem de bugs", description: "Avalie impacto, prioridade e próximos passos.", icon: Bug },
  { href: "/lab/logs", title: "Investigação de logs", description: "Forme hipóteses a partir dos sinais.", icon: SearchCode },
] as const;

const guideGroups = (Object.keys(toolGuideCategories) as ToolGuideCategory[])
  .map((category) => [category, toolGuides.filter((guide) => guide.category === category)] as const);

// Ferramentas que mais aparecem em vaga e rotina de QA, na ordem em que eu estudaria.
const startHere = ["playwright", "postman", "git", "sql", "k6"]
  .flatMap((slug) => toolGuides.filter((guide) => guide.slug === slug))
  .map((guide) => ({
    title: `${guide.name}: ${guide.tagline}`,
    meta: toolGuideCategories[guide.category].title,
    href: `/ferramentas/${guide.slug}`,
  }));

export default async function ToolsPage() {
  const t = await getT();
  return <main className={cn("qa-tools pb-16 sm:pb-24", container)}>
    <PageHero title={t("Ferramentas de QA")} lead={message(t, "{0} guias de estudo com documentação oficial, cursos gratuitos e vídeos selecionados. Escolha o que precisa para planejar, testar ou investigar.", toolGuides.length)}>
      <div className="mt-6 flex flex-wrap gap-x-6">
        <ArrowLink href="#por-onde-comecar">{t("Por onde começar")}</ArrowLink>
        <ArrowLink href="/explorar/comparar">{t("Comparar duas ferramentas")}</ArrowLink>
      </div>
    </PageHero>

    <nav aria-label={t("Categorias de ferramentas")} className="-mx-5 overflow-x-auto border-b border-border px-5 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-1 py-3 sm:w-auto sm:flex-wrap">
        {guideGroups.map(([category, guides]) => <li key={category}>
          <a href={`#${category}`} className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border border-border px-3.5 text-sm text-muted-foreground transition-colors hover:border-brand-accent/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            {t(toolGuideCategories[category].title)}<span className="text-xs tabular-nums opacity-70">{guides.length}</span>
          </a>
        </li>)}
      </ul>
    </nav>

    {LABS_ENABLED && <section aria-labelledby="tools-main-title" className="mt-10">
      <h2 id="tools-main-title" className="text-lg font-semibold">{t("BDD e board")}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {featured.map((item) => <Link key={item.href} href={item.href} className="group flex min-h-40 flex-col border border-border bg-card p-5 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <span className="flex items-center justify-between"><item.icon className="size-6 text-primary" aria-hidden="true" /><ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" /></span>
          <span className="mt-5 text-lg font-semibold">{t(item.title)}</span>
          <span className="mt-1 text-sm leading-6 text-muted-foreground">{t(item.description)}</span>
          <span className="mt-3 text-xs text-muted-foreground">{t(ACCOUNTS_ENABLED ? "Entre para salvar na sua conta" : item.access)}</span>
        </Link>)}
      </div>
    </section>}

    {LABS_ENABLED && <section aria-labelledby="tools-other-title" className="mt-12">
      <h2 id="tools-other-title" className="text-lg font-semibold">{t("Mais ferramentas")}</h2>
      <div className="mt-4 divide-y divide-border border-y border-border">
        {available.map((item) => <Link key={item.href} href={item.href} className="group grid min-h-24 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-2 py-4 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-6 sm:px-4">
          <item.icon className="size-5 text-primary" aria-hidden="true" />
          <span className="min-w-0"><span className="block font-semibold">{t(item.title)}</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">{t(item.description)}</span></span>
          <ArrowUpRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>)}
      </div>
    </section>}

    <section id="por-onde-comecar" aria-labelledby="fila-title" className="mt-14 scroll-mt-24">
      <SectionHeading id="fila-title" title={t("Por onde começar")} description={t("Cinco guias para abrir primeiro, na ordem em que a gente estudaria: as ferramentas que mais aparecem em vaga e na rotina de QA.")} />
      <div className="mt-6"><FeaturedList items={startHere} linkLabel={t("Ver guia")} /></div>
    </section>

    <section id="guias" aria-labelledby="tools-guides-title" className="mt-20 scroll-mt-24">
      <SectionHeading id="tools-guides-title" title={t("Guias de estudo das ferramentas do mercado")} description={t("Documentação oficial, cursos gratuitos e vídeos selecionados para estudar ferramentas de QA.")} />
      <div className="mt-8 divide-y divide-border border-y border-border">
        {guideGroups.map(([category, guides]) => <div key={category} id={category} className="grid scroll-mt-24 gap-5 py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h3 className="text-base font-semibold">{t(toolGuideCategories[category].title)}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{t(toolGuideCategories[category].description)}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {guides.map((guide) => <li key={guide.slug}>
              <Link href={`/ferramentas/${guide.slug}`} className="group flex h-full flex-col rounded-lg border border-border bg-card p-4 transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <span className="flex items-center justify-between gap-2"><span className="font-semibold">{t(guide.name)}</span><ArrowUpRight className="size-4 shrink-0 text-brand-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                <span className="mt-1.5 text-sm leading-6 text-muted-foreground">{t(guide.tagline)}</span>
              </Link>
            </li>)}
          </ul>
        </div>)}
      </div>
    </section>
  </main>;
}
