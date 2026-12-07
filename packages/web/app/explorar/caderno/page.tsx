import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Link from "next/link";
import { SavedStudyDashboard } from "@/components/explore/saved-study-dashboard";
import { getExploreItems, kindNames } from "@/lib/explore";
import { studyPaths } from "@/lib/study-paths";

const baseMetadata: Metadata = {
  title: "Meu caderno de QA",
  description: "Retome suas análises e percursos de estudo salvos neste navegador.",
  robots: { index: false, follow: true },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

export default async function StudyNotebookPage() {
  const t = await getT();
  const items = getExploreItems(t.locale).map(({ id, title, kind }) => ({ id, title, kindLabel: kindNames[kind].slice(0, -1) }));
  const paths = studyPaths.map(({ slug, title, steps }) => ({ slug, title, stepIds: steps.map((step) => step.itemId) }));

  return <main className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
    <Link href="/explorar" className="text-sm font-semibold text-brand-accent hover:underline">{t("Voltar ao acervo")}</Link>
    <header className="mt-8 border-b border-border pb-9">
      <h1 className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">{t("Meu caderno de QA")}</h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{t("Retome suas análises e acompanhe os percursos iniciados. Estes dados ficam neste navegador; exporte cada análise em Markdown para guardar uma cópia.")}</p>
    </header>
    <SavedStudyDashboard items={items} paths={paths} />
  </main>;
}
