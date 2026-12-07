import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PathProgress } from "@/components/explore/path-progress";
import { getExploreItems, kindNames } from "@/lib/explore";
import { findStudyPath, resolveStudySteps, studyPaths } from "@/lib/study-paths";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studyPaths.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = findStudyPath((await params).slug);
  if (!path) return translateMetadata({ title: "Percurso não encontrado" }, await getT());
  return translateMetadata({ title: path.title, description: path.summary, alternates: { canonical: `/explorar/percursos/${path.slug}` } }, await getT());
}

export default async function StudyPathPage({ params }: Props) {
  const t = await getT();
  const path = findStudyPath((await params).slug);
  if (!path) notFound();
  const steps = resolveStudySteps(path, getExploreItems(t.locale));
  if (steps.some((step) => !step.item)) notFound();

  return <main className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
    <Link href="/explorar#percursos" className="text-sm font-semibold text-brand-accent hover:underline">{t("Voltar aos percursos")}</Link>
    <header className="mt-8 border-b border-border pb-10">
      <p className="text-sm font-semibold text-brand-accent">{t("Percurso de estudo · ")}{t(path.level)}</p>
      <h1 className="font-display mt-3 text-5xl uppercase leading-[0.95] sm:text-7xl">{t(path.title)}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{t(path.summary)}</p>
      <p className="mt-5 max-w-3xl text-sm leading-6"><strong>{t("Ao final:")}</strong> {t(path.outcome)}</p>
    </header>

    <PathProgress slug={path.slug} stepIds={path.steps.map((step) => step.itemId)} />

    <section aria-labelledby="steps-title" className="mt-12">
      <h2 id="steps-title" className="text-2xl font-semibold">{t("Etapas do percurso")}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("Siga a ordem, registre sua análise e marque cada etapa depois de fazer a atividade.")}</p>
      <ol className="mt-7 border-t border-border">{steps.map((step, index) => {
        const item = step.item!;
        const external = /^https?:\/\//.test(item.href);
        return <li key={step.itemId} className="grid gap-4 border-b border-border py-7 sm:grid-cols-[4rem_1fr]">
          <span className="font-display text-4xl text-brand-accent" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <p className="text-xs font-semibold text-brand-accent">{t(item.kind === "artigo" ? "Artigo do blog" : kindNames[item.kind].slice(0, -1))} · {t(item.context)}</p>
            <h3 className="mt-1 text-xl font-semibold">{t(item.title)}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{t(step.reason)}</p>
            <div className="mt-4 border-l-2 border-brand-accent bg-card px-4 py-3 text-sm leading-6"><strong>{t("Atividade:")}</strong> {t(step.activity)}</div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {external ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-brand-accent hover:underline">{t("Abrir material ")}<ArrowRight className="size-4" aria-hidden="true" /><span className="sr-only">{t("(abre em nova aba)")}</span></a> : <Link href={item.href} className="inline-flex min-h-11 items-center gap-1 text-brand-accent hover:underline">{t("Abrir material ")}<ArrowRight className="size-4" aria-hidden="true" /></Link>}
              <Link href={`/explorar/analisar?item=${encodeURIComponent(item.id)}`} className="inline-flex min-h-11 items-center gap-1 text-foreground hover:text-brand-accent">{t("Registrar análise ")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </li>;
      })}</ol>
    </section>
  </main>;
}
