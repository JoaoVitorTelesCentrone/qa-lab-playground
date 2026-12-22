import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LABS_ENABLED } from "@/lib/product/features";
import { toolGuideCategories, toolGuides, type ToolGuide } from "@/lib/tool-guides";

type SearchParams = Promise<{ a?: string | string[]; b?: string | string[]; c?: string | string[] }>;
const first = (value?: string | string[]) => Array.isArray(value) ? value[0] : value;
const guideBySlug = new Map(toolGuides.map((guide) => [guide.slug, guide]));

const baseMetadata: Metadata = {
  title: "Comparar ferramentas de QA",
  description: "Compare o foco, a documentação e as opções de estudo de ferramentas de QA para tomar uma decisão com critérios claros.",
  alternates: { canonical: "/explorar/comparar" },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

async function GuideSelect({ label, name, value, optional = false }: { label: string; name: string; value: string; optional?: boolean }) {
  const t = await getT();
  return <label className="grid gap-2 text-sm font-semibold">
    {t(label)}
    <select name={name} defaultValue={value} className="min-h-12 w-full border border-border bg-card px-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      {optional && <option value="">{t("Nenhuma")}</option>}
      {Object.entries(toolGuideCategories).map(([category, info]) => <optgroup key={category} label={t(info.title)}>
        {toolGuides.filter((guide) => guide.category === category).map((guide) => <option key={guide.slug} value={guide.slug}>{t(guide.name)}</option>)}
      </optgroup>)}
    </select>
  </label>;
}

async function ComparisonRow({ label, guides, render }: { label: string; guides: ToolGuide[]; render: (guide: ToolGuide) => ReactNode }) {
  const t = await getT();
  return <tr className="border-b border-border align-top">
    <th scope="row" className="min-w-40 bg-background px-4 py-5 text-left text-sm font-semibold">{t(label)}</th>
    {guides.map((guide) => <td key={guide.slug} className="min-w-56 border-l border-border px-4 py-5 text-sm leading-6 text-muted-foreground">{t(render(guide))}</td>)}
  </tr>;
}

export default async function CompareToolsPage({ searchParams }: { searchParams: SearchParams }) {
  const t = await getT();
  const params = await searchParams;
  const selected = [first(params.a) ?? "playwright", first(params.b) ?? "cypress", first(params.c) ?? ""];
  const guides = [...new Set(selected)].map((slug) => guideBySlug.get(slug)).filter((guide): guide is ToolGuide => Boolean(guide));
  const hasDuplicate = selected.filter(Boolean).length !== new Set(selected.filter(Boolean)).size;

  return <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
    <Link href="/explorar" className="text-sm font-semibold text-brand-accent hover:underline">{t("Voltar ao acervo")}</Link>
    <header className="mt-8 max-w-3xl">
      <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">{t("Compare ferramentas de QA")}</h1>
      <p className="mt-5 text-base leading-8 text-muted-foreground">{t("Escolha duas ou três ferramentas e compare o que cada guia documenta. Use o contexto do seu projeto para decidir o que testar antes de adotar uma delas.")}</p>
    </header>

    <form action="/explorar/comparar#comparacao" method="get" className="mt-9 grid gap-4 border border-border bg-card p-5 sm:grid-cols-3 sm:p-6">
      <GuideSelect label={t("Primeira ferramenta")} name="a" value={selected[0]} />
      <GuideSelect label={t("Segunda ferramenta")} name="b" value={selected[1]} />
      <GuideSelect label={t("Terceira ferramenta (opcional)")} name="c" value={selected[2]} optional />
      <button type="submit" className="min-h-12 bg-brand-accent px-5 text-sm font-semibold text-primary-foreground hover:bg-brand-accent/90 sm:col-span-3 sm:justify-self-start">{t("Atualizar comparação")}</button>
    </form>
    {hasDuplicate && <p role="status" className="mt-3 text-sm text-amber-300">{t("A mesma ferramenta foi escolhida mais de uma vez; cada uma aparece em uma coluna.")}</p>}

    <section id="comparacao" aria-labelledby="comparison-title" className="mt-11 scroll-mt-24">
      <h2 id="comparison-title" className="text-2xl font-semibold">{t("Quadro comparativo")}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("Os campos abaixo vêm dos guias do QA Lab. Quantidade de links ou vídeos representa material de estudo disponível no acervo, não qualidade da ferramenta.")}</p>
      {guides.length >= 2 ? <div className="mt-6 overflow-x-auto border border-border">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{t("Comparação das ferramentas selecionadas")}</caption>
          <thead><tr className="border-b border-border bg-card"><th scope="col" className="px-4 py-5 text-sm font-semibold">{t("Critério")}</th>{guides.map((guide) => <th key={guide.slug} scope="col" className="border-l border-border px-4 py-5 text-lg font-semibold"><Link href={`/ferramentas/${guide.slug}`} className="hover:text-brand-accent">{t(guide.name)}</Link></th>)}</tr></thead>
          <tbody>
            <ComparisonRow label={t("Área de uso")} guides={guides} render={(guide) => t(toolGuideCategories[guide.category].title)} />
            <ComparisonRow label={t("Para que serve")} guides={guides} render={(guide) => t(guide.tagline)} />
            <ComparisonRow label={t("O que estudar")} guides={guides} render={(guide) => <ul className="list-disc space-y-1 pl-5">{guide.qaFocus.map((focus) => <li key={focus}>{t(focus)}</li>)}</ul>} />
            <ComparisonRow label={t("Documentação")} guides={guides} render={(guide) => guide.docs.length ? <a href={guide.docs[0].url} target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline">{t(guide.docs[0].title)}<span className="sr-only">{t(" (abre em nova aba)")}</span></a> : t("Sem link no guia")} />
            <ComparisonRow label={t("Prática no QA Lab")} guides={guides} render={(guide) => LABS_ENABLED && guide.practice ? <Link href={guide.practice.href} className="text-brand-accent hover:underline">{t(guide.practice.label)}</Link> : t("Sem atividade aberta nesta versão")} />
            <ComparisonRow label={t("Material de apoio")} guides={guides} render={(guide) => message(t, "{0} {1} e {2} {3} no guia", guide.courses.length, t(guide.courses.length === 1 ? "curso" : "cursos"), guide.videos.length, t(guide.videos.length === 1 ? "vídeo" : "vídeos"))} />
          </tbody>
        </table>
      </div> : <p className="mt-6 border border-border bg-card p-6 text-sm text-muted-foreground">{t("Selecione duas ferramentas diferentes para comparar.")}</p>}
    </section>

    <section aria-labelledby="decision-title" className="mt-12 border-t border-border pt-9">
      <h2 id="decision-title" className="text-2xl font-semibold">{t("Decida com um teste pequeno")}</h2>
      <ol className="mt-4 grid gap-4 text-sm leading-6 text-muted-foreground sm:grid-cols-3">
        <li><strong className="block text-foreground">{t("Defina o problema")}</strong>{t("Qual fluxo, risco ou limitação precisa ser resolvido?")}</li>
        <li><strong className="block text-foreground">{t("Execute a mesma tarefa")}</strong>{t("Faça uma prova curta com as candidatas e registre tempo, clareza e falhas.")}</li>
        <li><strong className="block text-foreground">{t("Registre a escolha")}</strong>{t("Explique a decisão, os limites e quando ela deve ser revista.")}</li>
      </ol>
      <Link href="/explorar/caderno" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">{t("Abrir meu caderno de análises")}</Link>
    </section>
  </main>;
}
