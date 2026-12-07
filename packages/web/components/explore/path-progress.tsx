"use client";
import { useT } from "@/components/i18n/language-provider";
import { message } from "@/lib/i18n/translate";


import { useEffect, useState } from "react";

export function PathProgress({ slug, stepIds }: { slug: string; stepIds: string[] }) {
  const t = useT();
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const key = `qa-lab:study-path:${slug}`;

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      try {
        const stored = JSON.parse(window.localStorage.getItem(key) ?? "[]") as unknown;
        if (active && Array.isArray(stored)) setDone(stored.filter((value): value is string => typeof value === "string" && stepIds.includes(value)));
      } catch {
        // O percurso continua navegável sem armazenamento local.
      }
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, [key, stepIds]);

  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((value) => value !== id) : [...done, id];
    setDone(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      setError(false);
    } catch {
      setError(true);
    }
  };

  return <div className="mt-8 border border-border bg-card p-5 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-lg font-semibold">{t("Seu avanço")}</h2>
      <p className="text-sm text-muted-foreground" role="status">{t(ready ? message(t, "{0} de {1} etapas concluídas", done.length, stepIds.length) : "Carregando progresso")}</p>
    </div>
    <progress value={done.length} max={stepIds.length} className="mt-4 h-2 w-full accent-brand-accent" aria-label={t("Progresso do percurso")} />
    <div className="mt-4 grid gap-2 sm:grid-cols-2">
      {stepIds.map((id, index) => <label key={id} className="flex min-h-11 items-center gap-3 text-sm text-foreground">
        <input type="checkbox" checked={done.includes(id)} disabled={!ready} onChange={() => toggle(id)} className="size-4 accent-brand-accent" />
        {t("Etapa ")}{index + 1}
      </label>)}
    </div>
    <p className="mt-3 text-xs text-muted-foreground">{t("O avanço fica salvo neste navegador.")}</p>
    {error && <p className="mt-2 text-sm text-red-400" role="alert">{t("Não foi possível salvar o avanço neste navegador.")}</p>}
  </div>;
}
