import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectAssessmentStudio } from "@/components/explore/project-assessment-studio";

const baseMetadata: Metadata = {
  title: "Analisar projetos de QA",
  description: "Organize riscos, estratégia de teste e evidências de projetos em uma ficha prática de avaliação.",
  robots: { index: false, follow: true },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

export default async function ProjectAssessmentPage({ searchParams }: { searchParams: Promise<{ id?: string | string[] }> }) {
  const t = await getT();
  const { id } = await searchParams;
  const initialId = typeof id === "string" ? id : undefined;
  return <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
    <Link href="/explorar/caderno" className="text-sm font-semibold text-brand-accent hover:underline">{t("Voltar ao caderno")}</Link>
    <header className="mt-8 border-b border-border pb-9">
      <p className="text-sm font-semibold text-brand-accent">{t("Oficina de análise")}</p>
      <h1 className="font-display mt-3 text-5xl uppercase leading-[0.95] sm:text-7xl">{t("Avalie um projeto")}</h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{t("Transforme uma impressão sobre o projeto em uma análise de QA: identifique o fluxo crítico, priorize riscos, planeje testes e registre evidências.")}</p>
    </header>
    <ProjectAssessmentStudio initialId={initialId} />
  </main>;
}
