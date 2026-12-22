"use client";
import { useT } from "@/components/i18n/language-provider";
import { message } from "@/lib/i18n/translate";


import { useEffect, useState } from "react";
import { newProjectAssessment, parseProjectAssessments, projectAssessmentMarkdown, PROJECT_ASSESSMENTS_KEY, type ProjectAssessment } from "@/lib/project-assessments";

const fields: { key: keyof Pick<ProjectAssessment, "context" | "criticalFlow" | "risks" | "testApproach" | "evidence" | "nextStep">; label: string; hint: string }[] = [
  { key: "context", label: "Contexto e objetivo", hint: "Que problema o projeto resolve? Para quem?" },
  { key: "criticalFlow", label: "Usuários e fluxo crítico", hint: "Qual jornada precisa funcionar para o usuário?" },
  { key: "risks", label: "Riscos e hipóteses", hint: "Onde uma falha teria maior impacto? O que você suspeita?" },
  { key: "testApproach", label: "Estratégia de teste", hint: "Quais cenários, níveis de teste e ferramentas fazem sentido?" },
  { key: "evidence", label: "Evidências e lacunas", hint: "Registre resultados, links, capturas ou o que ainda falta verificar." },
  { key: "nextStep", label: "Próxima decisão ou ação", hint: "Qual teste ou decisão vem agora?" },
];

export function ProjectAssessmentStudio({ initialId }: { initialId?: string }) {
  const t = useT();
  const [items, setItems] = useState<ProjectAssessment[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [statusMessage, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      let stored: ProjectAssessment[] = [];
      try { stored = parseProjectAssessments(window.localStorage.getItem(PROJECT_ASSESSMENTS_KEY)); } catch { /* Armazenamento indisponível. */ }
      setItems(stored);
      setActiveId(stored.find((item) => item.id === initialId)?.id ?? stored[0]?.id ?? null);
      setReady(true);
    });
    return () => { active = false; };
  }, [initialId]);

  const persist = (next: ProjectAssessment[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(PROJECT_ASSESSMENTS_KEY, JSON.stringify(next));
      setMessage("Alterações salvas neste navegador.");
    } catch {
      setMessage("Não foi possível salvar neste navegador. Exporte o Markdown para guardar uma cópia.");
    }
  };
  const create = () => {
    const item = newProjectAssessment();
    persist([item, ...items]);
    setActiveId(item.id);
  };
  const update = (key: keyof ProjectAssessment, value: string) => {
    persist(items.map((item) => item.id === activeId ? { ...item, [key]: value, updatedAt: new Date().toISOString() } : item));
  };
  const remove = () => {
    const item = items.find((entry) => entry.id === activeId);
    if (!item || !window.confirm(message(t, "Excluir a análise de {0}?", item.name.trim() || t("Projeto sem título")))) return;
    const next = items.filter((entry) => entry.id !== item.id);
    persist(next);
    setActiveId(next[0]?.id ?? null);
  };
  const download = () => {
    const item = items.find((entry) => entry.id === activeId);
    if (!item) return;
    const url = URL.createObjectURL(new Blob([projectAssessmentMarkdown(item, t.locale)], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `analise-projeto-${(item.name || "sem-titulo").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/gi, "-").toLowerCase()}.md`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const current = items.find((item) => item.id === activeId);
  const control = "w-full border border-border bg-card p-4 text-sm font-normal leading-6 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  if (!ready) return <p role="status" className="py-10 text-sm text-muted-foreground">{t("Carregando análises de projetos…")}</p>;

  return <div className="mt-10 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
    <aside aria-label={t("Projetos analisados")}>
      <button type="button" onClick={create} className="min-h-11 w-full bg-brand-accent px-4 text-sm font-semibold text-primary-foreground hover:bg-brand-accent/90">{t("Nova análise de projeto")}</button>
      {items.length > 0 && <ul className="mt-4 divide-y divide-border border-y border-border">{items.map((item) => <li key={item.id}>
        <button type="button" onClick={() => { setActiveId(item.id); setMessage(""); }} aria-current={item.id === activeId ? "true" : undefined} className={`w-full min-h-14 px-3 py-3 text-left text-sm hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${item.id === activeId ? "border-l-2 border-brand-accent text-brand-accent" : "text-foreground"}`}>{item.name.trim() || t("Projeto sem título")}</button>
      </li>)}</ul>}
    </aside>
    {current ? <div>
      <h2 className="text-2xl font-semibold">{t("Ficha de avaliação")}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("Comece pelo fluxo mais importante, levante riscos e registre a evidência que sustenta sua próxima decisão. As alterações são salvas automaticamente neste navegador.")}</p>
      <div className="mt-7 grid gap-6">
        <label className="grid gap-2 text-sm font-semibold">{t("Nome do projeto")}<input value={current.name} onChange={(event) => update("name", event.target.value)} maxLength={120} placeholder={t("Ex.: Aplicativo de agendamento")} className={control} /></label>
        <label className="grid gap-2 text-sm font-semibold">{t("Link do projeto ou repositório (opcional)")}<input type="url" value={current.url} onChange={(event) => update("url", event.target.value)} maxLength={500} placeholder={t("https://")} className={control} /></label>
        {fields.map((field) => <label key={field.key} className="grid gap-2 text-sm font-semibold">{t(field.label)}<textarea value={current[field.key]} onChange={(event) => update(field.key, event.target.value)} rows={4} maxLength={5000} placeholder={t(field.hint)} className={`${control} resize-y`} /></label>)}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="button" onClick={download} className="min-h-11 border border-brand-accent px-5 text-sm font-semibold text-brand-accent hover:bg-brand-accent/10">{t("Exportar Markdown")}</button>
        <button type="button" onClick={remove} className="min-h-11 px-4 text-sm font-semibold text-muted-foreground hover:text-foreground">{t("Excluir análise")}</button>
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">{t(statusMessage)}</p>
    </div> : <div className="border border-border bg-card p-8"><h2 className="text-xl font-semibold">{t("Comece com um projeto")}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{t("Pode ser um projeto seu, um repositório público ou um produto que você está estudando. Crie uma ficha para organizar o que precisa ser testado.")}</p></div>}
  </div>;
}
