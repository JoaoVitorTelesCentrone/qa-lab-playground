import type { Metadata } from "next";
import Link from "next/link";
import { ProjectAssessmentStudio } from "@/components/explore/project-assessment-studio";

export const metadata: Metadata = {
  title: "Analisar projetos de QA",
  description: "Organize riscos, estratégia de teste e evidências de projetos em uma ficha prática de avaliação.",
  robots: { index: false, follow: true },
};

export default async function ProjectAssessmentPage({ searchParams }: { searchParams: Promise<{ id?: string | string[] }> }) {
  const { id } = await searchParams;
  const initialId = typeof id === "string" ? id : undefined;
  return <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
    <Link href="/explorar/caderno" className="text-sm font-semibold text-brand-accent hover:underline">Voltar ao caderno</Link>
    <header className="mt-8 border-b border-border pb-9">
      <p className="text-sm font-semibold text-brand-accent">Oficina de análise</p>
      <h1 className="font-display mt-3 text-5xl uppercase leading-[0.95] sm:text-7xl">Avalie um projeto</h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">Transforme uma impressão sobre o projeto em uma análise de QA: identifique o fluxo crítico, priorize riscos, planeje testes e registre evidências.</p>
    </header>
    <ProjectAssessmentStudio initialId={initialId} />
  </main>;
}
