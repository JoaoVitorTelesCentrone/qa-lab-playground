import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnalysisNotebook } from "@/components/explore/analysis-notebook";
import { getExploreItems, kindNames } from "@/lib/explore";

type SearchParams = Promise<{ item?: string | string[] }>;

const baseMetadata: Metadata = {
  title: "Caderno de análise de QA",
  description: "Registre perguntas, evidências, aplicações e próximos passos ao estudar materiais de QA.",
  robots: { index: false, follow: true },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

export default async function AnalyzePage({ searchParams }: { searchParams: SearchParams }) {
  const t = await getT();
  const params = await searchParams;
  const id = Array.isArray(params.item) ? params.item[0] : params.item;
  const item = getExploreItems(t.locale).find((entry) => entry.id === id);
  if (!item) notFound();
  const external = /^https?:\/\//.test(item.href);

  return <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
    <Link href="/explorar#resultados" className="text-sm font-semibold text-brand-accent hover:underline">{t("Voltar ao acervo")}</Link>
    <header className="mt-8 border-b border-border pb-8">
      <p className="text-sm font-semibold text-brand-accent">{t("Caderno de análise · ")}{t(kindNames[item.kind].slice(0, -1))}</p>
      <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{t(item.title)}</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{t(item.description)}</p>
      <p className="mt-3 text-sm text-muted-foreground">{t(item.context)}</p>
      {external ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">{t("Abrir material original ")}<span className="sr-only">{t("(abre em nova aba)")}</span></a> : <Link href={item.href} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">{t("Abrir material")}</Link>}
    </header>
    <section aria-labelledby="notes-title" className="pt-9">
      <h2 id="notes-title" className="text-2xl font-semibold">{t("Sua análise")}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("Suas notas são salvas apenas neste navegador. Exporte o arquivo Markdown para guardar ou compartilhar seu trabalho.")}</p>
      <AnalysisNotebook itemId={item.id} title={t(item.title)} suggestedQuestion={item.question} />
    </section>
  </main>;
}
