import { getT } from "@/lib/i18n/server";
// Convite a colaborar com um texto do blog.
//
// Fica no fim do índice e no fim de cada artigo — é onde quem gostou do que
// leu está mais propenso a querer escrever. Mesmo desenho do bloco do
// LinkedIn da home, para os dois convites do site falarem a mesma língua.

import { ArrowUpRight, PenLine } from "lucide-react";
import { qaLab } from "@/content/site";

export async function CollaborateCta() {
  const t = await getT();
  return <aside aria-labelledby="colabore-title" className="rounded-xl border border-border bg-card p-6 sm:p-10">
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
      <div className="flex max-w-2xl gap-4">
        <span className="hidden size-11 shrink-0 items-center justify-center rounded-md bg-brand-accent/10 text-brand-accent sm:flex" aria-hidden="true"><PenLine className="size-5" /></span>
        <div>
          <h2 id="colabore-title" className="text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{t("Quer colaborar em um texto?")}</h2>
          <p className="mt-2 text-pretty leading-7 text-muted-foreground">
            {t("Se você tem um caso real, uma investigação que rendeu aprendizado ou um tema que faz falta aqui, mande uma mensagem no LinkedIn. A gente escreve junto e publica com seu crédito.")}</p>
        </div>
      </div>
      <a href={qaLab.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-brand-accent px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {t("Mandar mensagem no LinkedIn ")}<ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only">{t("(abre em nova aba)")}</span>
      </a>
    </div>
  </aside>;
}
