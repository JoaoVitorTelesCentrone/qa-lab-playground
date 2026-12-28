"use client";

import { useState } from "react";
import { useT } from "@/components/i18n/language-provider";
import { buttonPrimary } from "@/components/site/page-kit";

const campos = [
  { id: "titulo", nome: "Título", dica: "O efeito e quando ele acontece, em uma frase", linhas: 1 },
  { id: "passos", nome: "Passos", dica: "Os menores passos que repetem o problema", linhas: 4 },
  { id: "esperado", nome: "O que deveria acontecer", dica: "Diga qual regra da loja vale aqui", linhas: 2 },
  { id: "atual", nome: "O que aconteceu", dica: "Com os valores que apareceram na tela", linhas: 2 },
] as const;

/** Rascunho do report. Fica só na tela: a pessoa copia e guarda onde quiser. */
export function Relatorio() {
  const t = useT();
  const [valores, setValores] = useState<Record<string, string>>({});
  const [aviso, setAviso] = useState("");
  const vazio = campos.every((campo) => !valores[campo.id]?.trim());

  async function copiar() {
    const texto = campos.map((campo) => `${t(campo.nome)}:\n${valores[campo.id]?.trim() || "-"}`).join("\n\n");
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Copiado. Cole onde você guarda suas anotações.");
    } catch {
      setAviso("Não deu para copiar. Selecione o texto e copie manualmente.");
    }
  }

  return <div className="grid gap-5 rounded-sm bg-card p-5 sm:p-8">
    {campos.map((campo) => <div key={campo.id}>
      <label htmlFor={`report-${campo.id}`} className="block font-semibold">{t(campo.nome)}</label>
      <p id={`report-${campo.id}-dica`} className="text-sm leading-6 text-muted-foreground">{t(campo.dica)}</p>
      <textarea id={`report-${campo.id}`} rows={campo.linhas} aria-describedby={`report-${campo.id}-dica`} value={valores[campo.id] ?? ""}
        onChange={(event) => { setValores((atual) => ({ ...atual, [campo.id]: event.target.value })); setAviso(""); }}
        className="mt-2 block w-full rounded-sm border-2 border-[#7F8C6B] bg-background px-4 py-3 text-base leading-7 focus-visible:outline-3 focus-visible:outline-brand-accent" />
    </div>)}
    <div className="flex flex-wrap items-center gap-4">
      <button type="button" onClick={copiar} disabled={vazio} className={`${buttonPrimary} disabled:cursor-not-allowed disabled:opacity-50`}>{t("Copiar report")}</button>
      <button type="button" onClick={() => { setValores({}); setAviso(""); }} disabled={vazio} className="min-h-11 font-semibold underline underline-offset-4 disabled:opacity-50">{t("Limpar e escrever outro")}</button>
      <p role="status" className="text-sm font-medium">{t(aviso)}</p>
    </div>
  </div>;
}
