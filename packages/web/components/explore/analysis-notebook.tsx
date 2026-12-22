"use client";
import { useT } from "@/components/i18n/language-provider";


import { useEffect, useState } from "react";

type Notes = { question: string; evidence: string; application: string; nextStep: string };
const empty: Notes = { question: "", evidence: "", application: "", nextStep: "" };

export function AnalysisNotebook({ itemId, title, suggestedQuestion }: { itemId: string; title: string; suggestedQuestion: string }) {
  const t = useT();
  const [notes, setNotes] = useState<Notes>(empty);
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);
  const key = `qa-lab:analysis:${itemId}`;

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      try {
        const stored = window.localStorage.getItem(key);
        if (stored && active) {
          const parsed = JSON.parse(stored) as Partial<Notes>;
          setNotes({ question: parsed.question ?? "", evidence: parsed.evidence ?? "", application: parsed.application ?? "", nextStep: parsed.nextStep ?? "" });
          setSaved(true);
        }
      } catch {
        // O caderno continua utilizável se o navegador bloquear armazenamento.
      }
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, [key]);

  const update = (field: keyof Notes, value: string) => { setNotes((current) => ({ ...current, [field]: value })); setSaved(false); };
  const save = () => {
    try {
      window.localStorage.setItem(key, JSON.stringify({ ...notes, updatedAt: new Date().toISOString() }));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };
  const download = () => {
    const markdown = `# ${t("Análise")}: ${t(title)}\n\n` + [
      ["Pergunta", notes.question || t(suggestedQuestion)],
      ["Evidência e fonte", notes.evidence], ["Aplicação no projeto", notes.application], ["Próximo passo", notes.nextStep],
    ].map(([label, value]) => `## ${t(label)}\n${value}\n`).join("\n");
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `analise-qa-${itemId.replace(/[^a-z0-9-]/gi, "-")}.md`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const fields: { id: keyof Notes; label: string; hint: string }[] = [
    { id: "question", label: "Pergunta de análise", hint: suggestedQuestion },
    { id: "evidence", label: "Evidência e fonte", hint: "O que o material mostra? Anote trecho, dado, link ou comportamento observado." },
    { id: "application", label: "Aplicação no projeto", hint: "Onde isso ajuda a testar, decidir ou melhorar um produto?" },
    { id: "nextStep", label: "Próximo passo", hint: "Qual experimento, leitura ou verificação você fará agora?" },
  ];

  return <form onSubmit={(event) => { event.preventDefault(); save(); }} className="mt-8 grid gap-6">
    {fields.map((field) => <label key={field.id} className="grid gap-2 text-sm font-semibold text-foreground">
      {t(field.label)}
      <textarea value={notes[field.id]} onChange={(event) => update(field.id, event.target.value)} placeholder={t(field.hint)} rows={field.id === "evidence" || field.id === "application" ? 5 : 3} maxLength={5000} className="w-full resize-y border border-border bg-card p-4 text-sm font-normal leading-6 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
    </label>)}
    <div className="flex flex-wrap items-center gap-3">
      <button type="submit" disabled={!ready} className="min-h-11 bg-brand-accent px-5 text-sm font-semibold text-primary-foreground disabled:opacity-50">{t("Salvar neste navegador")}</button>
      <button type="button" onClick={download} className="min-h-11 border border-border px-5 text-sm font-semibold text-foreground hover:border-brand-accent">{t("Exportar Markdown")}</button>
      <span role="status" className="text-sm text-muted-foreground">{t(saved ? "Análise salva neste navegador." : "Alterações ainda não salvas.")}</span>
    </div>
  </form>;
}
