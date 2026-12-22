import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import Link from "next/link";
import { ArrowUpRight, Bug, Code2, FileCode2, FolderKanban, ListChecks, SearchCode, Sparkles, TestTube2, WandSparkles } from "lucide-react";
import { toolGuideCategories, toolGuides, type ToolGuideCategory } from "@/lib/tool-guides";
import { Icone, Pontilhado } from "@/components/blog/qa-lab/arte";
import { Grito } from "@/components/blog/qa-lab/grito";
import "@/app/blog/qa-lab.css";
import { ACCOUNTS_ENABLED, LABS_ENABLED } from "@/lib/product/features";
import { container } from "@/components/site/page-kit";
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
  .flatMap((slug) => toolGuides.filter((guide) => guide.slug === slug));

const TONS = ["bug", "salvia", "papel", "salvia-escura"] as const;

export default async function ToolsPage() {
  const t = await getT();
  return <main className="qa-tools qa-lab pb-16 sm:pb-24">
    <header className="abertura">
      <div className="bloco tom-salvia fe-abre">
        <Pontilhado />
        <h1><Grito as="span" linhas={t.locale === "en" ? ["QA", "Tools"] : ["Ferramentas", "de QA"]} /></h1>
        <p>{message(t, "{0} guias de estudo com documentação oficial, cursos gratuitos e vídeos selecionados. Escolha o que precisa para planejar, testar ou investigar.", toolGuides.length)}</p>
        <Link href="/explorar/comparar" className="botao">{t("Comparar duas ferramentas")}</Link>
      </div>
      <section id="por-onde-comecar" aria-labelledby="fila-title" className="bloco tom-bug fe-fila">
        <Pontilhado />
        <Icone nome="besouro-escuro" className="fe-besouro" />
        <div className="fe-cartao">
          <h2 id="fila-title">{t("Por onde começar")}</h2>
          <p>{t("Cinco guias para abrir primeiro, na ordem em que a gente estudaria: as ferramentas que mais aparecem em vaga e na rotina de QA.")}</p>
          <ol>{startHere.map((guide, index) => <li key={guide.slug}>
            <Link href={`/ferramentas/${guide.slug}`}>
              <span className="fe-ordem" aria-hidden="true">{index + 1}</span>
              <span><span className="fe-nome">{t(guide.name)}</span><span className="fe-meta">{t(toolGuideCategories[guide.category].title)}</span></span>
            </Link>
          </li>)}</ol>
        </div>
      </section>
    </header>

    <nav aria-label={t("Categorias de ferramentas")} className="fe-categorias">
      <ul>{guideGroups.map(([category, guides]) => <li key={category}>
        <a href={`#${category}`}>{t(toolGuideCategories[category].title)}<span>{guides.length}</span></a>
      </li>)}</ul>
    </nav>

    {LABS_ENABLED && <section aria-labelledby="tools-main-title" className={cn(container, "mt-10")}>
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

    {LABS_ENABLED && <section aria-labelledby="tools-other-title" className={cn(container, "mt-12")}>
      <h2 id="tools-other-title" className="text-lg font-semibold">{t("Mais ferramentas")}</h2>
      <div className="mt-4 divide-y divide-border border-y border-border">
        {available.map((item) => <Link key={item.href} href={item.href} className="group grid min-h-24 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-2 py-4 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-6 sm:px-4">
          <item.icon className="size-5 text-primary" aria-hidden="true" />
          <span className="min-w-0"><span className="block font-semibold">{t(item.title)}</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">{t(item.description)}</span></span>
          <ArrowUpRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>)}
      </div>
    </section>}

    <section id="guias" aria-labelledby="tools-guides-title" className="scroll-mt-24">
      <div className="miolo lp-titulo">
        <h2 id="tools-guides-title">{t("Guias de estudo das ferramentas do mercado")}</h2>
        <p>{t("Documentação oficial, cursos gratuitos e vídeos selecionados para estudar ferramentas de QA.")}</p>
      </div>
      {guideGroups.map(([category, guides], index) => {
        const tom = TONS[index % TONS.length];
        return <div key={category} id={category} className={`fe-categoria fe-${tom}`}>
          <div className={`bloco tom-${tom} fe-faixa`}>
            <Pontilhado />
            <h3>{t(toolGuideCategories[category].title)}</h3>
            <p>{t(toolGuideCategories[category].description)}</p>
            <span className="fe-total" aria-hidden="true">{guides.length}</span>
          </div>
          <ul className="fe-guias">{guides.map((guide) => <li key={guide.slug}>
            <Link href={`/ferramentas/${guide.slug}`}>
              <span className="fe-nome">{t(guide.name)}</span>
              <span className="fe-meta">{t(guide.tagline)}</span>
            </Link>
          </li>)}</ul>
        </div>;
      })}
    </section>
  </main>;
}
