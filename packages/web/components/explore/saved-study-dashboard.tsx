"use client";
import { useT } from "@/components/i18n/language-provider";
import { message } from "@/lib/i18n/translate";


import Link from "next/link";
import { useEffect, useState } from "react";
import { parseProjectAssessments, PROJECT_ASSESSMENTS_KEY, type ProjectAssessment } from "@/lib/project-assessments";

type ItemSummary = { id: string; title: string; kindLabel: string };
type PathSummary = { slug: string; title: string; stepIds: string[] };
type SavedAnalysis = ItemSummary & { excerpt: string; updatedAt: string };
type SavedPath = PathSummary & { count: number };

function readAnalysis(item: ItemSummary): SavedAnalysis | null {
  try {
    const raw = window.localStorage.getItem(`qa-lab:analysis:${item.id}`);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const data = parsed as Record<string, unknown>;
    const excerpt = [data.question, data.evidence, data.application, data.nextStep]
      .find((value): value is string => typeof value === "string" && Boolean(value.trim()));
    if (!excerpt) return null;
    return { ...item, excerpt: excerpt.trim(), updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : "" };
  } catch { return null; }
}

function readPath(path: PathSummary): SavedPath {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(`qa-lab:study-path:${path.slug}`) ?? "[]");
    const ids = Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === "string" && path.stepIds.includes(value)) : [];
    return { ...path, count: new Set(ids).size };
  } catch { return { ...path, count: 0 }; }
}

export function SavedStudyDashboard({ items, paths }: { items: ItemSummary[]; paths: PathSummary[] }) {
  const t = useT();
  const [analyses, setAnalyses] = useState<SavedAnalysis[]>([]);
  const [progress, setProgress] = useState<SavedPath[]>([]);
  const [projects, setProjects] = useState<ProjectAssessment[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setAnalyses(items.flatMap((item) => readAnalysis(item) ?? []).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      setProgress(paths.map(readPath));
      try { setProjects(parseProjectAssessments(window.localStorage.getItem(PROJECT_ASSESSMENTS_KEY)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))); } catch { setProjects([]); }
      setReady(true);
    });
    return () => { active = false; };
  }, [items, paths]);

  if (!ready) return <p className="py-10 text-sm text-muted-foreground" role="status">{t("Carregando seu caderno…")}</p>;

  return <div className="grid gap-12 pt-10">
    <section aria-labelledby="saved-projects-title">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="saved-projects-title" className="text-2xl font-semibold">{t("Projetos analisados ")}<span className="text-base font-normal text-muted-foreground">({projects.length})</span></h2><Link href="/explorar/projetos/analisar" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">{t("Analisar um projeto")}</Link></div>
      {projects.length ? <ul className="mt-5 divide-y divide-border border-y border-border">{projects.map((project) => <li key={project.id}><Link href={`/explorar/projetos/analisar?id=${encodeURIComponent(project.id)}`} className="group block py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><strong className="text-lg group-hover:text-brand-accent">{project.name.trim() || t("Projeto sem título")}</strong><span className="mt-2 block max-w-3xl text-sm leading-6 text-muted-foreground">{project.context.trim() || t("Abra a ficha para continuar a análise.")}</span></Link></li>)}</ul> : <p className="mt-5 border border-border bg-card p-6 text-sm leading-6 text-muted-foreground">{t("Você ainda não avaliou um projeto. Comece por uma jornada crítica e registre os riscos que quer investigar.")}</p>}
    </section>
    <section aria-labelledby="saved-analyses-title">
      <h2 id="saved-analyses-title" className="text-2xl font-semibold">{t("Análises salvas ")}<span className="text-base font-normal text-muted-foreground">({analyses.length})</span></h2>
      {analyses.length ? <ul className="mt-5 divide-y divide-border border-y border-border">{analyses.map((item) => <li key={item.id}>
        <Link href={`/explorar/analisar?item=${encodeURIComponent(item.id)}`} className="group block py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <span className="text-xs font-semibold text-brand-accent">{t(item.kindLabel)}</span>
          <strong className="mt-1 block text-lg group-hover:text-brand-accent">{t(item.title)}</strong>
          <span className="mt-2 block max-w-3xl text-sm leading-6 text-muted-foreground">{item.excerpt.length > 180 ? `${item.excerpt.slice(0, 180)}…` : item.excerpt}</span>
        </Link>
      </li>)}</ul> : <div className="mt-5 border border-border bg-card p-6"><p className="text-sm leading-6 text-muted-foreground">{t("Você ainda não registrou uma análise. Escolha um material do acervo e escreva sua primeira pergunta.")}</p><Link href="/explorar#resultados" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand-accent hover:underline">{t("Explorar materiais")}</Link></div>}
    </section>
    <section aria-labelledby="saved-paths-title">
      <h2 id="saved-paths-title" className="text-2xl font-semibold">{t("Percursos de estudo")}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">{progress.map((path) => <li key={path.slug}>
        <Link href={`/explorar/percursos/${path.slug}`} className="group flex h-full flex-col border border-border bg-card p-5 hover:border-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <strong className="text-base group-hover:text-brand-accent">{t(path.title)}</strong>
          <span className="mt-2 text-sm text-muted-foreground">{path.count} {t(" de ")}{path.stepIds.length} {t(" etapas concluídas")}</span>
          <progress value={path.count} max={path.stepIds.length} className="mt-4 h-2 w-full accent-brand-accent" aria-label={message(t, "Progresso de {0}", t(path.title))} />
        </Link>
      </li>)}</ul>
    </section>
  </div>;
}
